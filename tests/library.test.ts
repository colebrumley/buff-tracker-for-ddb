import { describe, expect, it } from 'vitest';
import { BUFF_LIBRARY, buffsByClass, parseClassLabel } from '../src/buffs/library';

describe('BUFF_LIBRARY', () => {
  it('uses unique stable ids', () => {
    const ids = BUFF_LIBRARY.map((buff) => buff.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual(ids.map((id) => id.toLowerCase()));
    expect(ids.every((id) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))).toBe(true);
  });

  it('has display names and grouping labels for every buff', () => {
    for (const buff of BUFF_LIBRARY) {
      expect(buff.name.trim()).not.toBe('');
      expect(buff.classes.length).toBeGreaterThan(0);
      expect(buff.classes.every((cls) => cls.trim() !== '')).toBe(true);
    }
  });
});

describe('parseClassLabel()', () => {
  it('splits the colon form into base + sub', () => {
    expect(parseClassLabel('Ranger: Gloom Stalker')).toEqual({ base: 'Ranger', sub: 'Gloom Stalker' });
  });
  it('splits the suffix form (Infusion/Invocation)', () => {
    expect(parseClassLabel('Artificer Infusion')).toEqual({ base: 'Artificer', sub: 'Infusion' });
    expect(parseClassLabel('Warlock Invocation')).toEqual({ base: 'Warlock', sub: 'Invocation' });
  });
  it('leaves a plain class as its own base', () => {
    expect(parseClassLabel('Wizard')).toEqual({ base: 'Wizard' });
  });
});

describe('buffsByClass()', () => {
  const groups = buffsByClass();

  it('produces only base-class top-level sections (no colon/Infusion labels)', () => {
    for (const g of groups) {
      expect(g.className).not.toMatch(/:| Infusion| Invocation/);
    }
  });

  it('nests subclass entries under their base class as sub-groups', () => {
    const ranger = groups.find((g) => g.className === 'Ranger');
    expect(ranger).toBeDefined();
    // Gloom Stalker buffs live in a Ranger sub-group, not a top-level section.
    expect(ranger!.subgroups.some((s) => s.name === 'Gloom Stalker')).toBe(true);
    expect(groups.some((g) => g.className.includes('Gloom Stalker'))).toBe(false);
  });
});
