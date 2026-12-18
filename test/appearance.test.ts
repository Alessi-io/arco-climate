import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  DEFAULT_BUTTON,
  pillBase,
  applyStyleForm,
  clearStyle,
  colorToCss,
  cqw,
  expandRadius,
  hasStyleOverrides,
  normalizeColor,
  parseColor,
  resolveButtonDefaults,
  resolvePillStyle,
  sameColor,
  styleToForm,
  toHex,
} from '../src/appearance';

/* ---------------- colors ---------------- */

test('parseColor: #RGB #RGBA #RRGGBB #RRGGBBAA and arrays', () => {
  assert.deepEqual(parseColor('#f80'), { r: 255, g: 136, b: 0, a: 1 });
  assert.deepEqual(parseColor('#112233'), { r: 17, g: 34, b: 51, a: 1 });
  const c = parseColor('#11223380')!;
  assert.equal(c.r, 17);
  assert.ok(Math.abs(c.a - 128 / 255) < 1e-9);
  assert.equal(parseColor('#f808')!.a, 0x88 / 255);
  assert.deepEqual(parseColor([1, 2, 3]), { r: 1, g: 2, b: 3, a: 1 });
  assert.equal(parseColor([1, 2, 3, 0.5])!.a, 0.5);
  assert.equal(parseColor('red'), undefined);
  assert.equal(parseColor('#12345'), undefined);
  assert.equal(parseColor(undefined), undefined);
  assert.equal(parseColor([1, 2]), undefined);
});

test('toHex / normalizeColor: alpha only when not opaque, round trip', () => {
  assert.equal(normalizeColor('#FFF'), '#ffffff');
  assert.equal(normalizeColor('#FFFFFFFF'), '#ffffff');
  assert.equal(normalizeColor('#00000000'), '#00000000');
  assert.equal(normalizeColor('#0A0A0D80'), '#0a0a0d80');
  assert.equal(toHex({ r: 300, g: -4, b: 7.6, a: 0.2 }), '#ff0008' + '33');
  for (const h of ['#0a0a0d', '#252529', '#34343a80', '#e86243', '#00000000']) {
    assert.equal(normalizeColor(h), h);
  }
});

test('sameColor ignores case and notation', () => {
  assert.ok(sameColor('#FFF', '#ffffff'));
  assert.ok(sameColor([255, 255, 255], '#ffffffff'));
  assert.ok(!sameColor('#ffffff', '#ffffff7f'));
  assert.ok(sameColor('red', 'red'));
});

test('colorToCss: hex normalized, css strings passed through, else fallback', () => {
  assert.equal(colorToCss('#ABC', '#000'), '#aabbcc');
  assert.equal(colorToCss([255, 0, 0], '#000'), '#ff0000');
  assert.equal(colorToCss('var(--primary-color)', '#000'), 'var(--primary-color)');
  assert.equal(colorToCss('', '#123'), '#123');
  assert.equal(colorToCss(undefined, '#123'), '#123');
  assert.equal(colorToCss({} as never, '#123'), '#123');
});

/* ---------------- sizes ---------------- */

test('cqw: px at 300 px → % of the card width', () => {
  assert.equal(cqw(300), '100cqw');
  assert.equal(cqw(48), '16cqw');
  assert.equal(cqw(0), '0cqw');
});

/* ---------------- pills ---------------- */

test('expandRadius: single number or per-corner object, clamped', () => {
  assert.deepEqual(expandRadius(50), { top_left: 50, top_right: 50, bottom_right: 50, bottom_left: 50 });
  assert.deepEqual(expandRadius({ top_left: 10, bottom_left: 300, top_right: 'x' }), { top_left: 10, bottom_left: 100 });
  assert.deepEqual(expandRadius(undefined), {});
  assert.deepEqual(expandRadius({ top_left: -5 }), { top_left: 0 });
});

test('resolveButtonDefaults: defaults follow the reference photo, invalid values ignored', () => {
  assert.deepEqual(resolveButtonDefaults({}), DEFAULT_BUTTON);
  const b = resolveButtonDefaults({ button_width: 90, button_height: 0, button_gap: 0, button_font_size: '20' as never });
  assert.equal(b.width, 90);
  assert.equal(b.height, DEFAULT_BUTTON.height);
  assert.equal(b.gap, 0); // 0 is a valid gap
  assert.equal(b.font_size, 20);
});

test('resolvePillStyle: 100 % = fully round (half of the shorter side) on all 4 corners', () => {
  const p = resolvePillStyle(DEFAULT_BUTTON, undefined);
  assert.equal(p.width, 64);
  assert.equal(p.height, 48);
  assert.deepEqual(p.radius, { top_left: 24, top_right: 24, bottom_right: 24, bottom_left: 24 });
  assert.equal(p.background, undefined);
});

test('resolvePillStyle: independent corners and per-pill overrides', () => {
  const base = resolveButtonDefaults({ button_radius: { top_left: 50, bottom_right: 0 } });
  const p = resolvePillStyle(base, { width: 100, height: 40, radius: { top_right: 25 }, background: '#ff000080', color: '#00f' });
  // shorter side 40 → 100 % = 20 px
  assert.deepEqual(p.radius, { top_left: 10, top_right: 5, bottom_right: 0, bottom_left: 20 });
  assert.equal(p.width, 100);
  assert.equal(p.background, '#ff000080');
  assert.equal(p.color, '#0000ff');
  const all = resolvePillStyle(base, { radius: 0 });
  assert.deepEqual(all.radius, { top_left: 0, top_right: 0, bottom_right: 0, bottom_left: 0 });
});

/* ---------------- editor <-> config ---------------- */

test('styleToForm shows inherited values; applyStyleForm writes only what changed', () => {
  const cfg: Record<string, any> = { button_width: 80 };
  const base = resolveButtonDefaults(cfg);
  const shown = styleToForm(cfg, 'button_', base, true);
  assert.equal(shown.width, 80);
  assert.equal(shown.height, 48);
  assert.equal(shown.radius_top_left, 100);

  // nothing touched → nothing written
  assert.deepEqual(applyStyleForm(cfg, 'button_', { ...shown }, shown, true), cfg);

  // change one corner and the height
  const next = applyStyleForm(cfg, 'button_', { ...shown, height: 52, radius_bottom_left: 0 }, shown, true);
  assert.equal(next.button_height, 52);
  assert.deepEqual(next.button_radius, { bottom_left: 0 });
  assert.equal(next.button_width, 80);
  assert.equal(next.button_font_size, undefined);

  // an emptied field goes back to inheriting
  const cleared = applyStyleForm(next, 'button_', { ...shown, height: undefined, radius_bottom_left: undefined }, shown, true);
  assert.equal('button_height' in cleared, false);
  assert.equal('button_radius' in cleared, false);
});

test('per-pill form (no prefix, no gap)', () => {
  const base = resolveButtonDefaults({});
  const pill: Record<string, any> = { type: 'custom', icon: 'mdi:fan' };
  const shown = styleToForm(pill, '', base, false);
  assert.equal('gap' in shown, false);
  const next = applyStyleForm(pill, '', { ...shown, width: 90, radius_top_left: 0 }, shown, false);
  assert.equal(next.width, 90);
  assert.deepEqual(next.radius, { top_left: 0 });
  assert.equal(next.icon, 'mdi:fan');
  assert.ok(hasStyleOverrides(next, '', true));
  const clean = clearStyle({ ...next, background: '#fff', color: '#000' }, '', false, true);
  assert.deepEqual(clean, { type: 'custom', icon: 'mdi:fan' });
  assert.ok(!hasStyleOverrides(clean, '', true));
});

/* ---------------- position-based defaults ---------------- */

const radii = (n: number, base = DEFAULT_BUTTON) =>
  Array.from({ length: n }, (_, k) => resolvePillStyle(base, undefined, { index: k, count: n }).radius);

test('pills: touching corners 35 %, outer corners 100 %', () => {
  const [solo] = radii(1);
  assert.deepEqual(solo, { top_left: 24, top_right: 24, bottom_right: 24, bottom_left: 24 });
  const [a, b] = radii(2);
  const small = 0.35 * 24;
  assert.deepEqual(a, { top_left: 24, top_right: small, bottom_right: small, bottom_left: 24 });
  assert.deepEqual(b, { top_left: small, top_right: 24, bottom_right: 24, bottom_left: small });
  const [, mid] = radii(3);
  assert.deepEqual(mid, { top_left: small, top_right: small, bottom_right: small, bottom_left: small });
});

test('pills: explicit radius (card or pill) beats the position default', () => {
  const base = resolveButtonDefaults({ button_radius: { top_right: 100 } });
  const [first] = radii(2, base);
  assert.equal(first.top_right, 24); // set on the card → stays round
  assert.equal(first.bottom_right, 0.35 * 24); // not set → position default
  const own = resolvePillStyle(DEFAULT_BUTTON, { radius: 0 }, { index: 0, count: 2 });
  assert.deepEqual(own.radius, { top_left: 0, top_right: 0, bottom_right: 0, bottom_left: 0 });
});

test('pills: − / + keep icon 29 unless the card sets button_icon_size', () => {
  const ctx = { index: 0, count: 2, step: true };
  assert.equal(resolvePillStyle(DEFAULT_BUTTON, undefined, ctx).icon_size, 29);
  assert.equal(resolvePillStyle(DEFAULT_BUTTON, undefined, { ...ctx, step: false }).icon_size, 24);
  assert.equal(resolvePillStyle(resolveButtonDefaults({ button_icon_size: 20 }), undefined, ctx).icon_size, 20);
  assert.equal(resolvePillStyle(DEFAULT_BUTTON, { icon_size: 31 }, ctx).icon_size, 31);
  assert.equal(pillBase(DEFAULT_BUTTON, undefined), DEFAULT_BUTTON);
});

test('editor form shows the position-aware values and writes only what changed', () => {
  const base = pillBase(DEFAULT_BUTTON, { index: 1, count: 2, step: true });
  const shown = styleToForm({}, '', base, false);
  assert.equal(shown.radius_top_left, 35);
  assert.equal(shown.radius_top_right, 100);
  assert.equal(shown.icon_size, 29);
  const next = applyStyleForm({}, '', { ...shown, radius_top_left: 0 }, shown, false);
  assert.deepEqual(next, { radius: { top_left: 0 } });
});
