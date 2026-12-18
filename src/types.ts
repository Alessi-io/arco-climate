/** Shared types for Arco Climate. */

export const HVAC_MODES = ['off', 'heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only'] as const;
export type HvacMode = (typeof HVAC_MODES)[number];

/** Modes whose setpoint is meaningful by default (overridable with `target_modes`). */
export const DEFAULT_TARGET_MODES: HvacMode[] = ['heat', 'cool', 'auto', 'heat_cool'];

/** Every graphic part of the card whose color (and transparency) can be customized. */
export type ComponentColor =
  | 'background'
  | 'disc'
  | 'track'
  | 'dot'
  | 'target_dot'
  | 'text'
  | 'button'
  | 'button_text';

/* ---------- Home Assistant (minimal surface we rely on) ---------- */

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  language?: string;
  locale?: { language?: string };
  config?: { unit_system?: { temperature?: string } };
  callService(
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: Record<string, unknown>,
  ): Promise<unknown>;
  localize?(key: string, ...args: unknown[]): string;
  formatEntityState?(stateObj: HassEntity, state?: string): string;
}

/* ---------- Card configuration ---------- */

export interface ActionConfig {
  action: 'none' | 'toggle' | 'more-info' | 'navigate' | 'url' | 'perform-action' | 'call-service';
  entity?: string;
  navigation_path?: string;
  url_path?: string;
  /** `domain.service` (new name) */
  perform_action?: string;
  /** `domain.service` (legacy name) */
  service?: string;
  data?: Record<string, unknown>;
  service_data?: Record<string, unknown>;
  target?: Record<string, unknown>;
}

export type ColorValue = string | number[];

/** Corner radii in percent: 100 = fully round (half of the shorter side), 0 = square. */
export interface RadiusConfig {
  top_left?: number;
  top_right?: number;
  bottom_right?: number;
  bottom_left?: number;
}

/**
 * Style overrides of a single pill. Every field is optional: what is missing is
 * inherited from the card-level `button_*` settings and `colors.button*`.
 * Sizes are in px *for a 300 px wide card* and scale together with the card.
 */
export interface PillStyle {
  width?: number;
  height?: number;
  font_size?: number;
  icon_size?: number;
  radius?: RadiusConfig | number;
  /** Pill background, `#RRGGBBAA`. */
  background?: ColorValue;
  /** Pill text and icon color, `#RRGGBBAA`. */
  color?: ColorValue;
}

/** `+` / `−` buttons that change the setpoint of the active entity. */
export interface StepButtonConfig extends PillStyle {
  type: 'setpoint_down' | 'setpoint_up';
  /** Step in degrees. Default: the entity's `target_temp_step`, else 0.5 (1 for °F). */
  step?: number;
  icon?: string;
  /** Dual-setpoint modes (heat_cool): which setpoint to move. Default `both`. */
  target?: 'both' | 'low' | 'high';
}

/** Free pill: icon, sensor state and/or text, with tap/hold actions. */
export interface CustomButtonConfig extends PillStyle {
  type: 'custom';
  icon?: string;
  entity?: string;
  attribute?: string;
  /** Show the entity state/attribute. Default: true when `entity` is set. */
  show_state?: boolean;
  unit?: string;
  text?: string;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
}

export type ButtonConfig = StepButtonConfig | CustomButtonConfig;

export interface EntityConfig {
  entity: string;
  /** Pills shown for each hvac mode. A mode that is absent gets the defaults. */
  modes?: Partial<Record<HvacMode, ButtonConfig[]>>;
  /** Arc limits of this entity per hvac mode (used when `scale_mode: per_mode`). Missing = card-level min / max. */
  scale?: Partial<Record<HvacMode, { min?: number; max?: number }>>;
}

export interface CardConfig {
  type: string;
  entities?: Array<EntityConfig | string>;

  /** Fixed source of the big number and of the current-temperature dot. */
  temperature_entity?: string;
  /** Attribute of `temperature_entity` (default: its state; `current_temperature` for climate). */
  temperature_attribute?: string;

  /** Card-level arc limits (the only ones with `scale_mode: global`, the fallback with `per_mode`). */
  min?: number;
  max?: number;
  /** `global`: one min / max for the whole card (default). `per_mode`: each mode of each entity can have its own. */
  scale_mode?: 'global' | 'per_mode';
  arc_angle?: number;
  font_size?: number;
  decimals?: number;
  decimals_position?: 'top' | 'bottom';
  active_when?: 'mode' | 'action';
  target_modes?: HvacMode[];

  /** Colored glow behind the circle (same color as the current mode). */
  glow?: boolean;
  /** Blur radius of the glow, px for a 300 px wide card. */
  glow_size?: number;
  /** 0–100. */
  glow_opacity?: number;

  /** Maximum diameter of the card in px (0 / unset = fill the available space). */
  max_size?: number;
  /** Empty space around the circle, % of the card size (0–40, default 0). Room for the glow. */
  padding?: number;

  /** Default pill style (px for a 300 px wide card). */
  button_width?: number;
  button_height?: number;
  button_font_size?: number;
  button_icon_size?: number;
  button_gap?: number;
  button_radius?: RadiusConfig | number;

  /** Mode colors (arc band + glow) and component colors. `#RRGGBBAA`. */
  colors?: Partial<Record<HvacMode | ComponentColor, ColorValue>>;
}

export interface ButtonDefaults {
  width: number;
  height: number;
  font_size: number;
  icon_size: number;
  gap: number;
  radius: Required<RadiusConfig>;
  /** What the user set explicitly at card level (those values beat the position / type defaults). */
  explicit: { icon_size?: number; radius: RadiusConfig };
}

/** Configuration after validation and defaults. */
export interface ResolvedConfig {
  entities: EntityConfig[];
  temperature_entity?: string;
  temperature_attribute?: string;
  min: number;
  max: number;
  scale_mode: 'global' | 'per_mode';
  arc_angle: number;
  font_size: number;
  decimals: 0 | 1 | 2;
  decimals_position: 'top' | 'bottom';
  active_when: 'mode' | 'action';
  target_modes: string[];
  glow: { enabled: boolean; size: number; opacity: number };
  max_size: number;
  padding: number;
  button: ButtonDefaults;
  /** CSS color per mode. */
  colors: Record<string, string>;
  /** Only the component colors the user customized (the others use the defaults / theme variables). */
  ui_colors: Partial<Record<ComponentColor, string>>;
}

export type Target =
  | { kind: 'none' }
  | { kind: 'single'; value: number }
  | { kind: 'range'; low: number; high: number };
