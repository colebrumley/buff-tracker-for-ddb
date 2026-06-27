import type { Buff } from '../types';

// occult buffs. Owned by the occult implementer. Append entries here.
export const OCCULT: Buff[] = [
  // ── Bard Spells ──────────────────────────────────────────────────────────

  {
    id: 'faerie-fire',
    name: 'Faerie Fire',
    classes: ['Bard'],
    concentration: true,
    modifiers: [],
    reminder: 'Creatures that fail DEX save are outlined; cannot be invisible; attack rolls against them have advantage',
  },
  {
    id: 'silvery-barbs',
    name: 'Silvery Barbs',
    classes: ['Bard'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction: force one success (attack/check/save) to reroll using lower result; grant one creature within 60 ft advantage on its next attack roll, ability check, or saving throw (must be used within 1 round)',
  },
  {
    id: 'skill-empowerment',
    name: 'Skill Empowerment',
    classes: ['Bard'],
    concentration: true,
    modifiers: [],
    reminder: 'Target gains expertise (double proficiency bonus) in one skill they are already proficient in',
  },
  {
    id: 'true-seeing',
    name: 'True Seeing',
    classes: ['Bard'],
    concentration: false,
    modifiers: [],
    reminder: 'Truesight 120 ft: see invisible, see through illusions, perceive original forms of shapechangers/polymorphed creatures, see into Ethereal Plane within 60 ft',
  },

  // ── Bard Class Features ───────────────────────────────────────────────────

  {
    id: 'countercharm',
    name: 'Countercharm',
    classes: ['Bard'],
    concentration: false,
    modifiers: [],
    reminder: 'While performing: you and friendly creatures within 30 ft have advantage on saves vs. being charmed or frightened; repeat action each turn to sustain',
  },

  // ── Bard Subclass Features ────────────────────────────────────────────────

  {
    id: 'fighting-style-defense-bard',
    name: 'Fighting Style: Defense (Bard)',
    classes: ['Bard: Swords'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'add', value: 1 }],
    reminder: 'Only while wearing armor',
  },
  {
    id: 'fighting-style-dueling-bard',
    name: 'Fighting Style: Dueling (Bard)',
    classes: ['Bard: Swords'],
    concentration: false,
    modifiers: [],
    weapon: { attack: 0, damage: 2 },
    reminder: 'Melee weapon in one hand only; no other weapons held',
  },
  {
    id: 'blade-flourish-speed',
    name: 'Blade Flourish: Speed',
    classes: ['Bard: Swords'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 10 }],
    reminder: 'Walking speed +10 ft only on turns when you take the Attack action',
  },
  {
    id: 'mantle-of-inspiration',
    name: 'Mantle of Inspiration',
    classes: ['Bard: Glamour'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action: expend BI use; up to CHA-mod willing creatures within 60 ft each gain temp HP = BI die roll + CHA mod and can immediately move up to their speed without provoking opportunity attacks',
  },
  {
    id: 'unbreakable-majesty',
    name: 'Unbreakable Majesty',
    classes: ['Bard: Glamour'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action: assume otherworldly appearance for 1 minute; any creature that tries to attack you must first succeed on a CHA save (DC = spell save DC) or choose a different target; immune for 24 hr on success',
  },
  {
    id: 'psychic-blades',
    name: 'Psychic Blades',
    classes: ['Bard: Whispers'],
    concentration: false,
    modifiers: [],
    reminder: 'On weapon hit: expend one BI die to deal extra psychic damage equal to the die result (d6/d8/d10/d12 at levels 1/5/10/15)',
  },
  {
    id: 'infectious-inspiration',
    name: 'Infectious Inspiration',
    classes: ['Bard: Eloquence'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction when a creature succeeds using your BI die: grant a free d6 BI die to another creature within 60 ft that can hear you (no use expended)',
  },
  {
    id: 'note-of-potential',
    name: 'Note of Potential',
    classes: ['Bard: Creation'],
    concentration: false,
    modifiers: [],
    reminder: 'When a creature uses your BI die — attack roll: also add die to weapon damage; ability check: also add die and gain advantage; saving throw: gain temp HP = 2× die result + CHA mod',
  },
  {
    id: 'peerless-skill',
    name: 'Peerless Skill',
    classes: ['Bard: Lore'],
    concentration: false,
    modifiers: [],
    reminder: 'When you make an ability check, expend one BI use to add the die result (before or after rolling)',
  },

  // ── Warlock Spells ────────────────────────────────────────────────────────

  {
    id: 'intellect-fortress',
    name: 'Intellect Fortress',
    classes: ['Warlock'],
    concentration: true,
    modifiers: [],
    reminder: 'Target has resistance to psychic damage; advantage on INT, WIS, and CHA saving throws; upcast: +1 creature per slot above 3rd',
  },
  {
    id: 'shadow-of-moil',
    name: 'Shadow of Moil',
    classes: ['Warlock'],
    concentration: true,
    modifiers: [],
    reminder: 'Resistance to radiant damage; 20-ft radius heavily obscured; creatures ending turn within 10 ft of the shadow take 2d8 necrotic',
  },

  // ── Warlock Invocations ───────────────────────────────────────────────────

  {
    id: 'armor-of-shadows',
    name: 'Armor of Shadows',
    classes: ['Warlock Invocation'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'setBase', value: 'mageArmor' }],
    reminder: 'Cast Mage Armor on yourself at will; AC = 13 + DEX modifier (no armor required)',
  },
  {
    id: 'eldritch-mind',
    name: 'Eldritch Mind',
    classes: ['Warlock Invocation'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on CON saving throws made to maintain concentration on a spell',
  },
  {
    id: 'fiendish-vigor',
    name: 'Fiendish Vigor',
    classes: ['Warlock Invocation'],
    concentration: false,
    modifiers: [],
    reminder: 'Cast False Life on yourself at will (no slot, no materials): gain 1d4 + 4 temporary HP',
  },
  {
    id: 'gift-of-the-depths',
    name: 'Gift of the Depths',
    classes: ['Warlock Invocation'],
    concentration: false,
    modifiers: [],
    reminder: '40-ft swim speed; breathe underwater; can cast Water Breathing once per long rest without a spell slot',
  },
  {
    id: 'improved-pact-weapon',
    name: 'Improved Pact Weapon',
    classes: ['Warlock Invocation'],
    concentration: false,
    modifiers: [],
    weapon: { attack: 1, damage: 1 },
    reminder: 'Pact weapon is +1 magical (if not already magical); use CHA for attack and damage rolls instead of STR or DEX (engine extension required for CHA override)',
  },
  {
    id: 'lifedrinker',
    name: 'Lifedrinker',
    classes: ['Warlock Invocation'],
    concentration: false,
    modifiers: [],
    reminder: 'Each hit with pact weapon deals extra necrotic damage equal to your CHA modifier (minimum 1)',
  },
  {
    id: 'protection-of-the-talisman',
    name: 'Protection of the Talisman',
    classes: ['Warlock Invocation'],
    concentration: false,
    modifiers: [],
    reminder: "When talisman wearer fails a saving throw, they can add 1d4 to the roll (possibly turning failure to success); usable PB times per long rest",
  },
  {
    id: 'gift-of-the-protectors',
    name: 'Gift of the Protectors',
    classes: ['Warlock Invocation'],
    concentration: false,
    modifiers: [],
    reminder: "Write one creature's name in Book of Shadows per long rest; once per long rest, when that creature drops to 0 HP, it drops to 1 HP instead",
  },
  {
    id: 'shroud-of-shadow',
    name: 'Shroud of Shadow',
    classes: ['Warlock Invocation'],
    concentration: false,
    modifiers: [],
    reminder: 'Cast Invisibility at will without a spell slot; invisibility ends when you attack or cast a spell',
  },

  // ── Warlock Patron Features: The Fiend ───────────────────────────────────

  {
    id: 'dark-ones-own-luck',
    name: "Dark One's Own Luck",
    classes: ['Warlock: Fiend'],
    concentration: false,
    modifiers: [],
    reminder: 'Once per short rest: after rolling an ability check or saving throw, add 1d10 to the result',
  },

  // ── Warlock Patron Features: The Great Old One ────────────────────────────

  {
    id: 'entropic-ward',
    name: 'Entropic Ward',
    classes: ['Warlock: Great Old One'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction when attacked: impose disadvantage on that attack roll; if it misses, you have advantage on your next attack roll against that creature before end of your next turn; recharges on short rest',
  },
  {
    id: 'thought-shield',
    name: 'Thought Shield',
    classes: ['Warlock: Great Old One'],
    concentration: false,
    modifiers: [],
    reminder: 'Resistance to psychic damage; when a creature deals psychic damage to you, it takes equal psychic damage in return',
  },

  // ── Warlock Patron Features: The Hexblade ────────────────────────────────

  {
    id: 'hex-warrior',
    name: 'Hex Warrior',
    classes: ['Warlock: Hexblade'],
    concentration: false,
    modifiers: [],
    reminder: 'Touch one non-two-handed weapon after a long rest; use CHA for attack and damage rolls with it until next long rest; weapon counts as magical',
  },
  {
    id: 'hexblades-curse',
    name: "Hexblade's Curse",
    classes: ['Warlock: Hexblade'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action curse a target within 30 ft (1 min): add proficiency bonus to damage rolls against it; crits on 19–20; if target dies while cursed regain HP = Warlock level + CHA mod; once per short rest',
  },

  // ── Warlock Patron Features: The Celestial ───────────────────────────────

  {
    id: 'radiant-soul',
    name: 'Radiant Soul',
    classes: ['Warlock: Celestial'],
    concentration: false,
    modifiers: [],
    reminder: 'Resistance to radiant damage; when you cast a Warlock cantrip or spell dealing radiant or fire damage, add CHA modifier to one damage roll',
  },
  {
    id: 'celestial-resilience',
    name: 'Celestial Resilience',
    classes: ['Warlock: Celestial'],
    concentration: false,
    modifiers: [],
    reminder: 'On short or long rest: gain temp HP = Warlock level + CHA mod; up to five visible allies gain temp HP = half that value (rounded down)',
  },

  // ── Warlock Patron Features: The Undead ──────────────────────────────────

  {
    id: 'form-of-dread',
    name: 'Form of Dread',
    classes: ['Warlock: Undead'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action (PB/LR): assume dread form for 1 minute; gain temp HP = 1d10 + WIS mod; immune to frightened; once per turn on hit force WIS save (DC = spell save DC) or target frightened until end of your next turn',
  },
  {
    id: 'necrotic-husk',
    name: 'Necrotic Husk',
    classes: ['Warlock: Undead'],
    concentration: false,
    modifiers: [],
    reminder: 'Resistance to necrotic damage; reaction when you drop to 0 HP (outside Form of Dread): drop to 1 HP instead; PB uses per long rest',
  },

  // ── Warlock Patron Features: The Fathomless ──────────────────────────────

  {
    id: 'gift-of-the-sea',
    name: 'Gift of the Sea',
    classes: ['Warlock: Fathomless'],
    concentration: false,
    modifiers: [],
    reminder: '40-ft swim speed; breathe underwater',
  },
  {
    id: 'oceanic-soul',
    name: 'Oceanic Soul',
    classes: ['Warlock: Fathomless'],
    concentration: false,
    modifiers: [],
    reminder: 'Resistance to cold damage; can communicate with any beast or monstrosity that has an innate swim speed',
  },

  // ── Warlock Patron Features: The Genie ───────────────────────────────────

  {
    id: 'genies-vessel-resistance',
    name: "Genie's Vessel: Elemental Resistance",
    classes: ['Warlock: Genie'],
    concentration: false,
    modifiers: [],
    reminder: 'Resistance to one damage type by genie subtype: Dao = bludgeoning; Djinni = thunder; Efreeti = fire; Marid = cold',
  },
  {
    id: 'elemental-gift',
    name: 'Elemental Gift',
    classes: ['Warlock: Genie'],
    concentration: false,
    modifiers: [],
    reminder: 'Passive resistance to subtype damage (same as Genie\'s Vessel); PB times per day bonus action: gain fly speed 30 ft for 10 minutes',
  },

  // ── Warlock Patron Features: The Archfey ─────────────────────────────────

  {
    id: 'beguiling-defenses',
    name: 'Beguiling Defenses',
    classes: ['Warlock: Archfey'],
    concentration: false,
    modifiers: [],
    reminder: 'Immune to charmed condition; reaction when a creature tries to charm you: it must succeed on a WIS save (DC = spell save DC) or be charmed by you for 1 minute or until it takes damage',
  },
];
