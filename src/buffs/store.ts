import browser from 'webextension-polyfill';
import type { ActiveBuff } from './types';

// Per-character active-buff persistence via browser.storage.local.
// Stores an array of ActiveBuff ({ id, weapon? }) under a per-character key.
// No remote writes ever — purely local browser storage.

const keyFor = (characterId: string) => `buffs:${characterId}`;

/** Coerce stored data into ActiveBuff[], tolerating the legacy string[] format. */
function normalize(value: unknown): ActiveBuff[] {
  if (!Array.isArray(value)) return [];
  const result: ActiveBuff[] = [];
  for (const entry of value) {
    if (typeof entry === 'string') result.push({ id: entry });
    else if (entry && typeof entry === 'object' && typeof (entry as ActiveBuff).id === 'string') {
      const e = entry as ActiveBuff;
      result.push(e.weapon ? { id: e.id, weapon: e.weapon } : { id: e.id });
    }
  }
  return result;
}

export async function loadActiveBuffs(characterId: string): Promise<ActiveBuff[]> {
  const key = keyFor(characterId);
  const result = await browser.storage.local.get(key);
  return normalize(result[key]);
}

export async function saveActiveBuffs(characterId: string, buffs: ActiveBuff[]): Promise<void> {
  await browser.storage.local.set({ [keyFor(characterId)]: buffs });
}

/** Toggle a buff on/off by id. `weapon` seeds the chosen weapon when adding. */
export async function toggleBuff(
  characterId: string,
  buffId: string,
  weapon?: string,
): Promise<ActiveBuff[]> {
  const buffs = await loadActiveBuffs(characterId);
  const next = buffs.some((b) => b.id === buffId)
    ? buffs.filter((b) => b.id !== buffId)
    : [...buffs, weapon ? { id: buffId, weapon } : { id: buffId }];
  await saveActiveBuffs(characterId, next);
  return next;
}

/** Set the chosen weapon for an already-active weapon-targeting buff. */
export async function setBuffWeapon(
  characterId: string,
  buffId: string,
  weapon: string,
): Promise<ActiveBuff[]> {
  const buffs = await loadActiveBuffs(characterId);
  const next = buffs.map((b) => (b.id === buffId ? { ...b, weapon } : b));
  await saveActiveBuffs(characterId, next);
  return next;
}

export async function clearBuffs(characterId: string): Promise<void> {
  await saveActiveBuffs(characterId, []);
}
