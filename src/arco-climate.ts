import { LitElement, html, nothing, svg, type PropertyValues, type TemplateResult } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

import { consumeHeld, fireEvent, handleAction, pressEnd, pressStart } from './actions';
import { buildArc, DOT_R } from './arc';
import { COMPONENT_COLORS, THEME_VAR, cqw, resolvePillStyle, type PillContext } from './appearance';
import { cardStyles } from './styles';
import { lang, t } from './localize';
import {
  buttonsFor,
  clamp,
  defaultStep,
  getTarget,
  glowVisible,
  isFiniteNumber,
  pickActive,
  resolveConfig,
  resolveScale,
  resolveTemperature,
  roundToStep,
  splitNumber,
  toNumber,
  type ActiveInfo,
} from './logic';
import './editor';
import './modes-card';
import type {
  ButtonConfig,
  CardConfig,
  CustomButtonConfig,
  HassEntity,
  HomeAssistant,
  ResolvedConfig,
  StepButtonConfig,
} from './types';

declare const __VERSION__: string;

/** Setpoint the user just changed with +/- but HA has not confirmed yet. */
interface Pending {
  entityId: string;
  /** Service/attribute names: temperature | target_temp_low | target_temp_high */
  values: Record<string, number>;
  sent: boolean;
}

const COMMIT_DELAY_MS = 700;
const PENDING_TIMEOUT_MS = 5000;

export class ArcoClimate extends LitElement {
  static styles = cardStyles;

  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _pending: { state: true },
  };

  declare hass?: HomeAssistant;
  declare _config?: ResolvedConfig;
  declare _pending?: Pending;

  private _watched: string[] = [];
  private _commitTimer?: number;
  private _clearTimer?: number;

  /* ---------- Home Assistant card API ---------- */

  static getConfigElement(): HTMLElement {
    return document.createElement('arco-climate-editor');
  }

  static getStubConfig(hass?: HomeAssistant): CardConfig {
    const ids = Object.keys(hass?.states ?? {})
      .filter((id) => id.startsWith('climate.'))
      .slice(0, 2);
    return { type: 'custom:arco-climate', entities: ids.map((entity) => ({ entity })) };
  }

  setConfig(config: CardConfig): void {
    this._config = resolveConfig(config);
    const ids = new Set<string>();
    if (this._config.temperature_entity) ids.add(this._config.temperature_entity);
    for (const e of this._config.entities) {
      ids.add(e.entity);
      for (const list of Object.values(e.modes ?? {})) {
        for (const b of list ?? []) if (b.type === 'custom' && b.entity) ids.add(b.entity);
      }
    }
    this._watched = [...ids];
  }

  getCardSize(): number {
    return 6;
  }

  /** Sections view: 6 columns, height follows the width (square) unless the user sets the rows. */
  getGridOptions() {
    return { columns: 6, rows: 'auto', min_columns: 2 };
  }

  /* ---------- lifecycle ---------- */

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._commitTimer);
    window.clearTimeout(this._clearTimer);
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this._config) return false;
    if (changed.has('_config') || changed.has('_pending')) return true;
    const old = changed.get('hass') as HomeAssistant | undefined;
    if (!old || !this.hass) return true;
    if (old.language !== this.hass.language) return true;
    return this._watched.some((id) => old.states[id] !== this.hass!.states[id]);
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('hass') && this._pending?.sent) this._reconcilePending();
  }

  /** Drop the optimistic value once HA reports the same setpoint. */
  private _reconcilePending() {
    const p = this._pending;
    const st = p && this.hass?.states[p.entityId];
    if (!p || !st) return;
    const same = Object.entries(p.values).every(([k, v]) => Math.abs(toNumber(st.attributes?.[k]) - v) < 1e-6);
    if (same) {
      window.clearTimeout(this._clearTimer);
      this._pending = undefined;
    }
  }

  /* ---------- setpoint +/- ---------- */

  private _effectiveState(active: ActiveInfo): HassEntity | undefined {
    const st = active.stateObj;
    const p = this._pending;
    if (!st || !p || p.entityId !== st.entity_id) return st;
    return { ...st, attributes: { ...st.attributes, ...p.values } };
  }

  private _step(active: ActiveInfo, b: StepButtonConfig) {
    const cfg = this._config;
    const hass = this.hass;
    const base = this._effectiveState(active);
    if (!cfg || !hass || !base) return;

    const target = getTarget(base, active.mode, cfg.target_modes);
    if (target.kind === 'none') return;

    const step = isFiniteNumber(b.step) && b.step > 0 ? b.step : defaultStep(base, hass);
    const dir = b.type === 'setpoint_up' ? 1 : -1;
    const lo = toNumber(base.attributes.min_temp);
    const hi = toNumber(base.attributes.max_temp);
    const lim = (v: number) => clamp(v, Number.isFinite(lo) ? lo : -Infinity, Number.isFinite(hi) ? hi : Infinity);
    const move = (v: number) => lim(roundToStep(v + dir * step, step));

    const values: Record<string, number> = {};
    if (target.kind === 'single') {
      values.temperature = move(target.value);
    } else {
      const which = b.target ?? 'both';
      let low = which === 'high' ? target.low : move(target.low);
      let high = which === 'low' ? target.high : move(target.high);
      if (low > high) {
        if (which === 'low') low = high;
        else high = low;
      }
      values.target_temp_low = low;
      values.target_temp_high = high;
    }

    this._pending = { entityId: active.entityConfig.entity, values, sent: false };
    window.clearTimeout(this._commitTimer);
    window.clearTimeout(this._clearTimer);
    this._commitTimer = window.setTimeout(() => this._commit(), COMMIT_DELAY_MS);
  }

  private _commit() {
    const p = this._pending;
    if (!p || !this.hass) return;
    this._pending = { ...p, sent: true };
    this._clearTimer = window.setTimeout(() => (this._pending = undefined), PENDING_TIMEOUT_MS);
    Promise.resolve(
      this.hass.callService('climate', 'set_temperature', { entity_id: p.entityId, ...p.values }),
    ).catch(() => {
      window.clearTimeout(this._clearTimer);
      this._pending = undefined;
    });
  }

  /* ---------- rendering ---------- */

  protected render(): TemplateResult {
    const cfg = this._config!;
    if (!cfg.entities.length) {
      return html`<ha-card><div class="empty">${t(this.hass, 'card.empty')}</div></ha-card>`;
    }

    const active = pickActive(cfg, this.hass)!;
    const st = this._effectiveState(active);
    // the big number and the white dot follow the fixed sensor, not the active entity
    const current = resolveTemperature(cfg, this.hass, active);
    const target = getTarget(st, active.mode, cfg.target_modes);
    const targets = target.kind === 'single' ? [target.value] : target.kind === 'range' ? [target.low, target.high] : [];
    const scale = resolveScale(cfg, active.entityConfig, active.mode);
    // modes without a setpoint (dry, fan…): the whole arc is coloured; `off` keeps the plain track
    const full = active.mode !== 'off' && !cfg.target_modes.includes(active.mode);
    const arc = buildArc({ min: scale.min, max: scale.max, sweep: cfg.arc_angle, current, targets, full });
    const color = cfg.colors[active.mode] ?? cfg.colors.off;
    const num = current === undefined ? undefined : splitNumber(current, cfg.decimals);
    const buttons = buttonsFor(active.entityConfig, active.mode, cfg.target_modes);
    const sensorName = cfg.temperature_entity
      ? (this.hass?.states?.[cfg.temperature_entity]?.attributes?.friendly_name ?? cfg.temperature_entity)
      : (st?.attributes?.friendly_name ?? active.entityConfig.entity);
    const label = `${sensorName}: ${num ? `${num.int}${num.dec ? '.' + num.dec : ''}` : t(this.hass, 'card.no_value')}`;

    // colors the user customized + maximum size, as CSS variables inherited by everything below
    const cardVars: Record<string, string> = {};
    for (const key of COMPONENT_COLORS) {
      const v = cfg.ui_colors[key];
      if (v) cardVars[`--cac-${THEME_VAR[key]}`] = v;
    }
    if (cfg.max_size > 0) cardVars['--cac-max'] = `${cfg.max_size}px`;
    if (cfg.border) cardVars['--cac-border-w'] = `${cfg.border_width}px`;

    const glow = glowVisible(cfg, active)
      ? html`<div
          class="glow"
          style=${styleMap({
            'box-shadow': `0 0 ${cqw(cfg.glow.size)} 0 color-mix(in srgb, ${color} ${cfg.glow.opacity}%, transparent)`,
          })}
        ></div>`
      : nothing;

    return html`
      <ha-card style=${styleMap(cardVars)}>
        <div class="outer">
          <div class="box">
            <div
              class="wrap"
              style=${styleMap({
                '--cac-fs': String(cfg.font_size),
                '--cac-scale': String(1 - (2 * cfg.padding) / 100),
              })}
            >
              ${glow}
              <svg viewBox="0 0 100 100" role="img" aria-label=${label}>
                <circle class="disc" cx="50" cy="50" r="50"></circle>
                <path class="track" d=${arc.track}></path>
                ${arc.fill ? svg`<path class="fill" d=${arc.fill} style=${styleMap({ stroke: color })}></path>` : nothing}
                ${arc.targets.map((p) => svg`<circle class="tdot" cx=${p.x} cy=${p.y} r=${DOT_R}></circle>`)}
                ${arc.current ? svg`<circle class="dot" cx=${arc.current.x} cy=${arc.current.y} r=${DOT_R}></circle>` : nothing}
              </svg>

              <div
                class="center"
                role="button"
                tabindex="0"
                aria-label=${t(this.hass, 'card.more_info')}
                @click=${() => this._moreInfo(active)}
                @keydown=${(ev: KeyboardEvent) => (ev.key === 'Enter' || ev.key === ' ') && this._moreInfo(active)}
              >
                ${num
                  ? html`<span class="int">${num.int}${num.dec
                        ? html`<span class="dec ${cfg.decimals_position}">${num.dec}</span>`
                        : nothing}</span>`
                  : html`<span class="int">${t(this.hass, 'card.no_value')}</span>`}
              </div>

              ${buttons.length
                ? html`<div class="pills" style=${styleMap({ gap: cqw(cfg.button.gap) })}>
                    ${buttons.map((b, k) => this._renderButton(b, active, target.kind !== 'none', { index: k, count: buttons.length }))}
                  </div>`
                : nothing}
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }

  /** Size, font, icon, corners and colors of one pill (card defaults + its own overrides). */
  private _pillStyle(b: ButtonConfig, ctx: PillContext) {
    const p = resolvePillStyle(this._config!.button, b, { ...ctx, step: b.type !== 'custom' });
    const r = p.radius;
    const style: Record<string, string> = {
      // a minimum: pills with an icon + a value grow to fit it instead of cutting the text
      'min-width': cqw(p.width),
      height: cqw(p.height),
      'font-size': cqw(p.font_size),
      '--cac-icon': cqw(p.icon_size),
      'border-radius': `${cqw(r.top_left)} ${cqw(r.top_right)} ${cqw(r.bottom_right)} ${cqw(r.bottom_left)}`,
    };
    if (p.background) style['background-color'] = p.background;
    if (p.color) style.color = p.color;
    return styleMap(style);
  }

  private _moreInfo(active: ActiveInfo) {
    fireEvent(this, 'hass-more-info', { entityId: active.entityConfig.entity });
  }

  private _renderButton(b: ButtonConfig, active: ActiveInfo, hasTarget: boolean, ctx: PillContext): TemplateResult {
    if (b.type === 'custom') return this._renderCustom(b, ctx);
    const up = b.type === 'setpoint_up';
    return html`<button
      class="pill"
      style=${this._pillStyle(b, ctx)}
      ?disabled=${!hasTarget}
      aria-label=${t(this.hass, up ? 'card.step_up' : 'card.step_down')}
      @click=${() => this._step(active, b)}
    >
      <ha-icon .icon=${b.icon ?? (up ? 'mdi:plus' : 'mdi:minus')}></ha-icon>
    </button>`;
  }

  private _renderCustom(b: CustomButtonConfig, ctx: PillContext): TemplateResult {
    const hass = this.hass!;
    const stateObj = b.entity ? hass.states[b.entity] : undefined;
    const showState = b.show_state ?? !!b.entity;
    const value = showState && b.entity ? this._valueText(b, stateObj) : '';
    const text = [value, b.text].filter(Boolean).join(' ');
    const tap = b.tap_action ?? (b.entity ? { action: 'more-info' as const } : undefined);

    return html`<button
      class="pill"
      style=${this._pillStyle(b, ctx)}
      aria-label=${text || b.icon || ''}
      @click=${(ev: Event) => {
        if (consumeHeld(ev.currentTarget as HTMLElement)) return;
        handleAction(this, hass, tap, b.entity);
      }}
      @pointerdown=${(ev: Event) =>
        pressStart(ev.currentTarget as HTMLElement, b.hold_action ? () => handleAction(this, hass, b.hold_action, b.entity) : undefined)}
      @pointerup=${(ev: Event) => pressEnd(ev.currentTarget as HTMLElement)}
      @pointercancel=${(ev: Event) => pressEnd(ev.currentTarget as HTMLElement)}
      @pointerleave=${(ev: Event) => pressEnd(ev.currentTarget as HTMLElement)}
      @contextmenu=${(ev: Event) => b.hold_action && ev.preventDefault()}
    >
      ${b.icon ? html`<ha-icon .icon=${b.icon}></ha-icon>` : nothing}
      ${text ? html`<span class="label">${text}</span>` : nothing}
    </button>`;
  }

  private _valueText(b: CustomButtonConfig, stateObj: HassEntity | undefined): string {
    if (!stateObj) return t(this.hass, 'card.no_value');
    const raw = b.attribute ? stateObj.attributes?.[b.attribute] : stateObj.state;
    if (raw === undefined || raw === null) return t(this.hass, 'card.no_value');
    const n = toNumber(raw);
    let out: string;
    if (Number.isFinite(n)) {
      out = new Intl.NumberFormat(lang(this.hass), { maximumFractionDigits: 1 }).format(n);
    } else if (!b.attribute && this.hass?.formatEntityState) {
      out = this.hass.formatEntityState(stateObj);
    } else {
      out = String(raw);
    }
    return out + (b.unit ?? '');
  }
}

if (!customElements.get('arco-climate')) {
  customElements.define('arco-climate', ArcoClimate);
}

const w = window as unknown as { customCards?: Array<Record<string, unknown>> };
w.customCards = w.customCards || [];
if (!w.customCards.some((c) => c.type === 'arco-climate')) {
  w.customCards.push({
    type: 'arco-climate',
    name: 'Arco Thermostat',
    description: t(undefined, 'card.description'),
    preview: true,
  });
}

console.info(
  `%c ARCO-CLIMATE %c v${typeof __VERSION__ === 'string' ? __VERSION__ : 'dev'} `,
  'color:#fff;background:#3da5ff;font-weight:700;border-radius:3px 0 0 3px',
  'color:#3da5ff;background:#222;font-weight:700;border-radius:0 3px 3px 0',
);

declare global {
  interface HTMLElementTagNameMap {
    'arco-climate': ArcoClimate;
  }
}
