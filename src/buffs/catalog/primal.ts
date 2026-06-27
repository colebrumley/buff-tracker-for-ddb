import type { Buff } from '../types';

// primal buffs. Owned by the primal implementer. Append entries here.
export const PRIMAL: Buff[] = [
  // ── Shared Druid/Ranger Spells ───────────────────────────────────────────

  {
    id: 'shillelagh',
    name: 'Shillelagh',
    classes: ['Druid'],
    concentration: false,
    modifiers: [],
    reminder: 'Club/quarterstaff uses WIS for attacks and damage; damage die becomes 1d8; weapon is magical',
  },
  {
    id: 'absorb-elements',
    name: 'Absorb Elements',
    classes: ['Artificer', 'Druid', 'Ranger', 'Wizard'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction: resistance to triggering damage type until start of next turn; next melee attack before end of next turn deals +1d6 per spell slot level',
  },
  {
    id: 'wind-walk',
    name: 'Wind Walk',
    classes: ['Druid'],
    concentration: false,
    modifiers: [],
    reminder: 'Gaseous form; fly speed 300 ft; entering/exiting gaseous form costs 1 minute action',
  },
  {
    id: 'primordial-ward',
    name: 'Primordial Ward',
    classes: ['Druid'],
    concentration: true,
    modifiers: [],
    reminder: 'Resistance to acid, cold, fire, lightning, and thunder; losing resistance to one type when hit by it',
  },

  // ── Ranger-Only Spells ───────────────────────────────────────────────────

  {
    id: 'zephyr-strike',
    name: 'Zephyr Strike',
    classes: ['Ranger'],
    concentration: true,
    modifiers: [],
    reminder: 'Movement ignores opportunity attacks; once before spell ends: advantage on one attack, +1d8 force on hit, speed costs no movement that turn',
  },

  // ── Druid Subclass Features ──────────────────────────────────────────────

  {
    id: 'primal-strike',
    name: 'Primal Strike',
    classes: ['Druid: Moon'],
    concentration: false,
    modifiers: [],
    reminder: 'Attacks while in Wild Shape count as magical for overcoming resistance and immunity',
  },
  {
    id: 'elemental-wild-shape',
    name: 'Elemental Wild Shape',
    classes: ['Druid: Moon'],
    concentration: false,
    modifiers: [],
    reminder: 'Spend 2 Wild Shape uses to transform into air, earth, fire, or water elemental (CR 5)',
  },
  {
    id: 'thousand-forms',
    name: 'Thousand Forms',
    classes: ['Druid: Moon'],
    concentration: false,
    modifiers: [],
    reminder: 'Cast Alter Self at will without spending a spell slot',
  },
  {
    id: 'lands-stride',
    name: "Land's Stride",
    classes: ['Druid: Land'],
    concentration: false,
    modifiers: [],
    reminder: 'Nonmagical difficult terrain costs no extra movement; plants cannot impede movement or deal damage to you',
  },
  {
    id: 'balm-summer-court',
    name: 'Balm of the Summer Court',
    classes: ['Druid: Dreams'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action: expend up to (druid level ÷ 2) d6s; target gains temp HP and heals equal to roll total; pool refreshes on long rest',
  },
  {
    id: 'spirit-totem-bear',
    name: 'Spirit Totem: Bear',
    classes: ['Druid: Shepherd'],
    concentration: true,
    modifiers: [],
    reminder: 'Each chosen creature within 60 ft gains temp HP = 5 + druid level; advantage on STR checks (not saves) while within 60 ft',
  },
  {
    id: 'spirit-totem-hawk',
    name: 'Spirit Totem: Hawk',
    classes: ['Druid: Shepherd'],
    concentration: true,
    modifiers: [],
    reminder: 'Reaction once per round: grant one ally within 60 ft advantage on one attack roll',
  },
  {
    id: 'spirit-totem-unicorn',
    name: 'Spirit Totem: Unicorn',
    classes: ['Druid: Shepherd'],
    concentration: true,
    modifiers: [],
    reminder: 'Allies within 60 ft have advantage on ability checks to detect creatures',
  },
  {
    id: 'mighty-summoner',
    name: 'Mighty Summoner',
    classes: ['Druid: Shepherd'],
    concentration: false,
    modifiers: [],
    reminder: 'Beasts and fey summoned via your spells gain +2 HP per Hit Die; their natural weapons count as magical',
  },
  {
    id: 'starry-form-archer',
    name: 'Starry Form: Archer',
    classes: ['Druid: Stars'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action each turn: ranged spell attack (60 ft) deals 1d8 + WIS modifier radiant damage',
  },
  {
    id: 'starry-form-chalice',
    name: 'Starry Form: Chalice',
    classes: ['Druid: Stars'],
    concentration: false,
    modifiers: [],
    reminder: 'When casting a healing spell: one creature within 30 ft also regains 1d8 + WIS modifier HP',
  },
  {
    id: 'starry-form-dragon',
    name: 'Starry Form: Dragon',
    classes: ['Druid: Stars'],
    concentration: false,
    modifiers: [],
    reminder: 'Treat a d20 result of 9 or lower as 10 on concentration saving throws',
  },
  {
    id: 'twinkling-constellations',
    name: 'Twinkling Constellations',
    classes: ['Druid: Stars'],
    concentration: false,
    modifiers: [],
    reminder: 'Archer: second arrow per bonus action; Chalice: also heals caster 1d8 + WIS; Dragon: fly speed 20 ft',
  },
  {
    id: 'full-of-stars',
    name: 'Full of Stars',
    classes: ['Druid: Stars'],
    concentration: false,
    modifiers: [],
    reminder: 'Resistance to bludgeoning, piercing, and slashing damage while in Starry Form',
  },

  // ── Ranger Fighting Styles ───────────────────────────────────────────────

  {
    id: 'fighting-style-archery',
    name: 'Fighting Style: Archery',
    classes: ['Fighter', 'Ranger'],
    concentration: false,
    modifiers: [],
    reminder: '+2 to attack rolls with ranged weapons',
  },
  {
    id: 'fighting-style-defense',
    name: 'Fighting Style: Defense',
    classes: ['Fighter', 'Paladin', 'Ranger'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'add', value: 1 }],
    reminder: 'Only while wearing armor',
  },
  {
    id: 'fighting-style-dueling',
    name: 'Fighting Style: Dueling',
    classes: ['Bard', 'Fighter', 'Paladin', 'Ranger'],
    concentration: false,
    modifiers: [],
    reminder: '+2 damage when wielding a one-handed melee weapon and no other weapons',
  },
  {
    id: 'fighting-style-two-weapon',
    name: 'Fighting Style: Two-Weapon Fighting',
    classes: ['Fighter', 'Ranger'],
    concentration: false,
    modifiers: [],
    reminder: 'Add ability modifier to damage roll of the off-hand attack',
  },
  {
    id: 'fighting-style-blind-fighting',
    name: 'Fighting Style: Blind Fighting',
    classes: ['Bard', 'Fighter', 'Monk', 'Paladin', 'Ranger'],
    concentration: false,
    modifiers: [],
    reminder: 'Blindsight 10 ft; can see invisible creatures within 10 ft if not blinded/deafened',
  },
  {
    id: 'fighting-style-thrown-weapon',
    name: 'Fighting Style: Thrown Weapon',
    classes: ['Fighter', 'Ranger'],
    concentration: false,
    modifiers: [],
    weapon: { attack: 0, damage: 2 },
    reminder: '+2 damage with thrown weapon attacks; draw thrown weapon as part of the attack',
  },

  // ── Ranger Optional Class Features ──────────────────────────────────────

  {
    id: 'favored-foe',
    name: 'Favored Foe',
    classes: ['Ranger'],
    concentration: true,
    modifiers: [],
    reminder: 'Mark a creature you hit; +1d4 bonus damage on hits against it (1d6 at level 6, 1d8 at level 14); WIS mod uses per long rest',
  },
  {
    id: 'roving',
    name: 'Roving',
    classes: ['Ranger'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 5 }],
    reminder: '+5 ft walking speed; climbing speed = walking speed; swimming speed = walking speed',
  },
  {
    id: 'tireless',
    name: 'Tireless',
    classes: ['Ranger'],
    concentration: false,
    modifiers: [],
    reminder: 'Action: gain 1d8 + WIS modifier temp HP; WIS mod uses per long rest; short rests also reduce exhaustion by 1',
  },
  {
    id: 'natures-veil',
    name: "Nature's Veil",
    classes: ['Ranger'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action: invisible until start of your next turn; WIS mod uses per long rest',
  },

  // ── Ranger: Hunter ───────────────────────────────────────────────────────

  {
    id: 'colossus-slayer',
    name: 'Colossus Slayer',
    classes: ['Ranger: Hunter'],
    concentration: false,
    modifiers: [],
    reminder: 'Once per turn: +1d8 damage when hitting a creature below its HP maximum',
  },
  {
    id: 'horde-breaker',
    name: 'Horde Breaker',
    classes: ['Ranger: Hunter'],
    concentration: false,
    modifiers: [],
    reminder: 'Once per turn after attacking a creature: make one attack against a different creature within 5 ft of the original target',
  },
  {
    id: 'escape-the-horde',
    name: 'Escape the Horde',
    classes: ['Ranger: Hunter'],
    concentration: false,
    modifiers: [],
    reminder: 'Opportunity attacks against you are made with disadvantage',
  },
  {
    id: 'steel-will',
    name: 'Steel Will',
    classes: ['Ranger: Hunter'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on saving throws against the frightened condition',
  },
  {
    id: 'multiattack-defense',
    name: 'Multiattack Defense',
    classes: ['Ranger: Hunter'],
    concentration: false,
    modifiers: [],
    reminder: 'When a creature hits you with an attack: +4 AC against all subsequent attacks from that creature until start of your next turn',
  },
  {
    id: 'evasion',
    name: 'Evasion',
    classes: ['Ranger: Hunter'],
    concentration: false,
    modifiers: [],
    reminder: 'DEX save for half damage: success = no damage; failure = half damage',
  },

  // ── Ranger: Gloom Stalker ────────────────────────────────────────────────

  {
    id: 'iron-mind',
    name: 'Iron Mind',
    classes: ['Ranger: Gloom Stalker'],
    concentration: false,
    modifiers: [],
    reminder: 'Proficiency in WIS saving throws; if already proficient, gain proficiency in INT or CHA saves instead',
  },
  {
    id: 'stalkers-flurry',
    name: "Stalker's Flurry",
    classes: ['Ranger: Gloom Stalker'],
    concentration: false,
    modifiers: [],
    reminder: 'Once per turn: if you miss an attack, immediately make another attack as part of the same action',
  },
  {
    id: 'shadowy-dodge',
    name: 'Shadowy Dodge',
    classes: ['Ranger: Gloom Stalker'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction when targeted by an attack: impose disadvantage on that roll before outcome is known',
  },

  // ── Ranger: Horizon Walker ───────────────────────────────────────────────

  {
    id: 'spectral-defense',
    name: 'Spectral Defense',
    classes: ['Ranger: Horizon Walker'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction when hit by an attack: gain resistance to all damage from that attack',
  },

  // ── Ranger: Fey Wanderer ─────────────────────────────────────────────────

  {
    id: 'dreadful-strikes',
    name: 'Dreadful Strikes',
    classes: ['Ranger: Fey Wanderer'],
    concentration: false,
    modifiers: [],
    reminder: 'Weapon hit: +1d4 psychic damage once per turn (1d6 at level 11); target cannot regain HP until start of your next turn',
  },
  {
    id: 'otherworldly-glamour',
    name: 'Otherworldly Glamour',
    classes: ['Ranger: Fey Wanderer'],
    concentration: false,
    modifiers: [],
    reminder: 'Add WIS modifier to all CHA ability checks; proficiency in Deception, Performance, or Persuasion',
  },

  // ── Ranger: Swarmkeeper ──────────────────────────────────────────────────

  {
    id: 'gathered-swarm',
    name: 'Gathered Swarm',
    classes: ['Ranger: Swarmkeeper'],
    concentration: false,
    modifiers: [],
    reminder: 'Once per turn on weapon hit, choose: (a) +1d6 piercing damage (1d8 at level 11); (b) push target up to 15 ft; or (c) move yourself 5 ft without provoking OA',
  },

  // ── Ranger: Drakewarden ──────────────────────────────────────────────────

  {
    id: 'bond-of-fang-and-scale',
    name: 'Bond of Fang and Scale',
    classes: ['Ranger: Drakewarden'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'setBase', value: 'mageArmor' }],
    reminder: 'AC = 13 + DEX modifier while not wearing armor; requires drake companion to be summoned',
  },
];
