import type { Ability, BaseStats, DerivedStats, Stat } from '../buffs/types';
import { SELECTORS, findAll, findFirst } from './selectors';

// Reads the stat values D&D Beyond has already computed and renders, and writes
// extension overrides back in place. We never re-derive base stats from raw data —
// the displayed number is the source of truth, and buffs apply on top of it.

const MODIFIED_CLASS = 'ddbbt-modified';
const ORIGINAL_ATTR = 'data-ddbbt-original';

/** Parse a leading (optionally unicode-signed) integer out of text like "30 ft." or "−1". */
export function parseStatNumber(text: string | null | undefined): number | null {
  if (!text) return null;
  const normalized = text.replace(/[−–—]/g, '-'); // unicode minus/dashes -> '-'
  const match = normalized.match(/-?\d+/);
  return match ? parseInt(match[0], 10) : null;
}

/** Read all six ability modifiers from the ability summary blocks. */
function readAbilities(root: ParentNode = document): Record<Ability, number> {
  const abilities: Record<Ability, number> = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
  for (const summary of findAll(SELECTORS.abilitySummary, root)) {
    const abbr = findFirst(SELECTORS.abilityAbbr, summary)?.textContent?.trim().toLowerCase();
    const mod = parseStatNumber(findFirst(SELECTORS.abilityModifier, summary)?.textContent);
    if (abbr && mod !== null && abbr in abilities) abilities[abbr as Ability] = mod;
  }
  return abilities;
}

function nodeFor(stat: Stat, root: ParentNode = document): HTMLElement | null {
  return stat === 'ac'
    ? findFirst(SELECTORS.acValue, root)
    : findFirst(SELECTORS.speedValue, root);
}

/**
 * Read the character's current base stats from the rendered sheet.
 * Must be called before any overrides are applied (it reads displayed text).
 * Returns null if the essential AC/speed nodes are missing.
 */
export function readBaseStats(root: ParentNode = document): BaseStats | null {
  const acNode = nodeFor('ac', root);
  const speedNode = nodeFor('speed', root);
  if (!acNode || !speedNode) return null;

  const ac = parseStatNumber(readOriginal(acNode));
  const speed = parseStatNumber(readOriginal(speedNode));
  if (ac === null || speed === null) return null;
  const abilities = readAbilities(root);

  return { ac, speed, dexMod: abilities.dex, abilities };
}

/** Original (pre-override) text of a node — from the saved attribute if we've touched it. */
function readOriginal(node: HTMLElement): string | null {
  return node.getAttribute(ORIGINAL_ATTR) ?? node.textContent;
}

/**
 * Find the descendant text node that holds the stat number. The speed box nests
 * the number inside child spans (each with their own styling), so we must edit
 * that specific text node rather than the container's textContent — replacing the
 * container's textContent would flatten the structure and lose D&D Beyond's styling.
 */
export function numberTextNode(node: HTMLElement): Text | null {
  const doc = node.ownerDocument ?? document;
  const walker = doc.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    if (/-?\d/.test((current as Text).nodeValue ?? '')) return current as Text;
    current = walker.nextNode();
  }
  return null;
}

/** Overwrite a node's numeric value in place, preserving DOM structure and units. */
function writeValue(node: HTMLElement, value: number): void {
  const textNode = numberTextNode(node);
  if (!textNode) return;
  if (!node.hasAttribute(ORIGINAL_ATTR)) {
    node.setAttribute(ORIGINAL_ATTR, textNode.nodeValue ?? '');
  }
  const original = node.getAttribute(ORIGINAL_ATTR) ?? '';
  const normalized = original.replace(/[−–—]/g, '-');
  // Replace just the number within this text node, keeping any surrounding text.
  textNode.nodeValue = /-?\d+/.test(normalized)
    ? normalized.replace(/-?\d+/, String(value))
    : String(value);
  node.classList.add(MODIFIED_CLASS);
  node.title = `Buffed by Buff Tracker for D&D Beyond (base ${parseStatNumber(original)})`;
}

/** Restore a node to its original rendered value and remove our marker. */
function restore(node: HTMLElement): void {
  const original = node.getAttribute(ORIGINAL_ATTR);
  if (original !== null) {
    const textNode = numberTextNode(node);
    if (textNode) textNode.nodeValue = original;
    node.removeAttribute(ORIGINAL_ATTR);
  }
  node.classList.remove(MODIFIED_CLASS);
  node.removeAttribute('title');
}

/**
 * Apply derived stats to the sheet. Modified stats are overwritten and marked;
 * unmodified stats are restored to their original display. Idempotent.
 */
export function applyDerived(derived: DerivedStats, root: ParentNode = document): void {
  const acNode = nodeFor('ac', root);
  const speedNode = nodeFor('speed', root);
  if (acNode) derived.acModified ? writeValue(acNode, derived.ac) : restore(acNode);
  if (speedNode) derived.speedModified ? writeValue(speedNode, derived.speed) : restore(speedNode);
}

/** Restore all overridden stats (used when all buffs are cleared). */
export function clearOverrides(root: ParentNode = document): void {
  const acNode = nodeFor('ac', root);
  const speedNode = nodeFor('speed', root);
  if (acNode) restore(acNode);
  if (speedNode) restore(speedNode);
}

// --- Signed modifiers: saving throws & initiative -------------------------
// These show a signed integer (e.g. "+5") as a sign element plus a number text
// node. We add a flat delta on top of the sheet's own value and can restore it.

/** Find the descendant element that renders just the +/− sign, if any. */
function signNode(container: HTMLElement): HTMLElement | null {
  const doc = container.ownerDocument ?? document;
  const walker = doc.createTreeWalker(container, NodeFilter.SHOW_ELEMENT);
  let el = walker.nextNode() as HTMLElement | null;
  while (el) {
    if (!el.children.length) {
      const text = el.textContent?.trim() ?? '';
      if (text === '+' || text === '-' || text === '−') return el;
    }
    el = walker.nextNode() as HTMLElement | null;
  }
  return null;
}

function applySignedDelta(container: HTMLElement, delta: number): void {
  const num = numberTextNode(container);
  if (!num) return;
  if (!container.hasAttribute(ORIGINAL_ATTR)) {
    container.setAttribute(ORIGINAL_ATTR, String(parseStatNumber(container.textContent) ?? 0));
  }
  const base = parseInt(container.getAttribute(ORIGINAL_ATTR) ?? '0', 10) || 0;
  const next = base + delta;
  const sign = signNode(container);
  num.nodeValue = String(sign ? Math.abs(next) : next);
  if (sign) sign.textContent = next < 0 ? '−' : '+';
  container.classList.add(MODIFIED_CLASS);
}

function restoreSigned(container: HTMLElement): void {
  const original = container.getAttribute(ORIGINAL_ATTR);
  if (original !== null) {
    const base = parseInt(original, 10) || 0;
    const num = numberTextNode(container);
    const sign = signNode(container);
    if (num) num.nodeValue = String(sign ? Math.abs(base) : base);
    if (sign) sign.textContent = base < 0 ? '−' : '+';
    container.removeAttribute(ORIGINAL_ATTR);
  }
  container.classList.remove(MODIFIED_CLASS);
}

/** Apply a flat bonus to every saving-throw modifier; a 0 bonus restores them. */
export function applySaveBonus(bonus: number, root: ParentNode = document): void {
  for (const node of findAll(SELECTORS.saveModifier, root)) {
    if (bonus) applySignedDelta(node, bonus);
    else restoreSigned(node);
  }
}

/** Apply a flat bonus to initiative; a 0 bonus restores it. */
export function applyInitiativeBonus(bonus: number, root: ParentNode = document): void {
  const box = findFirst(SELECTORS.initiativeBox, root);
  if (!box) return;
  if (bonus) applySignedDelta(box, bonus);
  else restoreSigned(box);
}
