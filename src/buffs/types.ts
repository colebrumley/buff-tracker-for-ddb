// Core buff data model. A buff is plain data so adding spells/features is a few lines in library.ts.

/** The six ability abbreviations, usable as a dynamic modifier value (e.g. +CHA to saves). */
export type Ability = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';

/** Stats the engine can adjust in place on the sheet. */
export type Stat = 'ac' | 'speed' | 'save' | 'initiative';

/** A single modification a buff makes to one stat. */
export type Modifier =
  // Flat bonus: +2 AC, +10 ft speed. The value may be an ability token (e.g. 'cha'),
  // resolved at runtime to that ability modifier — e.g. Aura of Protection = +CHA to saves.
  | { stat: Stat; op: 'add'; value: number | Ability }
  // Multiplier applied after all adds: Haste doubles speed.
  | { stat: Stat; op: 'multiply'; value: number }
  // Sets a floor/base value before adds. A number, or the special 'mageArmor'
  // token resolved at runtime to 13 + the character's Dex modifier.
  | { stat: Stat; op: 'setBase'; value: number | 'mageArmor' };

/** A bonus a buff applies to a single chosen weapon's attack and damage rolls. */
export interface WeaponModifier {
  attack: number;
  damage: number;
}

export interface Buff {
  /** Stable id used as the storage key and library lookup. */
  id: string;
  name: string;
  /** D&D classes or feature groups; used to group buffs in the sidebar. */
  classes: string[];
  /** Concentration is shown as a badge only (not enforced in the MVP). */
  concentration: boolean;
  modifiers: Modifier[];
  /**
   * If present, this buff targets one weapon (the user picks which) and applies
   * these bonuses to that weapon's to-hit and damage. E.g. Magic Weapon.
   */
  weapon?: WeaponModifier;
  /** Optional reminder text for reminder-only buffs, e.g. Bless "+1d4 atk/save". */
  reminder?: string;
}

/** A buff the user has activated, plus the weapon chosen for weapon-targeting buffs. */
export interface ActiveBuff {
  id: string;
  /** Name of the chosen weapon, for buffs with a `weapon` modifier. */
  weapon?: string;
}

/** The character's current base stats, read from the rendered sheet. */
export interface BaseStats {
  ac: number;
  speed: number;
  dexMod: number;
  /** All six ability modifiers, used to resolve ability-token modifier values. */
  abilities?: Record<Ability, number>;
}

/** Result of resolving base stats against the set of active buffs. */
export interface DerivedStats {
  ac: number;
  speed: number;
  acModified: boolean;
  speedModified: boolean;
  /** Flat bonus applied to every saving throw (0 = none). */
  saveBonus: number;
  /** Flat bonus applied to initiative (0 = none). */
  initiativeBonus: number;
}
