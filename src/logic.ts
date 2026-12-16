/**
 * Pure logic (no DOM, no Lit): config validation, which climate entity is
 * "active", setpoint extraction, default buttons, number formatting.
 * Kept separate so it can be unit-tested with `npm test`.
 */
import {
  DEFAULT_TARGET_MODES,
  HVAC_MODES,
  type ButtonConfig,
  type CardConfig,
  type ColorValue,
  type EntityConfig,
  type HassEntity,
  type HomeAssistant,
  type ResolvedConfig,
  type Target,
} from './types';

export const DEFAULTS = {
  min: 10,
  max: 35,
  arc_angle: 240,
  font_size: 100,
  decimals: 1,
  decimals_position: 'top',
  active_when: 'mode',
} as const;

export const DEFAULT_COLORS: Record<string, string> = {
  heat: '#ff8a3d',
  cool: '#3da5ff',
  heat_cool: '#9c7bff',
  auto: '#3ccf91',
  dry: '#f2c94c',
  fan_only: '#8fa3b8',
  off: '#6b6f78',
};

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

export function toNumber(v: unknown): number {
  if (typeof v === 'number') return v;
  if (typeof v === 'string' && v.trim() !== '') return Number(v);
  return NaN;
}

export function isFiniteNumber(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}

export function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

export function decimalsOf(step: number): number {
  const s = String(step);
  if (s.includes('e-')) return Number(s.split('e-')[1]);
  return s.split('.')[1]?.length ?? 0;
}

/** Round to a multiple of `step`, without floating point noise. */
export function roundToStep(value: number, step: number): number {
  const rounded = Math.round(value / step) * step;
  return Number(rounded.toFixed(decimalsOf(step)));
}

export function colorToCss(c: ColorValue | undefined, fallback: string): string {
  if (typeof c === 'string' && c.trim() !== '') return c;
  if (Array.isArray(c) && c.length >= 3 && c.slice(0, 3).every(isFiniteNumber)) {
    return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
  }
  return fallback;
}

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/* ------------------------------------------------------------------ */
/* config                                                              */
/* ------------------------------------------------------------------ */

/** Accepts `["climate.a"]` or `[{entity: "climate.a", modes: …}]`. */
export function normalizeEntities(raw: unknown): EntityConfig[] {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw)) throw new Error('"entities" must be a list');
  const out: EntityConfig[] = [];
  for (const item of raw) {
    if (typeof item === 'string' && item) out.push({ entity: item });
    else if (item && typeof item === 'object' && typeof (item as EntityConfig).entity === 'string' && (item as EntityConfig).entity) {
      out.push({ ...(item as EntityConfig) });
    }
  }
  return out;
}

export function resolveConfig(raw: CardConfig | undefined | null): ResolvedConfig {
  if (!raw || typeof raw !== 'object') throw new Error('Invalid configuration');

  const min = isFiniteNumber(toNumber(raw.min)) ? toNumber(raw.min) : DEFAULTS.min;
  const max = isFiniteNumber(toNumber(raw.max)) ? toNumber(raw.max) : DEFAULTS.max;
  if (!(max > min)) throw new Error('"max" must be greater than "min"');

  const arc = toNumber(raw.arc_angle);
  const fs = toNumber(raw.font_size);
  const dec = toNumber(raw.decimals);

  const colors: Record<string, string> = {};
  for (const mode of HVAC_MODES) {
    colors[mode] = colorToCss(raw.colors?.[mode], DEFAULT_COLORS[mode]);
  }

  return {
    entities: normalizeEntities(raw.entities),
    min,
    max,
    arc_angle: isFiniteNumber(arc) ? clamp(arc, 90, 340) : DEFAULTS.arc_angle,
    font_size: isFiniteNumber(fs) && fs > 0 ? fs : DEFAULTS.font_size,
    decimals: (isFiniteNumber(dec) ? clamp(Math.round(dec), 0, 2) : DEFAULTS.decimals) as 0 | 1 | 2,
    decimals_position: raw.decimals_position === 'bottom' ? 'bottom' : DEFAULTS.decimals_position,
    active_when: raw.active_when === 'action' ? 'action' : DEFAULTS.active_when,
    target_modes: Array.isArray(raw.target_modes) ? raw.target_modes.map(String) : [...DEFAULT_TARGET_MODES],
    colors,
  };
}

/* ------------------------------------------------------------------ */
/* active entity                                                       */
/* ------------------------------------------------------------------ */

export interface ActiveInfo {
  index: number;
  entityConfig: EntityConfig;
  stateObj?: HassEntity;
  /** hvac mode (the entity state); `off` if unknown. */
  mode: string;
}

const UNAVAILABLE = ['unavailable', 'unknown'];
const IDLE_ACTIONS = ['idle', 'off'];

export function isActive(stateObj: HassEntity | undefined, activeWhen: 'mode' | 'action'): boolean {
  if (!stateObj || UNAVAILABLE.includes(stateObj.state) || stateObj.state === 'off') return false;
  if (activeWhen === 'action') {
    const action = stateObj.attributes?.hvac_action;
    if (typeof action === 'string') return !IDLE_ACTIONS.includes(action);
  }
  return true;
}

/**
 * Picks which climate entity drives the card.
 * 1. the first (by priority) that is active;
 * 2. else, with `active_when: action`, the first one whose mode is on (idle);
 * 3. else the first one that is available;
 * 4. else the first one.
 */
export function pickActive(cfg: ResolvedConfig, hass: HomeAssistant | undefined): ActiveInfo | undefined {
  if (!cfg.entities.length) return undefined;
  const items = cfg.entities.map((entityConfig, index) => ({
    index,
    entityConfig,
    stateObj: hass?.states?.[entityConfig.entity],
  }));

  let chosen = items.find((i) => isActive(i.stateObj, cfg.active_when));
  if (!chosen && cfg.active_when === 'action') {
    chosen = items.find((i) => i.stateObj && !UNAVAILABLE.includes(i.stateObj.state) && i.stateObj.state !== 'off');
  }
  if (!chosen) chosen = items.find((i) => i.stateObj && !UNAVAILABLE.includes(i.stateObj.state));
  if (!chosen) chosen = items[0];

  const state = chosen.stateObj?.state;
  const mode = state && !UNAVAILABLE.includes(state) ? state : 'off';
  return { ...chosen, mode };
}

/* ------------------------------------------------------------------ */
/* temperatures                                                        */
/* ------------------------------------------------------------------ */

export function currentTemperature(stateObj: HassEntity | undefined): number | undefined {
  const v = toNumber(stateObj?.attributes?.current_temperature);
  return Number.isFinite(v) ? v : undefined;
}

export function getTarget(stateObj: HassEntity | undefined, mode: string, targetModes: string[]): Target {
  if (!stateObj || !targetModes.includes(mode)) return { kind: 'none' };
  const a = stateObj.attributes ?? {};
  const single = toNumber(a.temperature);
  const low = toNumber(a.target_temp_low);
  const high = toNumber(a.target_temp_high);
  const hasRange = Number.isFinite(low) && Number.isFinite(high);

  if (hasRange && (mode === 'heat_cool' || !Number.isFinite(single))) return { kind: 'range', low, high };
  if (Number.isFinite(single)) return { kind: 'single', value: single };
  return { kind: 'none' };
}

export function defaultStep(stateObj: HassEntity | undefined, hass: HomeAssistant | undefined): number {
  const s = toNumber(stateObj?.attributes?.target_temp_step);
  if (Number.isFinite(s) && s > 0) return s;
  return hass?.config?.unit_system?.temperature === '°F' ? 1 : 0.5;
}

/** Split a temperature into integer / decimal strings. `17.24, 1` → `{int: "17", dec: "2"}` */
export function splitNumber(value: number, decimals: number): { int: string; dec: string } {
  const [int, dec = ''] = value.toFixed(decimals).split('.');
  return { int, dec };
}

/* ------------------------------------------------------------------ */
/* buttons                                                             */
/* ------------------------------------------------------------------ */

export function defaultButtons(mode: string, targetModes: string[]): ButtonConfig[] {
  return targetModes.includes(mode) ? [{ type: 'setpoint_down' }, { type: 'setpoint_up' }] : [];
}

export function buttonsFor(entityConfig: EntityConfig, mode: string, targetModes: string[]): ButtonConfig[] {
  const custom = (entityConfig.modes as Record<string, ButtonConfig[] | undefined> | undefined)?.[mode];
  return Array.isArray(custom) ? custom : defaultButtons(mode, targetModes);
}

/** Modes offered by an entity, in canonical order (falls back to all of them). */
export function modesFor(stateObj: HassEntity | undefined): string[] {
  const declared = stateObj?.attributes?.hvac_modes;
  if (!Array.isArray(declared) || !declared.length) return [...HVAC_MODES];
  const known = HVAC_MODES.filter((m) => declared.includes(m));
  const unknown = declared.filter((m: string) => !(HVAC_MODES as readonly string[]).includes(m));
  // `off` is always a possible state of a climate entity
  const withOff = known.includes('off') ? known : (['off', ...known] as string[]);
  return [...withOff, ...unknown];
}

/** Width (as % of the card) of the pills row for n pills. */
export function pillsWidth(n: number): number {
  if (n <= 0) return 0;
  const w = 26.8 * n + 2.2 * (n - 1);
  return Math.min(w, 66);
}
