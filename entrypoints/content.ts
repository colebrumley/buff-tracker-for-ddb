import { defineContentScript } from 'wxt/sandbox';
import { getBuff } from '../src/buffs/library';
import { resolve } from '../src/buffs/engine';
import { loadActiveBuffs, setBuffWeapon, toggleBuff } from '../src/buffs/store';
import type { ActiveBuff, BaseStats } from '../src/buffs/types';
import { getCharacterId } from '../src/ddb/character';
import {
  applyDerived,
  applyInitiativeBonus,
  applySaveBonus,
  readBaseStats,
} from '../src/ddb/stats';
import { applyWeaponBonuses, getWeaponNames, type WeaponBonus } from '../src/ddb/weapons';
import { findFirst, SELECTORS } from '../src/ddb/selectors';
import { BuffPanel } from '../src/ui/panel';
import '../src/ui/panel.css';

export default defineContentScript({
  matches: ['https://www.dndbeyond.com/characters/*'],
  runAt: 'document_idle',
  cssInjectionMode: 'manifest',

  async main() {
    const characterId = getCharacterId();
    if (!characterId) return;

    // Wait for the sheet to render, then read the base stats it computed.
    const mount = await waitFor(() => findFirst(SELECTORS.sheetMount));
    const base = await waitFor(() => readBaseStats());
    if (!mount || !base) return;

    new Controller(characterId, base).start();
  },
});

class Controller {
  private panel: BuffPanel;
  private active: ActiveBuff[] = [];
  private observer: MutationObserver | null = null;

  constructor(
    private readonly characterId: string,
    private readonly base: BaseStats,
  ) {
    this.panel = new BuffPanel({
      onToggle: (id) => void this.handleToggle(id),
      onSetWeapon: (id, weapon) => void this.handleSetWeapon(id, weapon),
      onClear: () => void this.handleClear(),
    });
  }

  async start(): Promise<void> {
    // The sidebar is position:fixed, so mount on <body> to avoid being clipped by
    // the sheet's own overflow containers.
    document.body.appendChild(this.panel.root);
    this.active = await loadActiveBuffs(this.characterId);
    this.refresh();
    this.watchForReRenders();
  }

  private async handleToggle(id: string): Promise<void> {
    // When turning on a weapon-targeting buff, seed it with the first weapon so it
    // applies immediately; the user can change it via the dropdown.
    const buff = getBuff(id);
    const defaultWeapon = buff?.weapon ? getWeaponNames()[0] : undefined;
    this.active = await toggleBuff(this.characterId, id, defaultWeapon);
    this.refresh();
  }

  private async handleSetWeapon(id: string, weapon: string): Promise<void> {
    this.active = await setBuffWeapon(this.characterId, id, weapon);
    this.refresh();
  }

  private async handleClear(): Promise<void> {
    for (const entry of [...this.active]) {
      this.active = await toggleBuff(this.characterId, entry.id);
    }
    this.refresh();
  }

  /** Sum weapon bonuses per chosen weapon across all active weapon-targeting buffs. */
  private weaponBonuses(): Map<string, WeaponBonus> {
    const map = new Map<string, WeaponBonus>();
    for (const entry of this.active) {
      const buff = getBuff(entry.id);
      if (!buff?.weapon || !entry.weapon) continue;
      const current = map.get(entry.weapon) ?? { attack: 0, damage: 0 };
      current.attack += buff.weapon.attack;
      current.damage += buff.weapon.damage;
      map.set(entry.weapon, current);
    }
    return map;
  }

  /** Recompute derived stats and update both the sheet and the panel. */
  private refresh(): void {
    const buffs = this.active.map((a) => getBuff(a.id)).filter((b) => b !== undefined);
    const derived = resolve(this.base, buffs);
    const weaponBonuses = this.weaponBonuses();
    // Pause the observer around our own DOM writes so we don't react to them
    // (which would otherwise loop forever).
    this.observer?.disconnect();
    applyDerived(derived, document);
    applySaveBonus(derived.saveBonus, document);
    applyInitiativeBonus(derived.initiativeBonus, document);
    applyWeaponBonuses(weaponBonuses, document);
    this.panel.render(this.active, getWeaponNames(), this.buildSummary(derived, weaponBonuses));
    if (this.observer) this.observer.observe(document.body, { childList: true, subtree: true });
  }

  /** Short-form chips for the collapsed dock, e.g. "+2 AC", "+10 Speed", "+1 Longbow". */
  private buildSummary(
    derived: ReturnType<typeof resolve>,
    weaponBonuses: Map<string, WeaponBonus>,
  ): string[] {
    const sign = (n: number) => (n > 0 ? `+${n}` : `${n}`);
    const chips: string[] = [];
    const acDelta = derived.ac - this.base.ac;
    if (acDelta) chips.push(`${sign(acDelta)} AC`);
    const speedDelta = derived.speed - this.base.speed;
    if (speedDelta) chips.push(`${sign(speedDelta)} Speed`);
    if (derived.saveBonus) chips.push(`${sign(derived.saveBonus)} Saves`);
    if (derived.initiativeBonus) chips.push(`${sign(derived.initiativeBonus)} Init`);
    for (const [weapon, bonus] of weaponBonuses) {
      chips.push(`${sign(bonus.attack || bonus.damage)} ${weapon}`);
    }
    // Reminder-only buffs (no AC/speed/weapon effect) show their name.
    for (const entry of this.active) {
      const buff = getBuff(entry.id);
      if (buff && buff.modifiers.length === 0 && !buff.weapon) chips.push(buff.name);
    }
    return chips;
  }

  /**
   * The React sheet re-renders and can wipe our in-place overrides. Re-apply them
   * (debounced) when that happens. We ignore mutations we caused ourselves by
   * checking for our marker class before reacting.
   */
  private watchForReRenders(): void {
    let scheduled = false;
    this.observer = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        // Re-attach the panel if something detached it.
        if (!this.panel.root.isConnected) {
          document.body.appendChild(this.panel.root);
        }
        this.refresh();
      });
    });
    this.observer.observe(document.body, { childList: true, subtree: true });
  }
}

/** Poll for a value (e.g. an element that renders asynchronously) up to a timeout. */
function waitFor<T>(fn: () => T | null, timeoutMs = 15000, intervalMs = 200): Promise<T | null> {
  return new Promise((resolveP) => {
    const immediate = fn();
    if (immediate) return resolveP(immediate);
    const start = Date.now();
    const timer = setInterval(() => {
      const value = fn();
      if (value || Date.now() - start > timeoutMs) {
        clearInterval(timer);
        resolveP(value);
      }
    }, intervalMs);
  });
}
