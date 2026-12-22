/**
 * Pure logic of the "modes bar" card (`arco-climate-modes`): config, per-device state,
 * what each mode button shows and does, and the menu placement. No DOM, no Lit,
 * so everything here is unit-tested with `npm test`.
 */
import { colorToCss } from './appearance';
import { DEFAULT_COLORS } from './logic';
import type { ActionConfig, HassEntity, HomeAssistant } from './types';

/* ------------------------------------------------------------------ */
/* config                                                              */
/* ------------------------------------------------------------------ */

/** Every mode a button can stand for, in the order the editor lists them. */
export const MODE_ORDER = ['off', 'cool', 'heat', 'heat_cool', 'auto', 'dry', 'fan_only'] as const;
/** Buttons of the reference design. */
export const DEFAULT_MODES = ['off', 'cool', 'heat', 'dry', 'fan_only'];

export const MODE_ICONS: Record<string, string> = {
  off: 'mdi:power',
  cool: 'mdi:snowflake',
  heat: 'mdi:heat-wave',
  heat_cool: 'mdi:sun-snowflake-variant',
  auto: 'mdi:thermostat-auto',
  dry: 'mdi:water-percent',
  fan_only: 'mdi:fan',
};

/** Sizes in px. Measured on the reference: bar 500 × 52, buttons 90 × 36, padding 8, gap 8, icons 24; menu 200 wide, items 44 high, text 14. */
export const MODES_SIZES = {
  button_height: 36,
  button_gap: 8,
  bar_padding: 8,
  icon_size: 24,
  menu_font_size: 14,
  /** Optional border around the bar (off by default). */
  border_width: 1,
} as const;

/** Number of buttons the default width is designed for (the reference has 5). */
export const REFERENCE_BUTTONS = 5;

export const MODES_COLOR_KEYS = [
  'background',
  'bar',
  'icon',
  'icon_active',
  'menu',
  'menu_text',
  'menu_icon',
  'menu_selected',
  'menu_selected_text',
  'border',
] as const;

/** Colors measured on the reference; the active color of each mode follows the thermostat card. */
export const MODES_COLORS: Record<string, string> = {
  background: '#00000000',
  bar: '#24252E',
  icon: '#E5E4F0',
  icon_active: '#E5E4F0',
  menu: '#121318',
  menu_text: '#E5E4F0',
  menu_icon: '#E5E4F0',
  menu_selected: '#EDCFFF',
  menu_selected_text: '#5A446B',
  /** The thin border of the dashboard cards, as in the reference screenshot. */
  border: '#242529',
  ...DEFAULT_COLORS,
  off: '#121318',
};

export interface ModesDeviceConfig {
  entity: string;
  /** Name shown in the menu (default: friendly name). */
  name?: string;
  /** Icon before the name in the menu. */
  icon?: string;
  /** Menu item: default = set the mode of the button that opened the menu. */
  tap_action?: ActionConfig;
  /** Menu item: default = nothing. */
  hold_action?: ActionConfig;
}

export interface ModesButtonConfig {
  icon?: string;
  /** Default: set the mode (or open the menu when several devices have it). */
  tap_action?: ActionConfig;
  /** Default: nothing. */
  hold_action?: ActionConfig;
}

export interface ModesCardConfig {
  type: string;
  /** Climate devices, in the order of the menus. */
  entities?: Array<string | ModesDeviceConfig>;
  /** Buttons, left to right. */
  modes?: string[];
  buttons?: Record<string, ModesButtonConfig>;
  /** px. Missing = fills the card (5 buttons) / same size with fewer / narrower with more. */
  button_width?: number;
  button_height?: number;
  button_gap?: number;
  bar_padding?: number;
  icon_size?: number;
  menu_font_size?: number;
  /** Draws a border around the bar. Default: false. */
  border?: boolean;
  /** px, default 1. */
  border_width?: number;
  colors?: Record<string, string>;
}

export interface ResolvedModesConfig {
  type: string;
  entities: ModesDeviceConfig[];
  modes: string[];
  buttons: Record<string, ModesButtonConfig>;
  button_width?: number;
  button_height: number;
  button_gap: number;
  bar_padding: number;
  icon_size: number;
  menu_font_size: number;
  border: boolean;
  border_width: number;
  /** Every color, resolved to a CSS color. */
  colors: Record<string, string>;
}

const positive = (v: unknown): number | undefined => {
  const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN;
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

const isAction = (v: unknown): v is ActionConfig => !!v && typeof v === 'object' && typeof (v as ActionConfig).action === 'string';

export function normalizeDevices(raw: unknown): ModesDeviceConfig[] {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw)) throw new Error('"entities" must be a list');
  const out: ModesDeviceConfig[] = [];
  for (const item of raw) {
    if (typeof item === 'string' && item) out.push({ entity: item });
    else if (item && typeof item === 'object' && typeof item.entity === 'string' && item.entity) out.push({ ...item });
  }
  return out;
}

export function resolveModesConfig(raw: ModesCardConfig | undefined | null): ResolvedModesConfig {
  if (!raw || typeof raw !== 'object') throw new Error('Invalid configuration');
  const known = new Set<string>(MODE_ORDER);
  const wanted = Array.isArray(raw.modes) ? raw.modes.filter((m, i, a) => known.has(m) && a.indexOf(m) === i) : [];

  const buttons: Record<string, ModesButtonConfig> = {};
  for (const [mode, b] of Object.entries(raw.buttons ?? {})) {
    if (!known.has(mode) || !b || typeof b !== 'object') continue;
    buttons[mode] = {
      ...(typeof b.icon === 'string' && b.icon ? { icon: b.icon } : {}),
      ...(isAction(b.tap_action) ? { tap_action: b.tap_action } : {}),
      ...(isAction(b.hold_action) ? { hold_action: b.hold_action } : {}),
    };
  }

  const colors: Record<string, string> = {};
  for (const [key, def] of Object.entries(MODES_COLORS)) colors[key] = colorToCss(raw.colors?.[key], def);

  return {
    type: raw.type,
    entities: normalizeDevices(raw.entities),
    modes: wanted.length ? wanted : [...DEFAULT_MODES],
    buttons,
    button_width: positive(raw.button_width),
    button_height: positive(raw.button_height) ?? MODES_SIZES.button_height,
    button_gap: positive(raw.button_gap) ?? MODES_SIZES.button_gap,
    bar_padding: positive(raw.bar_padding) ?? MODES_SIZES.bar_padding,
    icon_size: positive(raw.icon_size) ?? MODES_SIZES.icon_size,
    menu_font_size: positive(raw.menu_font_size) ?? MODES_SIZES.menu_font_size,
    border: raw.border === true,
    border_width: positive(raw.border_width) ?? MODES_SIZES.border_width,
    colors,
  };
}

/* ------------------------------------------------------------------ */
/* layout                                                              */
/* ------------------------------------------------------------------ */

/** Space between the outer edge of the bar and the buttons: the padding plus the border, when there is one. */
export function barEdge(cfg: Pick<ResolvedModesConfig, 'bar_padding' | 'border' | 'border_width'>): number {
  return cfg.bar_padding + (cfg.border ? cfg.border_width : 0);
}

/**
 * Default width of one button as `(100cqw − subtract) / divide`.
 * With 5 buttons the bar spans the whole card; with fewer the buttons keep that width
 * (the bar gets shorter); with more the bar stays full width and the buttons get narrower.
 */
export function defaultButtonWidth(count: number, padding: number, gap: number): { subtract: number; divide: number } {
  const slots = Math.max(count, REFERENCE_BUTTONS);
  return { subtract: 2 * padding + (slots - 1) * gap, divide: slots };
}

/** Same thing in px, for a given card width (tests, and anything that needs the number). */
export function defaultButtonWidthPx(cardWidth: number, count: number, padding: number, gap: number): number {
  const { subtract, divide } = defaultButtonWidth(count, padding, gap);
  return (cardWidth - subtract) / divide;
}

/** Where the menu goes: centered under the button, kept inside the viewport, flipped above if there is no room. */
export function placeMenu(
  anchor: { left: number; right: number; top: number; bottom: number },
  menu: { width: number; height: number },
  viewport: { width: number; height: number },
  offset = 0,
  margin = 8,
): { left: number; top: number; above: boolean } {
  const center = (anchor.left + anchor.right) / 2;
  let left = center - menu.width / 2;
  left = Math.min(left, viewport.width - margin - menu.width);
  left = Math.max(left, margin);
  const below = anchor.bottom + offset;
  const fitsBelow = below + menu.height + margin <= viewport.height;
  const aboveTop = anchor.top - offset - menu.height;
  const above = !fitsBelow && aboveTop >= margin;
  return { left, top: above ? aboveTop : below, above };
}

/* ------------------------------------------------------------------ */
/* devices and buttons                                                 */
/* ------------------------------------------------------------------ */

const UNAVAILABLE = ['unavailable', 'unknown'];

export interface DeviceInfo {
  config: ModesDeviceConfig;
  id: string;
  name: string;
  state: string;
  available: boolean;
  /** Mode is not `off`. */
  on: boolean;
  /** hvac modes the device offers. */
  modes: string[];
}

export function deviceInfo(config: ModesDeviceConfig, stateObj: HassEntity | undefined): DeviceInfo {
  const available = !!stateObj && !UNAVAILABLE.includes(stateObj.state);
  const declared = stateObj?.attributes?.hvac_modes;
  const friendly = stateObj?.attributes?.friendly_name;
  return {
    config,
    id: config.entity,
    name: config.name || (typeof friendly === 'string' && friendly) || config.entity,
    state: stateObj?.state ?? 'unavailable',
    available,
    on: available && stateObj!.state !== 'off',
    modes: available && Array.isArray(declared) ? declared.filter((m): m is string => typeof m === 'string') : [],
  };
}

export function deviceInfos(cfg: Pick<ResolvedModesConfig, 'entities'>, hass: HomeAssistant | undefined): DeviceInfo[] {
  return cfg.entities.map((e) => deviceInfo(e, hass?.states[e.entity]));
}

export interface MenuItem {
  device: DeviceInfo;
  /** The device is in this mode right now. */
  selected: boolean;
  /** Another device is already on: this one cannot be switched on. */
  disabled: boolean;
}

export interface ButtonModel {
  mode: string;
  icon: string;
  /** The mode is the current one: the button gets the mode color. */
  active: boolean;
  /** Devices that offer this mode, in list order. */
  items: MenuItem[];
  /**
   * none: nobody offers the mode · direct: one device, controlled directly · menu: several, pick one ·
   * all: the `off` button, which switches every device off (it never opens a menu).
   */
  kind: 'none' | 'direct' | 'menu' | 'all';
  /** Nothing the default action could do right now. */
  disabled: boolean;
}

/** Only one device can be on at a time: turning one on is not possible while another is on. */
export function isBlocked(devices: DeviceInfo[], device: DeviceInfo, mode: string): boolean {
  return mode !== 'off' && devices.some((o) => o.on && o.id !== device.id);
}

/** Devices the `off` button has to switch off: the ones that are on and can be set to `off`. */
export function offTargets(devices: DeviceInfo[]): string[] {
  return devices.filter((d) => d.on && d.modes.includes('off')).map((d) => d.id);
}

export function buttonModel(cfg: ResolvedModesConfig, devices: DeviceInfo[], mode: string): ButtonModel {
  const items: MenuItem[] = devices
    .filter((d) => d.modes.includes(mode))
    .map((d) => ({ device: d, selected: d.state === mode, disabled: isBlocked(devices, d, mode) }));
  const kind: ButtonModel['kind'] =
    items.length === 0 ? 'none' : mode === 'off' ? 'all' : items.length === 1 ? 'direct' : 'menu';

  let active: boolean;
  if (mode === 'off') {
    const live = devices.filter((d) => d.available);
    active = live.length > 0 && live.every((d) => !d.on);
  } else {
    active = items.some((i) => i.selected);
  }

  return {
    mode,
    icon: cfg.buttons[mode]?.icon ?? MODE_ICONS[mode] ?? 'mdi:thermostat',
    active,
    items,
    kind,
    disabled: items.length === 0 || items.every((i) => i.disabled),
  };
}

export function buttonModels(cfg: ResolvedModesConfig, hass: HomeAssistant | undefined): ButtonModel[] {
  const devices = deviceInfos(cfg, hass);
  return cfg.modes.map((m) => buttonModel(cfg, devices, m));
}

/** Entities the card has to re-render for. */
export function watchedEntities(cfg: Pick<ResolvedModesConfig, 'entities'>): string[] {
  return [...new Set(cfg.entities.map((e) => e.entity))];
}
