import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  DEFAULT_MODES,
  MODES_COLORS,
  MODES_SIZES,
  buttonModel,
  barEdge,
  buttonModels,
  defaultButtonWidth,
  defaultButtonWidthPx,
  deviceInfos,
  isBlocked,
  normalizeDevices,
  offTargets,
  placeMenu,
  resolveModesConfig,
  watchedEntities,
} from '../src/modes-logic';
import type { HassEntity, HomeAssistant } from '../src/types';

const ent = (id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity => ({
  entity_id: id,
  state,
  attributes,
});
const hassOf = (...list: HassEntity[]): HomeAssistant =>
  ({ states: Object.fromEntries(list.map((e) => [e.entity_id, e])), callService: async () => undefined }) as HomeAssistant;

const cfgOf = (extra: Record<string, unknown> = {}, entities: unknown[] = []) =>
  resolveModesConfig({ type: 'custom:arco-climate-modes', entities, ...extra } as never);

/* ---------------- config ---------------- */

test('config: defaults match the reference design', () => {
  const c = cfgOf();
  assert.deepEqual(c.modes, DEFAULT_MODES);
  assert.deepEqual(c.modes, ['off', 'cool', 'heat', 'dry', 'fan_only']);
  assert.equal(c.button_width, undefined);
  assert.equal(c.button_height, MODES_SIZES.button_height);
  assert.equal(c.button_gap, 8);
  assert.equal(c.bar_padding, 8);
  assert.equal(c.icon_size, 24);
  assert.equal(c.colors.bar, '#24252E');
  assert.equal(c.colors.off, '#121318');
  assert.equal(c.colors.heat, '#E86243');
});

test('config: invalid input', () => {
  assert.throws(() => resolveModesConfig(undefined));
  assert.throws(() => resolveModesConfig({ type: 'x', entities: 'climate.a' } as never));
});

test('config: unknown and duplicate modes are dropped, order kept', () => {
  assert.deepEqual(cfgOf({ modes: ['heat', 'bogus', 'off', 'heat'] }).modes, ['heat', 'off']);
  // nothing usable → defaults
  assert.deepEqual(cfgOf({ modes: ['bogus'] }).modes, DEFAULT_MODES);
  assert.deepEqual(cfgOf({ modes: [] }).modes, DEFAULT_MODES);
});

test('config: sizes accept numbers and numeric strings, reject the rest', () => {
  const c = cfgOf({ button_width: '70', button_height: 40, button_gap: 0, bar_padding: -3, icon_size: 'abc' });
  assert.equal(c.button_width, 70);
  assert.equal(c.button_height, 40);
  assert.equal(c.button_gap, 8);
  assert.equal(c.bar_padding, 8);
  assert.equal(c.icon_size, 24);
});

test('config: colors override defaults; CSS values pass through; empty falls back', () => {
  const c = cfgOf({ colors: { bar: '#112233', heat: '#FF000080', icon: 'var(--primary-text-color)', menu: '' } });
  assert.equal(c.colors.bar.toLowerCase(), '#112233');
  assert.equal(c.colors.heat.toLowerCase(), '#ff000080');
  assert.equal(c.colors.icon, 'var(--primary-text-color)');
  assert.equal(c.colors.menu, MODES_COLORS.menu);
  assert.equal(c.colors.cool, MODES_COLORS.cool);
});

test('config: buttons keep only valid fields and known modes', () => {
  const c = cfgOf({
    buttons: {
      heat: { icon: 'mdi:fire', tap_action: { action: 'more-info' }, hold_action: 'nope' },
      bogus: { icon: 'mdi:x' },
      cool: null,
    },
  });
  assert.deepEqual(c.buttons, { heat: { icon: 'mdi:fire', tap_action: { action: 'more-info' } } });
});

test('devices: strings and objects, empty ones dropped', () => {
  assert.deepEqual(normalizeDevices(['climate.a', { entity: 'climate.b', name: 'B' }, '', {}, null]), [
    { entity: 'climate.a' },
    { entity: 'climate.b', name: 'B' },
  ]);
  assert.deepEqual(normalizeDevices(undefined), []);
});

/* ---------------- layout ---------------- */

test('layout: with 5 buttons the bar spans the whole card', () => {
  for (const width of [320, 500, 744]) {
    const w = defaultButtonWidthPx(width, 5, 8, 8);
    assert.equal(5 * w + 4 * 8 + 2 * 8, width);
  }
});

test('layout: fewer than 5 buttons keep the same size, so the bar is shorter', () => {
  const five = defaultButtonWidthPx(500, 5, 8, 8);
  for (const n of [1, 2, 3, 4]) {
    assert.equal(defaultButtonWidthPx(500, n, 8, 8), five);
    const bar = n * five + (n - 1) * 8 + 16;
    assert.ok(bar < 500);
  }
});

test('layout: more than 5 buttons fill the bar at max width, with narrower buttons', () => {
  const five = defaultButtonWidthPx(500, 5, 8, 8);
  for (const n of [6, 7, 9]) {
    const w = defaultButtonWidthPx(500, n, 8, 8);
    assert.ok(w < five);
    assert.equal(n * w + (n - 1) * 8 + 16, 500);
  }
});

test('layout: reference numbers (500 px bar → 90 px buttons)', () => {
  // The reference bar is 500 px wide with 8 px padding and 8 px gaps: (500 − 16 − 32) / 5 = 90.4
  assert.ok(Math.abs(defaultButtonWidthPx(500, 5, 8, 8) - 90.4) < 1e-9);
  assert.deepEqual(defaultButtonWidth(5, 8, 8), { subtract: 48, divide: 5 });
  assert.deepEqual(defaultButtonWidth(3, 8, 8), { subtract: 48, divide: 5 });
  assert.deepEqual(defaultButtonWidth(7, 8, 8), { subtract: 64, divide: 7 });
});

test('menu: centered under the button, clamped, flipped above', () => {
  const vp = { width: 400, height: 800 };
  const menu = { width: 220, height: 200 };
  // centered
  let p = placeMenu({ left: 150, right: 250, top: 100, bottom: 140 }, menu, vp);
  assert.deepEqual(p, { left: 90, top: 140, above: false });
  // clamped on the left and on the right
  p = placeMenu({ left: 0, right: 40, top: 100, bottom: 140 }, menu, vp);
  assert.equal(p.left, 8);
  p = placeMenu({ left: 360, right: 400, top: 100, bottom: 140 }, menu, vp);
  assert.equal(p.left, 400 - 8 - 220);
  // no room below → above
  p = placeMenu({ left: 150, right: 250, top: 700, bottom: 740 }, menu, vp);
  assert.deepEqual(p, { left: 90, top: 700 - 200, above: true });
  // no room anywhere → stays below
  p = placeMenu({ left: 150, right: 250, top: 100, bottom: 140 }, { width: 220, height: 900 }, vp);
  assert.equal(p.above, false);
});

/* ---------------- devices and buttons ---------------- */

const SALOTTO = ent('climate.salotto', 'cool', { friendly_name: 'Condizionatore', hvac_modes: ['off', 'cool', 'heat', 'dry', 'fan_only'] });
const CAMERA = ent('climate.camera', 'off', { friendly_name: 'Termosifoni', hvac_modes: ['off', 'heat'] });
const BAGNO = ent('climate.bagno', 'off', { friendly_name: 'Stufa', hvac_modes: ['off', 'heat'] });

test('devices: name, state, availability and modes', () => {
  const c = cfgOf({}, ['climate.salotto', { entity: 'climate.camera', name: 'Camera' }, 'climate.missing', 'climate.bagno']);
  const infos = deviceInfos(c, hassOf(SALOTTO, CAMERA, ent('climate.bagno', 'unavailable', { hvac_modes: ['off', 'heat'] })));
  assert.equal(infos[0].name, 'Condizionatore');
  assert.equal(infos[0].on, true);
  assert.equal(infos[1].name, 'Camera');
  assert.equal(infos[1].on, false);
  assert.equal(infos[2].available, false);
  assert.equal(infos[2].name, 'climate.missing');
  assert.equal(infos[3].available, false);
  assert.deepEqual(infos[3].modes, []); // unavailable devices offer no modes
  assert.deepEqual(watchedEntities(c), ['climate.salotto', 'climate.camera', 'climate.missing', 'climate.bagno']);
});

test('button: none / direct / menu depending on how many devices have the mode', () => {
  const c = cfgOf({}, ['climate.salotto', 'climate.camera', 'climate.bagno']);
  const models = Object.fromEntries(buttonModels(c, hassOf(SALOTTO, CAMERA, BAGNO)).map((m) => [m.mode, m]));
  assert.equal(models.off.kind, 'all'); // never a menu: it switches everything off
  assert.equal(models.cool.kind, 'direct'); // only the air conditioner
  assert.equal(models.heat.kind, 'menu'); // all three
  assert.equal(models.dry.kind, 'direct');
  assert.equal(models.fan_only.kind, 'direct');

  const none = buttonModels(cfgOf({ modes: ['heat_cool'] }, ['climate.camera']), hassOf(CAMERA))[0];
  assert.equal(none.kind, 'none');
  assert.equal(none.disabled, true);
});

test('button: menu items keep the order of the list', () => {
  const c = cfgOf({}, ['climate.bagno', 'climate.salotto', 'climate.camera']);
  const heat = buttonModels(c, hassOf(SALOTTO, CAMERA, BAGNO)).find((m) => m.mode === 'heat')!;
  assert.deepEqual(
    heat.items.map((i) => i.device.id),
    ['climate.bagno', 'climate.salotto', 'climate.camera'],
  );
});

test('button: the color follows the real state only', () => {
  const c = cfgOf({}, ['climate.salotto', 'climate.camera']);
  const models = Object.fromEntries(buttonModels(c, hassOf(SALOTTO, CAMERA)).map((m) => [m.mode, m]));
  assert.equal(models.cool.active, true);
  assert.equal(models.heat.active, false);
  assert.equal(models.off.active, false); // the air conditioner is on
});

test('button: "off" is active only when every available device is off', () => {
  const c = cfgOf({}, ['climate.salotto', 'climate.camera', 'climate.bagno']);
  const off = (s: HassEntity) => ent(s.entity_id, 'off', s.attributes);
  const allOff = buttonModels(c, hassOf(off(SALOTTO), CAMERA, BAGNO)).find((m) => m.mode === 'off')!;
  assert.equal(allOff.active, true);
  // an unavailable device does not count
  const oneGone = buttonModels(c, hassOf(off(SALOTTO), CAMERA, ent('climate.bagno', 'unavailable'))).find((m) => m.mode === 'off')!;
  assert.equal(oneGone.active, true);
  // nobody available → nothing is selected
  const none = buttonModels(c, hassOf()).find((m) => m.mode === 'off')!;
  assert.equal(none.active, false);
});

test('menu: the selected item is the device in that mode; none selected if nobody is', () => {
  const c = cfgOf({}, ['climate.salotto', 'climate.camera', 'climate.bagno']);
  const hot = ent('climate.camera', 'heat', CAMERA.attributes);
  const cooling = hassOf(SALOTTO, CAMERA, BAGNO);
  const heating = hassOf(ent('climate.salotto', 'off', SALOTTO.attributes), hot, BAGNO);

  const noneHeat = buttonModels(c, cooling).find((m) => m.mode === 'heat')!;
  assert.equal(noneHeat.items.some((i) => i.selected), false);
  assert.equal(noneHeat.active, false);

  const heat = buttonModels(c, heating).find((m) => m.mode === 'heat')!;
  assert.deepEqual(
    heat.items.map((i) => i.selected),
    [false, true, false],
  );
  assert.equal(heat.active, true);
});

test('exclusivity: a second device cannot be switched on while one is on', () => {
  const c = cfgOf({}, ['climate.salotto', 'climate.camera', 'climate.bagno']);
  const hass = hassOf(SALOTTO, CAMERA, BAGNO); // salotto is cooling
  const devices = deviceInfos(c, hass);
  const [salotto, camera] = devices;

  assert.equal(isBlocked(devices, camera, 'heat'), true);
  assert.equal(isBlocked(devices, salotto, 'heat'), false); // the device that is on can change its own mode
  assert.equal(isBlocked(devices, camera, 'off'), false); // turning off is always possible

  const heat = buttonModel(c, devices, 'heat');
  assert.deepEqual(
    heat.items.map((i) => i.disabled),
    [false, true, true],
  );
  assert.equal(heat.disabled, false); // salotto can still go to heat
  const cool = buttonModel(c, devices, 'cool');
  assert.equal(cool.disabled, false);
});

test('exclusivity: the button is disabled when every device offering the mode is blocked', () => {
  const c = cfgOf({ modes: ['off', 'cool', 'heat'] }, ['climate.camera', 'climate.bagno', 'climate.salotto']);
  const stove = ent('climate.bagno', 'heat', BAGNO.attributes);
  const devices = deviceInfos(c, hassOf(CAMERA, stove, ent('climate.salotto', 'off', SALOTTO.attributes)));
  const cool = buttonModel(c, devices, 'cool'); // only salotto, blocked by the stove
  assert.equal(cool.kind, 'direct');
  assert.equal(cool.disabled, true);
  assert.equal(buttonModel(c, devices, 'off').disabled, false);
});

test('button icons: default per mode, overridable', () => {
  const c = cfgOf({ buttons: { heat: { icon: 'mdi:fire' } } }, ['climate.salotto']);
  const models = Object.fromEntries(buttonModels(c, hassOf(SALOTTO)).map((m) => [m.mode, m]));
  assert.equal(models.heat.icon, 'mdi:fire');
  assert.equal(models.cool.icon, 'mdi:snowflake');
  assert.equal(models.off.icon, 'mdi:power');
  assert.equal(models.fan_only.icon, 'mdi:fan');
  assert.equal(models.dry.icon, 'mdi:water-percent');
});

test('off button: switches off every device that is on, never opens a menu', () => {
  const c = cfgOf({}, ['climate.salotto', 'climate.camera', 'climate.bagno']);
  const heating = ent('climate.camera', 'heat', CAMERA.attributes);
  const devices = deviceInfos(c, hassOf(SALOTTO, heating, BAGNO));
  assert.deepEqual(offTargets(devices), ['climate.salotto', 'climate.camera']);
  const off = buttonModel(c, devices, 'off');
  assert.equal(off.kind, 'all');
  assert.equal(off.disabled, false);
});

test('off button: ignores devices that are off, unavailable or cannot be set to off', () => {
  const c = cfgOf({}, ['climate.salotto', 'climate.camera', 'climate.bagno', 'climate.nooff']);
  const noOff = ent('climate.nooff', 'heat', { hvac_modes: ['heat'] });
  const gone = ent('climate.bagno', 'unavailable', BAGNO.attributes);
  const devices = deviceInfos(c, hassOf(ent('climate.salotto', 'off', SALOTTO.attributes), CAMERA, gone, noOff));
  assert.deepEqual(offTargets(devices), []);
  // with nothing to switch off the button is still the (active) off button, just a no-op
  const off = buttonModel(c, devices, 'off');
  assert.equal(off.kind, 'all');
  assert.equal(off.disabled, false);
});

test('off button: a single device is switched off too, and no device means no button action', () => {
  assert.equal(buttonModel(cfgOf({}, ['climate.camera']), deviceInfos(cfgOf({}, ['climate.camera']), hassOf(CAMERA)), 'off').kind, 'all');
  const none = cfgOf({ modes: ['off'] }, ['climate.nooff']);
  const only = deviceInfos(none, hassOf(ent('climate.nooff', 'heat', { hvac_modes: ['heat'] })));
  assert.equal(buttonModel(none, only, 'off').kind, 'none');
});

/* ---------------- border ---------------- */

test('border: off by default, 1 px and the photo color when switched on', () => {
  const off = cfgOf();
  assert.equal(off.border, false);
  assert.equal(off.border_width, 1);
  assert.equal(off.colors.border, '#242529');
  const on = cfgOf({ border: true, border_width: 3, colors: { border: '#FF8800' } });
  assert.equal(on.border, true);
  assert.equal(on.border_width, 3);
  assert.equal(on.colors.border.toLowerCase(), '#ff8800');
});

test('border: only a real `true` switches it on; bad widths fall back to 1', () => {
  assert.equal(cfgOf({ border: 'true' }).border, false);
  assert.equal(cfgOf({ border: 1 }).border, false);
  assert.equal(cfgOf({ border: true, border_width: 0 }).border_width, 1);
  assert.equal(cfgOf({ border: true, border_width: 'x' }).border_width, 1);
  assert.equal(cfgOf({ border: true, border_width: '2' }).border_width, 2);
});

test('border: it takes room inside the bar, so the 5-button bar still fills the card', () => {
  assert.equal(barEdge(cfgOf()), 8);
  assert.equal(barEdge(cfgOf({ border: true })), 9);
  assert.equal(barEdge(cfgOf({ border: true, border_width: 3 })), 11);
  assert.equal(barEdge(cfgOf({ border_width: 3 })), 8); // width alone does nothing while the border is off
  for (const width of [320, 500]) {
    const c = cfgOf({ border: true, border_width: 2 });
    const w = defaultButtonWidthPx(width, 5, barEdge(c), c.button_gap);
    assert.equal(5 * w + 4 * c.button_gap + 2 * barEdge(c), width);
  }
});
