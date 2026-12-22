/**
 * Dev preview: runs the real card + editor outside Home Assistant, with tiny
 * stand-ins for the HA elements (ha-card, ha-icon, ha-form) and a fake `hass`.
 *
 *   npm run harness && open dev/index.html          (add #photo, #editor, #modes, #modes-ref, #modes-3, #modes-7, #modes-editor)
 *
 * Playwright drives it through `window.__h`.
 */
import '@fontsource/roboto/latin-400.css';
import '@fontsource/roboto/latin-500.css';
import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import * as mdi from '@mdi/js';

import '../src/arco-climate';
import type { ArcoClimate } from '../src/arco-climate';
import type { ArcoClimateEditor } from '../src/editor';
import type { ArcoClimateModes } from '../src/modes-card';
import type { ArcoClimateModesEditor } from '../src/modes-editor';
import type { ModesCardConfig } from '../src/modes-logic';
import type { CardConfig, HassEntity, HomeAssistant } from '../src/types';

/* ------------------------------------------------------------------ */
/* stand-ins for Home Assistant elements                               */
/* ------------------------------------------------------------------ */

class StubCard extends LitElement {
  // the :host rules of HA's ha-card that matter here: the card styles must beat them (border, radius, background)
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      border-width: var(--ha-card-border-width, 1px);
      border-style: solid;
      border-color: var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      box-shadow: var(--ha-card-box-shadow, none);
    }
  `;
  render() { return html`<slot></slot>`; }
}
customElements.define('ha-card', StubCard);

/** Like HA's `ha-svg-icon`: the same :host rules (inline-flex, vertical-align: middle, size from --mdc-icon-size). */
class StubSvgIcon extends LitElement {
  static properties = { path: {} };
  declare path?: string;
  static styles = css`
    :host{display:inline-flex;align-items:center;justify-content:center;position:relative;vertical-align:middle;fill:currentcolor;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px)}
    svg{width:100%;height:100%;pointer-events:none;display:block}`;
  render() { return html`<svg viewBox="0 0 24 24" focusable="false"><g><path d=${this.path ?? ''}></path></g></svg>`; }
}
customElements.define('ha-svg-icon', StubSvgIcon);

/** Like HA's `ha-icon`: the host has NO display / size rule (so it is a plain inline element) and wraps an `ha-svg-icon`. */
class StubIcon extends LitElement {
  static properties = { icon: {} };
  declare icon?: string;
  static styles = css`:host{fill:currentcolor}`;
  render() {
    const name = (this.icon ?? '').replace(/^mdi:/, '');
    const key = 'mdi' + name.replace(/(^|-)(\w)/g, (_m, _d, c: string) => c.toUpperCase());
    const path = (mdi as Record<string, string>)[key];
    return path ? html`<ha-svg-icon .path=${path}></ha-svg-icon>` : nothing;
  }
}
customElements.define('ha-icon', StubIcon);

/**
 * Stand-in for HA's ha-expansion-panel (outlined, leading-icon + header slots, chevron).
 * Opens like the real one: the container height is measured on click, so content that only
 * appears after the click ends up 0 px high.
 */
class StubPanel extends LitElement {
  static properties = { expanded: { type: Boolean, reflect: true }, _showContent: { state: true } };
  declare expanded: boolean;
  declare _showContent: boolean;
  static styles = css`
    :host{display:block;color:#e1e1e1;border:1px solid var(--divider-color,#43434a);border-radius:12px;overflow:hidden}
    .top{display:flex;align-items:center;gap:16px;padding:0 16px;min-height:48px;cursor:pointer}
    .hd{flex:1;display:flex;align-items:center;font-weight:500}
    .container{overflow:hidden;height:0;transition:height .3s;padding:0 16px}
    .container.expanded{height:auto}
  `;
  willUpdate(changed: Map<string, unknown>) {
    if (changed.has('expanded')) {
      this._showContent = this.expanded;
      setTimeout(() => { const c = this.renderRoot.querySelector('.container') as HTMLElement | null; if (c) c.style.overflow = this.expanded ? 'initial' : 'hidden'; }, 300);
    }
  }
  private async _toggle() {
    const c = this.renderRoot.querySelector('.container') as HTMLElement;
    const next = !this.expanded;
    c.style.overflow = 'hidden';
    if (next) { this._showContent = true; await this.updateComplete; }
    c.style.height = `${c.scrollHeight}px`;
    if (!next) setTimeout(() => { c.style.height = '0px'; }, 0);
    this.expanded = next;
    this.dispatchEvent(new CustomEvent('expanded-changed', { detail: { expanded: next }, bubbles: true, composed: true }));
  }
  private _end() {
    const c = this.renderRoot.querySelector('.container') as HTMLElement;
    c.style.removeProperty('height');
    c.style.overflow = this.expanded ? 'initial' : 'hidden';
    this._showContent = this.expanded;
  }
  render() {
    return html`<div class="top" @click=${() => this._toggle()}>
      <slot name="leading-icon"></slot><div class="hd"><slot name="header"></slot></div>
      <ha-icon .icon=${this.expanded ? 'mdi:chevron-up' : 'mdi:chevron-down'}></ha-icon></div>
      <div class="container ${this.expanded ? 'expanded' : ''}" @transitionend=${() => this._end()}>${this._showContent ? html`<slot></slot>` : nothing}</div>`;
  }
}
customElements.define('ha-expansion-panel', StubPanel);

/** Very small ha-form: enough to exercise the editor's value-changed logic. */
class StubForm extends LitElement {
  static properties = { hass: { attribute: false }, data: { attribute: false }, schema: { attribute: false }, computeLabel: { attribute: false } };
  declare hass: HomeAssistant;
  declare data: Record<string, any>;
  declare schema: any[];
  declare computeLabel: (s: any) => string;
  static styles = css`
    :host{display:block;font:14px Roboto,sans-serif;color:#ddd}
    label{display:flex;flex-direction:column;gap:2px;margin:6px 0;font-size:12px;color:#aaa}
    input,select{font:inherit;padding:6px;background:#222;color:#eee;border:1px solid #444;border-radius:4px}
    fieldset{border:1px solid #333;border-radius:6px;margin:6px 0}
    legend{font-weight:600}
    .grid{display:grid;grid-template-columns:1fr 1fr;gap:0 8px}
    .chk{flex-direction:row;align-items:center;gap:6px}
  `;
  private _emit(name: string, value: unknown) {
    this.dispatchEvent(new CustomEvent('value-changed', { detail: { value: { ...(this.data ?? {}), [name]: value } }, bubbles: true, composed: true }));
  }
  private _field(s: any): TemplateResult {
    if (s.type === 'grid') return html`<div class="grid">${s.schema.map((x: any) => this._field(x))}</div>`;
    if (s.type === 'expandable') return html`<ha-expansion-panel outlined>${s.icon ? html`<ha-icon slot="leading-icon" .icon=${s.icon}></ha-icon>` : nothing}<div slot="header">${s.title}</div><div style="display:flex;flex-direction:column;gap:8px;padding-bottom:8px">${s.schema.map((x: any) => this._field(x))}</div></ha-expansion-panel>`;
    const label = this.computeLabel?.(s) ?? s.name;
    const v = this.data?.[s.name];
    const sel = s.selector ?? {};
    const name = s.name as string;
    if (sel.number) {
      return html`<label>${label}<input name=${name} type="number" step="any" .value=${v ?? ''} @change=${(e: Event) => { const t = (e.target as HTMLInputElement).value; this._emit(name, t === '' ? undefined : Number(t)); }} /></label>`;
    }
    if (sel.select?.multiple) {
      const cur: string[] = v ?? [];
      return html`<label>${label}${sel.select.options.map((o: any) => html`<span class="chk"><input type="checkbox" name=${name} value=${o.value} .checked=${cur.includes(o.value)} @change=${(e: Event) => { const on = (e.target as HTMLInputElement).checked; this._emit(name, on ? [...cur, o.value] : cur.filter((x) => x !== o.value)); }} />${o.label}</span>`)}</label>`;
    }
    if (sel.select) {
      return html`<label>${label}<select name=${name} @change=${(e: Event) => this._emit(name, (e.target as HTMLSelectElement).value)}>${sel.select.options.map((o: any) => html`<option value=${o.value} ?selected=${o.value === v}>${o.label}</option>`)}</select></label>`;
    }
    if (sel.boolean) {
      return html`<label class="chk"><input name=${name} type="checkbox" .checked=${!!v} @change=${(e: Event) => this._emit(name, (e.target as HTMLInputElement).checked)} />${label}</label>`;
    }
    if (sel.entity) {
      const raw = sel.entity.domain as string | string[] | undefined;
      const doms = raw === undefined ? [] : Array.isArray(raw) ? raw : [raw];
      const ex: string[] = sel.entity.exclude_entities ?? [];
      const ids = Object.keys(this.hass?.states ?? {}).filter((id) => (!doms.length || doms.some((d) => id.startsWith(d + '.'))) && !ex.includes(id));
      return html`<label>${label}<select name=${name} @change=${(e: Event) => this._emit(name, (e.target as HTMLSelectElement).value || undefined)}><option value=""></option>${ids.concat(v && !ids.includes(v) ? [v] : []).map((id) => html`<option value=${id} ?selected=${id === v}>${id}</option>`)}</select></label>`;
    }
    if (sel.color_rgb) {
      const rgb: number[] = v ?? [0, 0, 0];
      const hex = '#' + rgb.map((n) => n.toString(16).padStart(2, '0')).join('');
      return html`<label>${label}<input name=${name} type="color" .value=${hex} @change=${(e: Event) => { const h = (e.target as HTMLInputElement).value; this._emit(name, [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))); }} /></label>`;
    }
    if (sel.ui_action) {
      const cur = v?.action ?? '';
      return html`<label>${label}<select name=${name} @change=${(e: Event) => { const a = (e.target as HTMLSelectElement).value; this._emit(name, a ? { action: a } : undefined); }}>${['', 'none', 'more-info', 'toggle', 'navigate', 'perform-action'].map((a) => html`<option value=${a} ?selected=${a === cur}>${a || '(default)'}</option>`)}</select></label>`;
    }
    // icon / text / attribute
    return html`<label>${label}<input name=${name} type="text" .value=${v ?? ''} @change=${(e: Event) => this._emit(name, (e.target as HTMLInputElement).value || undefined)} /></label>`;
  }
  render() { return html`${(this.schema ?? []).map((s) => this._field(s))}`; }
}
customElements.define('ha-form', StubForm);

/* ------------------------------------------------------------------ */
/* fake hass                                                           */
/* ------------------------------------------------------------------ */

const modesAll = ['off', 'cool', 'heat', 'dry', 'fan_only', 'auto'];
const mk = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity => ({ entity_id, state, attributes });

let states: Record<string, HassEntity> = {
  'climate.salotto': mk('climate.salotto', 'cool', { friendly_name: 'Salotto', current_temperature: 24.6, temperature: 22, hvac_modes: modesAll, hvac_action: 'cooling', min_temp: 16, max_temp: 30, target_temp_step: 0.5 }),
  'climate.camera': mk('climate.camera', 'off', { friendly_name: 'Camera', current_temperature: 21.3, temperature: 20, hvac_modes: ['off', 'heat', 'heat_cool'], hvac_action: 'off', target_temp_low: 19, target_temp_high: 24, min_temp: 16, max_temp: 30 }),
  'climate.bagno': mk('climate.bagno', 'off', { friendly_name: 'Bagno', current_temperature: 19.3, temperature: 23, hvac_modes: ['off', 'heat'], min_temp: 16, max_temp: 30 }),
  'sensor.temp_casa': mk('sensor.temp_casa', '20.4', { unit_of_measurement: '°C', friendly_name: 'Temperatura casa', device_class: 'temperature' }),
  'sensor.umidita': mk('sensor.umidita', '69', { unit_of_measurement: '%', friendly_name: 'Umidità' }),
  'sensor.umidita_off': mk('sensor.umidita_off', '61', { unit_of_measurement: '%', friendly_name: 'Umidità' }),
  'sensor.vetro': mk('sensor.vetro', '30', { friendly_name: 'Vetro' }),
  'light.lampada': mk('light.lampada', 'off', { friendly_name: 'Lampada' }),
  'sensor.batteria': mk('sensor.batteria', '5', { unit_of_measurement: '%', friendly_name: 'Batteria', device_class: 'battery' }),
  // modes bar (second card)
  'climate.termosifoni': mk('climate.termosifoni', 'off', { friendly_name: 'Termosifoni', hvac_modes: ['off', 'heat'] }),
  'climate.condizionatore': mk('climate.condizionatore', 'off', { friendly_name: 'Condizionatore', hvac_modes: ['off', 'cool', 'heat', 'dry', 'fan_only'] }),
  'climate.stufa': mk('climate.stufa', 'off', { friendly_name: 'Stufa', hvac_modes: ['off', 'heat'] }),
  // gallery (README screenshots)
  'climate.g_heat': mk('climate.g_heat', 'heat', { friendly_name: 'Heat', current_temperature: 18.2, temperature: 20.5, hvac_modes: ['off', 'heat'], hvac_action: 'heating', min_temp: 16, max_temp: 22 }),
  'climate.g_cool': mk('climate.g_cool', 'cool', { friendly_name: 'Cool', current_temperature: 25.3, temperature: 23, hvac_modes: ['off', 'cool'], hvac_action: 'cooling', min_temp: 22, max_temp: 28 }),
  'climate.g_dry': mk('climate.g_dry', 'dry', { friendly_name: 'Dry', current_temperature: 24.1, hvac_modes: ['off', 'dry'] }),
  'climate.g_hc': mk('climate.g_hc', 'heat_cool', { friendly_name: 'Heat/Cool', current_temperature: 22, target_temp_low: 19, target_temp_high: 24, hvac_modes: ['off', 'heat_cool'], hvac_action: 'idle', min_temp: 16, max_temp: 25 }),
  'climate.g_off': mk('climate.g_off', 'off', { friendly_name: 'Off', current_temperature: 18.7, hvac_modes: ['off', 'heat'], min_temp: 16, max_temp: 22 }),
};

const calls: Array<{ domain: string; service: string; data: any }> = [];
const moreInfo: string[] = [];

function makeHass(): HomeAssistant {
  return {
    states,
    language: new URLSearchParams(location.search).get('lang') ?? 'it',
    config: { unit_system: { temperature: '°C' } },
    async callService(domain, service, data = {}) {
      calls.push({ domain, service, data });
      if (domain === 'climate' && service === 'set_hvac_mode') {
        const ids = ([] as string[]).concat(data.entity_id as string | string[]);
        setTimeout(() => ids.forEach((id) => setState(id, data.hvac_mode as string)), 100);
      }
      if (domain === 'climate' && service === 'set_temperature') {
        const id = data.entity_id as string;
        const { entity_id: _e, ...rest } = data;
        setTimeout(() => setState(id, undefined, rest), 150);
      }
    },
  } as HomeAssistant;
}

let hass = makeHass();
function pushHass() {
  hass = makeHass();
  card.hass = hass;
  editor.hass = hass;
  modes.hass = hass;
  modesEditor.hass = hass;
}
function setState(id: string, state?: string, attrs?: Record<string, unknown>) {
  const old = states[id] ?? mk(id, 'unknown');
  states = { ...states, [id]: { ...old, state: state ?? old.state, attributes: { ...old.attributes, ...attrs } } };
  pushHass();
}

/* ------------------------------------------------------------------ */
/* scenarios                                                           */
/* ------------------------------------------------------------------ */

const iconBtn = (icon: string, entity: string, extra: Record<string, unknown> = {}) => ({ type: 'custom' as const, icon, entity, ...extra });

const baseConfig: CardConfig = {
  type: 'custom:arco-climate',
  min: 15,
  max: 24,
  entities: [
    {
      entity: 'climate.salotto',
      modes: {
        dry: [iconBtn('mdi:blur', 'sensor.umidita'), iconBtn('mdi:car-defrost-rear', 'sensor.vetro')],
      },
    },
    { entity: 'climate.camera', modes: { heat: [iconBtn('mdi:fire', 'sensor.vetro', { tap_action: { action: 'toggle' }, hold_action: { action: 'more-info' } })] } },
    { entity: 'climate.bagno' },
  ],
};

const params = location.hash.slice(1);
const card = document.createElement('arco-climate') as ArcoClimate;
const modes = document.createElement('arco-climate-modes') as ArcoClimateModes;
const modesEditor = document.createElement('arco-climate-modes-editor') as ArcoClimateModesEditor;
const modesBase: ModesCardConfig = {
  type: 'custom:arco-climate-modes',
  entities: ['climate.termosifoni', 'climate.condizionatore', 'climate.stufa'],
};
let modesConfig: ModesCardConfig = structuredClone(modesBase);
modes.setConfig(modesConfig);
modesEditor.setConfig(modesConfig);
modes.hass = hass;
modesEditor.hass = hass;
modesEditor.addEventListener('config-changed', (e) => {
  modesConfig = (e as CustomEvent).detail.config;
  modes.setConfig(modesConfig);
  modesEditor.setConfig(modesConfig);
});
const editor = document.createElement('arco-climate-editor') as ArcoClimateEditor;
let lastConfig: CardConfig = structuredClone(baseConfig);

card.setConfig(lastConfig);
editor.setConfig(lastConfig);
card.hass = hass;
editor.hass = hass;

// emulate what HA does on `config-changed`
editor.addEventListener('config-changed', (e) => {
  lastConfig = (e as CustomEvent).detail.config;
  card.setConfig(lastConfig);
  editor.setConfig(lastConfig);
});
card.addEventListener('hass-more-info', (e) => moreInfo.push((e as CustomEvent).detail.entityId));

const app = document.getElementById('app')!;
document.body.dataset.scenario = params;

if (params.startsWith('modes')) {
  // #modes-ref (reference canvas) · #modes-3 / #modes-7 (other button counts) · #modes-editor · #modes (plain, 500 px)
  const kind = params.slice('modes-'.length);
  const dark = '--primary-text-color:#e5e4f0;--secondary-text-color:#9b9b9b;--divider-color:#333;--primary-color:#03a9f4;font-family:Roboto,sans-serif';
  if (kind === '3') modesConfig = { ...modesBase, modes: ['off', 'cool', 'heat'] };
  if (kind === '7') modesConfig = { ...modesBase, modes: ['off', 'cool', 'heat', 'heat_cool', 'auto', 'dry', 'fan_only'] };
  modes.setConfig(modesConfig);
  modesEditor.setConfig(modesConfig);
  if (kind === 'ref') {
    // reference canvas 559 × 293, bar 500 px wide at (33, 53)
    document.body.style.cssText = `margin:0;background:#0d0e12;${dark};width:559px;height:293px;position:relative;overflow:hidden`;
    modes.style.cssText = 'position:absolute;left:33px;top:53px;width:500px';
    app.append(modes);
  } else if (kind === 'editor') {
    document.body.style.cssText = `margin:0;padding:16px;background:#111217;--card-background-color:#1c1c1c;${dark}`;
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:grid;grid-template-columns:420px 460px;gap:24px;align-items:start';
    modes.style.cssText = 'display:block;width:420px';
    wrap.append(modes, modesEditor);
    app.append(wrap);
  } else {
    document.body.style.cssText = `margin:0;padding:24px;background:#0d0e12;${dark};width:560px;min-height:340px`;
    modes.style.cssText = 'display:block;width:500px';
    app.append(modes);
  }
} else if (params === 'photo') {
  // Same canvas as the reference screenshot (926×878 @2x), disc Ø394 at (40,33).
  document.body.style.cssText = 'margin:0;background:#111217;--primary-text-color:#fff;--card-background-color:#111217;width:463px;height:439px;position:relative;overflow:hidden';
  setState('climate.salotto', 'dry', { current_temperature: 17.2 });
  card.style.cssText = 'position:absolute;left:40px;top:33px;width:394px';
  app.append(card);
} else if (params === 'photo2') {
  // Second reference (387×370): disc Ø280 at (41.5, 36.5), heat, 17.1 → setpoint on the right.
  document.body.style.cssText = 'margin:0;background:#191a22;--primary-text-color:#fff;--card-background-color:#191a22;width:387px;height:370px;position:relative;overflow:hidden';
  setState('climate.salotto', 'heat', { current_temperature: 17.1, temperature: 27.33 });
  const cfg2: CardConfig = { type: 'custom:arco-climate', min: 15, max: 24, entities: ['climate.salotto'] };
  lastConfig = cfg2;
  card.setConfig(cfg2);
  editor.setConfig(cfg2);
  card.style.cssText = 'position:absolute;left:41.5px;top:36.5px;width:280px;height:280px';
  app.append(card);
} else if (params === 'gallery' || params === 'single') {
  // README screenshots: #single = one heat card, #gallery = four cards side by side
  const single = params === 'single';
  document.body.style.cssText = single
    ? 'margin:0;background:#191a22;--primary-text-color:#fff;--card-background-color:#191a22;width:500px;height:480px;display:flex;align-items:center;justify-content:center'
    : 'margin:0;background:#191a22;--primary-text-color:#fff;--card-background-color:#191a22;width:1920px;height:480px;display:flex;align-items:center;justify-content:space-around';
  // corners, text size, icon size and arc size all come from the defaults; only the widths are set
  const std = [{ type: 'setpoint_down', width: 70 }, { type: 'setpoint_up', width: 70 }];
  const mkCfg = (entity: string, extra: Record<string, unknown>, modes: Record<string, unknown> = {}): CardConfig =>
    ({ type: 'custom:arco-climate', glow_size: 56, glow_opacity: 90, entities: [{ entity, modes: modes as never }], ...extra }) as CardConfig;
  const heat = mkCfg('climate.g_heat', { min: 16, max: 22 }, { heat: std });
  const items: CardConfig[] = single
    ? [heat]
    : [
        mkCfg('climate.g_cool', { min: 22, max: 28, decimals_position: 'bottom' }, { cool: std }),
        mkCfg('climate.g_dry', { arc_angle: 270 }, {
          dry: [iconBtn('mdi:water-percent', 'sensor.umidita', { unit: '%', width: 90 })],
        }),
        mkCfg('climate.g_hc', { min: 16, max: 25, decimals: 0 }, { heat_cool: std }),
        mkCfg('climate.g_off', { min: 16, max: 22, arc_angle: 210 }, {
          off: [
            iconBtn('mdi:water-percent', 'sensor.umidita_off', { unit: '%' }),
            iconBtn('mdi:battery', 'sensor.batteria', { unit: '%' }),
            { type: 'custom', icon: 'mdi:window-open-variant', icon_size: 23 },
          ],
        }),
      ];
  for (const cfg of items) {
    const el = document.createElement('arco-climate') as ArcoClimate;
    el.style.cssText = 'display:block;width:340px';
    el.setConfig(cfg);
    el.hass = hass;
    app.append(el);
  }
  app.style.cssText = 'display:contents';
} else if (params.startsWith('layout')) {
  // #layout-500x200, #layout-200x500, #layout-300xauto : a "dashboard cell" of that size
  const m = /^layout-(\d+)x(\d+|auto)$/.exec(params);
  const [w, hh] = m ? [m[1], m[2]] : ['300', 'auto'];
  document.body.style.cssText = 'margin:0;padding:40px;background:#191a22;--primary-text-color:#fff;--card-background-color:#191a22';
  const cell = document.createElement('div');
  cell.id = 'cell';
  cell.style.cssText = `width:${w}px;${hh === 'auto' ? '' : `height:${hh}px;`}outline:1px dashed #555;box-sizing:border-box`;
  setState('climate.salotto', 'heat', { current_temperature: 21.4, temperature: 23 });
  const cfg3: CardConfig = { type: 'custom:arco-climate', min: 15, max: 24, entities: ['climate.salotto'] };
  lastConfig = cfg3;
  card.setConfig(cfg3);
  editor.setConfig(cfg3);
  cell.append(card);
  app.append(cell);
} else if (params === 'editor') {
  document.body.style.cssText = 'margin:0;padding:16px;background:#111217;--primary-text-color:#e1e1e1;--secondary-text-color:#9b9b9b;--divider-color:#333;--primary-color:#03a9f4;--card-background-color:#1c1c1c;font-family:Roboto,sans-serif';
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:grid;grid-template-columns:300px 460px;gap:24px;align-items:start';
  card.style.cssText = 'display:block;width:300px';
  wrap.append(card, editor);
  app.append(wrap);
} else {
  document.body.style.cssText = 'margin:0;padding:24px;background:#111217;--primary-text-color:#e1e1e1;--secondary-text-color:#9b9b9b;--card-background-color:#1c1c1c;font-family:Roboto,sans-serif';
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:24px;align-items:flex-start';
  row.append(card);
  card.style.cssText = 'display:block;width:394px';
  app.append(row);
}

(window as any).__h = {
  card,
  editor,
  modes,
  modesEditor,
  get modesConfig() { return modesConfig; },
  setModesConfig(cfg: ModesCardConfig) { modesConfig = cfg; modes.setConfig(cfg); modesEditor.setConfig(cfg); },
  calls,
  moreInfo,
  setState,
  get config() { return lastConfig; },
  setConfig(cfg: CardConfig) { lastConfig = cfg; card.setConfig(cfg); editor.setConfig(cfg); },
};
