import type { Buff } from '../types';

// divine buffs. Owned by the divine implementer. Append entries here.
export const DIVINE: Buff[] = [
  // ── Paladin spells ────────────────────────────────────────────────────────
  {
    id: 'aura-of-life',
    name: 'Aura of Life',
    classes: ['Paladin'],
    concentration: true,
    modifiers: [],
    reminder: '30 ft aura: allies resist necrotic damage, HP max can\'t be reduced; allies at 0 HP regain 1 HP at start of their turn',
  },
  {
    id: 'aura-of-purity',
    name: 'Aura of Purity',
    classes: ['Paladin'],
    concentration: true,
    modifiers: [],
    reminder: '30 ft aura: allies resist poison damage; immune to disease; advantage on saves vs blinded/charmed/deafened/frightened/paralyzed/poisoned/stunned',
  },
  {
    id: 'circle-of-power',
    name: 'Circle of Power',
    classes: ['Paladin'],
    concentration: true,
    modifiers: [],
    reminder: '30 ft aura: allies have advantage on saves vs spells and magical effects; on a failed DEX-save-for-half, they take no damage instead',
  },

  // ── Cleric spells ─────────────────────────────────────────────────────────
  {
    id: 'true-seeing',
    name: 'True Seeing',
    classes: ['Cleric'],
    concentration: false,
    modifiers: [],
    reminder: '1 hour: darkvision 120 ft; see invisible, illusions, original forms of shapechangers; see into Ethereal Plane within 60 ft; requires 25 gp ointment',
  },

  // ── Paladin subclass features ─────────────────────────────────────────────
  {
    id: 'inspiring-smite',
    name: 'Inspiring Smite',
    classes: ['Paladin: Glory'],
    concentration: false,
    modifiers: [],
    reminder: 'After Divine Smite: distribute temp HP equal to 2d8 + paladin level among creatures within 30 ft (including self)',
  },
  {
    id: 'aura-of-alacrity',
    name: 'Aura of Alacrity',
    classes: ['Paladin: Glory'],
    concentration: false,
    modifiers: [{ stat: 'speed', op: 'add', value: 10 }],
    reminder: 'Personal +10 ft speed; allies starting their turn within 5 ft of you also gain +10 ft speed until end of their turn',
  },
  {
    id: 'aura-of-the-sentinel',
    name: 'Aura of the Sentinel',
    classes: ['Paladin: Watchers'],
    concentration: false,
    modifiers: [],
    reminder: 'You and friendly creatures within 10 ft add your proficiency bonus to initiative rolls',
  },
  {
    id: 'aura-of-warding',
    name: 'Aura of Warding',
    classes: ['Paladin: Ancients'],
    concentration: false,
    modifiers: [],
    reminder: 'You and friendly creatures within 10 ft (30 ft at 18th level) have resistance to damage from spells',
  },

  // ── Cleric subclass features ──────────────────────────────────────────────
  {
    id: 'blessing-of-the-forge-armor',
    name: 'Blessing of the Forge: Armor',
    classes: ['Cleric: Forge'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'add', value: 1 }],
    reminder: 'Touch one nonmagical armor or shield; gains +1 AC; object becomes magical until next long rest',
  },
  {
    id: 'blessing-of-the-forge-weapon',
    name: 'Blessing of the Forge: Weapon',
    classes: ['Cleric: Forge'],
    concentration: false,
    modifiers: [],
    weapon: { attack: 1, damage: 1 },
    reminder: 'Touch one nonmagical simple or martial weapon; gains +1 attack/damage; weapon becomes magical until next long rest',
  },
  {
    id: 'soul-of-the-forge',
    name: 'Soul of the Forge',
    classes: ['Cleric: Forge'],
    concentration: false,
    modifiers: [{ stat: 'ac', op: 'add', value: 1 }],
    reminder: '+1 AC only while wearing heavy armor (passive); also resistance to fire damage',
  },
  {
    id: 'twilight-sanctuary',
    name: 'Twilight Sanctuary',
    classes: ['Cleric: Twilight'],
    concentration: true,
    modifiers: [],
    reminder: '1 min, 30 ft sphere of dim light; at end of each of your turns, one creature in the sphere gains temp HP equal to 1d6 + WIS modifier, OR ends one charmed/frightened effect on itself',
  },
  {
    id: 'vigilant-blessing',
    name: 'Vigilant Blessing',
    classes: ['Cleric: Twilight'],
    concentration: false,
    modifiers: [],
    reminder: 'Action: give one creature advantage on its next initiative roll; benefit expires when rolled or at next long rest',
  },
  {
    id: 'steps-of-night',
    name: 'Steps of Night',
    classes: ['Cleric: Twilight'],
    concentration: false,
    modifiers: [],
    reminder: 'In dim light or darkness, bonus action to gain flying speed equal to walking speed for 1 minute; usable proficiency bonus times per long rest',
  },
  {
    id: 'blessing-of-the-trickster',
    name: 'Blessing of the Trickster',
    classes: ['Cleric: Trickery'],
    concentration: false,
    modifiers: [],
    reminder: 'Touch one willing creature; they have advantage on Dexterity (Stealth) checks for 1 hour; you cannot grant yourself this benefit',
  },
  {
    id: 'emboldening-bond',
    name: 'Emboldening Bond',
    classes: ['Cleric: Peace'],
    concentration: false,
    modifiers: [],
    reminder: '10 min: bond up to 1 + PB willing creatures; while bonded creatures are within 30 ft of each other, each can add 1d4 to one attack roll, ability check, or save once per turn',
  },
  {
    id: 'dampen-elements',
    name: 'Dampen Elements',
    classes: ['Cleric: Nature'],
    concentration: false,
    modifiers: [],
    reminder: 'Reaction: when a creature within 60 ft takes acid, cold, fire, lightning, or thunder damage, grant it resistance to that instance of damage',
  },
  {
    id: 'peerless-athlete',
    name: 'Peerless Athlete',
    classes: ['Cleric: Glory'],
    concentration: false,
    modifiers: [],
    reminder: '10 min: advantage on Strength (Athletics) and Dexterity (Acrobatics) checks; double carrying, push, drag, and lift capacity',
  },

  // ── Shared spells ─────────────────────────────────────────────────────────
  {
    id: 'ceremony-marriage',
    name: 'Ceremony: Marriage',
    classes: ['Cleric', 'Paladin'],
    concentration: false,
    modifiers: [],
    reminder: 'Both participants have advantage on all saving throws while within 30 ft of each other; lasts until next long rest',
  },
];
