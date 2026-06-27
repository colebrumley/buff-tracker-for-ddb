import type { Buff } from './types';
import { CATALOG } from './catalog';

// Core buff list. Additional buffs live in per-source files under ./catalog and are
// merged in below. Mechanics only; no copied spell description text.
const CORE_BUFFS: Buff[] = [
  {
    id: 'mage-armor',
    name: 'Mage Armor',
    classes: ['Wizard', 'Sorcerer'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'setBase', value: 'mageArmor' }],
  },
  {
    id: 'shield-of-faith',
    name: 'Shield of Faith',
    classes: ['Cleric', 'Paladin'],
    concentration: true,
    modifiers: [{ stat: 'ac', op: 'add', value: 2 }],
  },
  {
    id: 'shield',
    name: 'Shield',
    classes: ['Wizard', 'Sorcerer'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'add', value: 5 }],
    reminder: 'Until start of your next turn',
  },
  {
    id: 'barkskin',
    name: 'Barkskin',
    classes: ['Druid', 'Ranger'],
    concentration: true,
    modifiers: [{ stat: 'ac', op: 'setBase', value: 17 }],
  },
  {
    id: 'haste',
    name: 'Haste',
    classes: ['Wizard', 'Sorcerer'],
    concentration: true,
    modifiers: [
      { stat: 'ac', op: 'add', value: 2 },
      { stat: 'speed', op: 'multiply', value: 2 },
    ],
    reminder: 'Extra action; lethargy when it ends',
  },
  {
    id: 'longstrider',
    name: 'Longstrider',
    classes: ['Bard', 'Druid', 'Ranger', 'Wizard'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 10 }],
  },
  {
    id: 'bless',
    name: 'Bless',
    classes: ['Cleric', 'Paladin'],
    concentration: true,
    modifiers: [],
    reminder: '+1d4 to attacks & saves',
  },
  {
    id: 'magic-weapon',
    name: 'Magic Weapon',
    classes: ['Artificer', 'Paladin', 'Sorcerer', 'Wizard'],
    concentration: true,
    modifiers: [],
    weapon: { attack: 1, damage: 1 },
    reminder: 'Upcast: +2 at 5th level, +3 at 7th',
  },
  {
    id: 'heroism',
    name: 'Heroism',
    classes: ['Bard', 'Paladin'],
    concentration: true,
    modifiers: [],
    reminder: 'Immune to fear; temp HP = caster spell mod each turn',
  },
  {
    id: 'aid',
    name: 'Aid',
    classes: ['Artificer', 'Cleric', 'Paladin'],
    concentration: false,
    modifiers: [],
    reminder: '+5 max & current HP (+5 per slot above 2nd)',
  },
  {
    id: 'heroes-feast',
    name: "Heroes' Feast",
    classes: ['Cleric', 'Druid'],
    concentration: false,
    modifiers: [],
    reminder: '+2d8 max HP; immune to poison & fright; adv. on WIS saves',
  },
  {
    id: 'guidance',
    name: 'Guidance',
    classes: ['Artificer', 'Cleric', 'Druid'],
    concentration: true,
    modifiers: [],
    reminder: '+1d4 to one ability check',
  },
  {
    id: 'enlarge',
    name: 'Enlarge',
    classes: ['Artificer', 'Sorcerer', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: '+1d4 weapon damage; advantage on STR checks & saves',
  },
  {
    id: 'reduce',
    name: 'Reduce',
    classes: ['Artificer', 'Sorcerer', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: '-1d4 weapon damage; disadvantage on STR checks & saves',
  },
  {
    id: 'armor-of-agathys',
    name: 'Armor of Agathys',
    classes: ['Warlock'],
    concentration: false,
    modifiers: [],
    reminder: 'Temp HP; melee attackers take cold damage while temp HP remains',
  },
  {
    id: 'beacon-of-hope',
    name: 'Beacon of Hope',
    classes: ['Cleric'],
    concentration: true,
    modifiers: [],
    reminder: 'Advantage on WIS/death saves; max healing received',
  },
  {
    id: 'blur',
    name: 'Blur',
    classes: ['Sorcerer', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: 'Attacks against you have disadvantage',
  },
  {
    id: 'ceremony-wedding',
    name: 'Ceremony: Wedding',
    classes: ['Cleric', 'Paladin'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'add', value: 2 }],
    reminder: 'Only while spouse is within 30 ft; 7 days; one-time benefit',
  },
  {
    id: 'crusaders-mantle',
    name: "Crusader's Mantle",
    classes: ['Paladin'],
    concentration: true,
    modifiers: [],
    reminder: 'Allies within 30 ft deal +1d4 radiant weapon damage',
  },
  {
    id: 'death-ward',
    name: 'Death Ward',
    classes: ['Cleric', 'Paladin'],
    concentration: false,
    modifiers: [],
    reminder: 'First drop to 0 HP instead drops to 1; negates instant death effect',
  },
  {
    id: 'divine-favor',
    name: 'Divine Favor',
    classes: ['Paladin'],
    concentration: true,
    modifiers: [],
    reminder: '+1d4 radiant weapon damage',
  },
  {
    id: 'elemental-weapon',
    name: 'Elemental Weapon',
    classes: ['Artificer', 'Paladin'],
    concentration: true,
    modifiers: [],
    weapon: { attack: 1, damage: 0 },
    reminder: '+1 attack; +1d4 elemental damage; upcast improves attack/dice',
  },
  {
    id: 'enhance-ability',
    name: 'Enhance Ability',
    classes: ['Artificer', 'Bard', 'Cleric', 'Druid', 'Sorcerer'],
    concentration: true,
    modifiers: [],
    reminder: 'Advantage on chosen ability checks; Bear grants 2d6 temp HP',
  },
  {
    id: 'expeditious-retreat',
    name: 'Expeditious Retreat',
    classes: ['Sorcerer', 'Warlock', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: 'Dash as a bonus action',
  },
  {
    id: 'false-life',
    name: 'False Life',
    classes: ['Artificer', 'Sorcerer', 'Warlock', 'Wizard'],
    concentration: false,
    modifiers: [],
    reminder: 'Temp HP: 1d4 + 4, +5 per slot above 1st',
  },
  {
    id: 'fire-shield',
    name: 'Fire Shield',
    classes: ['Wizard'],
    concentration: false,
    modifiers: [],
    reminder: 'Resistance to fire or cold; melee attackers take 2d8 opposite damage',
  },
  {
    id: 'flame-arrows',
    name: 'Flame Arrows',
    classes: ['Artificer', 'Druid', 'Ranger', 'Sorcerer', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: 'Ammo from quiver deals +1d6 fire; limited uses',
  },
  {
    id: 'fly',
    name: 'Fly',
    classes: ['Sorcerer', 'Warlock', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: 'Flying speed 60 ft',
  },
  {
    id: 'foresight',
    name: 'Foresight',
    classes: ['Bard', 'Druid', 'Warlock', 'Wizard'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on attacks/checks/saves; attacks against target have disadvantage',
  },
  {
    id: 'freedom-of-movement',
    name: 'Freedom of Movement',
    classes: ['Artificer', 'Bard', 'Cleric', 'Druid', 'Ranger'],
    concentration: false,
    modifiers: [],
    reminder: 'Ignore difficult terrain; cannot be paralyzed/restrained; escape restraints',
  },
  {
    id: 'greater-invisibility',
    name: 'Greater Invisibility',
    classes: ['Bard', 'Sorcerer', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: 'Invisible; attacks against you disadvantage, your attacks advantage',
  },
  {
    id: 'hex',
    name: 'Hex',
    classes: ['Warlock'],
    concentration: true,
    modifiers: [],
    reminder: '+1d6 necrotic to target on hit; target disadvantage on chosen ability checks',
  },
  {
    id: 'holy-aura',
    name: 'Holy Aura',
    classes: ['Cleric'],
    concentration: true,
    modifiers: [],
    reminder: 'Allies have advantage on saves; attackers have disadvantage',
  },
  {
    id: 'holy-weapon',
    name: 'Holy Weapon',
    classes: ['Cleric', 'Paladin'],
    concentration: true,
    modifiers: [],
    reminder: 'Weapon deals +2d8 radiant; can end for burst/blind',
  },
  {
    id: 'hunters-mark',
    name: "Hunter's Mark",
    classes: ['Ranger'],
    concentration: true,
    modifiers: [],
    reminder: '+1d6 weapon damage to marked target; tracking advantage',
  },
  {
    id: 'invisibility',
    name: 'Invisibility',
    classes: ['Bard', 'Sorcerer', 'Warlock', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: 'Invisible; attacks against you disadvantage, your attacks advantage; ends on attack/spell',
  },
  {
    id: 'jump',
    name: 'Jump',
    classes: ['Druid', 'Ranger', 'Sorcerer', 'Wizard'],
    concentration: false,
    modifiers: [],
    reminder: 'Jump distance tripled',
  },
  {
    id: 'mind-blank',
    name: 'Mind Blank',
    classes: ['Bard', 'Wizard'],
    concentration: false,
    modifiers: [],
    reminder: 'Immune psychic damage, charmed, divination, and mind reading',
  },
  {
    id: 'mirror-image',
    name: 'Mirror Image',
    classes: ['Sorcerer', 'Warlock', 'Wizard'],
    concentration: false,
    modifiers: [],
    reminder: 'Duplicate defense; roll to redirect attacks',
  },
  {
    id: 'pass-without-trace',
    name: 'Pass without Trace',
    classes: ['Druid', 'Ranger'],
    concentration: true,
    modifiers: [],
    reminder: '+10 Stealth checks; cannot be tracked except magically',
  },
  {
    id: 'polymorph',
    name: 'Polymorph',
    classes: ['Bard', 'Druid', 'Sorcerer', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: 'Target stat block replaced by beast form',
  },
  {
    id: 'protection-from-energy',
    name: 'Protection from Energy',
    classes: ['Artificer', 'Cleric', 'Druid', 'Ranger', 'Sorcerer', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: 'Resistance to one: acid/cold/fire/lightning/thunder',
  },
  {
    id: 'protection-from-evil-and-good',
    name: 'Protection from Evil and Good',
    classes: ['Cleric', 'Paladin', 'Warlock', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: 'Listed creature types have disadvantage to attack; immune charmed/frightened/possessed by them',
  },
  {
    id: 'protection-from-poison',
    name: 'Protection from Poison',
    classes: ['Artificer', 'Cleric', 'Druid', 'Paladin', 'Ranger'],
    concentration: false,
    modifiers: [],
    reminder: 'Neutralize poison; advantage saves vs poison; resistance to poison damage',
  },
  {
    id: 'resistance',
    name: 'Resistance',
    classes: ['Artificer', 'Cleric', 'Druid'],
    concentration: true,
    modifiers: [],
    reminder: '+1d4 to one saving throw',
  },
  {
    id: 'spider-climb',
    name: 'Spider Climb',
    classes: ['Sorcerer', 'Warlock', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: 'Climb difficult surfaces; climbing speed = walking speed',
  },
  {
    id: 'stoneskin',
    name: 'Stoneskin',
    classes: ['Artificer', 'Druid', 'Ranger', 'Sorcerer', 'Wizard'],
    concentration: true,
    modifiers: [],
    reminder: 'Resistance to nonmagical bludgeoning/piercing/slashing',
  },
  {
    id: 'swift-quiver',
    name: 'Swift Quiver',
    classes: ['Ranger'],
    concentration: true,
    modifiers: [],
    reminder: 'Use bonus action for two ranged weapon attacks',
  },
  {
    id: 'tensers-transformation',
    name: "Tenser's Transformation",
    classes: ['Wizard'],
    concentration: true,
    modifiers: [],
    reminder: '50 temp HP; advantage weapon attacks; +2d12 force; exhaustion risk',
  },
  {
    id: 'warding-bond',
    name: 'Warding Bond',
    classes: ['Cleric'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'add', value: 1 }],
    reminder: '+1 saves; resistance to all damage; caster shares damage',
  },
  {
    id: 'abjure-enemy',
    name: 'Abjure Enemy',
    classes: ['Paladin: Vengeance'],
    concentration: false,
    modifiers: [],
    reminder: 'Target frightened; speed 0 or halved depending save/immunity',
  },
  {
    id: 'action-surge',
    name: 'Action Surge',
    classes: ['Fighter'],
    concentration: false,
    modifiers: [],
    reminder: 'Take one additional action on your turn',
  },
  {
    id: 'agile-parry',
    name: 'Agile Parry',
    classes: ['Monk: Kensei'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'add', value: 2 }],
    reminder: 'Requires unarmed strike as part of Attack action; until start of next turn',
  },
  {
    id: 'arcane-deflection',
    name: 'Arcane Deflection',
    classes: ['Wizard: War Magic'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction +2 AC against one attack or +4 to one save; can only cast cantrips next turn',
  },
  {
    id: 'arcane-ward',
    name: 'Arcane Ward',
    classes: ['Wizard: Abjuration'],
    concentration: false,
    modifiers: [],
    reminder: 'Ward absorbs damage before HP; track ward HP separately',
  },
  {
    id: 'aura-of-courage',
    name: 'Aura of Courage',
    classes: ['Paladin'],
    concentration: false,
    modifiers: [],
    reminder: 'You/allies in aura cannot be frightened',
  },
  {
    id: 'aura-of-protection',
    name: 'Aura of Protection',
    classes: ['Paladin'],
    concentration: false,
    modifiers: [{ stat: 'save', op: 'add', value: 'cha' }],
    reminder: '+CHA to saves for you/allies in aura',
  },
  {
    id: 'bardic-inspiration',
    name: 'Bardic Inspiration',
    classes: ['Bard'],
    concentration: false,
    modifiers: [],
    reminder: 'Target can add inspiration die to one ability check, attack roll, or save',
  },
  {
    id: 'battle-master-maneuver',
    name: 'Battle Master Maneuver',
    classes: ['Fighter: Battle Master'],
    concentration: false,
    modifiers: [],
    reminder: 'Superiority die effect active/available; many maneuvers add die to attack, damage, AC, or saves',
  },
  {
    id: 'bear-totem-rage',
    name: 'Bear Totem Rage',
    classes: ['Barbarian: Totem Warrior'],
    concentration: false,
    modifiers: [],
    reminder: 'While raging, resist all damage except psychic',
  },
  {
    id: 'bladesong',
    name: 'Bladesong',
    classes: ['Wizard: Bladesinger'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 10 }],
    reminder: '+INT AC; advantage on Acrobatics; +INT CON saves for concentration',
  },
  {
    id: 'channel-divinity-guided-strike',
    name: 'Channel Divinity: Guided Strike',
    classes: ['Cleric: War'],
    concentration: false,
    modifiers: [],
    reminder: '+10 to one attack roll after seeing roll',
  },
  {
    id: 'channel-divinity-sacred-weapon',
    name: 'Channel Divinity: Sacred Weapon',
    classes: ['Paladin: Devotion'],
    concentration: false,
    modifiers: [],
    reminder: '+CHA to attack rolls with one weapon; weapon magical; emits light',
  },
  {
    id: 'channel-divinity-war-gods-blessing',
    name: "Channel Divinity: War God's Blessing",
    classes: ['Cleric: War'],
    concentration: false,
    modifiers: [],
    reminder: '+10 to ally attack roll as reaction',
  },
  {
    id: 'cloak-of-shadows',
    name: 'Cloak of Shadows',
    classes: ['Monk: Shadow'],
    concentration: false,
    modifiers: [],
    reminder: 'Invisible in dim light/darkness until attack/spell/bright light',
  },
  {
    id: 'combat-inspiration',
    name: 'Combat Inspiration',
    classes: ['Bard: Valor'],
    concentration: false,
    modifiers: [],
    reminder: 'Target can add BI die to weapon damage or AC against one attack',
  },
  {
    id: 'combat-wild-shape',
    name: 'Combat Wild Shape',
    classes: ['Druid: Moon'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus-action Wild Shape; expend spell slot to heal while shaped',
  },
  {
    id: 'cutting-words',
    name: 'Cutting Words',
    classes: ['Bard: Lore'],
    concentration: false,
    modifiers: [],
    reminder: 'Use BI die to reduce target attack/check/damage roll',
  },
  {
    id: 'dark-ones-blessing',
    name: "Dark One's Blessing",
    classes: ['Warlock: Fiend'],
    concentration: false,
    modifiers: [],
    reminder: 'Gain temp HP when reducing hostile creature to 0 HP',
  },
  {
    id: 'destructive-wrath',
    name: 'Destructive Wrath',
    classes: ['Cleric: Tempest'],
    concentration: false,
    modifiers: [],
    reminder: 'Maximize lightning/thunder damage roll',
  },
  {
    id: 'draconic-resilience',
    name: 'Draconic Resilience',
    classes: ['Sorcerer: Draconic Bloodline'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'setBase', value: 'mageArmor' }],
    reminder: 'Only while not wearing armor; also +1 HP per sorcerer level',
  },
  {
    id: 'dread-ambusher',
    name: 'Dread Ambusher',
    classes: ['Ranger: Gloom Stalker'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 10 }],
    reminder: 'Only first turn; extra attack and +1d8 damage if it hits',
  },
  {
    id: 'empty-body',
    name: 'Empty Body',
    classes: ['Monk'],
    concentration: false,
    modifiers: [],
    reminder: 'Invisible; resist all damage except force',
  },
  {
    id: 'evasive-footwork',
    name: 'Evasive Footwork',
    classes: ['Fighter: Battle Master'],
    concentration: false,
    modifiers: [],
    reminder: 'Add superiority die to AC while moving',
  },
  {
    id: 'fast-movement',
    name: 'Fast Movement',
    classes: ['Barbarian'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 10 }],
    reminder: 'Only while not wearing heavy armor',
  },
  {
    id: 'fiendish-resilience',
    name: 'Fiendish Resilience',
    classes: ['Warlock: Fiend'],
    concentration: false,
    modifiers: [],
    reminder: 'Choose one damage resistance after rest',
  },
  {
    id: 'fighting-spirit',
    name: 'Fighting Spirit',
    classes: ['Fighter: Samurai'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on weapon attacks this turn; gain temp HP',
  },
  {
    id: 'insightful-fighting',
    name: 'Insightful Fighting',
    classes: ['Rogue: Inquisitive'],
    concentration: false,
    modifiers: [],
    reminder: 'Can Sneak Attack target without advantage if check succeeds',
  },
  {
    id: 'invoke-duplicity',
    name: 'Invoke Duplicity',
    classes: ['Cleric: Trickery'],
    concentration: true,
    modifiers: [],
    reminder: 'Duplicate grants advantage on attacks when both you and illusion are near target',
  },
  {
    id: 'patient-defense',
    name: 'Patient Defense',
    classes: ['Monk'],
    concentration: false,
    modifiers: [],
    reminder: 'Dodge as bonus action until start of next turn',
  },
  {
    id: 'parry',
    name: 'Parry',
    classes: ['Fighter: Battle Master'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction reduce melee damage by superiority die + DEX mod',
  },
  {
    id: 'planar-warrior',
    name: 'Planar Warrior',
    classes: ['Ranger: Horizon Walker'],
    concentration: false,
    modifiers: [],
    reminder: 'Next weapon hit converts damage to force and adds 1d8/2d8',
  },
  {
    id: 'precision-attack',
    name: 'Precision Attack',
    classes: ['Fighter: Battle Master'],
    concentration: false,
    modifiers: [],
    reminder: 'Add superiority die to one weapon attack roll',
  },
  {
    id: 'preserve-life',
    name: 'Preserve Life',
    classes: ['Cleric: Life'],
    concentration: false,
    modifiers: [],
    reminder: 'Distribute healing pool up to half HP threshold',
  },
  {
    id: 'rage',
    name: 'Rage',
    classes: ['Barbarian'],
    concentration: false,
    modifiers: [],
    reminder: '+2/+3/+4 melee STR weapon damage; adv. STR checks/saves; resist B/P/S',
  },
  {
    id: 'reckless-attack',
    name: 'Reckless Attack',
    classes: ['Barbarian'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on melee STR weapon attacks this turn; attacks against you have advantage',
  },
  {
    id: 'relentless-avenger',
    name: 'Relentless Avenger',
    classes: ['Paladin: Vengeance'],
    concentration: false,
    modifiers: [],
    reminder: 'After opportunity attack hit, move half speed without provoking',
  },
  {
    id: 'second-wind',
    name: 'Second Wind',
    classes: ['Fighter'],
    concentration: false,
    modifiers: [],
    reminder: 'Bonus action self-heal 1d10 + fighter level',
  },
  {
    id: 'sharpen-the-blade-1',
    name: 'Sharpen the Blade +1',
    classes: ['Monk: Kensei'],
    concentration: false,
    modifiers: [],
    weapon: { attack: 1, damage: 1 },
    reminder: 'Chosen kensei weapon; cannot affect magic weapon with existing attack/damage bonus',
  },
  {
    id: 'sharpen-the-blade-2',
    name: 'Sharpen the Blade +2',
    classes: ['Monk: Kensei'],
    concentration: false,
    modifiers: [],
    weapon: { attack: 2, damage: 2 },
    reminder: 'Chosen kensei weapon; cannot affect magic weapon with existing attack/damage bonus',
  },
  {
    id: 'sharpen-the-blade-3',
    name: 'Sharpen the Blade +3',
    classes: ['Monk: Kensei'],
    concentration: false,
    modifiers: [],
    weapon: { attack: 3, damage: 3 },
    reminder: 'Chosen kensei weapon; cannot affect magic weapon with existing attack/damage bonus',
  },
  {
    id: 'slayers-prey',
    name: "Slayer's Prey",
    classes: ['Ranger: Monster Slayer'],
    concentration: false,
    modifiers: [],
    reminder: '+1d6 damage once per turn against marked target',
  },
  {
    id: 'steady-aim',
    name: 'Steady Aim',
    classes: ['Rogue'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on next attack this turn; speed becomes 0',
  },
  {
    id: 'step-of-the-wind',
    name: 'Step of the Wind',
    classes: ['Monk'],
    concentration: false,
    modifiers: [],
    reminder: 'Disengage or Dash as bonus action; jump distance doubled for turn',
  },
  {
    id: 'stunning-strike',
    name: 'Stunning Strike',
    classes: ['Monk'],
    concentration: false,
    modifiers: [],
    reminder: 'On hit, target CON save or stunned until end of next turn',
  },
  {
    id: 'symbiotic-entity',
    name: 'Symbiotic Entity',
    classes: ['Druid: Spores'],
    concentration: false,
    modifiers: [],
    reminder: 'Gain temp HP; Halo damage die increases; +1d6 melee weapon damage while temp HP remains',
  },
  {
    id: 'tomb-of-levistus',
    name: 'Tomb of Levistus',
    classes: ['Warlock Invocation'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction gain ice temp HP; speed 0; incapacitated/vulnerable fire until end of next turn',
  },
  {
    id: 'transmuters-stone-speed',
    name: "Transmuter's Stone: Speed",
    classes: ['Wizard: Transmutation'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 10 }],
  },
  {
    id: 'uncanny-dodge',
    name: 'Uncanny Dodge',
    classes: ['Rogue'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction halve damage from one attack',
  },
  {
    id: 'unarmored-movement-10',
    name: 'Unarmored Movement +10',
    classes: ['Monk'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 10 }],
  },
  {
    id: 'unarmored-movement-15',
    name: 'Unarmored Movement +15',
    classes: ['Monk'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 15 }],
  },
  {
    id: 'unarmored-movement-20',
    name: 'Unarmored Movement +20',
    classes: ['Monk'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 20 }],
  },
  {
    id: 'unarmored-movement-25',
    name: 'Unarmored Movement +25',
    classes: ['Monk'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 25 }],
  },
  {
    id: 'unarmored-movement-30',
    name: 'Unarmored Movement +30',
    classes: ['Monk'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 30 }],
  },
  {
    id: 'vow-of-enmity',
    name: 'Vow of Enmity',
    classes: ['Paladin: Vengeance'],
    concentration: false,
    modifiers: [],
    reminder: 'Advantage on attack rolls against chosen creature',
  },
  {
    id: 'warding-flare',
    name: 'Warding Flare',
    classes: ['Cleric: Light'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction imposes disadvantage on attacker',
  },
  {
    id: 'wild-shape',
    name: 'Wild Shape',
    classes: ['Druid'],
    concentration: false,
    modifiers: [],
    reminder: 'Use beast stat block AC/HP/senses/speed; retain mental stats and features as allowed',
  },
];

/**
 * Merge buffs by id, taking the first definition and unioning the `classes` of any
 * later duplicates. This lets per-source catalog files be authored independently —
 * a buff shared across class groups collapses to one entry shown under every class.
 */
function dedupe(buffs: Buff[]): Buff[] {
  const byId = new Map<string, Buff>();
  for (const buff of buffs) {
    const existing = byId.get(buff.id);
    if (!existing) {
      byId.set(buff.id, { ...buff, classes: [...buff.classes] });
      continue;
    }
    for (const cls of buff.classes) {
      if (!existing.classes.includes(cls)) existing.classes.push(cls);
    }
  }
  return [...byId.values()];
}

// Core entries first so their definitions win on id collisions; catalog files only
// contribute new entries (or extra class tags on shared ones).
export const BUFF_LIBRARY: Buff[] = dedupe([...CORE_BUFFS, ...CATALOG]);

const BY_ID = new Map(BUFF_LIBRARY.map((b) => [b.id, b]));

export function getBuff(id: string): Buff | undefined {
  return BY_ID.get(id);
}

/** A base class section with its general buffs and optional subclass sub-groups. */
export interface ClassGroup {
  className: string;
  general: Buff[];
  subgroups: { name: string; buffs: Buff[] }[];
}

/**
 * Split a class label into its base class and optional sub-group. Handles the
 * colon form ("Ranger: Gloom Stalker") and the suffix form ("Artificer Infusion",
 * "Warlock Invocation"). Unrecognised labels become their own base group.
 */
export function parseClassLabel(label: string): { base: string; sub?: string } {
  const colon = label.indexOf(':');
  if (colon !== -1) {
    return { base: label.slice(0, colon).trim(), sub: label.slice(colon + 1).trim() };
  }
  const suffix = label.match(/^(\w+)\s+(Infusion|Invocation)s?$/);
  if (suffix) return { base: suffix[1]!, sub: suffix[2]! };
  return { base: label.trim() };
}

/**
 * Group the library by BASE D&D class (alphabetically), with subclass/infusion
 * entries collected under sub-groups inside their class rather than as separate
 * top-level sections. A buff usable by multiple classes appears under each.
 */
export function buffsByClass(library: Buff[] = BUFF_LIBRARY): ClassGroup[] {
  const map = new Map<string, { general: Buff[]; subs: Map<string, Buff[]> }>();
  for (const buff of library) {
    for (const label of buff.classes) {
      const { base, sub } = parseClassLabel(label);
      let group = map.get(base);
      if (!group) {
        group = { general: [], subs: new Map() };
        map.set(base, group);
      }
      if (sub) {
        const list = group.subs.get(sub) ?? [];
        list.push(buff);
        group.subs.set(sub, list);
      } else {
        group.general.push(buff);
      }
    }
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([className, group]) => ({
      className,
      general: group.general,
      subgroups: [...group.subs.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, buffs]) => ({ name, buffs })),
    }));
}
