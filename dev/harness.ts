/**
 * Dev preview: runs the real card + editor outside Home Assistant, with tiny
 * stand-ins for the HA elements (ha-card, ha-icon, ha-form) and a fake `hass`.
 *
 *   npm run harness && open dev/index.html          (add #photo, #editor, #heatcool)
 *
 * Playwright drives it through `window.__h` (see test/visual.mjs).
 */
import '@fontsource/roboto/latin-400.css';
import '@fontsource/roboto/latin-500.css';
import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import * as mdi from '@mdi/js';

import '../src/climate-arc-card';
import type { ClimateArcCard } from '../src/climate-arc-card';
import type { ClimateArcCardEditor } from '../src/editor';
import type { CardConfig, HassEntity, HomeAssistant } from '../src/types';

/* ------------------------------------------------------------------ */
/* stand-ins for Home Assistant elements                               */
/* ------------------------------------------------------------------ */

class StubCard extends LitElement {
  static styles = css`:host{display:block}`;
  render() { return html`<slot></slot>`; }
}
customElements.define('ha-card', StubCard);

class StubIcon extends LitElement {
  static properties = { icon: {} };
  declare icon?: string;
  static styles = css`:host{display:inline-flex;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px)} svg{width:100%;height:100%;fill:currentColor}`;
  render() {
    const name = (this.icon ?? '').replace(/^mdi:/, '');
    const key = 'mdi' + name.replace(/(^|-)(\w)/g, (_m, _d, c: string) => c.toUpperCase());
    const path = (mdi as Record<string, string>)[key];
    return path ? html`<svg viewBox="0 0 24 24"><path d=${path}></path></svg>` : nothing;
  }
}
customElements.define('ha-icon', StubIcon);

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
    if (s.type === 'expandable') return html`<fieldset><legend>${s.title}</legend>${s.schema.map((x: any) => this._field(x))}</fieldset>`;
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
      const dom = sel.entity.domain as string | undefined;
      const ex: string[] = sel.entity.exclude_entities ?? [];
      const ids = Object.keys(this.hass?.states ?? {}).filter((id) => (!dom || id.startsWith(dom + '.')) && !ex.includes(id));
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
  'climate.bagno': mk('climate.bagno', 'off', { friendly_name: 'Bagno', current_temperature: 22.0, temperature: 23, hvac_modes: ['off', 'heat'], min_temp: 16, max_temp: 30 }),
  'sensor.umidita': mk('sensor.umidita', '69', { unit_of_measurement: '%', friendly_name: 'Umidità' }),
  'sensor.vetro': mk('sensor.vetro', '30', { friendly_name: 'Vetro' }),
  'light.lampada': mk('light.lampada', 'off', { friendly_name: 'Lampada' }),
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
  type: 'custom:climate-arc-card',
  min: 14,
  max: 30,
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
const card = document.createElement('climate-arc-card') as ClimateArcCard;
const editor = document.createElement('climate-arc-card-editor') as ClimateArcCardEditor;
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

if (params === 'photo') {
  // Same canvas as the reference screenshot (926×878 @2x), disc Ø394 at (40,33).
  document.body.style.cssText = 'margin:0;background:#111217;--primary-text-color:#fff;--card-background-color:#111217;width:463px;height:439px;position:relative;overflow:hidden';
  setState('climate.salotto', 'dry', { current_temperature: 17.2 });
  card.style.cssText = 'position:absolute;left:40px;top:33px;width:394px';
  app.append(card);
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
  calls,
  moreInfo,
  setState,
  get config() { return lastConfig; },
  setConfig(cfg: CardConfig) { lastConfig = cfg; card.setConfig(cfg); editor.setConfig(cfg); },
};
