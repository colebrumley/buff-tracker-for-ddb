import type { Buff } from '../types';

// Martial class features — Barbarian, Fighter, Monk, Rogue.
// IDs already in existing-ids.txt are omitted (rage, reckless-attack, fast-movement,
// bear-totem-rage, action-surge, second-wind, precision-attack, evasive-footwork, parry,
// patient-defense, step-of-the-wind, empty-body, agile-parry, sharpen-the-blade-*,
// uncanny-dodge, steady-aim, fighting-spirit, unarmored-movement-*, battle-master-maneuver).
export const MARTIAL: Buff[] = [
  // ── BARBARIAN: CORE ─────────────────────────────────────────────────────────
  {
    id: 'barb-unarmored-defense',
    name: 'Unarmored Defense (Barbarian)',
    classes: ['Barbarian'],
    concentration: false,
    modifiers: [],
    reminder: 'AC = 10 + DEX mod + CON mod while not wearing armor',
  },
  {
    id: 'barb-feral-instinct',
    name: 'Feral Instinct',
    classes: ['Barbarian'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on initiative; can act normally on surprise round if already raging',
  },
  {
    id: 'barb-indomitable-might',
    name: 'Indomitable Might',
    classes: ['Barbarian'],
    concentration: false,
    modifiers: [],
    reminder: 'STR check result cannot be lower than your STR score (not modifier)',
  },

  // ── BARBARIAN: BERSERKER ────────────────────────────────────────────────────
  {
    id: 'barb-frenzy',
    name: 'Frenzy',
    classes: ['Barbarian: Berserker'],
    concentration: false,
    modifiers: [],
    reminder: 'While Frenzied raging: bonus action melee weapon attack each turn; one exhaustion level when rage ends',
  },
  {
    id: 'barb-mindless-rage',
    name: 'Mindless Rage',
    classes: ['Barbarian: Berserker'],
    concentration: false,
    modifiers: [],
    reminder: 'While raging: immune to charmed and frightened conditions',
  },
  {
    id: 'barb-retaliation',
    name: 'Retaliation',
    classes: ['Barbarian: Berserker'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction: melee weapon attack vs. creature within 5 ft that just dealt damage to you',
  },

  // ── BARBARIAN: TOTEM WARRIOR ────────────────────────────────────────────────
  {
    id: 'barb-totem-eagle',
    name: 'Totem Spirit: Eagle',
    classes: ['Barbarian: Totem Warrior'],
    concentration: false,
    modifiers: [],
    reminder: 'While raging: opportunity attacks against you have disadvantage; Dash as bonus action',
  },
  {
    id: 'barb-aspect-bear',
    name: 'Aspect of the Beast: Bear',
    classes: ['Barbarian: Totem Warrior'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on STR checks (not saves); carrying capacity doubles. Always active.',
  },
  {
    id: 'barb-attunement-eagle',
    name: 'Totemic Attunement: Eagle',
    classes: ['Barbarian: Totem Warrior'],
    concentration: false,
    modifiers: [],
    reminder: 'While raging: fly speed equals current walking speed',
  },

  // ── BARBARIAN: BATTLERAGER ──────────────────────────────────────────────────
  {
    id: 'barb-reckless-abandon',
    name: 'Reckless Abandon',
    classes: ['Barbarian: Battlerager'],
    concentration: false,
    modifiers: [],
    reminder: 'When using Reckless Attack while raging: gain temp HP = CON modifier (can accumulate each use)',
  },

  // ── BARBARIAN: ANCESTRAL GUARDIAN ──────────────────────────────────────────
  {
    id: 'barb-spirit-shield',
    name: 'Spirit Shield',
    classes: ['Barbarian: Ancestral Guardian'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction: reduce damage to a creature within 30 ft by 2d6 (L6–9) / 3d6 (L10–13) / 4d6 (L14+)',
  },

  // ── BARBARIAN: STORM HERALD ─────────────────────────────────────────────────
  {
    id: 'barb-storm-tundra',
    name: 'Storm Aura: Tundra',
    classes: ['Barbarian: Storm Herald'],
    concentration: false,
    modifiers: [],
    reminder: 'While raging: bonus action to grant temp HP = rage damage bonus to any creatures within 10 ft',
  },
  {
    id: 'barb-storm-soul-desert',
    name: 'Storm Soul: Desert',
    classes: ['Barbarian: Storm Herald'],
    concentration: false,
    modifiers: [],
    reminder: 'Permanent resistance to fire damage',
  },
  {
    id: 'barb-storm-soul-sea',
    name: 'Storm Soul: Sea',
    classes: ['Barbarian: Storm Herald'],
    concentration: false,
    modifiers: [],
    reminder: 'Permanent resistance to lightning damage; swim speed equals walking speed',
  },
  {
    id: 'barb-storm-soul-tundra',
    name: 'Storm Soul: Tundra',
    classes: ['Barbarian: Storm Herald'],
    concentration: false,
    modifiers: [],
    reminder: 'Permanent resistance to cold damage',
  },

  // ── BARBARIAN: ZEALOT ───────────────────────────────────────────────────────
  {
    id: 'barb-divine-fury',
    name: 'Divine Fury',
    classes: ['Barbarian: Zealot'],
    concentration: false,
    modifiers: [],
    reminder: 'While raging: first hit each turn deals extra 1d6 + half barbarian level (round down) radiant or necrotic',
  },
  {
    id: 'barb-fanatical-focus',
    name: 'Fanatical Focus',
    classes: ['Barbarian: Zealot'],
    concentration: false,
    modifiers: [],
    reminder: 'Once per rage: reroll a failed saving throw and use the new result',
  },
  {
    id: 'barb-zealous-presence',
    name: 'Zealous Presence',
    classes: ['Barbarian: Zealot'],
    concentration: false,
    modifiers: [],
    reminder: 'Once per long rest: up to 10 creatures gain advantage on all attacks and saving throws for 1 round',
  },

  // ── BARBARIAN: BEAST ────────────────────────────────────────────────────────
  {
    id: 'barb-bestial-soul-jump',
    name: 'Bestial Soul: Jump',
    classes: ['Barbarian: Beast'],
    concentration: false,
    modifiers: [],
    reminder: 'Jump distance doubles (in any direction) while not wearing armor. Passive.',
  },
  {
    id: 'barb-call-the-hunt',
    name: 'Call the Hunt',
    classes: ['Barbarian: Beast'],
    concentration: false,
    modifiers: [],
    reminder: 'While raging: gain 5 temp HP per participating creature (up to CON mod creatures); each gains +1d6 on their first STR-based hit per turn',
  },

  // ── BARBARIAN: GIANT ────────────────────────────────────────────────────────
  {
    id: 'barb-giants-havoc',
    name: "Giant's Havoc",
    classes: ['Barbarian: Giant'],
    concentration: false,
    modifiers: [],
    reminder: 'While raging: melee attack reach increases by 5 ft',
  },
  {
    id: 'barb-elemental-cleaver',
    name: 'Elemental Cleaver',
    classes: ['Barbarian: Giant'],
    concentration: false,
    modifiers: [],
    reminder: 'While raging: weapon deals extra 1d6 elemental damage (choose type when rage starts)',
  },
  {
    id: 'barb-demiurgic-colossus',
    name: 'Demiurgic Colossus',
    classes: ['Barbarian: Giant'],
    concentration: false,
    modifiers: [],
    reminder: 'While raging: reach +10 ft total (replaces Giant\'s Havoc); elemental damage increases to 1d8',
  },

  // ── FIGHTER: FIGHTING STYLES ────────────────────────────────────────────────
  {
    id: 'fs-defense',
    name: 'Fighting Style: Defense',
    classes: ['Fighter', 'Paladin', 'Ranger'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'add', value: 1 }],
    reminder: 'Only while wearing armor',
  },
  {
    id: 'fs-archery',
    name: 'Fighting Style: Archery',
    classes: ['Fighter', 'Ranger'],
    concentration: false,
    modifiers: [],
    weapon: { attack: 2, damage: 0 },
    reminder: 'Ranged weapons only',
  },
  {
    id: 'fs-dueling',
    name: 'Fighting Style: Dueling',
    classes: ['Fighter', 'Paladin', 'Ranger'],
    concentration: false,
    modifiers: [],
    weapon: { attack: 0, damage: 2 },
    reminder: 'Melee weapon held in one hand with no other weapons',
  },
  {
    id: 'fs-gwf',
    name: 'Fighting Style: Great Weapon Fighting',
    classes: ['Fighter', 'Paladin'],
    concentration: false,
    modifiers: [],
    reminder: 'Reroll 1s and 2s on weapon damage dice (must keep new roll); two-handed or versatile weapons',
  },
  {
    id: 'fs-twf',
    name: 'Fighting Style: Two-Weapon Fighting',
    classes: ['Fighter', 'Ranger'],
    concentration: false,
    modifiers: [],
    reminder: 'Add ability modifier to off-hand attack damage roll (D&D Beyond may apply automatically)',
  },
  {
    id: 'fs-thrown',
    name: 'Fighting Style: Thrown Weapon Fighting',
    classes: ['Fighter'],
    concentration: false,
    modifiers: [],
    weapon: { attack: 0, damage: 2 },
    reminder: 'Thrown weapons only',
  },
  {
    id: 'fs-unarmed',
    name: 'Fighting Style: Unarmed Fighting',
    classes: ['Fighter'],
    concentration: false,
    modifiers: [],
    reminder: 'Unarmed strikes: 1d6 bludgeoning (1d8 if other hand free); grappled creature takes 1d4 at start of your turn',
  },
  {
    id: 'fs-blind',
    name: 'Fighting Style: Blind Fighting',
    classes: ['Fighter', 'Paladin', 'Ranger'],
    concentration: false,
    modifiers: [],
    reminder: 'Blindsight 10 ft while not blinded',
  },
  {
    id: 'fs-interception',
    name: 'Fighting Style: Interception',
    classes: ['Fighter', 'Paladin'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction: reduce damage to an adjacent ally by 1d10 + proficiency bonus',
  },
  {
    id: 'fs-superior-technique',
    name: 'Fighting Style: Superior Technique',
    classes: ['Fighter'],
    concentration: false,
    modifiers: [],
    reminder: 'Gain 1 Battle Master maneuver + 1 superiority die (d6)',
  },

  // ── FIGHTER: CORE ───────────────────────────────────────────────────────────
  {
    id: 'fighter-indomitable',
    name: 'Indomitable',
    classes: ['Fighter'],
    concentration: false,
    modifiers: [],
    reminder: 'Reroll a failed saving throw (must use new roll); uses: 1 (L9–12) / 2 (L13–16) / 3 (L17+)',
  },

  // ── FIGHTER: CHAMPION ───────────────────────────────────────────────────────
  {
    id: 'champion-improved-crit',
    name: 'Improved Critical',
    classes: ['Fighter: Champion'],
    concentration: false,
    modifiers: [],
    reminder: 'Weapon attacks crit on 19–20 (L3); expands to 18–20 at L15 (Superior Critical)',
  },
  {
    id: 'champion-remarkable-athlete',
    name: 'Remarkable Athlete',
    classes: ['Fighter: Champion'],
    concentration: false,
    modifiers: [],
    reminder: 'Add half proficiency (round up) to non-proficient STR/DEX/CON checks; running long jump += STR modifier in feet',
  },

  // ── FIGHTER: BATTLE MASTER (new maneuvers only) ─────────────────────────────
  {
    id: 'bm-feinting-attack',
    name: 'Feinting Attack',
    classes: ['Fighter: Battle Master'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action: advantage on next attack vs. creature within 5 ft + add superiority die to damage on hit',
  },
  {
    id: 'bm-rally',
    name: 'Rally',
    classes: ['Fighter: Battle Master'],
    concentration: false,
    modifiers: [],
    reminder: 'Ally gains temp HP = superiority die roll + CHA modifier',
  },
  {
    id: 'bm-commanders-strike',
    name: "Commander's Strike",
    classes: ['Fighter: Battle Master'],
    concentration: false,
    modifiers: [],
    reminder: 'Forgo one attack; ally uses reaction to make a weapon attack and adds superiority die to its damage',
  },

  // ── FIGHTER: RUNE KNIGHT ────────────────────────────────────────────────────
  {
    id: 'rune-giants-might',
    name: "Giant's Might",
    classes: ['Fighter: Rune Knight'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action: become Large for 1 min; advantage on STR checks & saves; extra force damage on one hit per turn: 1d6 (L3–9) / 1d8 (L10–17) / 1d10 (L18+). Once per short rest.',
  },
  {
    id: 'rune-frost',
    name: 'Frost Rune',
    classes: ['Fighter: Rune Knight'],
    concentration: false,
    modifiers: [],
    reminder: 'Invoke (bonus action): +2 to STR & CON checks and saves for 10 min. Once per short rest (twice at L15).',
  },
  {
    id: 'rune-hill',
    name: 'Hill Rune',
    classes: ['Fighter: Rune Knight'],
    concentration: false,
    modifiers: [],
    reminder: 'Invoke (bonus action): resistance to bludgeoning, piercing, and slashing damage for 1 min. Once per short rest.',
  },
  {
    id: 'rune-storm',
    name: 'Storm Rune',
    classes: ['Fighter: Rune Knight'],
    concentration: false,
    modifiers: [],
    reminder: 'Invoke (bonus action): cannot be surprised + advantage on INT checks for 1 min; reaction to give any creature advantage or disadvantage on a d20 roll. Once per short rest.',
  },
  {
    id: 'rune-runic-shield',
    name: 'Runic Shield',
    classes: ['Fighter: Rune Knight'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction: force attacker to reroll attack against a creature you can see (must use new roll). Once per short rest.',
  },
  {
    id: 'rune-great-stature',
    name: 'Great Stature',
    classes: ['Fighter: Rune Knight'],
    concentration: false,
    modifiers: [],
    reminder: "While in Giant's Might: all attacks deal extra 1d4 damage in addition to the Giant's Might die",
  },

  // ── FIGHTER: SAMURAI ────────────────────────────────────────────────────────
  {
    id: 'samurai-elegant-courtier',
    name: 'Elegant Courtier',
    classes: ['Fighter: Samurai'],
    concentration: false,
    modifiers: [],
    reminder: 'Proficiency in WIS saving throws (if already proficient, double proficiency applies to Persuasion checks)',
  },

  // ── FIGHTER: ECHO KNIGHT ────────────────────────────────────────────────────
  {
    id: 'echo-reclaim-potential',
    name: 'Reclaim Potential',
    classes: ['Fighter: Echo Knight'],
    concentration: false,
    modifiers: [],
    reminder: 'When your echo is destroyed: gain 2d6 + CON modifier temp HP',
  },

  // ── FIGHTER: CAVALIER ───────────────────────────────────────────────────────
  {
    id: 'cavalier-born-to-saddle',
    name: 'Born to the Saddle',
    classes: ['Fighter: Cavalier'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on saves to avoid falling from a mount; mounting/dismounting costs only 5 ft of movement',
  },

  // ── MONK: CORE ──────────────────────────────────────────────────────────────
  {
    id: 'monk-unarmored-defense',
    name: 'Unarmored Defense (Monk)',
    classes: ['Monk'],
    concentration: false,
    modifiers: [],
    reminder: 'AC = 10 + DEX mod + WIS mod while not wearing armor or wielding a shield',
  },
  {
    id: 'monk-martial-arts',
    name: 'Martial Arts',
    classes: ['Monk'],
    concentration: false,
    modifiers: [],
    reminder: 'Use DEX for monk/unarmed attacks; unarmed die: d4 (L1–4) / d6 (L5–10) / d8 (L11–16) / d10 (L17–20); bonus action unarmed strike after Attack action',
  },
  {
    id: 'monk-ki-empowered',
    name: 'Ki-Empowered Strikes',
    classes: ['Monk'],
    concentration: false,
    modifiers: [],
    reminder: 'Unarmed strikes count as magical for overcoming resistance and immunity',
  },
  {
    id: 'monk-rogue-evasion',
    name: 'Evasion',
    classes: ['Monk', 'Rogue'],
    concentration: false,
    modifiers: [],
    reminder: 'DEX save for half damage: success = 0 damage; failure = half damage',
  },
  {
    id: 'monk-diamond-soul',
    name: 'Diamond Soul',
    classes: ['Monk'],
    concentration: false,
    modifiers: [],
    reminder: 'Proficiency in all saving throws; spend 1 ki to reroll any failed save',
  },

  // ── MONK: OPEN HAND ─────────────────────────────────────────────────────────
  {
    id: 'monk-wholeness-of-body',
    name: 'Wholeness of Body',
    classes: ['Monk: Open Hand'],
    concentration: false,
    modifiers: [],
    reminder: 'Action: regain HP equal to 3 × monk level. Once per long rest.',
  },

  // ── MONK: SHADOW ────────────────────────────────────────────────────────────
  {
    id: 'monk-shadow-step',
    name: 'Shadow Step',
    classes: ['Monk: Shadow'],
    concentration: false,
    modifiers: [],
    reminder: 'Teleport up to 60 ft between dim light or darkness; advantage on first melee attack before end of turn',
  },

  // ── MONK: KENSEI ────────────────────────────────────────────────────────────
  {
    id: 'monk-kenseis-shot',
    name: "Kensei's Shot",
    classes: ['Monk: Kensei'],
    concentration: false,
    modifiers: [],
    reminder: 'Spend 1 ki as bonus action: +1d4 damage on ranged kensei weapon attacks until end of turn',
  },
  {
    id: 'monk-unerring-accuracy',
    name: 'Unerring Accuracy',
    classes: ['Monk: Kensei'],
    concentration: false,
    modifiers: [],
    reminder: 'Once per turn: reroll a missed attack roll with a monk weapon',
  },

  // ── MONK: ASTRAL SELF ───────────────────────────────────────────────────────
  {
    id: 'monk-astral-arms',
    name: 'Arms of the Astral Self',
    classes: ['Monk: Astral Self'],
    concentration: false,
    modifiers: [],
    reminder: 'Spend 2 ki: 10 min — unarmed strikes use WIS (if higher than STR/DEX) for attack & damage; +1d10 force per hit; reach 10 ft',
  },
  {
    id: 'monk-astral-visage',
    name: 'Visage of the Astral Self',
    classes: ['Monk: Astral Self'],
    concentration: false,
    modifiers: [],
    reminder: 'While Arms active — spend 1 ki: 10 min — advantage on WIS & CHA checks; advantage on saves vs. frightened',
  },
  {
    id: 'monk-astral-body',
    name: 'Body of the Astral Self',
    classes: ['Monk: Astral Self'],
    concentration: false,
    modifiers: [],
    reminder: 'While Arms + Visage active — reaction when hit: reduce damage by 1d10 + WIS modifier',
  },
  {
    id: 'monk-awakened-astral',
    name: 'Awakened Astral Self',
    classes: ['Monk: Astral Self'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'add', value: 2 }],
    reminder: 'While fully manifested (Arms + Visage + Body): +2 AC; advantage on attacks',
  },

  // ── MONK: LONG DEATH ────────────────────────────────────────────────────────
  {
    id: 'monk-touch-of-death',
    name: 'Touch of Death',
    classes: ['Monk: Long Death'],
    concentration: false,
    modifiers: [],
    reminder: 'When you reduce a creature to 0 HP with a melee attack: gain temp HP = monk level',
  },

  // ── MONK: DRUNKEN MASTER ────────────────────────────────────────────────────
  {
    id: 'monk-drunken-technique',
    name: 'Drunken Technique',
    classes: ['Monk: Drunken Master'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 10 }],
    reminder: 'When using Flurry of Blows: Disengage for free + speed +10 ft until end of turn',
  },

  // ── ROGUE: CORE ─────────────────────────────────────────────────────────────
  {
    id: 'rogue-sneak-attack',
    name: 'Sneak Attack',
    classes: ['Rogue'],
    concentration: false,
    modifiers: [],
    reminder: 'Extra damage on qualifying finesse/ranged attack (ally adjacent or no disadvantage): 1d6 at L1, +1d6 per 2 levels (10d6 at L19). Once per turn.',
  },
  {
    id: 'rogue-cunning-action',
    name: 'Cunning Action',
    classes: ['Rogue'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action: Dash, Disengage, or Hide',
  },
  {
    id: 'rogue-reliable-talent',
    name: 'Reliable Talent',
    classes: ['Rogue'],
    concentration: false,
    modifiers: [],
    reminder: 'Proficient skill/tool checks treat any d20 roll of 9 or less as a 10',
  },
  {
    id: 'rogue-slippery-mind',
    name: 'Slippery Mind',
    classes: ['Rogue'],
    concentration: false,
    modifiers: [],
    reminder: 'Proficiency in WIS saving throws',
  },
  {
    id: 'rogue-elusive',
    name: 'Elusive',
    classes: ['Rogue'],
    concentration: false,
    modifiers: [],
    reminder: 'No attack roll has advantage against you while not incapacitated',
  },
  {
    id: 'rogue-stroke-of-luck',
    name: 'Stroke of Luck',
    classes: ['Rogue'],
    concentration: false,
    modifiers: [],
    reminder: 'Once per short rest: turn a missed attack into a hit, or a failed ability check into a success',
  },

  // ── ROGUE: THIEF ────────────────────────────────────────────────────────────
  {
    id: 'rogue-thief-second-story',
    name: 'Second-Story Work',
    classes: ['Rogue: Thief'],
    concentration: false,
    modifiers: [],
    reminder: 'Climb speed equals walking speed (no extra movement cost); running jump distance += DEX modifier in feet',
  },
  {
    id: 'rogue-supreme-sneak',
    name: 'Supreme Sneak',
    classes: ['Rogue: Thief'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on DEX (Stealth) checks when moving at half speed or less this turn',
  },

  // ── ROGUE: ASSASSIN ─────────────────────────────────────────────────────────
  {
    id: 'rogue-assassinate',
    name: 'Assassinate',
    classes: ['Rogue: Assassin'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on attacks vs. surprised creatures; any hit against a surprised creature is an automatic critical hit',
  },
  {
    id: 'rogue-death-strike',
    name: 'Death Strike',
    classes: ['Rogue: Assassin'],
    concentration: false,
    modifiers: [],
    reminder: 'First hit vs. surprised creature: CON save (DC 8 + DEX mod + prof bonus) or take double damage',
  },

  // ── ROGUE: SWASHBUCKLER ─────────────────────────────────────────────────────
  {
    id: 'rogue-rakish-audacity',
    name: 'Rakish Audacity',
    classes: ['Rogue: Swashbuckler'],
    concentration: false,
    modifiers: [{ stat: 'initiative', op: 'add', value: 'cha' }],
    reminder: 'Sneak Attack applies if you are the only creature within 5 ft of the target (no adjacent ally required)',
  },
  {
    id: 'rogue-elegant-maneuver',
    name: 'Elegant Maneuver',
    classes: ['Rogue: Swashbuckler'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action: advantage on next DEX (Acrobatics) or STR (Athletics) check this turn',
  },
  {
    id: 'rogue-master-duelist',
    name: 'Master Duelist',
    classes: ['Rogue: Swashbuckler'],
    concentration: false,
    modifiers: [],
    reminder: 'Once per short rest: reroll a missed attack roll with advantage',
  },

  // ── ROGUE: SCOUT ────────────────────────────────────────────────────────────
  {
    id: 'rogue-superior-mobility',
    name: 'Superior Mobility',
    classes: ['Rogue: Scout'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 10 }],
  },
  {
    id: 'rogue-ambush-master',
    name: 'Ambush Master',
    classes: ['Rogue: Scout'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on initiative; first creature you attack each combat: allies have advantage on attacks against it until your next turn',
  },

  // ── ROGUE: INQUISITIVE ──────────────────────────────────────────────────────
  {
    id: 'rogue-ear-for-deceit',
    name: 'Ear for Deceit',
    classes: ['Rogue: Inquisitive'],
    concentration: false,
    modifiers: [],
    reminder: 'WIS (Insight) checks have a minimum result of 8 (before adds)',
  },
  {
    id: 'rogue-steady-eye',
    name: 'Steady Eye',
    classes: ['Rogue: Inquisitive'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on WIS (Perception) and INT (Investigation) checks if you have not moved this turn',
  },
  {
    id: 'rogue-eye-for-weakness',
    name: 'Eye for Weakness',
    classes: ['Rogue: Inquisitive'],
    concentration: false,
    modifiers: [],
    reminder: 'While Insightful Fighting is active: Sneak Attack deals extra 3d6 damage',
  },

  // ── ROGUE: PHANTOM ──────────────────────────────────────────────────────────
  {
    id: 'rogue-ghost-walk',
    name: 'Ghost Walk',
    classes: ['Rogue: Phantom'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action: ghostly form for 10 min — fly 10 ft (hover); pass through objects and creatures; resistance to bludgeoning, piercing, slashing',
  },

  // ── ROGUE: SOULKNIFE ────────────────────────────────────────────────────────
  {
    id: 'rogue-psi-bolstered',
    name: 'Psi-Bolstered Knack',
    classes: ['Rogue: Soulknife'],
    concentration: false,
    modifiers: [],
    reminder: 'When failing a proficient ability check: spend psionic die (d6→d8→d10→d12 at L5/11/17) as reaction to potentially turn failure into success',
  },
];
