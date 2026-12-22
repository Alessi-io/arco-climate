/**
 * Pure helpers for colors (#RRGGBBAA), sizes and pill styles. No DOM, no Lit,
 * so everything here is unit-tested with `npm test`.
 *
 * Sizes are expressed in "px for a 300 px wide card": the card scales as a
 * whole, so 48 means "16 % of the card width", whatever the real size is.
 */
import {
  type ButtonDefaults,
  type CardConfig,
  type ComponentColor,
  type PillStyle,
  type RadiusConfig,
} from './types';

/* ------------------------------------------------------------------ */
/* defaults (measured on the reference photos)                         */
/* ------------------------------------------------------------------ */

export const COMPONENT_COLORS: readonly ComponentColor[] = [
  'background',
  'disc',
  'track',
  'dot',
  'target_dot',
  'text',
  'button',
  'button_text',
  'border',
];

/** Reference photo: #0a0a0d circle, #252529 arc, #34343a pills, white text and dots. */
export const DEFAULT_UI_COLORS: Record<ComponentColor, string> = {
  background: '#00000000',
  disc: '#0a0a0d',
  track: '#252529',
  dot: '#ffffff',
  target_dot: '#ffffff',
  text: '#ffffff',
  button: '#34343a',
  button_text: '#ffffff',
  /** The thin border of the dashboard cards (same as the modes bar). Only drawn with `border: true`. */
  border: '#242529',
};

/** Name of the theme CSS variable (`--arco-climate-<name>`) of each component color. */
export const THEME_VAR: Record<ComponentColor, string> = {
  background: 'bg',
  disc: 'disc',
  track: 'track',
  dot: 'dot',
  target_dot: 'target-dot',
  text: 'text',
  button: 'pill',
  button_text: 'pill-text',
  border: 'border',
};

const RADIUS_KEYS = ['top_left', 'top_right', 'bottom_right', 'bottom_left'] as const;
type RadiusKey = (typeof RADIUS_KEYS)[number];

export const DEFAULT_BUTTON: ButtonDefaults = {
  width: 64,
  height: 48,
  font_size: 17,
  icon_size: 24,
  gap: 6,
  radius: { top_left: 100, top_right: 100, bottom_right: 100, bottom_left: 100 },
  explicit: { radius: {} },
};

/** Icon size of the − / + pills (they keep the larger icon unless the card sets `button_icon_size`). */
const STEP_ICON_SIZE = 29;
/** Corner radius (%) of the corners where two neighbouring pills touch. */
const ADJACENT_RADIUS = 35;

export const DEFAULT_GLOW = { enabled: true, size: 56, opacity: 80 } as const;

/** Optional border around the card (off by default), thickness in px. */
export const DEFAULT_BORDER_WIDTH = 1;

/** Reference width the px values refer to. */
const REF_SIZE = 300;

/** px (for a 300 px card) → container-query width unit, so it scales with the card. */
export function cqw(px: number): string {
  return `${Math.round((px / REF_SIZE) * 100 * 10000) / 10000}cqw`;
}

/* ------------------------------------------------------------------ */
/* numbers                                                             */
/* ------------------------------------------------------------------ */

function num(v: unknown): number {
  if (typeof v === 'number') return v;
  if (typeof v === 'string' && v.trim() !== '') return Number(v);
  return NaN;
}

function clampN(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

const positive = (v: unknown, fallback: number) => {
  const n = num(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};
const nonNegative = (v: unknown, fallback: number) => {
  const n = num(v);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
};

/* ------------------------------------------------------------------ */
/* colors                                                              */
/* ------------------------------------------------------------------ */

interface Rgba {
  r: number;
  g: number;
  b: number;
  /** 0–1 */
  a: number;
}

/**
 * Parses `#RGB`, `#RGBA`, `#RRGGBB`, `#RRGGBBAA` and `[r, g, b]` / `[r, g, b, a]`
 * (a in 0–1). Anything else (named colors, `var(--x)`, …) returns `undefined`.
 */
export function parseColor(input: unknown): Rgba | undefined {
  if (Array.isArray(input)) {
    if (input.length < 3) return undefined;
    const [r, g, b] = input.slice(0, 3).map(num);
    if (![r, g, b].every(Number.isFinite)) return undefined;
    const a = input.length >= 4 && Number.isFinite(num(input[3])) ? clampN(num(input[3]), 0, 1) : 1;
    return { r: clampN(Math.round(r), 0, 255), g: clampN(Math.round(g), 0, 255), b: clampN(Math.round(b), 0, 255), a };
  }
  if (typeof input !== 'string') return undefined;
  const m = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(input.trim());
  if (!m) return undefined;
  let h = m[1];
  if (h.length <= 4) h = h.replace(/./g, (c) => c + c);
  const n = parseInt(h.slice(0, 6), 16);
  return {
    r: (n >> 16) & 255,
    g: (n >> 8) & 255,
    b: n & 255,
    a: h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1,
  };
}

/** `#rrggbb`, or `#rrggbbaa` when the color is not fully opaque. */
export function toHex({ r, g, b, a }: Rgba): string {
  const h = (n: number) => clampN(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  const alpha = Math.round(clampN(a, 0, 1) * 255);
  return `#${h(r)}${h(g)}${h(b)}${alpha >= 255 ? '' : h(alpha)}`;
}

/** Canonical `#rrggbb[aa]` form of a valid color, `undefined` otherwise. */
export function normalizeColor(input: unknown): string | undefined {
  const c = parseColor(input);
  return c ? toHex(c) : undefined;
}

export function sameColor(a: unknown, b: unknown): boolean {
  const x = parseColor(a);
  const y = parseColor(b);
  if (!x || !y) return a === b;
  return toHex(x) === toHex(y);
}

/**
 * CSS value of a configured color. Valid hex / arrays are normalized, other
 * strings (`red`, `var(--primary-color)`, `rgb(…)`) are passed through untouched.
 */
export function colorToCss(c: unknown, fallback: string): string {
  const parsed = parseColor(c);
  if (parsed) return toHex(parsed);
  if (typeof c === 'string' && c.trim() !== '') return c.trim();
  return fallback;
}

/* ------------------------------------------------------------------ */
/* pills                                                               */
/* ------------------------------------------------------------------ */

/** `radius: 50` (all corners) or `{ top_left: 100, … }` → partial corner map. */
export function expandRadius(raw: unknown): Partial<Record<RadiusKey, number>> {
  if (typeof raw === 'number' || (typeof raw === 'string' && raw.trim() !== '')) {
    const v = num(raw);
    return Number.isFinite(v) ? Object.fromEntries(RADIUS_KEYS.map((k) => [k, clampN(v, 0, 100)])) : {};
  }
  const out: Partial<Record<RadiusKey, number>> = {};
  if (raw && typeof raw === 'object') {
    for (const k of RADIUS_KEYS) {
      const v = num((raw as Record<string, unknown>)[k]);
      if (Number.isFinite(v)) out[k] = clampN(v, 0, 100);
    }
  }
  return out;
}

function resolveRadius(raw: unknown, base: Required<RadiusConfig>): Required<RadiusConfig> {
  return { ...base, ...expandRadius(raw) };
}

const isPositive = (v: unknown) => Number.isFinite(num(v)) && num(v) > 0;

export function resolveButtonDefaults(raw: Partial<CardConfig>): ButtonDefaults {
  const d = DEFAULT_BUTTON;
  return {
    width: positive(raw.button_width, d.width),
    height: positive(raw.button_height, d.height),
    font_size: positive(raw.button_font_size, d.font_size),
    icon_size: positive(raw.button_icon_size, d.icon_size),
    gap: nonNegative(raw.button_gap, d.gap),
    radius: resolveRadius(raw.button_radius, d.radius),
    explicit: {
      ...(isPositive(raw.button_icon_size) ? { icon_size: num(raw.button_icon_size) } : {}),
      radius: expandRadius(raw.button_radius),
    },
  };
}

/** Where a pill sits in its row, and whether it is a − / + pill. */
export interface PillContext {
  index: number;
  count: number;
  step?: boolean;
}

/**
 * Card-level style as it applies to one pill: neighbouring pills touch with
 * small corners (35 %) while the outer corners stay round, and − / + keep their
 * larger icon. Whatever the card sets explicitly still wins.
 */
export function pillBase(base: ButtonDefaults, ctx: PillContext | undefined): ButtonDefaults {
  if (!ctx) return base;
  const set = base.explicit.radius;
  const pos: Partial<Record<RadiusKey, number>> = {};
  if (ctx.index > 0) Object.assign(pos, { top_left: ADJACENT_RADIUS, bottom_left: ADJACENT_RADIUS });
  if (ctx.index < ctx.count - 1) Object.assign(pos, { top_right: ADJACENT_RADIUS, bottom_right: ADJACENT_RADIUS });
  const radius = { ...base.radius };
  for (const k of RADIUS_KEYS) if (pos[k] !== undefined && set[k] === undefined) radius[k] = pos[k]!;
  const icon_size = ctx.step && base.explicit.icon_size === undefined ? STEP_ICON_SIZE : base.icon_size;
  return { ...base, radius, icon_size };
}

interface ResolvedPill {
  width: number;
  height: number;
  font_size: number;
  icon_size: number;
  /** Actual corner radii (px for a 300 px card). */
  radius: Record<RadiusKey, number>;
  background?: string;
  color?: string;
}

/** Card-level defaults + the pill's own overrides → what is drawn. */
export function resolvePillStyle(rawBase: ButtonDefaults, p: PillStyle | undefined, ctx?: PillContext): ResolvedPill {
  const base = pillBase(rawBase, ctx);
  const width = positive(p?.width, base.width);
  const height = positive(p?.height, base.height);
  const pct = resolveRadius(p?.radius, base.radius);
  // 100 % = fully round = half of the shorter side
  const half = Math.min(width, height) / 2;
  const radius = Object.fromEntries(RADIUS_KEYS.map((k) => [k, (pct[k] / 100) * half])) as Record<RadiusKey, number>;
  return {
    width,
    height,
    font_size: positive(p?.font_size, base.font_size),
    icon_size: positive(p?.icon_size, base.icon_size),
    radius,
    background: p?.background !== undefined ? colorToCss(p.background, '') || undefined : undefined,
    color: p?.color !== undefined ? colorToCss(p.color, '') || undefined : undefined,
  };
}

/* ------------------------------------------------------------------ */
/* editor <-> config mapping of the pill style fields                  */
/* ------------------------------------------------------------------ */

type StyleForm = Record<string, number>;
const NUM_FIELDS = ['width', 'height', 'font_size', 'icon_size'] as const;

/**
 * Values to show in the editor form: the explicit value, else the inherited /
 * default one. `prefix` is `button_` for the card level and `` for a single pill.
 */
export function styleToForm(
  obj: Record<string, any> | undefined,
  prefix: string,
  base: ButtonDefaults,
  withGap: boolean,
): StyleForm {
  const o = obj ?? {};
  const out: StyleForm = {};
  for (const k of NUM_FIELDS) out[k] = positive(o[prefix + k], base[k]);
  if (withGap) out.gap = nonNegative(o[`${prefix}gap`], base.gap);
  const rad = resolveRadius(o[`${prefix}radius`], base.radius);
  for (const k of RADIUS_KEYS) out[`radius_${k}`] = rad[k];
  return out;
}

/**
 * Writes back only the form fields the user changed (compared with `shown`), so
 * untouched fields keep inheriting and the YAML stays minimal.
 */
export function applyStyleForm(
  obj: Record<string, any>,
  prefix: string,
  form: Record<string, unknown>,
  shown: StyleForm,
  withGap: boolean,
): Record<string, any> {
  const next: Record<string, any> = { ...obj };
  const keys: string[] = withGap ? [...NUM_FIELDS, 'gap'] : [...NUM_FIELDS];
  for (const k of keys) {
    if (form[k] === shown[k]) continue;
    const v = num(form[k]);
    const ok = Number.isFinite(v) && (k === 'gap' ? v >= 0 : v > 0);
    if (ok) next[prefix + k] = v;
    else delete next[prefix + k];
  }

  const rad: Record<string, number> = { ...expandRadius(next[`${prefix}radius`]) };
  for (const k of RADIUS_KEYS) {
    const f = `radius_${k}`;
    if (form[f] === shown[f]) continue;
    const v = num(form[f]);
    if (Number.isFinite(v)) rad[k] = clampN(v, 0, 100);
    else delete rad[k];
  }
  if (Object.keys(rad).length) next[`${prefix}radius`] = rad;
  else delete next[`${prefix}radius`];
  return next;
}

/** Removes every style key (and the pill colors when `withColors`). */
export function clearStyle(
  obj: Record<string, any>,
  prefix: string,
  withGap: boolean,
  withColors = false,
): Record<string, any> {
  const next = { ...obj };
  for (const k of [...NUM_FIELDS, 'radius', ...(withGap ? ['gap'] : [])]) delete next[prefix + k];
  if (withColors) {
    delete next.background;
    delete next.color;
  }
  return next;
}

export function hasStyleOverrides(obj: Record<string, any> | undefined, prefix: string, withColors: boolean): boolean {
  if (!obj) return false;
  const keys = [...NUM_FIELDS, 'gap', 'radius'].map((k) => prefix + k);
  if (withColors) keys.push('background', 'color');
  return keys.some((k) => obj[k] !== undefined);
}
