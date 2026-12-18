/**
 * Visual editor. The general settings use HA's own `ha-form` (so it looks and
 * behaves like every other card editor); the entity list and the per-mode pill
 * editors are custom because `ha-form` cannot express nested/reorderable lists.
 */
import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { keyed } from 'lit/directives/keyed.js';

import { fireEvent } from './actions';
import {
  DEFAULT_GLOW,
  DEFAULT_UI_COLORS,
  applyStyleForm,
  clearStyle,
  colorToCss,
  hasStyleOverrides,
  normalizeColor,
  pillBase,
  resolveButtonDefaults,
  sameColor,
  styleToForm,
} from './appearance';
import './color-field';
import { modeLabel, t } from './localize';
import { DEFAULTS, DEFAULT_COLORS, defaultButtons, modesFor, normalizeEntities } from './logic';
import {
  DEFAULT_TARGET_MODES,
  type ButtonConfig,
  type CardConfig,
  type ComponentColor,
  type EntityConfig,
  type HomeAssistant,
} from './types';

type EditorConfig = Omit<CardConfig, 'entities'> & { entities: EntityConfig[] };
type Schema = Record<string, unknown>;
type FormEvent = CustomEvent<{ value: Record<string, any> }>;

const COLOR_MODES = ['heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only'];
const COMPONENT_KEYS: ComponentColor[] = ['background', 'disc', 'track', 'dot', 'target_dot', 'text', 'button', 'button_text'];
const NUMBER_KEYS = ['min', 'max', 'arc_angle', 'font_size', 'decimals', 'max_size', 'padding', 'glow_size', 'glow_opacity'];
const SIMPLE_KEYS = [
  ...NUMBER_KEYS,
  'decimals_position',
  'active_when',
  'target_modes',
  'glow',
  'scale_mode',
] as const;
/** Values that mean "default": the key is removed from the YAML instead of being written. */
const OMIT_WHEN: Record<string, unknown> = { max_size: 0, padding: 0, glow: true, scale_mode: 'global' };

async function loadHaComponents() {
  if (customElements.get('ha-form')) return;
  try {
    const helpers = await (window as any).loadCardHelpers?.();
    const el = await helpers?.createCardElement({ type: 'entities', entities: [] });
    await el?.constructor?.getConfigElement?.();
  } catch {
    /* ha-form will upgrade as soon as HA defines it */
  }
}

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));

/** Cleans what ha-form returns and drops keys that don't apply to the type. */
export function sanitizeButton(v: Record<string, any>): ButtonConfig {
  const out: Record<string, any> = {};
  for (const [k, val] of Object.entries(v)) {
    if (val === undefined || val === null || val === '') continue;
    out[k] = val;
  }
  if (out.type === 'custom') {
    delete out.step;
    delete out.target;
    if (!out.entity) {
      delete out.attribute;
      delete out.unit;
      delete out.show_state;
    } else if (out.show_state === true) {
      delete out.show_state; // true is the default when an entity is set
    }
  } else {
    for (const k of ['text', 'entity', 'attribute', 'unit', 'show_state', 'tap_action', 'hold_action']) delete out[k];
    if (out.target === 'both') delete out.target;
  }
  return out as ButtonConfig;
}

export class ArcoClimateEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _open: { state: true },
    _addKey: { state: true },
  };

  declare hass?: HomeAssistant;
  declare _config?: EditorConfig;
  declare _open: Set<string>;
  declare _addKey: number;

  constructor() {
    super();
    this._open = new Set();
    this._addKey = 0;
  }

  connectedCallback(): void {
    super.connectedCallback();
    void loadHaComponents();
  }

  setConfig(config: CardConfig): void {
    this._config = { ...config, entities: normalizeEntities(config.entities) };
  }

  private get _targetModes(): string[] {
    return (this._config?.target_modes as string[] | undefined) ?? [...DEFAULT_TARGET_MODES];
  }

  /* ------------------------------------------------------------------ */
  /* state helpers                                                       */
  /* ------------------------------------------------------------------ */

  private _emit(config: EditorConfig) {
    this._config = config;
    fireEvent(this, 'config-changed', { config });
  }

  private _toggle(key: string) {
    const next = new Set(this._open);
    if (!next.delete(key)) next.add(key);
    this._open = next;
  }

  /** Re-index the expanded panels after the entity list changes. */
  private _remapOpen(map: (index: number) => number | undefined) {
    const next = new Set<string>();
    for (const key of this._open) {
      const m = /^e:(\d+)(.*)$/.exec(key);
      if (!m) next.add(key);
      else {
        const idx = map(Number(m[1]));
        if (idx !== undefined) next.add(`e:${idx}${m[2]}`);
      }
    }
    this._open = next;
  }

  /* ------------------------------------------------------------------ */
  /* general settings (ha-form)                                          */
  /* ------------------------------------------------------------------ */

  /** Temperature sensor (big number + white dot). */
  private _sensorSchema(): Schema[] {
    const id = this._config?.temperature_entity;
    return [
      {
        name: 'temperature_entity',
        selector: { entity: { domain: ['sensor', 'climate', 'weather', 'input_number', 'number'] } },
      },
      ...(id ? [{ name: 'temperature_attribute', selector: { attribute: { entity_id: id } } }] : []),
    ];
  }

  /** Applies the sensor fields of the general form to `next` (another sensor drops the old attribute). */
  private _applySensor(next: Record<string, unknown>, v: Record<string, unknown>) {
    const cfg = this._config!;
    const entity = typeof v.temperature_entity === 'string' ? v.temperature_entity : '';
    if (entity !== (cfg.temperature_entity ?? '')) {
      if (entity) next.temperature_entity = entity;
      else delete next.temperature_entity;
      delete next.temperature_attribute;
    } else {
      const attr = typeof v.temperature_attribute === 'string' ? v.temperature_attribute : '';
      if (attr && entity) next.temperature_attribute = attr;
      else delete next.temperature_attribute;
    }
  }

  private _generalData(): Record<string, unknown> {
    const c = this._config!;
    return {
      temperature_entity: c.temperature_entity ?? '',
      temperature_attribute: c.temperature_attribute ?? '',
      min: c.min ?? DEFAULTS.min,
      max: c.max ?? DEFAULTS.max,
      scale_mode: c.scale_mode ?? 'global',
      arc_angle: c.arc_angle ?? DEFAULTS.arc_angle,
      font_size: c.font_size ?? DEFAULTS.font_size,
      decimals: String(c.decimals ?? DEFAULTS.decimals),
      decimals_position: c.decimals_position ?? DEFAULTS.decimals_position,
      active_when: c.active_when ?? DEFAULTS.active_when,
      target_modes: c.target_modes ?? DEFAULT_TARGET_MODES,
      max_size: c.max_size ?? 0,
      padding: c.padding ?? 0,
      glow: c.glow ?? DEFAULT_GLOW.enabled,
      glow_size: c.glow_size ?? DEFAULT_GLOW.size,
      glow_opacity: c.glow_opacity ?? DEFAULT_GLOW.opacity,
    };
  }

  private _generalSchema(): Schema[] {
    const h = this.hass;
    const opt = (value: string, label: string) => ({ value, label });
    return [
      {
        type: 'expandable',
        name: '',
        title: t(h, 'editor.section.scale'),
        schema: [
          {
            name: 'scale_mode',
            selector: {
              select: {
                mode: 'list',
                options: [opt('global', t(h, 'editor.scale_mode.global')), opt('per_mode', t(h, 'editor.scale_mode.per_mode'))],
              },
            },
          },
          {
            type: 'grid',
            name: '',
            schema: [
              { name: 'min', selector: { number: { mode: 'box', step: 0.5 } } },
              { name: 'max', selector: { number: { mode: 'box', step: 0.5 } } },
            ],
          },
          { name: 'arc_angle', selector: { number: { min: 180, max: 320, step: 5, mode: 'slider' } } },
        ],
      },
      {
        type: 'expandable',
        name: '',
        title: t(h, 'editor.section.number'),
        schema: [
          ...this._sensorSchema(),
          { name: 'font_size', selector: { number: { min: 30, max: 160, step: 1, mode: 'slider' } } },
          {
            type: 'grid',
            name: '',
            schema: [
              {
                name: 'decimals',
                selector: { select: { mode: 'dropdown', options: [opt('0', '0'), opt('1', '1'), opt('2', '2')] } },
              },
              {
                name: 'decimals_position',
                selector: {
                  select: {
                    mode: 'dropdown',
                    options: [opt('top', t(h, 'editor.top')), opt('bottom', t(h, 'editor.bottom'))],
                  },
                },
              },
            ],
          },
        ],
      },
      {
        type: 'expandable',
        name: '',
        title: t(h, 'editor.section.size'),
        schema: [
          { name: 'max_size', selector: { number: { min: 0, max: 1200, step: 10, mode: 'box', unit_of_measurement: 'px' } } },
          { name: 'padding', selector: { number: { min: 0, max: 40, step: 1, mode: 'slider', unit_of_measurement: '%' } } },
        ],
      },
      {
        type: 'expandable',
        name: '',
        title: t(h, 'editor.section.glow'),
        schema: [
          { name: 'glow', selector: { boolean: {} } },
          { name: 'glow_size', selector: { number: { min: 0, max: 150, step: 1, mode: 'slider' } } },
          { name: 'glow_opacity', selector: { number: { min: 0, max: 100, step: 1, mode: 'slider', unit_of_measurement: '%' } } },
        ],
      },
      {
        type: 'expandable',
        name: '',
        title: t(h, 'editor.section.behavior'),
        schema: [
          {
            name: 'active_when',
            selector: {
              select: {
                mode: 'list',
                options: [opt('mode', t(h, 'editor.active_when.mode')), opt('action', t(h, 'editor.active_when.action'))],
              },
            },
          },
          {
            name: 'target_modes',
            selector: {
              select: {
                multiple: true,
                mode: 'list',
                options: ['heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only'].map((m) => opt(m, modeLabel(h, m))),
              },
            },
          },
        ],
      },
    ];
  }

  private _generalChanged(ev: FormEvent) {
    ev.stopPropagation();
    const v = ev.detail.value;
    const old = this._generalData();
    const next = { ...this._config! } as Record<string, unknown>;

    this._applySensor(next, v);
    for (const key of SIMPLE_KEYS) {
      if (JSON.stringify(v[key]) === JSON.stringify(old[key])) continue;
      let val = v[key];
      if (val === undefined || val === null || val === '' || (typeof val === 'number' && Number.isNaN(val))) {
        delete next[key];
        continue;
      }
      if (NUMBER_KEYS.includes(key)) val = Number(val);
      if (key in OMIT_WHEN && val === OMIT_WHEN[key]) delete next[key];
      else next[key] = val;
    }
    this._emit(next as unknown as EditorConfig);
  }

  /* ------------------------------------------------------------------ */
  /* buttons style (card level)                                          */
  /* ------------------------------------------------------------------ */

  private _styleSchema(withGap: boolean): Schema[] {
    const num = (name: string, min: number, max: number) => ({ name, selector: { number: { min, max, step: 1, mode: 'box' } } });
    return [
      { type: 'grid', name: '', schema: [num('width', 16, 240), num('height', 16, 160)] },
      { type: 'grid', name: '', schema: [num('font_size', 6, 80), num('icon_size', 6, 100)] },
      ...(withGap ? [num('gap', 0, 80)] : []),
      {
        type: 'grid',
        name: '',
        schema: [
          num('radius_top_left', 0, 100),
          num('radius_top_right', 0, 100),
          num('radius_bottom_left', 0, 100),
          num('radius_bottom_right', 0, 100),
        ],
      },
    ];
  }

  private _styleLabel = (schema: { name?: string; title?: string }): string =>
    schema.title ?? t(this.hass, `editor.style.${schema.name ?? ''}`);

  private get _buttonBase() {
    return resolveButtonDefaults(this._config ?? {});
  }

  /** Card-level style as it applies to pill `j` of `n` (corners / − + icon depend on the position). */
  private _pillBase(b: ButtonConfig, j: number, n: number) {
    return pillBase(this._buttonBase, { index: j, count: n, step: b.type !== 'custom' });
  }

  private _buttonsStyleChanged(ev: FormEvent) {
    ev.stopPropagation();
    const cfg = this._config as unknown as Record<string, any>;
    const shown = styleToForm(cfg, 'button_', this._buttonBase, true);
    this._emit(applyStyleForm(cfg, 'button_', ev.detail.value, shown, true) as unknown as EditorConfig);
  }

  /* ------------------------------------------------------------------ */
  /* colors                                                              */
  /* ------------------------------------------------------------------ */

  private _colorEntry(key: string): { value: string; overridden: boolean } {
    const defaults = { ...DEFAULT_COLORS, ...DEFAULT_UI_COLORS } as Record<string, string>;
    const def = defaults[key] ?? '#000000';
    const raw = this._config?.colors?.[key as 'heat'];
    const value = raw === undefined ? def : (normalizeColor(raw) ?? colorToCss(raw, def));
    return { value, overridden: raw !== undefined && !sameColor(raw, def) };
  }

  private _colorChanged(key: string, value: string | undefined) {
    const defaults = { ...DEFAULT_COLORS, ...DEFAULT_UI_COLORS } as Record<string, string>;
    const colors: Record<string, any> = { ...(this._config?.colors ?? {}) };
    if (value === undefined || sameColor(value, defaults[key])) delete colors[key];
    else colors[key] = value;
    const next = { ...this._config! };
    if (Object.keys(colors).length) next.colors = colors;
    else delete next.colors;
    this._emit(next);
  }

  private _resetColors() {
    const next = { ...this._config! };
    delete next.colors;
    this._emit(next);
  }

  private _resetButtonsStyle() {
    this._emit(clearStyle(this._config as unknown as Record<string, any>, 'button_', true) as unknown as EditorConfig);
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

  /** Collapsible block used for the sections that ha-form cannot express. */
  private _section(key: string, title: string, body: () => TemplateResult, badge?: string): TemplateResult {
    const open = this._open.has(key);
    return html`
      <div class="sec">
        <button class="shead" type="button" aria-expanded=${open} @click=${() => this._toggle(key)}>
          <span class="grow">${title}</span>
          ${badge ? html`<span class="badge">${badge}</span>` : nothing}
          <ha-icon .icon=${open ? 'mdi:chevron-up' : 'mdi:chevron-down'}></ha-icon>
        </button>
        ${open ? html`<div class="sbody">${body()}</div>` : nothing}
      </div>
    `;
  }

  private _renderButtonsStyle(): TemplateResult {
    const h = this.hass;
    const cfg = this._config as unknown as Record<string, any>;
    return html`
      <div class="help">${t(h, 'editor.style_help')}</div>
      <ha-form
        .hass=${h}
        .data=${styleToForm(cfg, 'button_', this._buttonBase, true)}
        .schema=${this._styleSchema(true)}
        .computeLabel=${this._styleLabel}
        @value-changed=${this._buttonsStyleChanged}
      ></ha-form>
      ${hasStyleOverrides(cfg, 'button_', false)
        ? html`<div class="row">
            <button class="btn ghost" type="button" @click=${() => this._resetButtonsStyle()}>
              <ha-icon icon="mdi:restore"></ha-icon>${t(h, 'editor.restore_default')}
            </button>
          </div>`
        : nothing}
    `;
  }

  private _renderColors(): TemplateResult {
    const h = this.hass;
    const anyCustom = [...COMPONENT_KEYS, ...COLOR_MODES].some((k) => this._colorEntry(k).overridden);
    return html`
      <div class="help">${t(h, 'editor.colors_help')}</div>
      <div class="subtitle">${t(h, 'editor.colors_components')}</div>
      ${COMPONENT_KEYS.map((k) => this._colorField(k, t(h, `editor.color.${k}`)))}
      <div class="subtitle">${t(h, 'editor.colors_modes')}</div>
      ${COLOR_MODES.map((m) => this._colorField(m, modeLabel(h, m)))}
      ${anyCustom
        ? html`<div class="row">
            <button class="btn ghost" type="button" @click=${() => this._resetColors()}>
              <ha-icon icon="mdi:restore"></ha-icon>${t(h, 'editor.restore_all_colors')}
            </button>
          </div>`
        : nothing}
    `;
  }

  /* ------------------------------------------------------------------ */
  /* entities                                                            */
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

  private _entityChanged(i: number, ev: FormEvent) {
    ev.stopPropagation();
    const id = ev.detail.value?.entity;
    const cfg = this._config!;
    if (!id || id === cfg.entities[i].entity) return;
    const entities = [...cfg.entities];
    entities[i] = { ...entities[i], entity: id };
    this._emit({ ...cfg, entities });
  }

  private _move(i: number, dir: -1 | 1) {
    const cfg = this._config!;
    const j = i + dir;
    if (j < 0 || j >= cfg.entities.length) return;
    const entities = [...cfg.entities];
    [entities[i], entities[j]] = [entities[j], entities[i]];
    this._remapOpen((idx) => (idx === i ? j : idx === j ? i : idx));
    this._emit({ ...cfg, entities });
  }

  private _removeEntity(i: number) {
    const cfg = this._config!;
    const entities = cfg.entities.filter((_, k) => k !== i);
    this._remapOpen((idx) => (idx === i ? undefined : idx > i ? idx - 1 : idx));
    this._emit({ ...cfg, entities });
  }

  /* ------------------------------------------------------------------ */
  /* per-mode buttons                                                    */
  /* ------------------------------------------------------------------ */

  private _setButtons(i: number, mode: string, fn: (list: ButtonConfig[]) => ButtonConfig[] | undefined) {
    const cfg = this._config!;
    const entity = cfg.entities[i];
    const current = ((entity.modes ?? {}) as Record<string, ButtonConfig[]>)[mode] ?? defaultButtons(mode, this._targetModes);
    const next = fn(clone(current));
    const modes: Record<string, ButtonConfig[]> = { ...(entity.modes ?? {}) } as Record<string, ButtonConfig[]>;
    if (next === undefined) delete modes[mode];
    else modes[mode] = next;
    const entities = [...cfg.entities];
    const updated: EntityConfig = { ...entity, modes: modes as EntityConfig['modes'] };
    if (!Object.keys(modes).length) delete updated.modes;
    entities[i] = updated;
    this._emit({ ...cfg, entities });
  }

  private _buttonChanged(i: number, mode: string, j: number, ev: FormEvent) {
    ev.stopPropagation();
    this._setButtons(i, mode, (list) => {
      const old = list[j];
      const shown = this._buttonData(old);
      const v = { ...ev.detail.value };
      // The form shows computed defaults (e.g. show_state=true once an entity is
      // set); only persist a value the user actually touched.
      if (v.show_state === shown.show_state) v.show_state = (old as unknown as Record<string, unknown>).show_state;
      // Each type has its own default icon: don't carry the old one over.
      if (v.type !== old.type) delete v.icon;
      const next = sanitizeButton(v);
      return list.map((b, k) => (k === j ? next : b));
    });
  }

  /** Pill indexes shift when pills move: close their style panels instead of mixing them up. */
  private _closePillPanels(i: number, mode: string) {
    const prefix = `e:${i}:m:${mode}:p:`;
    this._open = new Set([...this._open].filter((k) => !k.startsWith(prefix)));
  }

  private _moveButton(i: number, mode: string, j: number, dir: -1 | 1) {
    this._closePillPanels(i, mode);
    this._setButtons(i, mode, (list) => {
      const k = j + dir;
      if (k < 0 || k >= list.length) return list;
      [list[j], list[k]] = [list[k], list[j]];
      return list;
    });
  }

  private _buttonData(b: ButtonConfig): Record<string, unknown> {
    return b.type === 'custom' ? { ...b, show_state: b.show_state ?? !!b.entity } : { ...b, target: (b as any).target ?? 'both' };
  }

  private _buttonSchema(b: ButtonConfig, mode: string): Schema[] {
    const h = this.hass;
    const opt = (value: string, label: string) => ({ value, label });
    const typeField = {
      name: 'type',
      required: true,
      selector: {
        select: {
          mode: 'dropdown',
          options: ['setpoint_down', 'setpoint_up', 'custom'].map((x) => opt(x, t(h, `editor.type.${x}`))),
        },
      },
    };

    if (b.type === 'custom') {
      return [
        typeField,
        {
          type: 'grid',
          name: '',
          schema: [
            { name: 'icon', selector: { icon: {} } },
            { name: 'text', selector: { text: {} } },
          ],
        },
        { name: 'entity', selector: { entity: {} } },
        ...(b.entity
          ? [
              {
                type: 'grid',
                name: '',
                schema: [
                  { name: 'attribute', selector: { attribute: { entity_id: b.entity } } },
                  { name: 'unit', selector: { text: {} } },
                ],
              },
              { name: 'show_state', selector: { boolean: {} } },
            ]
          : []),
        { name: 'tap_action', selector: { ui_action: { default_action: b.entity ? 'more-info' : 'none' } } },
        { name: 'hold_action', selector: { ui_action: { default_action: 'none' } } },
      ];
    }

    return [
      typeField,
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'icon', selector: { icon: { placeholder: b.type === 'setpoint_up' ? 'mdi:plus' : 'mdi:minus' } } },
          { name: 'step', selector: { number: { min: 0.1, max: 5, step: 0.1, mode: 'box' } } },
        ],
      },
      ...(mode === 'heat_cool' || mode === 'auto'
        ? [
            {
              name: 'target',
              selector: {
                select: {
                  mode: 'dropdown',
                  options: ['both', 'low', 'high'].map((x) => opt(x, t(h, `editor.target.${x}`))),
                },
              },
            },
          ]
        : []),
    ];
  }

  /* ------------------------------------------------------------------ */
  /* rendering                                                           */
  /* ------------------------------------------------------------------ */

  private _computeHelper = (schema: { name?: string }): string =>
    schema.name === 'temperature_entity' ? t(this.hass, 'editor.sensor_help') : '';

  private _computeLabel = (schema: { name?: string; title?: string }): string => {
    if (schema.title) return schema.title;
    return t(this.hass, `editor.${schema.name ?? ''}`);
  };

  private _icon(icon: string, labelKey: string, onClick: () => void, disabled = false): TemplateResult {
    return html`<button
      class="ib"
      type="button"
      title=${t(this.hass, labelKey)}
      aria-label=${t(this.hass, labelKey)}
      ?disabled=${disabled}
      @click=${onClick}
    >
      <ha-icon .icon=${icon}></ha-icon>
    </button>`;
  }

  protected render(): TemplateResult {
    if (!this._config) return html``;
    const h = this.hass;
    const list = this._config.entities;
    const used = list.map((e) => e.entity);

    return html`
      <div class="editor">
        <div class="title">${t(h, 'editor.entities')}</div>
        <div class="help">${t(h, 'editor.entities_help')}</div>

        ${list.length
          ? list.map((e, i) => this._renderEntity(e, i, list.length))
          : html`<div class="help empty">${t(h, 'editor.no_entities')}</div>`}

        ${keyed(
          this._addKey,
          html`<ha-form
            .hass=${h}
            .data=${{}}
            .schema=${[{ name: 'entity', selector: { entity: { domain: 'climate', exclude_entities: used } } }]}
            .computeLabel=${() => t(h, 'editor.add_entity')}
            @value-changed=${this._addEntity}
          ></ha-form>`,
        )}

        <ha-form
          class="general"
          .hass=${h}
          .data=${this._generalData()}
          .schema=${this._generalSchema()}
          .computeLabel=${this._computeLabel}
          .computeHelper=${this._computeHelper}
          @value-changed=${this._generalChanged}
        ></ha-form>

        ${this._section(
          's:buttons',
          t(h, 'editor.section.buttons'),
          () => this._renderButtonsStyle(),
          hasStyleOverrides(this._config as unknown as Record<string, any>, 'button_', false) ? t(h, 'editor.customized') : undefined,
        )}
        ${this._section(
          's:colors',
          t(h, 'editor.section.colors'),
          () => this._renderColors(),
          [...COMPONENT_KEYS, ...COLOR_MODES].some((k) => this._colorEntry(k).overridden) ? t(h, 'editor.customized') : undefined,
        )}
      </div>
    `;
  }

  private _renderEntity(e: EntityConfig, i: number, n: number): TemplateResult {
    const key = `e:${i}`;
    const open = this._open.has(key);
    const st = this.hass?.states[e.entity];
    return html`
      <div class="ecard">
        <div class="ehead">
          <span class="prio" title=${t(this.hass, 'editor.priority')}>${i + 1}</span>
          <ha-form
            class="grow"
            .hass=${this.hass}
            .data=${{ entity: e.entity }}
            .schema=${[{ name: 'entity', selector: { entity: { domain: 'climate' } } }]}
            .computeLabel=${this._computeLabel}
            @value-changed=${(ev: FormEvent) => this._entityChanged(i, ev)}
          ></ha-form>
          ${this._icon('mdi:arrow-up', 'editor.move_up', () => this._move(i, -1), i === 0)}
          ${this._icon('mdi:arrow-down', 'editor.move_down', () => this._move(i, 1), i === n - 1)}
          ${this._icon(open ? 'mdi:chevron-up' : 'mdi:chevron-down', 'editor.expand', () => this._toggle(key))}
          ${this._icon('mdi:delete-outline', 'editor.remove', () => this._removeEntity(i))}
        </div>
        ${open
          ? html`<div class="modes">
              <div class="help">${t(this.hass, 'editor.modes_title')}</div>
              ${modesFor(st).map((mode) => this._renderMode(e, i, mode))}
            </div>`
          : nothing}
      </div>
    `;
  }

  /* ---------- arc limits per mode (scale_mode: per_mode) ---------- */

  private _scaleData(e: EntityConfig, mode: string): Record<string, number> {
    const own = (e.scale as Record<string, { min?: number; max?: number }> | undefined)?.[mode];
    const c = this._config!;
    return { min: own?.min ?? c.min ?? DEFAULTS.min, max: own?.max ?? c.max ?? DEFAULTS.max };
  }

  private _scaleChanged(i: number, mode: string, ev: FormEvent) {
    ev.stopPropagation();
    const cfg = this._config!;
    const entity = cfg.entities[i];
    const shown = this._scaleData(entity, mode);
    const scale: Record<string, { min?: number; max?: number }> = { ...((entity.scale as Record<string, { min?: number; max?: number }>) ?? {}) };
    const own = { ...(scale[mode] ?? {}) };
    for (const k of ['min', 'max'] as const) {
      const v = ev.detail.value[k];
      if (v === shown[k]) continue;
      const n = typeof v === 'number' ? v : Number(v);
      if (v === undefined || v === null || v === '' || !Number.isFinite(n)) delete own[k];
      else own[k] = n;
    }
    if (Object.keys(own).length) scale[mode] = own;
    else delete scale[mode];
    const updated: EntityConfig = { ...entity, scale: scale as EntityConfig['scale'] };
    if (!Object.keys(scale).length) delete updated.scale;
    const entities = [...cfg.entities];
    entities[i] = updated;
    this._emit({ ...cfg, entities });
  }

  private _resetScale(i: number, mode: string) {
    const cfg = this._config!;
    const entity = cfg.entities[i];
    const scale = { ...((entity.scale as Record<string, unknown>) ?? {}) };
    delete scale[mode];
    const updated: EntityConfig = { ...entity, scale: scale as EntityConfig['scale'] };
    if (!Object.keys(scale).length) delete updated.scale;
    const entities = [...cfg.entities];
    entities[i] = updated;
    this._emit({ ...cfg, entities });
  }

  private _renderScale(e: EntityConfig, i: number, mode: string): TemplateResult | typeof nothing {
    if (this._config?.scale_mode !== 'per_mode') return nothing;
    const h = this.hass;
    const own = (e.scale as Record<string, unknown> | undefined)?.[mode];
    return html`
      <div class="subtitle">${t(h, 'editor.mode_scale')}</div>
      <div class="help">${t(h, 'editor.mode_scale_help')}</div>
      <ha-form
        .hass=${h}
        .data=${this._scaleData(e, mode)}
        .schema=${[
          {
            type: 'grid',
            name: '',
            schema: [
              { name: 'min', selector: { number: { mode: 'box', step: 0.5 } } },
              { name: 'max', selector: { number: { mode: 'box', step: 0.5 } } },
            ],
          },
        ]}
        .computeLabel=${this._computeLabel}
        @value-changed=${(ev: FormEvent) => this._scaleChanged(i, mode, ev)}
      ></ha-form>
      ${own
        ? html`<div class="row">
            <button class="btn ghost" type="button" @click=${() => this._resetScale(i, mode)}>
              <ha-icon icon="mdi:restore"></ha-icon>${t(h, 'editor.scale_use_global')}
            </button>
          </div>`
        : nothing}
    `;
  }

  private _renderMode(e: EntityConfig, i: number, mode: string): TemplateResult {
    const h = this.hass;
    const key = `e:${i}:m:${mode}`;
    const open = this._open.has(key);
    const list = (e.modes as Record<string, ButtonConfig[]> | undefined)?.[mode];
    const color = colorToCss(this._config?.colors?.[mode as 'heat'], DEFAULT_COLORS[mode] ?? '#888');
    const summary =
      list === undefined
        ? defaultButtons(mode, this._targetModes).length
          ? t(h, 'editor.buttons_default')
          : t(h, 'editor.buttons_none')
        : list.length
          ? t(h, 'editor.buttons_count', { n: list.length })
          : t(h, 'editor.buttons_none');

    return html`
      <div class="mode">
        <button class="mhead" type="button" @click=${() => this._toggle(key)} aria-expanded=${open}>
          <span class="cdot" style="background:${color}"></span>
          <span class="mname">${modeLabel(h, mode)}</span>
          <span class="msum">${summary}</span>
          <ha-icon .icon=${open ? 'mdi:chevron-up' : 'mdi:chevron-down'}></ha-icon>
        </button>
        ${open
          ? html`<div class="mbody">
              ${this._renderScale(e, i, mode)}
              ${list === undefined
                ? html`<button class="btn" type="button" @click=${() => this._setButtons(i, mode, (l) => l)}>
                    ${t(h, 'editor.customize')}
                  </button>`
                : html`
                    ${list.map((b, j) => this._renderButtonEditor(i, mode, b, j, list.length))}
                    <div class="row">
                      <button
                        class="btn"
                        type="button"
                        @click=${() => this._setButtons(i, mode, (l) => [...l, { type: 'custom', icon: 'mdi:gesture-tap' }])}
                      >
                        <ha-icon icon="mdi:plus"></ha-icon>${t(h, 'editor.add_button')}
                      </button>
                      <button class="btn ghost" type="button" @click=${() => this._setButtons(i, mode, () => undefined)}>
                        ${t(h, 'editor.reset_default')}
                      </button>
                    </div>
                  `}
            </div>`
          : nothing}
      </div>
    `;
  }

  private _renderButtonEditor(i: number, mode: string, b: ButtonConfig, j: number, n: number): TemplateResult {
    return html`
      <div class="brow">
        <div class="bhead">
          <span class="grow">${t(this.hass, 'editor.pill', { n: j + 1 })}</span>
          ${this._icon('mdi:arrow-up', 'editor.move_up', () => this._moveButton(i, mode, j, -1), j === 0)}
          ${this._icon('mdi:arrow-down', 'editor.move_down', () => this._moveButton(i, mode, j, 1), j === n - 1)}
          ${this._icon('mdi:delete-outline', 'editor.remove', () => {
            this._closePillPanels(i, mode);
            this._setButtons(i, mode, (l) => l.filter((_, k) => k !== j));
          })}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${this._buttonData(b)}
          .schema=${this._buttonSchema(b, mode)}
          .computeLabel=${this._computeLabel}
          @value-changed=${(ev: FormEvent) => this._buttonChanged(i, mode, j, ev)}
        ></ha-form>
        ${this._renderPillStyle(i, mode, b, j, n)}
      </div>
    `;
  }

  /* ---------- per-pill style (size, corners, colors) ---------- */

  private _pillStyleChanged(i: number, mode: string, j: number, ev: FormEvent) {
    ev.stopPropagation();
    this._setButtons(i, mode, (list) => {
      const b = list[j] as unknown as Record<string, any>;
      const shown = styleToForm(b, '', this._pillBase(list[j], j, list.length), false);
      const next = applyStyleForm(b, '', ev.detail.value, shown, false) as unknown as ButtonConfig;
      return list.map((x, k) => (k === j ? next : x));
    });
  }

  private _pillColorChanged(i: number, mode: string, j: number, field: 'background' | 'color', value: string | undefined) {
    this._setButtons(i, mode, (list) =>
      list.map((x, k) => {
        if (k !== j) return x;
        const next = { ...x } as Record<string, any>;
        if (value === undefined) delete next[field];
        else next[field] = value;
        return next as ButtonConfig;
      }),
    );
  }

  private _resetPillStyle(i: number, mode: string, j: number) {
    this._setButtons(i, mode, (list) =>
      list.map((x, k) => (k === j ? (clearStyle(x as unknown as Record<string, any>, '', false, true) as unknown as ButtonConfig) : x)),
    );
  }

  private _renderPillStyle(i: number, mode: string, b: ButtonConfig, j: number, n: number): TemplateResult {
    const h = this.hass;
    const bag = b as unknown as Record<string, any>;
    const custom = hasStyleOverrides(bag, '', true);
    const colorField = (field: 'background' | 'color', labelKey: string, inheritedKey: ComponentColor) => {
      const inherited = this._colorEntry(inheritedKey).value;
      const own = bag[field];
      return html`<arco-climate-color-field
        .label=${t(h, labelKey)}
        .value=${own === undefined ? inherited : (normalizeColor(own) ?? colorToCss(own, inherited))}
        .overridden=${own !== undefined}
        .resetLabel=${t(h, 'editor.inherit')}
        .alphaLabel=${t(h, 'editor.opacity')}
        @color-changed=${(ev: CustomEvent<{ value: string }>) => this._pillColorChanged(i, mode, j, field, ev.detail.value)}
        @color-reset=${() => this._pillColorChanged(i, mode, j, field, undefined)}
      ></arco-climate-color-field>`;
    };
    return this._section(
      `e:${i}:m:${mode}:p:${j}`,
      t(h, 'editor.pill_style'),
      () => html`
        <div class="help">${t(h, 'editor.pill_style_help')}</div>
        <ha-form
          .hass=${h}
          .data=${styleToForm(bag, '', this._pillBase(b, j, n), false)}
          .schema=${this._styleSchema(false)}
          .computeLabel=${this._styleLabel}
          @value-changed=${(ev: FormEvent) => this._pillStyleChanged(i, mode, j, ev)}
        ></ha-form>
        ${colorField('background', 'editor.color.button', 'button')}
        ${colorField('color', 'editor.color.button_text', 'button_text')}
        ${custom
          ? html`<div class="row">
              <button class="btn ghost" type="button" @click=${() => this._resetPillStyle(i, mode, j)}>
                <ha-icon icon="mdi:restore"></ha-icon>${t(h, 'editor.inherit_all')}
              </button>
            </div>`
          : nothing}
      `,
      custom ? t(h, 'editor.customized') : undefined,
    );
  }

  static styles = css`
    :host {
      display: block;
    }
    .editor {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .title {
      font-size: 1.05em;
      font-weight: 500;
      margin-top: 4px;
    }
    .help {
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .help.empty {
      padding: 8px 0;
    }
    .grow {
      flex: 1;
      min-width: 0;
    }
    .general {
      margin-top: 8px;
    }
    .title.sep {
      margin-top: 12px;
    }
    .subtitle {
      margin-top: 8px;
      font-size: 0.9em;
      font-weight: 500;
      color: var(--secondary-text-color);
    }

    .sec {
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      overflow: hidden;
    }
    .shead {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border: 0;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-weight: 500;
      text-align: left;
      cursor: pointer;
    }
    .sbody {
      padding: 4px 12px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .badge {
      flex: none;
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 0.75em;
      font-weight: 500;
      background: color-mix(in srgb, var(--primary-color) 18%, transparent);
      color: var(--primary-color);
    }

    .ecard {
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      padding: 4px 8px 8px;
      background: var(--card-background-color);
    }
    .ehead {
      display: flex;
      align-items: center;
      gap: 2px;
    }
    .prio {
      flex: none;
      width: 24px;
      height: 24px;
      margin-right: 4px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      font-size: 0.8em;
      font-weight: 600;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }

    .ib {
      flex: none;
      width: 36px;
      height: 36px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .ib:hover:not([disabled]) {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .ib[disabled] {
      opacity: 0.3;
      cursor: default;
    }

    .modes {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 4px;
      padding-left: 8px;
    }
    .mode {
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      overflow: hidden;
    }
    .mhead {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border: 0;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .cdot {
      flex: none;
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
    .mname {
      font-weight: 500;
    }
    .msum {
      flex: 1;
      color: var(--secondary-text-color);
      font-size: 0.85em;
    }
    .mbody {
      padding: 4px 12px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .brow {
      border-top: 1px solid var(--divider-color);
      padding-top: 4px;
    }
    .brow:first-child {
      border-top: 0;
    }
    .bhead {
      display: flex;
      align-items: center;
      font-weight: 500;
      font-size: 0.9em;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border: 0;
      border-radius: 18px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font: inherit;
      font-size: 0.9em;
      font-weight: 500;
      cursor: pointer;
    }
    .btn.ghost {
      background: transparent;
      color: var(--primary-color);
    }
    .btn ha-icon {
      --mdc-icon-size: 18px;
    }
  `;
}

if (!customElements.get('arco-climate-editor')) {
  customElements.define('arco-climate-editor', ArcoClimateEditor);
}

declare global {
  interface HTMLElementTagNameMap {
    'arco-climate-editor': ArcoClimateEditor;
  }
}

