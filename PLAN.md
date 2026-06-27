# Buff Tracker for D&D Beyond — Zen Browser Extension

## Context

D&D Beyond's character sheet has no good way to track temporary buff spells (Bless, Haste,
Mage Armor, etc.) — you cast them and then manually do the AC/speed math in your head for the
rest of the session. This extension adds a native-feeling buff tracker to the sheet: toggle a
known spell on, and it (a) lists it in an injected, D&D-Beyond-styled panel and (b) overrides
the actual AC / speed numbers shown on the sheet, marked as extension-modified. State is per
character and survives reloads. Personal/local use — no backend, no account, no public listing.

Target: **Zen Browser** (Firefox 151 fork) → a standard **Firefox WebExtension, Manifest V3**.

### Decisions locked with the user
- **Buff scope:** predefined spell library with real mechanics (extensible data model).
- **Integration:** *both* — native-styled overlay panel **and** in-place stat overrides.
- **Durations:** simple on/off toggles (no round/time tracking, no auto-expire).
- **Stack:** TypeScript + bundler.

### Key design principle
Do **not** reimplement D&D Beyond's stat engine from the raw `character-service` API. Read the
**already-rendered** base value from the sheet (what DDB computed) and apply buff deltas on top.
This keeps us correct without modeling armor/class-feature rules. The undocumented API
(`character-service.dndbeyond.com/character/v5/character/{id}`) is left as an optional fallback.
All fragile DOM access (the React sheet uses hashed class names) is isolated to ONE selectors
module, anchored on stable text labels ("Speed", "Armor Class", "Dexterity") rather than classes.

## Tech / tooling

- **WXT** (`wxt.dev`) as the build framework — purpose-built for Firefox WebExtensions + TS +
  content scripts, generates the MV3 manifest, and `wxt dev -b firefox` launches a browser onto
  the page for a live dev loop (can point at the Zen binary). Alternative if WXT is unwanted:
  esbuild + hand-written manifest + `web-ext run`.
- **Vitest** + **jsdom** for unit/DOM tests.
- Node 20+.

## File structure

```
wxt.config.ts                  # manifest (MV3), host perms, content-script match
package.json / tsconfig.json
entrypoints/
  content.ts                   # content-script entry: bootstrap on character pages
src/
  ddb/
    character.ts               # parse character ID from /characters/{id} URL
    selectors.ts               # *** the only place DDB selectors live ***
    stats.ts                   # read base AC/speed/Dex-mod from DOM; write overrides + marker
  buffs/
    types.ts                   # Buff, Modifier, ActiveState types
    library.ts                 # predefined spell definitions (the editable list)
    engine.ts                  # PURE: (base stats, active buff ids) -> derived stats
    store.ts                   # browser.storage.local, keyed by character ID
  ui/
    panel.ts                   # injected overlay/tray: toggle list + active buffs + remove
    panel.css                  # styled with DDB CSS vars to look native
tests/
  engine.test.ts
  stats.test.ts
  store.test.ts
  fixtures/sheet.html          # trimmed character-sheet DOM for stat-finder tests
```

## Data model (`src/buffs/types.ts`, `library.ts`)

A buff is data, so new spells are a few lines. Modifiers target a stat with an op:

```ts
type Stat = 'ac' | 'speed';
type Modifier =
  | { stat: Stat; op: 'add'; value: number }       // +2 AC, +10 ft
  | { stat: Stat; op: 'multiply'; value: number }   // speed x2
  | { stat: Stat; op: 'setBase'; value: 'mageArmor' | number }; // AC = 13 + Dex mod
type Buff = {
  id: string; name: string; concentration: boolean;
  modifiers: Modifier[]; reminder?: string;          // e.g. Bless "+1d4 atk/save"
};
```

Initial library: **Mage Armor** (AC setBase 13+Dex), **Shield of Faith** (+2 AC, conc),
**Haste** (+2 AC, speed ×2, conc), **Longstrider** (+10 ft speed), **Bless** (reminder only,
conc), **Shield** (+5 AC), **Barkskin** (AC setBase 17, conc). Concentration stored as a flag
shown as a badge only — not enforced (per "simple on/off").

## Engine (`src/buffs/engine.ts`) — pure, fully unit-tested

`resolve(base: {ac:number; speed:number; dexMod:number}, buffs: Buff[]) => {ac; speed; acModified; speedModified}`

Deterministic order per stat: apply `setBase` first (highest wins; `mageArmor` → 13+dexMod),
then sum `add`, then apply `multiply`. Mirrors `(base + adds) * mult`. No DOM, no storage.
- AC: Mage Armor 13+Dex(+3)=16; +Shield of Faith ⇒ 18.
- Speed: base 30 +Longstrider=40; +Haste ⇒ 80; Haste alone ⇒ 60.

## DOM layer (`src/ddb/`)

- `character.ts`: `getCharacterId()` from `location.pathname` (`/characters/{id}`).
- `selectors.ts`: label-anchored finders for the AC tile, Speed tile, Dexterity score —
  return the value node to read/overwrite. One small file to fix when DDB changes its DOM.
- `stats.ts`: `readBase()` returns current displayed AC/speed/dexMod; `applyOverride(node, value)`
  writes the new number and adds a class + small badge marking it extension-modified;
  `clearOverride()` restores. Uses a `MutationObserver` so DDB re-renders don't wipe our overrides.

## UI (`src/ui/panel.ts`)

Collapsible tray injected at the top of the sheet, styled with DDB's own CSS custom properties
so it reads as native. Shows: toggle buttons for each library spell, the list of active buffs
with remove (×) and concentration/reminder badges. Toggling calls store → engine → stats.

## Persistence (`src/buffs/store.ts`)

`browser.storage.local`, key `buffs:{characterId}` → `string[]` of active buff ids. On content
load: read store, resolve, apply overrides. No remote writes ever (verified in tests via a
storage mock; no network fetch in the apply path).

## Verification

1. `pnpm test` (Vitest): engine math (AC/speed cases above), stat-finder against
   `fixtures/sheet.html`, store round-trip per-character + no-network assertion.
2. `pnpm dev` → `wxt dev -b firefox` pointed at the Zen binary (or `web-ext run`), open a real
   character sheet: toggle Mage Armor → AC shows 13+Dex with marker; add Shield of Faith → +2;
   toggle Longstrider + Haste → speed math; remove all → restores originals; reload → buffs
   persist; open a different character → independent state.
3. `pnpm build` produces a loadable MV3 zip; load via `about:debugging` in Zen as a temporary
   add-on with no account/backend setup.

## Out of scope (MVP)

Duration/round/concentration enforcement, auto-detection of casts from clicks, effects on other
creatures, class features, multiplayer/DM views, sync across devices, persisting back to DDB,
public AMO distribution. The buff list and selectors are structured so these are additive later.
