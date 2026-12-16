/** Shared types for Climate Arc Card. */

export const HVAC_MODES = ['off', 'heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only'] as const;
export type HvacMode = (typeof HVAC_MODES)[number];

/** Modes whose setpoint is meaningful by default (overridable with `target_modes`). */
export const DEFAULT_TARGET_MODES: HvacMode[] = ['heat', 'cool', 'auto', 'heat_cool'];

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

/** `+` / `−` buttons that change the setpoint of the active entity. */
export interface StepButtonConfig {
  type: 'setpoint_down' | 'setpoint_up';
  /** Step in degrees. Default: the entity's `target_temp_step`, else 0.5 (1 for °F). */
  step?: number;
  icon?: string;
  /** Dual-setpoint modes (heat_cool): which setpoint to move. Default `both`. */
  target?: 'both' | 'low' | 'high';
}

/** Free pill: icon, sensor state and/or text, with tap/hold actions. */
export interface CustomButtonConfig {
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

export type ColorValue = string | number[];

export interface EntityConfig {
  entity: string;
  /** Pills shown for each hvac mode. A mode that is absent gets the defaults. */
  modes?: Partial<Record<HvacMode, ButtonConfig[]>>;
}

export interface CardConfig {
  type: string;
  entities?: Array<EntityConfig | string>;
  min?: number;
  max?: number;
  arc_angle?: number;
  font_size?: number;
  decimals?: number;
  decimals_position?: 'top' | 'bottom';
  active_when?: 'mode' | 'action';
  target_modes?: HvacMode[];
  colors?: Partial<Record<HvacMode, ColorValue>>;
}

/** Configuration after validation and defaults. */
export interface ResolvedConfig {
  entities: EntityConfig[];
  min: number;
  max: number;
  arc_angle: number;
  font_size: number;
  decimals: 0 | 1 | 2;
  decimals_position: 'top' | 'bottom';
  active_when: 'mode' | 'action';
  target_modes: string[];
  /** CSS color per mode. */
  colors: Record<string, string>;
}

export type Target =
  | { kind: 'none' }
  | { kind: 'single'; value: number }
  | { kind: 'range'; low: number; high: number };
