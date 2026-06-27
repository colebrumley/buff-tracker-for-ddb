import { describe, it, expect, vi, beforeEach } from 'vitest';

// ---------------------------------------------------------------------------
// In-memory mock for webextension-polyfill's browser.storage.local.
//
// vi.hoisted() ensures `mockStorage` is initialised before vi.mock()'s factory
// runs (vi.mock calls are hoisted above imports by Vitest's transform).
// ---------------------------------------------------------------------------

const mockStorage = vi.hoisted(() => ({} as Record<string, unknown>));

vi.mock('webextension-polyfill', () => ({
  default: {
    storage: {
      local: {
        get: vi.fn(async (key: string) => ({ [key]: mockStorage[key] })),
        set: vi.fn(async (items: Record<string, unknown>) => {
          Object.assign(mockStorage, items);
        }),
        remove: vi.fn(async (key: string) => {
          delete mockStorage[key];
        }),
      },
    },
  },
}));

// Import AFTER mock registration so the module picks up the mock.
import {
  loadActiveBuffs,
  saveActiveBuffs,
  toggleBuff,
  setBuffWeapon,
  clearBuffs,
} from '../src/buffs/store';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const CHAR_A = 'char-001';
const CHAR_B = 'char-002';

function keyFor(id: string) {
  return `buffs:${id}`;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('store', () => {
  beforeEach(() => {
    // Wipe the in-memory store so each test starts with a clean slate.
    for (const key of Object.keys(mockStorage)) {
      delete mockStorage[key];
    }
  });

  it('saveActiveBuffs then loadActiveBuffs round-trips the buff list', async () => {
    const buffs = [{ id: 'mage-armor' }, { id: 'longstrider' }];
    await saveActiveBuffs(CHAR_A, buffs);
    expect(await loadActiveBuffs(CHAR_A)).toEqual(buffs);
  });

  it('loadActiveBuffs returns [] for an unknown character', async () => {
    expect(await loadActiveBuffs('unknown-char')).toEqual([]);
  });

  it('migrates the legacy string[] format to ActiveBuff[]', async () => {
    // Older versions stored a plain array of ids.
    mockStorage[keyFor(CHAR_A)] = ['haste', 'bless'];
    expect(await loadActiveBuffs(CHAR_A)).toEqual([{ id: 'haste' }, { id: 'bless' }]);
  });

  it('toggleBuff adds a buff that was not present', async () => {
    const next = await toggleBuff(CHAR_A, 'haste');
    expect(next).toEqual([{ id: 'haste' }]);
    expect(await loadActiveBuffs(CHAR_A)).toEqual([{ id: 'haste' }]);
  });

  it('toggleBuff seeds a weapon when one is supplied (weapon buffs)', async () => {
    const next = await toggleBuff(CHAR_A, 'magic-weapon', 'Longsword');
    expect(next).toEqual([{ id: 'magic-weapon', weapon: 'Longsword' }]);
  });

  it('toggleBuff removes a buff that was already present', async () => {
    await saveActiveBuffs(CHAR_A, [{ id: 'haste' }, { id: 'bless' }]);
    const next = await toggleBuff(CHAR_A, 'haste');
    expect(next).toEqual([{ id: 'bless' }]);
    expect(await loadActiveBuffs(CHAR_A)).toEqual([{ id: 'bless' }]);
  });

  it('setBuffWeapon updates the chosen weapon for an active buff', async () => {
    await saveActiveBuffs(CHAR_A, [{ id: 'magic-weapon', weapon: 'Dagger' }]);
    const next = await setBuffWeapon(CHAR_A, 'magic-weapon', 'Greataxe');
    expect(next).toEqual([{ id: 'magic-weapon', weapon: 'Greataxe' }]);
  });

  it('two different character ids keep independent lists (key is buffs:{id})', async () => {
    await saveActiveBuffs(CHAR_A, [{ id: 'mage-armor' }]);
    await saveActiveBuffs(CHAR_B, [{ id: 'haste' }, { id: 'longstrider' }]);

    expect(mockStorage[keyFor(CHAR_A)]).toEqual([{ id: 'mage-armor' }]);
    expect(await loadActiveBuffs(CHAR_A)).toEqual([{ id: 'mage-armor' }]);
    expect(await loadActiveBuffs(CHAR_B)).toEqual([{ id: 'haste' }, { id: 'longstrider' }]);
  });

  it('clearBuffs empties the list for the given character only', async () => {
    await saveActiveBuffs(CHAR_A, [{ id: 'mage-armor' }]);
    await saveActiveBuffs(CHAR_B, [{ id: 'haste' }]);
    await clearBuffs(CHAR_A);
    expect(await loadActiveBuffs(CHAR_A)).toEqual([]);
    expect(await loadActiveBuffs(CHAR_B)).toEqual([{ id: 'haste' }]);
  });
});
