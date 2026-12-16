/**
 * Visual editor. The general settings use HA's own `ha-form` (so it looks and
 * behaves like every other card editor); the entity list and the per-mode pill
 * editors are custom because `ha-form` cannot express nested/reorderable lists.
 */
import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { keyed } from 'lit/directives/keyed.js';

import { fireEvent } from './actions';
import { modeLabel, t } from './localize';
import {
  DEFAULTS,
  DEFAULT_COLORS,
  colorToCss,
  defaultButtons,
  hexToRgb,
  modesFor,
  normalizeEntities,
} from './logic';
import { DEFAULT_TARGET_MODES, type ButtonConfig, type CardConfig, type EntityConfig, type HomeAssistant } from './types';

type EditorConfig = Omit<CardConfig, 'entities'> & { entities: EntityConfig[] };
type Schema = Record<string, unknown>;
type FormEvent = CustomEvent<{ value: Record<string, any> }>;

const COLOR_MODES = ['heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only'];
const SIMPLE_KEYS = ['min', 'max', 'arc_angle', 'font_size', 'decimals', 'decimals_position', 'active_when', 'target_modes'] as const;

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

function toRgb(c: unknown, fallbackHex: string): number[] {
  if (Array.isArray(c) && c.length >= 3) return c.slice(0, 3).map(Number);
  if (typeof c === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c.trim())) return hexToRgb(c.trim());
  return hexToRgb(fallbackHex);
}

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

export class ClimateArcCardEditor extends LitElement {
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

  private _generalData(): Record<string, unknown> {
    const c = this._config!;
    const data: Record<string, unknown> = {
      min: c.min ?? DEFAULTS.min,
      max: c.max ?? DEFAULTS.max,
      arc_angle: c.arc_angle ?? DEFAULTS.arc_angle,
      font_size: c.font_size ?? DEFAULTS.font_size,
      decimals: String(c.decimals ?? DEFAULTS.decimals),
      decimals_position: c.decimals_position ?? DEFAULTS.decimals_position,
      active_when: c.active_when ?? DEFAULTS.active_when,
      target_modes: c.target_modes ?? DEFAULT_TARGET_MODES,
    };
    for (const m of COLOR_MODES) data[`color_${m}`] = toRgb(c.colors?.[m as 'heat'], DEFAULT_COLORS[m]);
    return data;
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
          { name: 'font_size', selector: { number: { min: 40, max: 160, step: 1, mode: 'slider' } } },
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
      {
        type: 'expandable',
        name: '',
        title: t(h, 'editor.section.colors'),
        schema: [
          {
            type: 'grid',
            name: '',
            schema: COLOR_MODES.map((m) => ({ name: `color_${m}`, selector: { color_rgb: {} } })),
          },
        ],
      },
    ];
  }

  private _generalChanged(ev: FormEvent) {
    ev.stopPropagation();
    const v = ev.detail.value;
    const old = this._generalData();
    const next: EditorConfig = { ...this._config! };

    for (const key of SIMPLE_KEYS) {
      if (JSON.stringify(v[key]) === JSON.stringify(old[key])) continue;
      const val = v[key];
      if (val === undefined || val === null || val === '' || (typeof val === 'number' && Number.isNaN(val))) {
        delete (next as Record<string, unknown>)[key];
      } else if (['min', 'max', 'arc_angle', 'font_size', 'decimals'].includes(key)) {
        (next as Record<string, unknown>)[key] = Number(val);
      } else {
        (next as Record<string, unknown>)[key] = val;
      }
    }

    const colors: Record<string, any> = { ...(next.colors ?? {}) };
    for (const m of COLOR_MODES) {
      const k = `color_${m}`;
      if (JSON.stringify(v[k]) === JSON.stringify(old[k])) continue;
      if (Array.isArray(v[k])) colors[m] = v[k];
    }
    if (Object.keys(colors).length) next.colors = colors;
    else delete next.colors;

    this._emit(next);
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

  private _moveButton(i: number, mode: string, j: number, dir: -1 | 1) {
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

  private _computeLabel = (schema: { name?: string; title?: string }): string => {
    if (schema.title) return schema.title;
    const name = schema.name ?? '';
    if (name.startsWith('color_')) return modeLabel(this.hass, name.slice(6));
    return t(this.hass, `editor.${name}`);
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
          @value-changed=${this._generalChanged}
        ></ha-form>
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
          ${this._icon('mdi:delete-outline', 'editor.remove', () =>
            this._setButtons(i, mode, (l) => l.filter((_, k) => k !== j)),
          )}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${this._buttonData(b)}
          .schema=${this._buttonSchema(b, mode)}
          .computeLabel=${this._computeLabel}
          @value-changed=${(ev: FormEvent) => this._buttonChanged(i, mode, j, ev)}
        ></ha-form>
      </div>
    `;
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

if (!customElements.get('climate-arc-card-editor')) {
  customElements.define('climate-arc-card-editor', ClimateArcCardEditor);
}

declare global {
  interface HTMLElementTagNameMap {
    'climate-arc-card-editor': ClimateArcCardEditor;
  }
}

