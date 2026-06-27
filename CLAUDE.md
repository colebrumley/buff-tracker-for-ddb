# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Firefox/Zen Browser WebExtension (Manifest V2, built with WXT) that injects a "Buff Tracker"
sidebar into D&D Beyond character sheets and rewrites the displayed AC, Speed, saving-throw,
initiative, and weapon roll values **in place** to reflect active buffs. Everything is local —
no backend, no network calls beyond the page itself, no write-back to D&D Beyond.

## Commands

```sh
npm run dev          # wxt -b firefox — launches a managed Firefox with live reload
npm run build        # wxt build -b firefox — outputs dist/firefox-mv2/
npm test             # vitest run (jsdom env)
npm run test:watch   # vitest watch
npm run compile      # tsc --noEmit — type-check only
npx vitest run tests/engine.test.ts            # single test file
npx vitest run -t "Haste"                       # single test by name
```

Load the build: `about:debugging` → This Firefox → Load Temporary Add-on → pick
`dist/firefox-mv2/manifest.json`. To run dev against Zen, set
`WXT_FIREFOX_BINARY="/Applications/Zen Browser.app/Contents/MacOS/zen"`.

TypeScript is strict with `noUncheckedIndexedAccess`. `npm install` runs `wxt prepare`
(postinstall) to generate `.wxt/` type stubs — needed before `compile` works.

## Architecture

Data flows in one direction every refresh:

```
storage (ActiveBuff[]) → library (Buff[]) → engine.resolve() → DerivedStats → ddb/stats writes DOM
```

The **content script** (`entrypoints/content.ts`) is the only stateful orchestrator. Its
`Controller` class waits for the sheet to render, reads base stats once, then on every toggle
recomputes derived stats and writes them to the page. Key invariant: a `MutationObserver`
re-applies overrides when D&D Beyond's React sheet re-renders and wipes them — and the observer
is **disconnected around our own DOM writes** to avoid an infinite loop.

Layers, by directory:

- **`src/buffs/`** — the pure, DOM-free core (fully unit-tested):
  - `types.ts` — the data model. A `Buff` is plain data; a `Modifier` is one of three ops on a
    `Stat` (`ac`/`speed`/`save`/`initiative`): `setBase`, `add`, `multiply`. Modifier values may
    be ability tokens (`'cha'`) resolved at runtime, or the special `'mageArmor'` token.
  - `engine.ts` — `resolve(base, buffs)`. Per stat the order is deterministic and matters:
    **setBase (highest wins) → add (summed) → multiply (product, last)**, mirroring
    `(base + bonuses) × mult`, e.g. `(30 + 10 Longstrider) × 2 Haste = 80`. `save`/`initiative`
    resolve as deltas off base 0. Never weaken this ordering without updating `engine.test.ts`.
  - `library.ts` — `CORE_BUFFS` plus the catalog, de-duped by id into `BUFF_LIBRARY`. Also owns
    `buffsByClass()` / `parseClassLabel()`, which group buffs by **base class** with
    subclass/infusion/invocation entries nested as sub-groups (see "Class labels" below).
  - `catalog/` — bulk buff data split by source (arcane/divine/primal/occult/martial/artificer),
    aggregated in `catalog/index.ts`. This is where most buffs live.
  - `store.ts` — per-character persistence in `browser.storage.local` under key
    `buffs:<characterId>`. Tolerates the legacy `string[]` format via `normalize()`.

- **`src/ddb/`** — everything that touches the live D&D Beyond DOM:
  - `selectors.ts` — **the ONLY place DOM selectors live.** Each entry is an ordered list; first
    match wins. If D&D Beyond changes its markup, fix it here and nowhere else.
  - `stats.ts` — reads displayed stats (the rendered number is the source of truth; we never
    re-derive from raw data) and writes overrides into the specific descendant **text node** to
    preserve DDB's nested span styling. Marks changes with class `ddbbt-modified` and stashes the
    pre-override value in `data-ddbbt-original`. All writes are idempotent and restorable.
  - `weapons.ts` — applies per-weapon attack/damage bonuses to weapon rows.
  - `character.ts` — extracts the character id from the URL.

- **`src/ui/`** — `panel.ts` (the injected sidebar, vanilla DOM, callback-driven via
  `PanelCallbacks`) and `panel.css`. The panel is `position: fixed` and mounted on `<body>`.

## Adding a buff

Append a `Buff` object to the right file in `src/buffs/catalog/` (by source), or `CORE_BUFFS`
in `library.ts` for the common staples. Mechanics only — **do not copy spell description text**;
use the `reminder` field for a short paraphrase. Reminder-only buffs have `modifiers: []`. For
weapon buffs add a `weapon: { attack, damage }`.

### Class labels

A buff's `classes` strings drive sidebar grouping via `parseClassLabel`:
- `"Ranger: Gloom Stalker"` → base `Ranger`, sub-group `Gloom Stalker`
- `"Artificer Infusion"` / `"Warlock Invocation"` → base + `Infusion`/`Invocation` sub-group
- plain `"Wizard"` → top-level under that class

A buff listing multiple classes appears under each.

## Testing notes

Tests run in jsdom and exercise the pure core (`engine`, `library`, `store`) plus DOM modules
(`stats`, `weapons`, `panel`) against HTML fixtures in `tests/fixtures/`. When changing DOM
read/write logic, update or add a fixture rather than mocking selectors.
