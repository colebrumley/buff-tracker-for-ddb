import { SELECTORS, findAll, findFirst } from './selectors';
import { numberTextNode } from './stats';

// Weapon-targeting buffs (e.g. Magic Weapon) bump one weapon's to-hit and damage.
// Like the AC/speed overrides, we edit the rendered values in place and mark them,
// reading the sheet's own computed values as the base.

const MODIFIED_CLASS = 'ddbbt-modified';
const ORIGINAL_ATTR = 'data-ddbbt-original';

export interface WeaponBonus {
  attack: number;
  damage: number;
}

function rowName(row: HTMLElement): string | null {
  return findFirst(SELECTORS.weaponName, row)?.textContent?.trim() || null;
}

/** Distinct weapon names on the sheet, in display order (for the picker). */
export function getWeaponNames(root: ParentNode = document): string[] {
  const names: string[] = [];
  for (const row of findAll(SELECTORS.weaponRow, root)) {
    const name = rowName(row);
    if (name && !names.includes(name)) names.push(name);
  }
  return names;
}

/**
 * Add `bonus` to the trailing flat modifier of a damage expression, preserving
 * the dice. "1d8+1" +1 -> "1d8+2"; "1d8" +1 -> "1d8+1"; "2d6-1" +1 -> "2d6".
 */
export function adjustDamageExpression(expr: string, bonus: number): string {
  const trimmed = expr.trim();
  const match = trimmed.match(/([+-])(\d+)\s*$/);
  let base = 0;
  let head = trimmed;
  if (match) {
    base = (match[1] === '-' ? -1 : 1) * parseInt(match[2]!, 10);
    head = trimmed.slice(0, match.index ?? 0).trimEnd();
  }
  const total = base + bonus;
  if (total === 0) return head;
  return `${head}${total > 0 ? '+' : '-'}${Math.abs(total)}`;
}

function applyToHit(row: HTMLElement, bonus: number): void {
  const container = findFirst(SELECTORS.weaponToHit, row);
  if (!container) return;
  const textNode = numberTextNode(container);
  if (!textNode) return;
  if (!container.hasAttribute(ORIGINAL_ATTR)) {
    container.setAttribute(ORIGINAL_ATTR, textNode.nodeValue ?? '');
  }
  const base = parseInt((container.getAttribute(ORIGINAL_ATTR) ?? '0').replace(/[−–—]/g, '-'), 10) || 0;
  textNode.nodeValue = String(base + bonus);
  container.classList.add(MODIFIED_CLASS);
}

function applyDamage(row: HTMLElement, bonus: number): void {
  const node = findFirst(SELECTORS.weaponDamage, row);
  if (!node) return;
  if (!node.hasAttribute(ORIGINAL_ATTR)) {
    node.setAttribute(ORIGINAL_ATTR, node.textContent ?? '');
  }
  node.textContent = adjustDamageExpression(node.getAttribute(ORIGINAL_ATTR) ?? '', bonus);
  node.classList.add(MODIFIED_CLASS);
}

/** Restore every weapon to-hit/damage we've overridden, in `root`. */
export function clearWeaponOverrides(root: ParentNode = document): void {
  for (const row of findAll(SELECTORS.weaponRow, root)) {
    const hit = findFirst(SELECTORS.weaponToHit, row);
    if (hit?.hasAttribute(ORIGINAL_ATTR)) {
      const textNode = numberTextNode(hit);
      if (textNode) textNode.nodeValue = hit.getAttribute(ORIGINAL_ATTR);
      hit.removeAttribute(ORIGINAL_ATTR);
      hit.classList.remove(MODIFIED_CLASS);
    }
    const dmg = findFirst(SELECTORS.weaponDamage, row);
    if (dmg?.hasAttribute(ORIGINAL_ATTR)) {
      dmg.textContent = dmg.getAttribute(ORIGINAL_ATTR);
      dmg.removeAttribute(ORIGINAL_ATTR);
      dmg.classList.remove(MODIFIED_CLASS);
    }
  }
}

/**
 * Apply per-weapon bonuses, recomputing from scratch: clear all existing weapon
 * overrides, then apply the summed bonus for each named weapon. Idempotent.
 */
export function applyWeaponBonuses(
  bonuses: Map<string, WeaponBonus>,
  root: ParentNode = document,
): void {
  clearWeaponOverrides(root);
  if (!bonuses.size) return;
  for (const row of findAll(SELECTORS.weaponRow, root)) {
    const name = rowName(row);
    if (!name) continue;
    const bonus = bonuses.get(name);
    if (!bonus) continue;
    if (bonus.attack) applyToHit(row, bonus.attack);
    if (bonus.damage) applyDamage(row, bonus.damage);
  }
}
