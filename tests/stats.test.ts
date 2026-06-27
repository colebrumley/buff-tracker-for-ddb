import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'fs';
import path from 'path';
import {
  parseStatNumber,
  readBaseStats,
  applyDerived,
  clearOverrides,
  applySaveBonus,
  applyInitiativeBonus,
} from '../src/ddb/stats';
import type { DerivedStats } from '../src/buffs/types';

// ---------------------------------------------------------------------------
// Fixture HTML — load once from disk to prove readBaseStats works against a
// realistic fragment (tests/fixtures/sheet.html). Resolve from cwd because under
// the jsdom test environment import.meta.url is not a file: URL.
// ---------------------------------------------------------------------------

const fixtureHtml = fs.readFileSync(
  path.resolve(process.cwd(), 'tests/fixtures/sheet.html'),
  'utf-8',
);

/** Parse the full fixture document and return its <body> innerHTML. */
function fixtureBodyHtml(): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(fixtureHtml, 'text/html');
  return doc.body.innerHTML;
}

// ---------------------------------------------------------------------------
// Minimal inline HTML helpers (used by several test groups).
// The class names must match SELECTORS in src/ddb/selectors.ts exactly.
// ---------------------------------------------------------------------------

const INLINE_SHEET = `
  <div class="ddbc-armor-class-box__value">15</div>
  <div class="ddbc-speed-box__box-value">30 ft.</div>
  <div class="ddbc-ability-summary">
    <span class="ddbc-ability-summary__abbr">STR</span>
    <span class="ddbc-ability-summary__primary">+1</span>
  </div>
  <div class="ddbc-ability-summary">
    <span class="ddbc-ability-summary__abbr">DEX</span>
    <span class="ddbc-ability-summary__primary">+3</span>
  </div>
`;

// ---------------------------------------------------------------------------
// parseStatNumber
// ---------------------------------------------------------------------------

describe('parseStatNumber()', () => {
  it('"30 ft." => 30', () => {
    expect(parseStatNumber('30 ft.')).toBe(30);
  });

  it('"+3" => 3', () => {
    expect(parseStatNumber('+3')).toBe(3);
  });

  it('"−1" (unicode minus U+2212) => -1', () => {
    // − is the unicode MINUS SIGN (−), distinct from ASCII hyphen-minus
    expect(parseStatNumber('−1')).toBe(-1);
  });

  it('"15" => 15', () => {
    expect(parseStatNumber('15')).toBe(15);
  });

  it('"" => null', () => {
    expect(parseStatNumber('')).toBeNull();
  });

  it('null => null', () => {
    expect(parseStatNumber(null)).toBeNull();
  });

  it('undefined => null', () => {
    expect(parseStatNumber(undefined)).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// readBaseStats — reads displayed values from the DOM
// ---------------------------------------------------------------------------

describe('readBaseStats()', () => {
  beforeEach(() => {
    document.body.innerHTML = INLINE_SHEET;
  });

  it('reads ac 15, speed 30, dexMod 3 from inline DOM', () => {
    const stats = readBaseStats();
    expect(stats).not.toBeNull();
    expect(stats!.ac).toBe(15);
    expect(stats!.speed).toBe(30);
    expect(stats!.dexMod).toBe(3);
  });

  it('returns null when the AC node is absent', () => {
    document.body.innerHTML = `
      <div class="ddbc-speed-box__box-value">30 ft.</div>
    `;
    expect(readBaseStats()).toBeNull();
  });

  it('returns null when the speed node is absent', () => {
    document.body.innerHTML = `
      <div class="ddbc-armor-class-box__value">15</div>
    `;
    expect(readBaseStats()).toBeNull();
  });

  it('reads ac, speed, dexMod from the fixture file (tests/fixtures/sheet.html)', () => {
    // Replace document body with the realistic fixture loaded from disk.
    document.body.innerHTML = fixtureBodyHtml();

    const stats = readBaseStats();
    expect(stats).not.toBeNull();
    expect(stats!.ac).toBe(15);
    expect(stats!.speed).toBe(30);
    expect(stats!.dexMod).toBe(3);
  });

  it('defaults dexMod to 0 when no DEX ability summary is present', () => {
    document.body.innerHTML = `
      <div class="ddbc-armor-class-box__value">14</div>
      <div class="ddbc-speed-box__box-value">25 ft.</div>
    `;
    const stats = readBaseStats();
    expect(stats).not.toBeNull();
    expect(stats!.dexMod).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// applyDerived — writes buff-modified values back to the DOM
// ---------------------------------------------------------------------------

describe('applyDerived()', () => {
  beforeEach(() => {
    document.body.innerHTML = INLINE_SHEET;
  });

  it('overwrites AC and speed when acModified/speedModified are true, adds ddbbt-modified class', () => {
    const derived: DerivedStats = { ac: 18, speed: 40, acModified: true, speedModified: true, saveBonus: 0, initiativeBonus: 0 };
    applyDerived(derived);

    const acNode = document.querySelector('.ddbc-armor-class-box__value')!;
    const speedNode = document.querySelector('.ddbc-speed-box__box-value')!;

    expect(acNode.textContent).toBe('18');
    expect(acNode.classList.contains('ddbbt-modified')).toBe(true);

    expect(speedNode.textContent).toBe('40 ft.');
    expect(speedNode.classList.contains('ddbbt-modified')).toBe(true);
  });

  it('preserves the " ft." unit suffix on the speed node', () => {
    const derived: DerivedStats = { ac: 16, speed: 60, acModified: true, speedModified: true, saveBonus: 0, initiativeBonus: 0 };
    applyDerived(derived);

    const speedNode = document.querySelector('.ddbc-speed-box__box-value')!;
    expect(speedNode.textContent).toMatch(/ft\./);
    expect(speedNode.textContent).toBe('60 ft.');
  });

  it('with acModified/speedModified false restores original text and removes ddbbt-modified', () => {
    // First apply a modified state to set up ORIGINAL_ATTR and the class.
    applyDerived({ ac: 18, speed: 40, acModified: true, speedModified: true, saveBonus: 0, initiativeBonus: 0 });

    // Now apply unmodified — should restore and clean up.
    applyDerived({ ac: 15, speed: 30, acModified: false, speedModified: false, saveBonus: 0, initiativeBonus: 0 });

    const acNode = document.querySelector('.ddbc-armor-class-box__value')!;
    const speedNode = document.querySelector('.ddbc-speed-box__box-value')!;

    expect(acNode.textContent).toBe('15');
    expect(acNode.classList.contains('ddbbt-modified')).toBe(false);

    expect(speedNode.textContent).toBe('30 ft.');
    expect(speedNode.classList.contains('ddbbt-modified')).toBe(false);
  });

  it('is idempotent: applying the same derived state twice gives the same result', () => {
    const derived: DerivedStats = { ac: 18, speed: 40, acModified: true, speedModified: true, saveBonus: 0, initiativeBonus: 0 };
    applyDerived(derived);
    applyDerived(derived);

    const acNode = document.querySelector('.ddbc-armor-class-box__value')!;
    const speedNode = document.querySelector('.ddbc-speed-box__box-value')!;

    // After two identical applications the original base (15 / "30 ft.") is still
    // preserved in the data attribute, and the displayed value remains the override.
    expect(acNode.textContent).toBe('18');
    expect(speedNode.textContent).toBe('40 ft.');

    // The original attribute must still reflect the sheet's base, not the buffed value.
    expect(acNode.getAttribute('data-ddbbt-original')).toBe('15');
    expect(speedNode.getAttribute('data-ddbbt-original')).toBe('30 ft.');
  });
});

// ---------------------------------------------------------------------------
// clearOverrides — restores the original displayed text unconditionally
// ---------------------------------------------------------------------------

describe('clearOverrides()', () => {
  beforeEach(() => {
    document.body.innerHTML = INLINE_SHEET;
  });

  it('restores original AC and speed text after an override', () => {
    // Apply an override first.
    applyDerived({ ac: 18, speed: 40, acModified: true, speedModified: true, saveBonus: 0, initiativeBonus: 0 });

    clearOverrides();

    const acNode = document.querySelector('.ddbc-armor-class-box__value')!;
    const speedNode = document.querySelector('.ddbc-speed-box__box-value')!;

    expect(acNode.textContent).toBe('15');
    expect(speedNode.textContent).toBe('30 ft.');
    expect(acNode.classList.contains('ddbbt-modified')).toBe(false);
    expect(speedNode.classList.contains('ddbbt-modified')).toBe(false);
  });

  it('is safe to call when no override has been applied (no-op)', () => {
    // Should not throw and should leave original text intact.
    expect(() => clearOverrides()).not.toThrow();

    const acNode = document.querySelector('.ddbc-armor-class-box__value')!;
    const speedNode = document.querySelector('.ddbc-speed-box__box-value')!;

    expect(acNode.textContent).toBe('15');
    expect(speedNode.textContent).toBe('30 ft.');
  });

  it('removes data-ddbbt-original attribute after clearing', () => {
    applyDerived({ ac: 18, speed: 40, acModified: true, speedModified: true, saveBonus: 0, initiativeBonus: 0 });
    clearOverrides();

    const acNode = document.querySelector('.ddbc-armor-class-box__value')!;
    const speedNode = document.querySelector('.ddbc-speed-box__box-value')!;

    expect(acNode.hasAttribute('data-ddbbt-original')).toBe(false);
    expect(speedNode.hasAttribute('data-ddbbt-original')).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// Regression: the real D&D Beyond speed box nests the number and unit in
// separate child spans. Overriding must edit only the number text node and
// keep the surrounding structure intact (otherwise styling is lost and the
// value disappears on restore).
// ---------------------------------------------------------------------------

describe('nested speed structure', () => {
  const NESTED_SHEET = `
    <div class="ct-character-sheet">
      <div class="ddbc-armor-class-box__value">15</div>
      <div class="ddbc-speed-box__box-value">
        <span class="ddbc-distance-number__number">30</span><span class="ddbc-distance-number__label">ft.</span>
      </div>
    </div>`;

  beforeEach(() => {
    document.body.innerHTML = NESTED_SHEET;
  });

  it('edits only the number span and preserves the unit span when applying', () => {
    applyDerived({ ac: 15, speed: 60, acModified: false, speedModified: true, saveBonus: 0, initiativeBonus: 0 });

    const numberSpan = document.querySelector('.ddbc-distance-number__number')!;
    const labelSpan = document.querySelector('.ddbc-distance-number__label')!;

    expect(numberSpan.textContent).toBe('60');
    expect(labelSpan).not.toBeNull();
    expect(labelSpan.textContent).toBe('ft.');
  });

  it('restores the original number and keeps the structure when buff is removed', () => {
    applyDerived({ ac: 15, speed: 60, acModified: false, speedModified: true, saveBonus: 0, initiativeBonus: 0 });
    applyDerived({ ac: 15, speed: 30, acModified: false, speedModified: false, saveBonus: 0, initiativeBonus: 0 });

    const numberSpan = document.querySelector('.ddbc-distance-number__number')!;
    const labelSpan = document.querySelector('.ddbc-distance-number__label')!;

    // Number restored, unit span still present (not wiped to empty).
    expect(numberSpan.textContent).toBe('30');
    expect(labelSpan.textContent).toBe('ft.');
  });
});

// ---------------------------------------------------------------------------
// Saving throws & initiative — signed-modifier overrides
// ---------------------------------------------------------------------------

describe('applySaveBonus() / applyInitiativeBonus()', () => {
  // Mirrors the real markup: a sign span plus a number text node.
  function save(ability: string, sign: string, n: number): string {
    return `<div class="ddbc-saving-throws-summary__ability-modifier"><span class="num"><span aria-label="sign">${sign}</span><span>${n}</span></span></div>`;
  }
  const SHEET = `<div class="ct-character-sheet">
    ${save('str', '+', 5)}
    ${save('dex', '−', 1)}
    <div class="ct-combat__summary-group--initiative"><span class="num"><span aria-label="sign">+</span><span>2</span></span></div>
  </div>`;

  beforeEach(() => {
    document.body.innerHTML = SHEET;
  });

  function saveNodes() {
    return [...document.querySelectorAll('.ddbc-saving-throws-summary__ability-modifier')];
  }

  it('adds a flat bonus to every saving throw and marks them', () => {
    applySaveBonus(2);
    const [str, dex] = saveNodes();
    expect(str!.textContent).toBe('+7'); // 5 + 2
    expect(dex!.textContent).toBe('+1'); // −1 + 2
    expect(str!.classList.contains('ddbbt-modified')).toBe(true);
  });

  it('handles a result that crosses zero into the negative', () => {
    applySaveBonus(-3);
    const [str, dex] = saveNodes();
    expect(str!.textContent).toBe('+2'); // 5 − 3
    expect(dex!.textContent).toBe('−4'); // −1 − 3
  });

  it('a zero bonus restores the original saving throws', () => {
    applySaveBonus(2);
    applySaveBonus(0);
    const [str, dex] = saveNodes();
    expect(str!.textContent).toBe('+5');
    expect(dex!.textContent).toBe('−1');
    expect(str!.classList.contains('ddbbt-modified')).toBe(false);
  });

  it('applies and restores an initiative bonus', () => {
    const init = () => document.querySelector('.ct-combat__summary-group--initiative')!;
    applyInitiativeBonus(3);
    expect(init().textContent).toBe('+5'); // 2 + 3
    applyInitiativeBonus(0);
    expect(init().textContent).toBe('+2');
  });
});
