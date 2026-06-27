import type { Ability, BaseStats, Buff, DerivedStats, Stat } from './types';

// Pure stat resolution. No DOM, no storage — fully unit-testable.
//
// Per stat the order is deterministic:
//   1. setBase  — highest wins, replaces the base value (e.g. Mage Armor floor)
//   2. add      — summed flat bonuses (an ability token like 'cha' resolves to that mod)
//   3. multiply — product of multipliers, applied last
// This mirrors the D&D intuition of (base + bonuses) * multiplier, e.g. speed:
//   (30 + 10 Longstrider) * 2 Haste = 80.
//
// 'save' and 'initiative' are resolved as deltas (base 0) since they only take
// additive bonuses applied on top of the sheet's own per-save/initiative numbers.

const ABILITIES: readonly Ability[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

function isAbility(value: unknown): value is Ability {
  return typeof value === 'string' && (ABILITIES as readonly string[]).includes(value);
}

function abilityMod(base: BaseStats, ability: Ability): number {
  return base.abilities?.[ability] ?? (ability === 'dex' ? base.dexMod : 0);
}

function resolveStat(baseValue: number, base: BaseStats, buffs: Buff[], stat: Stat): number {
  let value = baseValue;
  let setBase: number | undefined;
  let add = 0;
  let multiply = 1;

  for (const buff of buffs) {
    for (const mod of buff.modifiers) {
      if (mod.stat !== stat) continue;
      if (mod.op === 'setBase') {
        const resolved = mod.value === 'mageArmor' ? 13 + abilityMod(base, 'dex') : mod.value;
        // Highest base wins so it never lowers an already-better value.
        setBase = setBase === undefined ? resolved : Math.max(setBase, resolved);
      } else if (mod.op === 'add') {
        add += isAbility(mod.value) ? abilityMod(base, mod.value) : mod.value;
      } else {
        multiply *= mod.value;
      }
    }
  }

  if (setBase !== undefined) value = Math.max(baseValue, setBase);
  return (value + add) * multiply;
}

export function resolve(base: BaseStats, buffs: Buff[]): DerivedStats {
  const ac = resolveStat(base.ac, base, buffs, 'ac');
  const speed = resolveStat(base.speed, base, buffs, 'speed');
  return {
    ac,
    speed,
    acModified: ac !== base.ac,
    speedModified: speed !== base.speed,
    saveBonus: resolveStat(0, base, buffs, 'save'),
    initiativeBonus: resolveStat(0, base, buffs, 'initiative'),
  };
}
