import { buffsByClass, getBuff, type ClassGroup } from '../buffs/library';
import type { ActiveBuff, Buff } from '../buffs/types';

// The injected, D&D-Beyond-styled sidebar. Pure view + event wiring: it renders
// the active-buff list and per-class collapsible buff sections, and reports user
// intent through callbacks. It owns no buff state.

export interface PanelCallbacks {
  onToggle: (buffId: string) => void;
  onSetWeapon: (buffId: string, weapon: string) => void;
  onClear: () => void;
}

const COLLAPSED_KEY = 'ddbbt-collapsed';
const DOCK_TOP_KEY = 'ddbbt-dock-top';
const classKey = (cls: string) => `ddbbt-class:${cls}`;

export class BuffPanel {
  readonly root: HTMLElement;
  private body!: HTMLElement;
  private activeList!: HTMLElement;
  private count!: HTMLElement;
  private summaryEl!: HTMLElement;
  private dock!: HTMLElement;
  private buffButtons = new Map<string, HTMLElement[]>();
  private sections: {
    el: HTMLElement;
    buttons: HTMLElement[];
    subgroups: { el: HTMLElement; buttons: HTMLElement[] }[];
  }[] = [];

  constructor(private readonly callbacks: PanelCallbacks) {
    this.root = document.createElement('div');
    this.root.className = 'ddbbt-panel ddbbt-sidebar';
    if (localStorage.getItem(COLLAPSED_KEY) === '1') {
      this.root.classList.add('ddbbt-collapsed');
    }
    this.build();
  }

  private build(): void {
    // Dock — the collapsed affordance: a draggable tab plus a live summary of
    // active buffs. Kept outside the shell so it stays visible when collapsed.
    this.dock = document.createElement('div');
    this.dock.className = 'ddbbt-dock';
    const savedTop = localStorage.getItem(DOCK_TOP_KEY);
    if (savedTop) this.dock.style.top = savedTop;

    const tab = document.createElement('button');
    tab.className = 'ddbbt-tab';
    tab.textContent = '⚔';
    tab.title = 'Buff Tracker — click to open, drag to move';
    this.summaryEl = document.createElement('div');
    this.summaryEl.className = 'ddbbt-summary';
    this.dock.append(tab, this.summaryEl);
    this.enableDrag(tab);

    // Shell — the expandable panel (header + body).
    const shell = document.createElement('div');
    shell.className = 'ddbbt-shell';

    const header = document.createElement('div');
    header.className = 'ddbbt-header';
    header.innerHTML =
      `<span class="ddbbt-title">⚔ Buff Tracker</span>` +
      `<span class="ddbbt-count"></span>` +
      `<button class="ddbbt-collapse" title="Collapse">›</button>`;
    this.count = header.querySelector('.ddbbt-count')!;
    header.querySelector('.ddbbt-collapse')!.addEventListener('click', () =>
      this.setCollapsed(true),
    );

    this.body = document.createElement('div');
    this.body.className = 'ddbbt-body';

    // Active buffs section (top).
    const activeLabel = document.createElement('div');
    activeLabel.className = 'ddbbt-section-label';
    activeLabel.textContent = 'Active';
    this.activeList = document.createElement('ul');
    this.activeList.className = 'ddbbt-active-list';
    this.body.append(activeLabel, this.activeList);

    // Search box — filters buffs by name across every class.
    const searchWrap = document.createElement('div');
    searchWrap.className = 'ddbbt-search-wrap';
    const search = document.createElement('input');
    search.type = 'search';
    search.className = 'ddbbt-search';
    search.placeholder = 'Search buffs…';
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'ddbbt-search-clear ddbbt-hidden';
    clear.textContent = '×';
    clear.title = 'Clear search';
    const onSearch = () => {
      this.applyFilter(search.value);
      clear.classList.toggle('ddbbt-hidden', search.value.length === 0);
    };
    search.addEventListener('input', onSearch);
    clear.addEventListener('click', () => {
      search.value = '';
      onSearch();
      search.focus();
    });
    searchWrap.append(search, clear);
    this.body.appendChild(searchWrap);

    // Per-class collapsible buff sections (subclass entries nested inside).
    for (const group of buffsByClass()) {
      this.body.appendChild(this.buildClassSection(group));
    }

    shell.append(header, this.body);
    this.root.append(this.dock, shell);
  }

  /**
   * Make the tab draggable vertically so it can be moved clear of D&D Beyond's
   * own side rail. A small movement threshold distinguishes a drag from a click
   * (which opens the panel); the position is persisted.
   */
  private enableDrag(tab: HTMLElement): void {
    let dragging = false;
    let moved = false;
    let startY = 0;
    let startTop = 0;

    tab.addEventListener('pointerdown', (e) => {
      dragging = true;
      moved = false;
      startY = e.clientY;
      startTop = this.dock.getBoundingClientRect().top;
      tab.setPointerCapture(e.pointerId);
    });
    tab.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dy = e.clientY - startY;
      if (Math.abs(dy) > 3) moved = true;
      const max = window.innerHeight - this.dock.offsetHeight;
      const top = Math.min(Math.max(startTop + dy, 0), Math.max(max, 0));
      this.dock.style.top = `${top}px`;
    });
    tab.addEventListener('pointerup', (e) => {
      dragging = false;
      tab.releasePointerCapture(e.pointerId);
      if (moved) localStorage.setItem(DOCK_TOP_KEY, this.dock.style.top);
    });
    tab.addEventListener('click', (e) => {
      // Suppress the click that ends a drag; otherwise open the panel.
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
        return;
      }
      this.setCollapsed(false);
    });
  }

  /** Update the collapsed-state summary chips (e.g. "+2 AC", "+1 Longbow"). */
  private renderSummary(chips: string[]): void {
    this.summaryEl.replaceChildren();
    for (const text of chips) {
      const chip = document.createElement('span');
      chip.className = 'ddbbt-summary-chip';
      chip.textContent = text;
      this.summaryEl.appendChild(chip);
    }
  }

  /**
   * Filter buff buttons by name. Matching buttons stay visible and their class
   * section is force-expanded for the duration of the search; sections with no
   * matches are hidden. Clearing the search restores the saved collapse state.
   */
  private applyFilter(query: string): void {
    const q = query.trim().toLowerCase();
    for (const { el, buttons, subgroups } of this.sections) {
      let anyVisible = false;
      for (const btn of buttons) {
        const match = !q || (btn.dataset.name ?? '').includes(q);
        btn.classList.toggle('ddbbt-hidden', !match);
        if (match) anyVisible = true;
      }
      // Hide a subgroup divider when none of its buffs match the search.
      for (const sub of subgroups) {
        const subVisible = sub.buttons.some((b) => !b.classList.contains('ddbbt-hidden'));
        sub.el.classList.toggle('ddbbt-hidden', Boolean(q) && !subVisible);
      }
      el.classList.toggle('ddbbt-hidden', Boolean(q) && !anyVisible);
      el.classList.toggle('ddbbt-search-open', Boolean(q) && anyVisible);
    }
  }

  /** Create a buff toggle button and register it for highlighting/filtering. */
  private makeButton(buff: Buff, into: HTMLElement, collect: HTMLElement[]): void {
    const btn = document.createElement('button');
    btn.className = 'ddbbt-buff-btn';
    btn.dataset.buffId = buff.id;
    btn.dataset.name = buff.name.toLowerCase();
    const badge = buff.concentration ? `<span class="ddbbt-badge">C</span>` : '';
    btn.innerHTML = `<span>${buff.name}</span>${badge}`;
    btn.addEventListener('click', () => this.callbacks.onToggle(buff.id));
    into.appendChild(btn);
    collect.push(btn);
    const existing = this.buffButtons.get(buff.id) ?? [];
    existing.push(btn);
    this.buffButtons.set(buff.id, existing);
  }

  private buildClassSection(group: ClassGroup): HTMLElement {
    const cls = group.className;
    const section = document.createElement('div');
    section.className = 'ddbbt-class-section';
    // Collapsed by default; only expand if the user previously expanded this class.
    if (localStorage.getItem(classKey(cls)) !== '1') section.classList.add('ddbbt-section-collapsed');

    const header = document.createElement('button');
    header.className = 'ddbbt-class-header';
    header.innerHTML = `<span class="ddbbt-chevron">▾</span><span>${cls}</span>`;
    header.addEventListener('click', () => {
      const collapsed = section.classList.toggle('ddbbt-section-collapsed');
      localStorage.setItem(classKey(cls), collapsed ? '0' : '1');
    });

    const content = document.createElement('div');
    content.className = 'ddbbt-class-content';
    const sectionButtons: HTMLElement[] = [];
    const subgroups: { el: HTMLElement; buttons: HTMLElement[] }[] = [];

    // General (base-class) buffs first.
    if (group.general.length) {
      const list = document.createElement('div');
      list.className = 'ddbbt-class-buffs';
      for (const buff of group.general) this.makeButton(buff, list, sectionButtons);
      content.appendChild(list);
    }

    // Then a labelled divider per subclass / infusion / invocation.
    for (const sub of group.subgroups) {
      const wrap = document.createElement('div');
      wrap.className = 'ddbbt-subgroup';
      const label = document.createElement('div');
      label.className = 'ddbbt-subgroup-label';
      label.textContent = sub.name;
      const list = document.createElement('div');
      list.className = 'ddbbt-class-buffs';
      const subButtons: HTMLElement[] = [];
      for (const buff of sub.buffs) this.makeButton(buff, list, subButtons);
      wrap.append(label, list);
      content.appendChild(wrap);
      sectionButtons.push(...subButtons);
      subgroups.push({ el: wrap, buttons: subButtons });
    }

    section.append(header, content);
    this.sections.push({ el: section, buttons: sectionButtons, subgroups });
    return section;
  }

  private setCollapsed(collapsed: boolean): void {
    this.root.classList.toggle('ddbbt-collapsed', collapsed);
    localStorage.setItem(COLLAPSED_KEY, collapsed ? '1' : '0');
  }

  /** Re-render to reflect the active buffs, weapon names, and collapsed summary. */
  render(active: ActiveBuff[], weapons: string[] = [], summary: string[] = []): void {
    const activeSet = new Set(active.map((a) => a.id));

    // Highlight active spells everywhere they appear (a spell can be in several classes).
    for (const [id, buttons] of this.buffButtons) {
      const isActive = activeSet.has(id);
      for (const btn of buttons) btn.classList.toggle('ddbbt-active', isActive);
    }

    this.count.textContent = active.length ? String(active.length) : '';
    this.renderSummary(summary);
    this.activeList.replaceChildren();

    if (!active.length) {
      const empty = document.createElement('li');
      empty.className = 'ddbbt-empty';
      empty.textContent = 'No active buffs.';
      this.activeList.appendChild(empty);
      return;
    }

    for (const entry of active) {
      const buff = getBuff(entry.id);
      if (!buff) continue;
      const item = document.createElement('li');
      item.className = 'ddbbt-active-item';

      const name = document.createElement('span');
      name.className = 'ddbbt-active-name';
      name.textContent = buff.name;
      item.appendChild(name);

      if (buff.concentration) {
        const c = document.createElement('span');
        c.className = 'ddbbt-badge';
        c.textContent = 'Conc';
        item.appendChild(c);
      }
      if (buff.reminder) {
        const r = document.createElement('span');
        r.className = 'ddbbt-reminder';
        r.textContent = buff.reminder;
        item.appendChild(r);
      }

      const remove = document.createElement('button');
      remove.className = 'ddbbt-remove';
      remove.textContent = '×';
      remove.title = `Remove ${buff.name}`;
      remove.addEventListener('click', () => this.callbacks.onToggle(entry.id));
      item.appendChild(remove);

      // Weapon-targeting buffs get a weapon picker.
      if (buff.weapon) {
        item.appendChild(this.buildWeaponSelect(entry, weapons));
      }

      this.activeList.appendChild(item);
    }
  }

  private buildWeaponSelect(entry: ActiveBuff, weapons: string[]): HTMLElement {
    const select = document.createElement('select');
    select.className = 'ddbbt-weapon-select';
    if (!weapons.length) {
      const opt = document.createElement('option');
      opt.textContent = 'No weapons found';
      select.appendChild(opt);
      select.disabled = true;
      return select;
    }
    for (const weapon of weapons) {
      const opt = document.createElement('option');
      opt.value = weapon;
      opt.textContent = weapon;
      if (weapon === entry.weapon) opt.selected = true;
      select.appendChild(opt);
    }
    select.addEventListener('change', () =>
      this.callbacks.onSetWeapon(entry.id, select.value),
    );
    return select;
  }
}
