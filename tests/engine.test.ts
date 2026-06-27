import { describe, it, expect } from 'vitest';
import { resolve } from '../src/buffs/engine';
import { getBuff } from '../src/buffs/library';
import type { Buff, BaseStats } from '../src/buffs/types';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Unwrap a library buff, throwing if the id is unknown (keeps tests honest). */
function lib(id: string): Buff {
  const b = getBuff(id);
  if (!b) throw new Error(`Unknown buff id: ${id}`);
  return b;
}

const mageArmor = lib('mage-armor');
const shieldOfFaith = lib('shield-of-faith');
const longstrider = lib('longstrider');
const haste = lib('haste');
const bless = lib('bless');

// ---------------------------------------------------------------------------
// resolve() — pure stat resolution
// ---------------------------------------------------------------------------

describe('resolve()', () => {
  // -------------------------------------------------------------------------
  // Mage Armor — setBase 'mageArmor' = 13 + dexMod
  // -------------------------------------------------------------------------

  it('Mage Armor with dexMod 3, base ac 15 => ac 16, acModified true', () => {
    const base: BaseStats = { ac: 15, speed: 30, dexMod: 3 };
    const result = resolve(base, [mageArmor]);

    // 13 + 3 = 16 > 15, so the setBase floor wins
    expect(result.ac).toBe(16);
    expect(result.acModified).toBe(true);
    // speed untouched
    expect(result.speed).toBe(30);
    expect(result.speedModified).toBe(false);
  });

  it('Mage Armor + Shield of Faith (dexMod 3, base ac 15) => ac 18', () => {
    const base: BaseStats = { ac: 15, speed: 30, dexMod: 3 };
    const result = resolve(base, [mageArmor, shieldOfFaith]);

    // setBase = 16, then add +2 from Shield of Faith => (16 + 2) * 1 = 18
    expect(result.ac).toBe(18);
    expect(result.acModified).toBe(true);
  });

  it('Mage Armor does NOT lower AC: base ac 18, dexMod 3 => ac stays 18, acModified false', () => {
    // mageArmor setBase = 13 + 3 = 16; max(base=18, setBase=16) = 18 unchanged
    const base: BaseStats = { ac: 18, speed: 30, dexMod: 3 };
    const result = resolve(base, [mageArmor]);

    expect(result.ac).toBe(18);
    expect(result.acModified).toBe(false); // derived === base → not modified
  });

  // -------------------------------------------------------------------------
  // Longstrider — flat speed add
  // -------------------------------------------------------------------------

  it('Longstrider on base speed 30 => 40, speedModified true', () => {
    const base: BaseStats = { ac: 15, speed: 30, dexMod: 0 };
    const result = resolve(base, [longstrider]);

    expect(result.speed).toBe(40);
    expect(result.speedModified).toBe(true);
    expect(result.ac).toBe(15);
    expect(result.acModified).toBe(false);
  });

  // -------------------------------------------------------------------------
  // Haste — speed multiplier + AC add
  // -------------------------------------------------------------------------

  it('Haste alone on base speed 30 => 60; Haste also adds +2 ac', () => {
    const base: BaseStats = { ac: 15, speed: 30, dexMod: 0 };
    const result = resolve(base, [haste]);

    // speed: (30 + 0) * 2 = 60
    expect(result.speed).toBe(60);
    expect(result.speedModified).toBe(true);
    // ac: (15 + 2) * 1 = 17
    expect(result.ac).toBe(17);
    expect(result.acModified).toBe(true);
  });

  it('Longstrider + Haste on base speed 30 => 80 (order: adds first, then multiply)', () => {
    const base: BaseStats = { ac: 15, speed: 30, dexMod: 0 };
    const result = resolve(base, [longstrider, haste]);

    // (30 + 10) * 2 = 80
    expect(result.speed).toBe(80);
    expect(result.speedModified).toBe(true);
  });

  // -------------------------------------------------------------------------
  // Edge cases
  // -------------------------------------------------------------------------

  it('no buffs => ac/speed unchanged, acModified/speedModified false', () => {
    const base: BaseStats = { ac: 15, speed: 30, dexMod: 3 };
    const result = resolve(base, []);

    expect(result.ac).toBe(15);
    expect(result.speed).toBe(30);
    expect(result.acModified).toBe(false);
    expect(result.speedModified).toBe(false);
  });

  it('Bless (reminder-only, empty modifiers) => no stat change', () => {
    // Bless has modifiers: [], so it is a pure reminder buff
    expect(bless.modifiers).toHaveLength(0);

    const base: BaseStats = { ac: 14, speed: 25, dexMod: 1 };
    const result = resolve(base, [bless]);

    expect(result.ac).toBe(14);
    expect(result.speed).toBe(25);
    expect(result.acModified).toBe(false);
    expect(result.speedModified).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// resolve() — saving throws & initiative (delta bonuses + ability tokens)
// ---------------------------------------------------------------------------

describe('resolve() saves & initiative', () => {
  const base: BaseStats = {
    ac: 15,
    speed: 30,
    dexMod: 3,
    abilities: { str: 0, dex: 3, con: 2, int: -1, wis: 1, cha: 4 },
  };

  it('sums flat saving-throw bonuses', () => {
    const buff: Buff = {
      id: 't1', name: 'T', classes: [], concentration: false,
      modifiers: [{ stat: 'save', op: 'add', value: 1 }],
    };
    expect(resolve(base, [buff, buff]).saveBonus).toBe(2);
  });

  it('resolves an ability token to that modifier (Aura of Protection = +CHA to saves)', () => {
    const aura: Buff = {
      id: 'aura', name: 'Aura of Protection', classes: ['Paladin'], concentration: false,
      modifiers: [{ stat: 'save', op: 'add', value: 'cha' }],
    };
    expect(resolve(base, [aura]).saveBonus).toBe(4); // CHA mod
  });

  it('sums initiative bonuses and defaults both to 0 with no such buffs', () => {
    const init: Buff = {
      id: 'init', name: 'I', classes: [], concentration: false,
      modifiers: [{ stat: 'initiative', op: 'add', value: 5 }],
    };
    expect(resolve(base, [init]).initiativeBonus).toBe(5);
    const none = resolve(base, [mageArmor]);
    expect(none.saveBonus).toBe(0);
    expect(none.initiativeBonus).toBe(0);
  });
});
