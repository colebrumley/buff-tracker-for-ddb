import { describe, it, expect, beforeEach } from 'vitest';
import {
  adjustDamageExpression,
  getWeaponNames,
  applyWeaponBonuses,
  clearWeaponOverrides,
  type WeaponBonus,
} from '../src/ddb/weapons';

// A weapon row mirroring the real D&D Beyond structure: a to-hit container with a
// separate sign span + number text node, and a damage value holding a dice string.
function weaponRow(name: string, toHit: number, damage: string): string {
  const sign = toHit < 0 ? '−' : '+';
  return `
    <div class="ddbc-combat-attack--item ddbc-combat-attack">
      <div class="ddbc-combat-attack__name"><div class="ddbc-combat-attack__label"><span>${name}</span></div></div>
      <div class="ddbc-combat-attack__tohit"><span class="num"><span aria-label="plus">${sign}</span><span>${Math.abs(toHit)}</span></span></div>
      <div class="ddbc-combat-item-attack__damage"><span class="ddbc-damage"><span class="ddbc-damage__value">${damage}</span></span></div>
    </div>`;
}

const SHEET = `<div class="ct-character-sheet">
  ${weaponRow('Crossbow, Light', 4, '1d8+1')}
  ${weaponRow('Dagger', 5, '1d4')}
</div>`;

describe('adjustDamageExpression()', () => {
  it('bumps an existing trailing flat modifier', () => {
    expect(adjustDamageExpression('1d8+1', 1)).toBe('1d8+2');
  });
  it('adds a flat modifier when none is present', () => {
    expect(adjustDamageExpression('1d4', 1)).toBe('1d4+1');
    expect(adjustDamageExpression('1d10', 2)).toBe('1d10+2');
  });
  it('removes the modifier when it cancels to zero', () => {
    expect(adjustDamageExpression('2d6-1', 1)).toBe('2d6');
    expect(adjustDamageExpression('1d8+1', -1)).toBe('1d8');
  });
  it('goes negative when appropriate', () => {
    expect(adjustDamageExpression('1d4', -1)).toBe('1d4-1');
  });
});

describe('getWeaponNames()', () => {
  beforeEach(() => {
    document.body.innerHTML = SHEET;
  });
  it('lists weapon names in order', () => {
    expect(getWeaponNames()).toEqual(['Crossbow, Light', 'Dagger']);
  });
});

describe('applyWeaponBonuses() / clearWeaponOverrides()', () => {
  beforeEach(() => {
    document.body.innerHTML = SHEET;
  });

  function rowByName(name: string): HTMLElement {
    return [...document.querySelectorAll<HTMLElement>('.ddbc-combat-attack--item')].find(
      (r) => r.querySelector('.ddbc-combat-attack__label')?.textContent?.trim() === name,
    )!;
  }

  it('applies to-hit and damage to only the chosen weapon', () => {
    const bonuses = new Map<string, WeaponBonus>([['Crossbow, Light', { attack: 1, damage: 1 }]]);
    applyWeaponBonuses(bonuses);

    const crossbow = rowByName('Crossbow, Light');
    expect(crossbow.querySelector('.ddbc-combat-attack__tohit')!.textContent).toBe('+5');
    expect(crossbow.querySelector('.ddbc-damage__value')!.textContent).toBe('1d8+2');
    expect(
      crossbow.querySelector('.ddbc-combat-attack__tohit')!.classList.contains('ddbbt-modified'),
    ).toBe(true);

    // Dagger untouched.
    const dagger = rowByName('Dagger');
    expect(dagger.querySelector('.ddbc-combat-attack__tohit')!.textContent).toBe('+5');
    expect(dagger.querySelector('.ddbc-damage__value')!.textContent).toBe('1d4');
  });

  it('recomputes from scratch: applying then clearing restores originals', () => {
    applyWeaponBonuses(new Map([['Crossbow, Light', { attack: 1, damage: 1 }]]));
    clearWeaponOverrides();

    const crossbow = rowByName('Crossbow, Light');
    expect(crossbow.querySelector('.ddbc-combat-attack__tohit')!.textContent).toBe('+4');
    expect(crossbow.querySelector('.ddbc-damage__value')!.textContent).toBe('1d8+1');
    expect(
      crossbow.querySelector('.ddbc-combat-attack__tohit')!.classList.contains('ddbbt-modified'),
    ).toBe(false);
  });

  it('applying an empty map clears any prior overrides', () => {
    applyWeaponBonuses(new Map([['Dagger', { attack: 2, damage: 0 }]]));
    expect(rowByName('Dagger').querySelector('.ddbc-combat-attack__tohit')!.textContent).toBe('+7');

    applyWeaponBonuses(new Map());
    expect(rowByName('Dagger').querySelector('.ddbc-combat-attack__tohit')!.textContent).toBe('+5');
  });
});
