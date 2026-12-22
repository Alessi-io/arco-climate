/**
 * `arco-climate-modes`: a bar with one icon button per hvac mode. The button of the current
 * mode is colored; tapping a mode switches the device (or opens a menu when several devices
 * offer that mode). Companion of the thermostat card, same file, same editor look.
 */
import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import { consumeHeld, handleAction, pressEnd, pressStart } from './actions';
import { modeLabel, t } from './localize';
import {
  buttonModels,
  barEdge,
  defaultButtonWidth,
  deviceInfos,
  offTargets,
  placeMenu,
  resolveModesConfig,
  watchedEntities,
  type ButtonModel,
  type MenuItem,
  type ModesCardConfig,
  type ResolvedModesConfig,
} from './modes-logic';
import type { ActionConfig, HomeAssistant } from './types';
import './modes-editor';

export class ArcoClimateModes extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _menuMode: { state: true },
  };

  declare hass?: HomeAssistant;
  declare _config?: ResolvedModesConfig;
  /** Mode whose menu is open. */
  declare _menuMode?: string;

  private _watched: string[] = [];
  private _anchor?: HTMLElement;

  /* ---------- Home Assistant card API ---------- */

  static getConfigElement(): HTMLElement {
    return document.createElement('arco-climate-modes-editor');
  }

  static getStubConfig(hass?: HomeAssistant): ModesCardConfig {
    const ids = Object.keys(hass?.states ?? {})
      .filter((id) => id.startsWith('climate.'))
      .slice(0, 3);
    return { type: 'custom:arco-climate-modes', entities: ids.map((entity) => ({ entity })) };
  }

  setConfig(config: ModesCardConfig): void {
    this._config = resolveModesConfig(config);
    this._watched = watchedEntities(this._config);
    this._closeMenu();
  }

  getCardSize(): number {
    return 1;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto', min_columns: 3 };
  }

  /* ---------- lifecycle ---------- */

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._closeMenu();
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this._config) return false;
    if (changed.has('_config') || changed.has('_menuMode')) return true;
    const old = changed.get('hass') as HomeAssistant | undefined;
    if (!old || !this.hass) return true;
    if (old.language !== this.hass.language) return true;
    return this._watched.some((id) => old.states[id] !== this.hass!.states[id]);
  }

  protected updated(): void {
    if (this._menuMode) this._showMenu();
  }

  /* ---------- actions ---------- */

  private _setMode(entityId: string | string[], mode: string) {
    void this.hass?.callService('climate', 'set_hvac_mode', { entity_id: entityId, hvac_mode: mode });
  }

  private _onButton(model: ButtonModel, anchor: HTMLElement) {
    const custom = this._config!.buttons[model.mode]?.tap_action;
    if (custom) {
      this._closeMenu();
      handleAction(this, this.hass!, custom, model.items[0]?.device.id);
      return;
    }
    if (model.kind === 'all') {
      // `off` never opens a menu: it switches off every device that is on
      this._closeMenu();
      const targets = offTargets(deviceInfos(this._config!, this.hass!));
      if (targets.length) this._setMode(targets, 'off');
    } else if (model.kind === 'menu') {
      if (this._menuMode === model.mode) this._closeMenu();
      else this._openMenu(model.mode, anchor);
    } else if (model.kind === 'direct' && !model.disabled) {
      this._closeMenu();
      this._setMode(model.items[0].device.id, model.mode);
    }
  }

  private _onItem(model: ButtonModel, item: MenuItem) {
    const action = item.device.config.tap_action;
    // a custom action always works; only the default one (switching the device on) is blocked
    if (item.disabled && !action) return;
    this._closeMenu();
    if (action) handleAction(this, this.hass!, action, item.device.id);
    else this._setMode(item.device.id, model.mode);
  }

  /** click / pointer events with tap and hold, shared by the buttons and the menu items. */
  private _press(onTap: () => void, hold: ActionConfig | undefined, entityId: string | undefined, onHold?: () => void) {
    return {
      click: (ev: Event) => {
        if (consumeHeld(ev.currentTarget as HTMLElement)) return;
        onTap();
      },
      down: (ev: Event) =>
        pressStart(
          ev.currentTarget as HTMLElement,
          hold
            ? () => {
                onHold?.();
                handleAction(this, this.hass!, hold, entityId);
              }
            : undefined,
        ),
      up: (ev: Event) => pressEnd(ev.currentTarget as HTMLElement),
      menu: (ev: Event) => {
        if (hold) ev.preventDefault();
      },
    };
  }

  /* ---------- menu ---------- */

  private _openMenu(mode: string, anchor: HTMLElement) {
    this._anchor = anchor;
    this._menuMode = mode;
    window.addEventListener('pointerdown', this._outside, true);
    window.addEventListener('keydown', this._onKey, true);
    window.addEventListener('scroll', this._onScroll, true);
    window.addEventListener('resize', this._closeMenu);
  }

  private _closeMenu = () => {
    window.removeEventListener('pointerdown', this._outside, true);
    window.removeEventListener('keydown', this._onKey, true);
    window.removeEventListener('scroll', this._onScroll, true);
    window.removeEventListener('resize', this._closeMenu);
    this._anchor = undefined;
    if (this._menuMode !== undefined) this._menuMode = undefined;
  };

  private _outside = (ev: Event) => {
    const path = ev.composedPath();
    const menu = this.renderRoot.querySelector('.menu');
    if ((menu && path.includes(menu)) || (this._anchor && path.includes(this._anchor))) return;
    this._closeMenu();
  };

  private _onKey = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape') this._closeMenu();
  };

  private _onScroll = (ev: Event) => {
    const menu = this.renderRoot.querySelector('.menu');
    if (menu && ev.composedPath().includes(menu)) return;
    this._closeMenu();
  };

  /** Puts the menu in the top layer (never clipped by the dashboard) and places it under its button. */
  private _showMenu() {
    const menu = this.renderRoot.querySelector<HTMLElement>('.menu');
    if (!menu || !this._anchor) return;
    try {
      if (!menu.matches(':popover-open')) (menu as HTMLElement & { showPopover?: () => void }).showPopover?.();
    } catch {
      /* no popover support: it stays a fixed-position element */
    }
    const size = menu.getBoundingClientRect();
    const pos = placeMenu(
      this._anchor.getBoundingClientRect(),
      { width: size.width, height: size.height },
      { width: window.innerWidth, height: window.innerHeight },
    );
    menu.style.left = `${pos.left}px`;
    menu.style.top = `${pos.top}px`;
  }

  /* ---------- render ---------- */

  protected render(): TemplateResult {
    const cfg = this._config!;
    const models = buttonModels(cfg, this.hass);
    const w = defaultButtonWidth(models.length, barEdge(cfg), cfg.button_gap);
    const c = cfg.colors;

    const vars = {
      '--acm-bg': c.background,
      '--acm-bar': c.bar,
      '--acm-icon': c.icon,
      '--acm-icon-active': c.icon_active,
      '--acm-menu': c.menu,
      '--acm-menu-text': c.menu_text,
      '--acm-menu-icon': c.menu_icon,
      '--acm-menu-sel': c.menu_selected,
      '--acm-menu-sel-text': c.menu_selected_text,
      '--acm-w': cfg.button_width ? `${cfg.button_width}px` : `calc((100cqw - ${w.subtract}px) / ${w.divide})`,
      '--acm-h': `${cfg.button_height}px`,
      '--acm-gap': `${cfg.button_gap}px`,
      '--acm-pad': `${cfg.bar_padding}px`,
      '--acm-border': c.border,
      '--acm-border-w': `${cfg.border ? cfg.border_width : 0}px`,
      '--acm-icon-size': `${cfg.icon_size}px`,
      '--acm-menu-fs': `${cfg.menu_font_size}px`,
    };

    const open = models.find((m) => m.mode === this._menuMode && m.kind === 'menu');

    return html`
      <ha-card style=${styleMap(vars)}>
        <div class="wrap">
          <div class="bar" role="toolbar">${models.map((m) => this._renderButton(m))}</div>
        </div>
        ${open ? this._renderMenu(open) : nothing}
      </ha-card>
    `;
  }

  private _renderButton(m: ButtonModel): TemplateResult {
    const cfg = this._config!;
    const bc = cfg.buttons[m.mode];
    // a custom tap action always works, whatever the devices are doing
    const dim = m.disabled && !bc?.tap_action;
    const label = this._modeName(m.mode);
    const press = this._press(
      () => undefined,
      bc?.hold_action,
      m.items[0]?.device.id,
    );
    return html`<button
      class="btn ${m.active ? 'active' : ''} ${dim ? 'dim' : ''}"
      type="button"
      style=${m.active ? `background:${cfg.colors[m.mode]}` : ''}
      aria-label=${label}
      title=${label}
      aria-pressed=${m.active ? 'true' : 'false'}
      aria-disabled=${dim ? 'true' : 'false'}
      aria-haspopup=${m.kind === 'menu' ? 'menu' : 'false'}
      aria-expanded=${m.kind === 'menu' ? String(this._menuMode === m.mode) : nothing}
      @click=${(ev: Event) => {
        if (consumeHeld(ev.currentTarget as HTMLElement)) return;
        this._onButton(m, ev.currentTarget as HTMLElement);
      }}
      @pointerdown=${press.down}
      @pointerup=${press.up}
      @pointercancel=${press.up}
      @pointerleave=${press.up}
      @contextmenu=${press.menu}
    >
      <ha-icon .icon=${m.icon}></ha-icon>
    </button>`;
  }

  private _renderMenu(m: ButtonModel): TemplateResult {
    return html`<div class="menu" popover="manual" role="menu" aria-label=${this._modeName(m.mode)}>
      ${m.items.map((item) => {
        const dev = item.device;
        const press = this._press(() => this._onItem(m, item), dev.config.hold_action, dev.id, () => this._closeMenu());
        const dim = item.disabled && !dev.config.tap_action;
        return html`<button
          class="item ${item.selected ? 'selected' : ''} ${dim ? 'dim' : ''}"
          type="button"
          role="menuitem"
          aria-disabled=${dim ? 'true' : 'false'}
          @click=${press.click}
          @pointerdown=${press.down}
          @pointerup=${press.up}
          @pointercancel=${press.up}
          @pointerleave=${press.up}
          @contextmenu=${press.menu}
        >
          ${dev.config.icon ? html`<ha-icon .icon=${dev.config.icon}></ha-icon>` : nothing}
          <span class="name">${dev.name}</span>
        </button>`;
      })}
    </div>`;
  }

  private _modeName(mode: string): string {
    return modeLabel(this.hass, mode);
  }

  static styles = css`
    :host {
      display: block;
    }

    ha-card {
      display: block;
      box-sizing: border-box;
      background: var(--acm-bg);
      box-shadow: none;
      border: none;
      overflow: visible;
      --ha-card-background: transparent;
      --ha-card-box-shadow: none;
      --ha-card-border-width: 0px;
    }

    /* the bar is always centered; the container gives 100cqw = card width to the default button width */
    .wrap {
      container-type: inline-size;
      box-sizing: border-box;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--primary-font-family, Roboto, 'Helvetica Neue', Arial, sans-serif);
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }
    .bar {
      box-sizing: border-box;
      max-width: 100%;
      display: flex;
      align-items: center;
      gap: var(--acm-gap);
      padding: var(--acm-pad);
      border: var(--acm-border-w) solid var(--acm-border);
      border-radius: 999px;
      background: var(--acm-bar);
    }

    .btn {
      flex: 0 1 auto;
      box-sizing: border-box;
      width: var(--acm-w);
      min-width: 0;
      height: var(--acm-h);
      padding: 0;
      border: 0;
      border-radius: 999px;
      display: grid;
      place-items: center;
      background: transparent;
      color: var(--acm-icon);
      cursor: pointer;
      font: inherit;
      --mdc-icon-size: var(--acm-icon-size);
      transition: background-color 0.2s ease;
    }
    .btn ha-icon {
      display: flex;
      pointer-events: none;
    }
    .btn.active {
      color: var(--acm-icon-active);
    }
    .btn.dim {
      opacity: 0.35;
      cursor: default;
    }

    /* ---------- menu (top layer, never clipped by the dashboard) ---------- */
    .menu {
      position: fixed;
      inset: auto;
      margin: 0;
      box-sizing: border-box;
      min-width: 200px;
      max-width: calc(100vw - 16px);
      max-height: calc(100vh - 16px);
      overflow: auto;
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 2px 4px;
      border: 0;
      border-radius: 16px;
      background: var(--acm-menu);
      color: var(--acm-menu-text);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
      font-family: var(--primary-font-family, Roboto, 'Helvetica Neue', Arial, sans-serif);
      font-size: var(--acm-menu-fs);
      user-select: none;
    }
    .item {
      box-sizing: border-box;
      width: 100%;
      min-height: 44px;
      padding: 0 16px;
      border: 0;
      border-radius: 14px;
      display: flex;
      align-items: center;
      gap: 12px;
      flex: none;
      background: transparent;
      color: inherit;
      font: inherit;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .item ha-icon {
      flex: none;
      /* HA's ha-icon has no display rule: left inline, its ha-svg-icon is aligned on the text baseline
         (vertical-align: middle), which pushes the glyph down more and more as the text gets bigger.
         A flex box makes it sit exactly in the middle of the row. */
      display: flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      color: var(--acm-menu-icon);
      --mdc-icon-size: 20px;
    }
    .item .name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .item.selected {
      background: var(--acm-menu-sel);
      color: var(--acm-menu-sel-text);
    }
    .item.selected ha-icon {
      color: inherit;
    }
    .item.dim {
      opacity: 0.4;
      cursor: default;
    }
    .btn:focus-visible,
    .item:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
  `;
}

if (!customElements.get('arco-climate-modes')) {
  customElements.define('arco-climate-modes', ArcoClimateModes);
}

const w = window as unknown as { customCards?: Array<Record<string, unknown>> };
w.customCards = w.customCards || [];
if (!w.customCards.some((c) => c.type === 'arco-climate-modes')) {
  w.customCards.push({
    type: 'arco-climate-modes',
    name: t(undefined, 'card.modes.name'),
    description: t(undefined, 'card.modes.description'),
    preview: true,
  });
}

declare global {
  interface HTMLElementTagNameMap {
    'arco-climate-modes': ArcoClimateModes;
  }
}
