/**
 * Visual editor of the modes bar card. Same building blocks as the thermostat editor
 * (shared `EditorBase`, `ha-form`, the color field): devices you can reorder, the buttons
 * you want and what they do, sizes, colors.
 */
import { html, nothing, type TemplateResult } from 'lit';
import { keyed } from 'lit/directives/keyed.js';

import { fireEvent } from './actions';
import { colorToCss, sameColor } from './appearance';
import './color-field';
import { EditorBase } from './editor-base';
import { modeLabel, t } from './localize';
import {
  DEFAULT_MODES,
  MODES_COLORS,
  MODES_SIZES,
  MODE_ICONS,
  MODE_ORDER,
  normalizeDevices,
  type ModesButtonConfig,
  type ModesCardConfig,
  type ModesDeviceConfig,
} from './modes-logic';

type EditorConfig = Omit<ModesCardConfig, 'entities'> & { entities: ModesDeviceConfig[] };
type FormEvent = CustomEvent<{ value: Record<string, any> }>;

const SIZE_KEYS = ['button_width', 'button_height', 'button_gap', 'bar_padding', 'icon_size', 'menu_font_size'] as const;
const GENERAL_COLORS = ['background', 'bar', 'icon', 'icon_active'] as const;
const MENU_COLORS = ['menu', 'menu_text', 'menu_icon', 'menu_selected', 'menu_selected_text'] as const;

/** Drops what ha-form leaves behind for empty fields. */
function clean<T extends Record<string, any>>(v: T): T {
  const out: Record<string, any> = {};
  for (const [k, val] of Object.entries(v)) {
    if (val === undefined || val === null || val === '') continue;
    out[k] = val;
  }
  return out as T;
}

export class ArcoClimateModesEditor extends EditorBase {
  static properties = {
    ...EditorBase.properties,
    _config: { state: true },
    _addKey: { state: true },
  };

  declare _config?: EditorConfig;
  declare _addKey: number;

  constructor() {
    super();
    this._open = new Set(['s:devices']);
    this._addKey = 0;
  }

  setConfig(config: ModesCardConfig): void {
    this._config = { ...config, entities: normalizeDevices(config.entities) };
  }

  /* ------------------------------------------------------------------ */
  /* state helpers                                                       */
  /* ------------------------------------------------------------------ */

  private _emit(config: EditorConfig) {
    this._config = config;
    fireEvent(this, 'config-changed', { config });
  }

  private get _modes(): string[] {
    return this._config?.modes?.length ? this._config.modes : [...DEFAULT_MODES];
  }

  private _label = (schema: { name?: string; title?: string }): string => {
    if (schema.title) return schema.title;
    return t(this.hass, `editor.m.${schema.name ?? ''}`);
  };

  private _helperFor =
    (kind: 'button' | 'item') =>
    (schema: { name?: string }): string => {
      if (schema.name === 'tap_action') return t(this.hass, kind === 'button' ? 'editor.m.tap_button_help' : 'editor.m.tap_item_help');
      if (schema.name === 'button_width') return t(this.hass, 'editor.m.button_width_help');
      return '';
    };

  /* ------------------------------------------------------------------ */
  /* devices                                                             */
  /* ------------------------------------------------------------------ */

  private _addEntity(ev: FormEvent) {
    ev.stopPropagation();
    const id = ev.detail.value?.entity;
    if (!id) return;
    const cfg = this._config!;
    this._emit({ ...cfg, entities: [...cfg.entities, { entity: id }] });
    this._open = new Set(this._open).add(`e:${cfg.entities.length}`);
    this._addKey++;
  }

  private _setEntities(entities: ModesDeviceConfig[]) {
    this._emit({ ...this._config!, entities });
  }

  /** Device panels are indexed by position: close them when the order changes instead of mixing them up. */
  private _closeDevicePanels() {
    this._open = new Set([...this._open].filter((k) => !k.startsWith('e:')));
  }

  private _move(i: number, dir: -1 | 1) {
    const list = [...this._config!.entities];
    const j = i + dir;
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    this._closeDevicePanels();
    this._setEntities(list);
  }

  private _remove(i: number) {
    this._closeDevicePanels();
    this._setEntities(this._config!.entities.filter((_, k) => k !== i));
  }

  private _entityChanged(i: number, ev: FormEvent) {
    ev.stopPropagation();
    const id = ev.detail.value?.entity;
    const list = [...this._config!.entities];
    if (!id || id === list[i].entity) return;
    list[i] = { ...list[i], entity: id };
    this._setEntities(list);
  }

  private _deviceChanged(i: number, ev: FormEvent) {
    ev.stopPropagation();
    const list = [...this._config!.entities];
    list[i] = clean({ ...ev.detail.value, entity: ev.detail.value.entity || list[i].entity }) as ModesDeviceConfig;
    this._setEntities(list);
  }

  private _renderDevice(e: ModesDeviceConfig, i: number, n: number): TemplateResult {
    const h = this.hass;
    const key = `e:${i}`;
    const open = this._open.has(key);
    return html`
      <div class="ecard">
        <div class="ehead">
          <span class="prio" title=${t(h, 'editor.priority')}>${i + 1}</span>
          <ha-form
            class="grow"
            .hass=${h}
            .data=${{ entity: e.entity }}
            .schema=${[{ name: 'entity', selector: { entity: { domain: 'climate' } } }]}
            .computeLabel=${this._label}
            @value-changed=${(ev: FormEvent) => this._entityChanged(i, ev)}
          ></ha-form>
          ${this._icon('mdi:arrow-up', 'editor.move_up', () => this._move(i, -1), i === 0)}
          ${this._icon('mdi:arrow-down', 'editor.move_down', () => this._move(i, 1), i === n - 1)}
          ${this._icon(open ? 'mdi:chevron-up' : 'mdi:chevron-down', 'editor.expand', () => this._toggle(key))}
          ${this._icon('mdi:delete-outline', 'editor.remove', () => this._remove(i))}
        </div>
        ${open
          ? html`<div class="modes">
              <div class="help">${t(h, 'editor.m.device_help')}</div>
              ${this._form(
                e as Record<string, any>,
                [
                  { type: 'grid', name: '', schema: [{ name: 'name', selector: { text: {} } }, { name: 'icon', selector: { icon: {} } }] },
                  { name: 'tap_action', selector: { ui_action: { default_action: 'none' } } },
                  { name: 'hold_action', selector: { ui_action: { default_action: 'none' } } },
                ],
                (ev) => this._deviceChanged(i, ev),
                'item',
              )}
            </div>`
          : nothing}
      </div>
    `;
  }

  /** ha-form with the common label / helper callbacks. */
  private _form(
    data: Record<string, any>,
    schema: Array<Record<string, unknown>>,
    onChange: (ev: FormEvent) => void,
    kind: 'button' | 'item' = 'button',
  ): TemplateResult {
    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${schema}
      .computeLabel=${this._label}
      .computeHelper=${this._helperFor(kind)}
      @value-changed=${onChange}
    ></ha-form>`;
  }

  /* ------------------------------------------------------------------ */
  /* modes (buttons)                                                     */
  /* ------------------------------------------------------------------ */

  private _modesChanged(ev: FormEvent) {
    ev.stopPropagation();
    const picked = (ev.detail.value.modes as string[] | undefined) ?? [];
    const modes = MODE_ORDER.filter((m) => picked.includes(m));
    const cfg = { ...this._config! };
    if (modes.length === 0 || modes.join() === DEFAULT_MODES.join()) delete cfg.modes;
    else cfg.modes = modes;
    this._emit(cfg);
  }

  private _buttonChanged(mode: string, ev: FormEvent) {
    ev.stopPropagation();
    const cfg = { ...this._config! };
    const buttons: Record<string, ModesButtonConfig> = { ...(cfg.buttons ?? {}) };
    const next = clean(ev.detail.value) as ModesButtonConfig;
    if (Object.keys(next).length) buttons[mode] = next;
    else delete buttons[mode];
    if (Object.keys(buttons).length) cfg.buttons = buttons;
    else delete cfg.buttons;
    this._emit(cfg);
  }

  private _resetButton(mode: string) {
    const cfg = { ...this._config! };
    const buttons = { ...(cfg.buttons ?? {}) };
    delete buttons[mode];
    if (Object.keys(buttons).length) cfg.buttons = buttons;
    else delete cfg.buttons;
    this._emit(cfg);
  }

  private _renderModes(): TemplateResult {
    const h = this.hass;
    const opt = (value: string) => ({ value, label: modeLabel(h, value) });
    return html`
      <div class="help">${t(h, 'editor.m.modes_help')}</div>
      <ha-form
        .hass=${h}
        .data=${{ modes: this._modes }}
        .schema=${[{ name: 'modes', selector: { select: { multiple: true, mode: 'list', options: MODE_ORDER.map(opt) } } }]}
        .computeLabel=${this._label}
        @value-changed=${(ev: FormEvent) => this._modesChanged(ev)}
      ></ha-form>
      <div class="subtitle">${t(h, 'editor.m.buttons_title')}</div>
      ${this._modes.map((mode) => this._renderMode(mode))}
    `;
  }

  private _renderMode(mode: string): TemplateResult {
    const h = this.hass;
    const key = `m:${mode}`;
    const open = this._open.has(key);
    const own = this._config?.buttons?.[mode] ?? {};
    const custom = Object.keys(own).length > 0;
    const color = colorToCss(this._config?.colors?.[mode], MODES_COLORS[mode]);
    return html`
      <div class="mode">
        <button class="mhead" type="button" aria-expanded=${open} @click=${() => this._toggle(key)}>
          <span class="cdot" style="background:${color}"></span>
          <ha-icon .icon=${own.icon ?? MODE_ICONS[mode]}></ha-icon>
          <span class="mname">${modeLabel(h, mode)}</span>
          <span class="msum">${custom ? t(h, 'editor.customized') : ''}</span>
          <ha-icon .icon=${open ? 'mdi:chevron-up' : 'mdi:chevron-down'}></ha-icon>
        </button>
        ${open
          ? html`<div class="mbody">
              ${this._form(
                own as Record<string, any>,
                [
                  { name: 'icon', selector: { icon: { placeholder: MODE_ICONS[mode] } } },
                  { name: 'tap_action', selector: { ui_action: { default_action: 'none' } } },
                  { name: 'hold_action', selector: { ui_action: { default_action: 'none' } } },
                ],
                (ev) => this._buttonChanged(mode, ev),
                'button',
              )}
              ${custom
                ? html`<div class="row">
                    <button class="btn ghost" type="button" @click=${() => this._resetButton(mode)}>
                      <ha-icon icon="mdi:restore"></ha-icon>${t(h, 'editor.restore_default')}
                    </button>
                  </div>`
                : nothing}
            </div>`
          : nothing}
      </div>
    `;
  }

  /* ------------------------------------------------------------------ */
  /* sizes                                                               */
  /* ------------------------------------------------------------------ */

  private _sizesData(): Record<string, number | undefined> {
    const c = this._config ?? ({} as EditorConfig);
    return {
      button_width: c.button_width,
      button_height: c.button_height ?? MODES_SIZES.button_height,
      button_gap: c.button_gap ?? MODES_SIZES.button_gap,
      bar_padding: c.bar_padding ?? MODES_SIZES.bar_padding,
      icon_size: c.icon_size ?? MODES_SIZES.icon_size,
      menu_font_size: c.menu_font_size ?? MODES_SIZES.menu_font_size,
    };
  }

  private _sizesChanged(ev: FormEvent) {
    ev.stopPropagation();
    const cfg = { ...this._config! } as Record<string, any>;
    for (const k of SIZE_KEYS) {
      const raw = ev.detail.value[k];
      const n = typeof raw === 'number' ? raw : Number(raw);
      const def = (MODES_SIZES as Record<string, number>)[k];
      if (raw === undefined || raw === null || raw === '' || !Number.isFinite(n) || n <= 0 || n === def) delete cfg[k];
      else cfg[k] = n;
    }
    this._emit(cfg as EditorConfig);
  }

  private _renderSizes(): TemplateResult {
    const num = (name: string, min: number, max: number) => ({ name, selector: { number: { min, max, step: 1, mode: 'box', unit_of_measurement: 'px' } } });
    return html`
      <div class="help">${t(this.hass, 'editor.m.sizes_help')}</div>
      ${this._form(
        this._sizesData() as Record<string, any>,
        [
          { type: 'grid', name: '', schema: [num('button_width', 16, 400), num('button_height', 16, 160)] },
          { type: 'grid', name: '', schema: [num('button_gap', 0, 60), num('bar_padding', 0, 60)] },
          { type: 'grid', name: '', schema: [num('icon_size', 8, 80), num('menu_font_size', 8, 40)] },
        ],
        (ev) => this._sizesChanged(ev),
      )}
    `;
  }

  /* ------------------------------------------------------------------ */
  /* colors                                                              */
  /* ------------------------------------------------------------------ */

  private _colorEntry(key: string): { value: string; overridden: boolean } {
    const def = MODES_COLORS[key] ?? '#000000';
    const raw = this._config?.colors?.[key];
    return { value: colorToCss(raw, def), overridden: raw !== undefined && !sameColor(raw, def) };
  }

  private _colorChanged(key: string, value: string | undefined) {
    const colors: Record<string, string> = { ...(this._config?.colors ?? {}) };
    if (value === undefined || sameColor(value, MODES_COLORS[key])) delete colors[key];
    else colors[key] = value;
    const next = { ...this._config! };
    if (Object.keys(colors).length) next.colors = colors;
    else delete next.colors;
    this._emit(next);
  }

  private _colorField(key: string, label: string): TemplateResult {
    const { value, overridden } = this._colorEntry(key);
    return html`<arco-climate-color-field
      .label=${label}
      .value=${value}
      .overridden=${overridden}
      .resetLabel=${t(this.hass, 'editor.restore_default')}
      .alphaLabel=${t(this.hass, 'editor.opacity')}
      @color-changed=${(ev: CustomEvent<{ value: string }>) => this._colorChanged(key, ev.detail.value)}
      @color-reset=${() => this._colorChanged(key, undefined)}
    ></arco-climate-color-field>`;
  }

  private _borderToggled(ev: FormEvent) {
    ev.stopPropagation();
    const cfg = { ...this._config! } as Record<string, any>;
    if (ev.detail.value.border) cfg.border = true;
    else delete cfg.border;
    this._emit(cfg as EditorConfig);
  }

  private _borderWidthChanged(ev: FormEvent) {
    ev.stopPropagation();
    const cfg = { ...this._config! } as Record<string, any>;
    const raw = ev.detail.value.border_width;
    const n = typeof raw === 'number' ? raw : Number(raw);
    if (raw === undefined || raw === null || raw === '' || !Number.isFinite(n) || n <= 0 || n === MODES_SIZES.border_width) delete cfg.border_width;
    else cfg.border_width = n;
    this._emit(cfg as EditorConfig);
  }

  /** Border switch, thickness and color: the first thing of the colors section. */
  private _renderBorder(): TemplateResult {
    const h = this.hass;
    const c = this._config;
    return html`
      <div class="subtitle">${t(h, 'editor.m.border_title')}</div>
      ${this._form({ border: !!c?.border }, [{ name: 'border', selector: { boolean: {} } }], (ev) => this._borderToggled(ev))}
      <div class=${c?.border ? '' : 'inactive'}>
        ${this._form(
          { border_width: c?.border_width ?? MODES_SIZES.border_width },
          [{ name: 'border_width', selector: { number: { min: 1, max: 20, step: 1, mode: 'box', unit_of_measurement: 'px' } } }],
          (ev) => this._borderWidthChanged(ev),
        )}
        ${this._colorField('border', t(h, 'editor.m.color.border'))}
      </div>
    `;
  }

  private _borderCustom(): boolean {
    return !!this._config?.border || this._config?.border_width !== undefined;
  }

  private _anyColor(): boolean {
    return Object.keys(MODES_COLORS).some((k) => this._colorEntry(k).overridden);
  }

  private _renderColors(): TemplateResult {
    const h = this.hass;
    return html`
      <div class="help">${t(h, 'editor.colors_help')}</div>
      ${this._renderBorder()}
      <div class="subtitle">${t(h, 'editor.m.colors_bar')}</div>
      ${GENERAL_COLORS.map((k) => this._colorField(k, t(h, `editor.m.color.${k}`)))}
      <div class="subtitle">${t(h, 'editor.m.colors_menu')}</div>
      ${MENU_COLORS.map((k) => this._colorField(k, t(h, `editor.m.color.${k}`)))}
      <div class="subtitle">${t(h, 'editor.m.colors_modes')}</div>
      ${MODE_ORDER.map((m) => this._colorField(m, modeLabel(h, m)))}
      ${this._anyColor()
        ? html`<div class="row">
            <button class="btn ghost" type="button" @click=${() => this._resetColors()}>
              <ha-icon icon="mdi:restore"></ha-icon>${t(h, 'editor.restore_all_colors')}
            </button>
          </div>`
        : nothing}
    `;
  }

  private _resetColors() {
    const next = { ...this._config! };
    delete next.colors;
    this._emit(next);
  }

  /* ------------------------------------------------------------------ */
  /* rendering                                                           */
  /* ------------------------------------------------------------------ */

  protected render(): TemplateResult {
    if (!this._config || !this.hass) return html``;
    const h = this.hass;
    const list = this._config.entities;
    const used = list.map((e) => e.entity);
    const sizesCustom = SIZE_KEYS.some((k) => (this._config as Record<string, any>)[k] !== undefined);
    const modesCustom = !!this._config.modes || Object.keys(this._config.buttons ?? {}).length > 0;

    return html`
      <div class="editor">
        ${this._section(
          's:devices',
          t(h, 'editor.section.devices'),
          () => html`
            <div class="help">${t(h, 'editor.m.entities_help')}</div>
            ${list.length
              ? list.map((e, i) => this._renderDevice(e, i, list.length))
              : html`<div class="help empty">${t(h, 'editor.no_entities')}</div>`}
            ${keyed(
              this._addKey,
              html`<ha-form
                .hass=${h}
                .data=${{}}
                .schema=${[{ name: 'entity', selector: { entity: { domain: 'climate', exclude_entities: used } } }]}
                .computeLabel=${() => t(h, 'editor.add_entity')}
                @value-changed=${(ev: FormEvent) => this._addEntity(ev)}
              ></ha-form>`,
            )}
          `,
          undefined,
          'mdi:thermostat',
        )}
        ${this._section('s:modes', t(h, 'editor.m.section.modes'), () => this._renderModes(), modesCustom ? t(h, 'editor.customized') : undefined, 'mdi:gesture-tap-button')}
        ${this._section('s:sizes', t(h, 'editor.m.section.sizes'), () => this._renderSizes(), sizesCustom ? t(h, 'editor.customized') : undefined, 'mdi:open-in-new')}
        ${this._section('s:colors', t(h, 'editor.section.colors'), () => this._renderColors(), this._anyColor() || this._borderCustom() ? t(h, 'editor.customized') : undefined, 'mdi:palette')}
      </div>
    `;
  }
}

if (!customElements.get('arco-climate-modes-editor')) {
  customElements.define('arco-climate-modes-editor', ArcoClimateModesEditor);
}

declare global {
  interface HTMLElementTagNameMap {
    'arco-climate-modes-editor': ArcoClimateModesEditor;
  }
}
