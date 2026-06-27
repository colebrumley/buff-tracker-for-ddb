import { describe, it, expect, beforeEach } from 'vitest';
import { BuffPanel } from '../src/ui/panel';

// The panel renders against the real spell library and filters by spell name.

function makePanel(): BuffPanel {
  const panel = new BuffPanel({ onToggle: () => {}, onSetWeapon: () => {}, onClear: () => {} });
  document.body.appendChild(panel.root);
  return panel;
}

function typeSearch(panel: BuffPanel, value: string): void {
  const input = panel.root.querySelector<HTMLInputElement>('.ddbbt-search')!;
  input.value = value;
  input.dispatchEvent(new Event('input'));
}

describe('BuffPanel search filter', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = '';
  });

  it('shows only matching spell buttons across all classes', () => {
    const panel = makePanel();
    typeSearch(panel, 'magic');

    const buttons = [...panel.root.querySelectorAll<HTMLElement>('.ddbbt-buff-btn')];
    const visible = buttons.filter((b) => !b.classList.contains('ddbbt-hidden'));

    // Every visible button is a "magic ..." spell (Magic Weapon).
    expect(visible.length).toBeGreaterThan(0);
    for (const btn of visible) expect(btn.dataset.name).toContain('magic');
  });

  it('force-expands sections with matches and hides sections without', () => {
    const panel = makePanel();
    typeSearch(panel, 'magic weapon');

    const sections = [...panel.root.querySelectorAll<HTMLElement>('.ddbbt-class-section')];
    for (const section of sections) {
      const hasMatch = [...section.querySelectorAll<HTMLElement>('.ddbbt-buff-btn')].some(
        (b) => !b.classList.contains('ddbbt-hidden'),
      );
      if (hasMatch) {
        expect(section.classList.contains('ddbbt-search-open')).toBe(true);
        expect(section.classList.contains('ddbbt-hidden')).toBe(false);
      } else {
        expect(section.classList.contains('ddbbt-hidden')).toBe(true);
      }
    }
  });

  it('clearing the search restores all buttons and sections', () => {
    const panel = makePanel();
    typeSearch(panel, 'magic');
    typeSearch(panel, '');

    const hiddenButtons = panel.root.querySelectorAll('.ddbbt-buff-btn.ddbbt-hidden');
    const hiddenSections = panel.root.querySelectorAll('.ddbbt-class-section.ddbbt-hidden');
    const openSections = panel.root.querySelectorAll('.ddbbt-class-section.ddbbt-search-open');
    expect(hiddenButtons.length).toBe(0);
    expect(hiddenSections.length).toBe(0);
    expect(openSections.length).toBe(0);
  });

  it('renders the collapsed summary chips passed to render()', () => {
    const panel = makePanel();
    panel.render([{ id: 'haste' }], [], ['+2 AC', '+30 Speed']);

    const chips = [...panel.root.querySelectorAll('.ddbbt-summary .ddbbt-summary-chip')].map(
      (c) => c.textContent,
    );
    expect(chips).toEqual(['+2 AC', '+30 Speed']);
  });

  it('shows the clear button only when there is text, and it resets the search', () => {
    const panel = makePanel();
    const input = panel.root.querySelector<HTMLInputElement>('.ddbbt-search')!;
    const clear = panel.root.querySelector<HTMLButtonElement>('.ddbbt-search-clear')!;

    // Hidden initially.
    expect(clear.classList.contains('ddbbt-hidden')).toBe(true);

    typeSearch(panel, 'magic');
    expect(clear.classList.contains('ddbbt-hidden')).toBe(false);

    clear.click();
    expect(input.value).toBe('');
    expect(clear.classList.contains('ddbbt-hidden')).toBe(true);
    expect(panel.root.querySelectorAll('.ddbbt-buff-btn.ddbbt-hidden').length).toBe(0);
  });
});
