// *** The ONLY place D&D Beyond DOM selectors live. ***
// The sheet is built from D&D Beyond's component library, whose class names use
// stable `ct-`/`ddbc-` BEM prefixes (not hashed). If DDB changes the DOM, update
// the ordered selector lists here — nothing else in the codebase should need to change.
//
// Each entry is tried in order; the first match wins, giving us resilience if one
// class name is renamed.

export const SELECTORS = {
  /** Container that anchors the injected panel (top of the sheet). */
  sheetMount: ['.ct-character-sheet', '.ct-character-sheet-mobile', 'body'],

  /** The Armor Class value node. */
  acValue: ['.ddbc-armor-class-box__value', '.ct-armor-class-box__value'],

  /** The (walking) Speed value node. */
  speedValue: ['.ddbc-speed-box__box-value', '.ct-speed-box__box-value'],

  /** One node per ability score; we filter to the Dexterity one by its abbr text. */
  abilitySummary: ['.ddbc-ability-summary', '.ct-quick-info__ability'],
  abilityAbbr: ['.ddbc-ability-summary__abbr', '.ct-ability-summary__abbr'],
  abilityModifier: ['.ddbc-ability-summary__primary', '.ct-ability-summary__primary'],

  /** Each saving-throw row's signed modifier value (six of them). */
  saveModifier: ['.ddbc-saving-throws-summary__ability-modifier'],
  /** The initiative box; the signed value lives inside. */
  initiativeBox: ['.ct-combat__summary-group--initiative'],

  /** Weapon attack rows (melee/ranged item attacks; excludes spell attacks). */
  weaponRow: ['.ddbc-combat-attack--item'],
  /** The weapon's display name within a row. */
  weaponName: ['.ddbc-combat-attack__label'],
  /** The to-hit container within a row (holds a sign span + a number text node). */
  weaponToHit: ['.ddbc-combat-attack__tohit'],
  /** The damage value within a row, e.g. "1d8+1". */
  weaponDamage: ['.ddbc-combat-item-attack__damage .ddbc-damage__value', '.ddbc-damage__value'],
} as const;

/** Return the first element matching any selector in the list, scoped to `root`. */
export function findFirst(
  selectors: readonly string[],
  root: ParentNode = document,
): HTMLElement | null {
  for (const sel of selectors) {
    const el = root.querySelector<HTMLElement>(sel);
    if (el) return el;
  }
  return null;
}

/** Return all elements matching any selector in the list (first list that hits). */
export function findAll(
  selectors: readonly string[],
  root: ParentNode = document,
): HTMLElement[] {
  for (const sel of selectors) {
    const els = root.querySelectorAll<HTMLElement>(sel);
    if (els.length) return Array.from(els);
  }
  return [];
}
