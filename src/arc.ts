/**
 * Gauge geometry. Everything lives in a 100×100 viewBox; the card's disc is
 * the whole square. Angles are in degrees, 0° = top, clockwise positive.
 * Proportions measured on the reference photo (disc Ø280 → arc r=110.7, stroke 17.5, dot Ø11).
 */
export const VIEWBOX = 100;
export const CX = 50;
export const CY = 50;
export const R = 39.55;
export const STROKE = 6.25;
export const DOT_R = 2.0;

export interface Pt {
  x: number;
  y: number;
}

const r3 = (n: number) => Math.round(n * 1000) / 1000;

export function polar(deg: number, r: number = R): Pt {
  const a = (deg * Math.PI) / 180;
  return { x: r3(CX + r * Math.sin(a)), y: r3(CY - r * Math.cos(a)) };
}

/** SVG path of an arc between two angles (clockwise when end > start). */
export function arcPath(startDeg: number, endDeg: number, r: number = R): string {
  const s = polar(startDeg, r);
  const e = polar(endDeg, r);
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const sweep = endDeg >= startDeg ? 1 : 0;
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} ${sweep} ${e.x} ${e.y}`;
}

export function valueToDeg(value: number, min: number, max: number, sweep: number): number {
  const frac = Math.min(1, Math.max(0, (value - min) / (max - min)));
  return -sweep / 2 + frac * sweep;
}

export interface ArcModel {
  track: string;
  /** Colored band between two values, if any. */
  fill?: string;
  /** Dot for the current temperature. */
  current?: Pt;
  /** Dots for the setpoint(s). */
  targets: Pt[];
}

export interface ArcInput {
  min: number;
  max: number;
  sweep: number;
  current?: number;
  /** One value (setpoint) or two (low/high range). */
  targets?: number[];
  /** Mode without a setpoint: the whole arc is coloured. */
  full?: boolean;
}

/** Minimum angular span (°) below which no band is drawn. */
const MIN_BAND_DEG = 0.5;

export function buildArc({ min, max, sweep, current, targets = [], full = false }: ArcInput): ArcModel {
  const start = -sweep / 2;
  const end = sweep / 2;
  const model: ArcModel = { track: arcPath(start, end), targets: [] };

  const curDeg = current === undefined ? undefined : valueToDeg(current, min, max, sweep);
  if (curDeg !== undefined) model.current = polar(curDeg);

  const tDegs = targets.map((t) => valueToDeg(t, min, max, sweep));
  model.targets = tDegs.map((d) => polar(d));

  let from: number | undefined;
  let to: number | undefined;
  if (tDegs.length === 1 && curDeg !== undefined) {
    from = curDeg;
    to = tDegs[0];
  } else if (tDegs.length === 2) {
    from = Math.min(tDegs[0], tDegs[1]);
    to = Math.max(tDegs[0], tDegs[1]);
  }
  if (full) {
    model.fill = model.track;
  } else if (from !== undefined && to !== undefined && Math.abs(to - from) >= MIN_BAND_DEG) {
    model.fill = arcPath(Math.min(from, to), Math.max(from, to));
  }
  return model;
}
