# Buff Tracker for D&D Beyond

A Firefox/Zen Browser extension that tracks temporary buffs on your D&D Beyond character sheet
and updates the displayed AC, Speed, saving throws, initiative, and weapon rolls in place.

Toggle a buff on — the numbers on the sheet update immediately, marked ✦ in red. Toggle it off —
they revert. State is saved per character and survives page reloads. Nothing is written back to
D&D Beyond; no backend, no account, no network requests.

## Install

**Option A — permanent install (no config required in Zen)**

In `about:config`, set `xpinstall.signatures.required` to `false`. Then download
`buff-tracker-for-ddb-0.1.0-firefox.xpi` and open it in Firefox or Zen (`File › Open File`, or drag it
into the browser window). Confirm the install prompt. The extension persists across restarts.

**Option B — temporary add-on (requires re-loading after every restart)**

1. Build the extension (see below) or unzip the release into a folder.
2. Open `about:debugging` → **This Firefox** (or **This Zen**) → **Load Temporary Add-on…**
3. Select `manifest.json` from the `dist/firefox-mv2/` folder.

### Building from source

Requires Node 20+.

```sh
npm install
npm run build    # → dist/firefox-mv2/
npm run zip      # → dist/buff-tracker-for-ddb-0.1.0-firefox.zip (rename .zip → .xpi to install)
```

## Usage

1. Open a D&D Beyond character sheet (`dndbeyond.com/characters/…`).
2. The **Buff Tracker** sidebar appears on the right edge. Expand your class section — or use the
   search box to find any buff by name — then click a buff to toggle it on. The button highlights
   and the buff appears in the **Active** list at the top.
3. AC, Speed, saves, or initiative on the sheet update immediately with a ✦ mark.
4. For weapon buffs (e.g. Magic Weapon), pick a weapon from the dropdown on the active-buff row;
   its to-hit and damage update in place.
5. Concentration (C) and reminder badges appear where relevant — no enforcement, just reminders.
6. Click **×** on an active buff to remove it; the stat reverts.
7. Collapse the sidebar with **›**. A small ⚔ tab remains on the edge showing a summary of active
   effects ("+2 AC", "+10 Speed", "+1 Longbow"). Drag it to reposition. Click it to reopen.
8. Active buffs and the sidebar's position are remembered per character across page reloads.

## Limitations

- Buffs are manual toggles — no auto-detection of spells cast or auto-expiry
- Concentration is a reminder badge only; no enforcement if you cast a second concentration spell
- Only AC, Speed, saves, initiative, and weapon rolls are overridden — not attack bonus, spell save
  DC, ability scores, etc.
- State is local to this browser profile; not synced across devices

## License

This project's source code is released under the [MIT License](LICENSE).

## Disclaimer & attribution

This is an unofficial, fan-made tool. It is **not affiliated with, endorsed, sponsored, or
approved by Wizards of the Coast LLC or D&D Beyond.** "Dungeons & Dragons," "D&D," and
"D&D Beyond" are trademarks of Wizards of the Coast; they are used here only to describe what
this extension is compatible with (nominative use).

The extension runs entirely in your browser. It reads and rewrites values on character-sheet
pages you already have access to, and never copies game text, scrapes data, or sends anything to
any server. Buff entries contain only game **mechanics** (numbers and short paraphrased
reminders), not rulebook text.

Some game mechanics referenced here derive from the **System Reference Document 5.1 ("SRD 5.1")**
by Wizards of the Coast LLC, available at
<https://dnd.wizards.com/resources/systems-reference-document>. The SRD 5.1 is licensed under the
[Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/legalcode).
