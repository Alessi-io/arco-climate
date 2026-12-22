import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  buttonsFor,
  defaultButtons,
  getTarget,
  glowVisible,
  readTemperature,
  resolveScale,
  resolveTemperature,
  modesFor,
  isActive,
  pickActive,
  resolveConfig,
  roundToStep,
  splitNumber,
} from '../src/logic';
import { DEFAULT_UI_COLORS, THEME_VAR } from '../src/appearance';
import type { HassEntity, HomeAssistant } from '../src/types';

const ent = (id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity => ({
  entity_id: id,
  state,
  attributes,
});
const hassOf = (...list: HassEntity[]): HomeAssistant =>
  ({ states: Object.fromEntries(list.map((e) => [e.entity_id, e])), callService: async () => undefined }) as HomeAssistant;

/* ---------------- config ---------------- */

test('resolveConfig: defaults and validation', () => {
  const c = resolveConfig({ type: 'x', entities: ['climate.a', { entity: 'climate.b' }] });
  assert.equal(c.min, 16);
  assert.equal(c.max, 28);
  assert.equal(c.arc_angle, 235);
  assert.equal(c.decimals, 1);
  assert.equal(c.decimals_position, 'top');
  assert.deepEqual(c.entities.map((e) => e.entity), ['climate.a', 'climate.b']);
  assert.throws(() => resolveConfig({ type: 'x', min: 30, max: 20 }));
  assert.throws(() => resolveConfig({ type: 'x', entities: 'climate.a' as never }));
});

test('resolveConfig: colors accept hex strings and rgb arrays', () => {
  const c = resolveConfig({ type: 'x', colors: { heat: [255, 0, 0], cool: '#00f' } });
  assert.equal(c.colors.heat, '#ff0000');
  assert.equal(c.colors.cool, '#0000ff');
  assert.ok(c.colors.dry); // default kept
});

test('resolveConfig: clamps decimals and arc angle', () => {
  const c = resolveConfig({ type: 'x', decimals: 9, arc_angle: 10 });
  assert.equal(c.decimals, 2);
  assert.equal(c.arc_angle, 90);
});

test('resolveConfig: new defaults match the reference photos', () => {
  const c = resolveConfig({ type: 'x' });
  assert.equal(c.colors.heat, '#E86243');
  assert.equal(c.font_size, 87);
  assert.deepEqual(c.glow, { enabled: true, size: 56, opacity: 80 });
  assert.equal(c.max_size, 0);
  assert.equal(c.padding, 0);
  assert.equal(c.border, false);
  assert.equal(c.border_width, 1);
  assert.equal(c.button.width, 64);
  assert.equal(c.button.height, 48);
  assert.equal(c.button.font_size, 17);
  assert.equal(c.button.icon_size, 24);
  assert.deepEqual(c.button.radius, { top_left: 100, top_right: 100, bottom_right: 100, bottom_left: 100 });
  assert.deepEqual(c.ui_colors, {});
  assert.equal(c.temperature_entity, undefined);
});

test('resolveConfig: component colors keep alpha, invalid ones are ignored', () => {
  const c = resolveConfig({
    type: 'x',
    colors: { disc: '#112233CC', button: 'var(--primary-color)', dot: [255, 255, 255, 0.5], text: '' },
  });
  assert.equal(c.ui_colors.disc, '#112233cc');
  assert.equal(c.ui_colors.button, 'var(--primary-color)');
  assert.equal(c.ui_colors.dot, '#ffffff80');
  assert.equal(c.ui_colors.text, undefined);
});

test('resolveConfig: glow and button options are validated', () => {
  const c = resolveConfig({
    type: 'x',
    glow: false,
    glow_size: 20,
    glow_opacity: 250,
    max_size: 400,
    padding: 90,
    button_width: 80,
    button_height: -5,
    button_radius: { top_left: 10, bottom_right: 500 },
  });
  assert.equal(c.glow.enabled, false);
  assert.equal(c.glow.size, 20);
  assert.equal(c.glow.opacity, 100);
  assert.equal(c.max_size, 400);
  assert.equal(c.padding, 40);
  assert.equal(c.button.width, 80);
  assert.equal(c.button.height, 48); // invalid → default
  assert.deepEqual(c.button.radius, { top_left: 10, top_right: 100, bottom_right: 100, bottom_left: 100 });
});

/* ---------------- fixed temperature sensor ---------------- */

test('resolveTemperature: fixed sensor, independent of the active entity', () => {
  const cfg = resolveConfig({
    type: 'x',
    entities: ['climate.a', 'climate.b'],
    temperature_entity: 'sensor.soggiorno',
  });
  const hass = hassOf(
    ent('climate.a', 'off', { current_temperature: 19 }),
    ent('climate.b', 'heat', { current_temperature: 25 }),
    ent('sensor.soggiorno', '21.3'),
  );
  const active = pickActive(cfg, hass)!;
  assert.equal(active.entityConfig.entity, 'climate.b');
  assert.equal(resolveTemperature(cfg, hass, active), 21.3);
});

test('resolveTemperature: unavailable sensor → no value (no fallback to the active entity)', () => {
  const cfg = resolveConfig({ type: 'x', entities: ['climate.b'], temperature_entity: 'sensor.s' });
  const hass = hassOf(ent('climate.b', 'heat', { current_temperature: 25 }), ent('sensor.s', 'unavailable'));
  assert.equal(resolveTemperature(cfg, hass, pickActive(cfg, hass)), undefined);
  assert.equal(resolveTemperature(cfg, hassOf(ent('climate.b', 'heat')), undefined), undefined);
});

test('resolveTemperature: without a sensor falls back to the active entity (old configs)', () => {
  const cfg = resolveConfig({ type: 'x', entities: ['climate.b'] });
  const hass = hassOf(ent('climate.b', 'heat', { current_temperature: 25 }));
  assert.equal(resolveTemperature(cfg, hass, pickActive(cfg, hass)), 25);
});

test('readTemperature: attribute / climate / weather / sensor', () => {
  assert.equal(readTemperature(ent('sensor.a', '18.5')), 18.5);
  assert.equal(readTemperature(ent('sensor.a', 'unknown')), undefined);
  assert.equal(readTemperature(ent('climate.a', 'cool', { current_temperature: '22' })), 22);
  assert.equal(readTemperature(ent('weather.casa', 'sunny', { temperature: 9.5 })), 9.5);
  assert.equal(readTemperature(ent('humidifier.x', 'on', { current_temp: 20 }), 'current_temp'), 20);
  assert.equal(readTemperature(undefined), undefined);
});

/* ---------------- glow ---------------- */

test('glowVisible: only while the entity driving the card is on', () => {
  const entities = ['climate.a'];
  const on = hassOf(ent('climate.a', 'heat'));
  const off = hassOf(ent('climate.a', 'off'));
  const gone = hassOf(ent('climate.a', 'unavailable'));
  const cfg = resolveConfig({ type: 'x', entities });
  assert.equal(glowVisible(cfg, pickActive(cfg, on)), true);
  assert.equal(glowVisible(cfg, pickActive(cfg, off)), false);
  assert.equal(glowVisible(cfg, pickActive(cfg, gone)), false);
  assert.equal(glowVisible(cfg, undefined), false);
  assert.equal(glowVisible(resolveConfig({ type: 'x', entities, glow: false }), pickActive(cfg, on)), false);
  assert.equal(glowVisible(resolveConfig({ type: 'x', entities, glow_opacity: 0 }), pickActive(cfg, on)), false);
});

test('glowVisible: an idle thermostat (hvac_action) has no glow', () => {
  const cfg = resolveConfig({ type: 'x', entities: ['climate.a'] });
  const idle = hassOf(ent('climate.a', 'heat', { hvac_action: 'idle' }));
  const heating = hassOf(ent('climate.a', 'heat', { hvac_action: 'heating' }));
  assert.equal(glowVisible(cfg, pickActive(cfg, idle)), false);
  assert.equal(glowVisible(cfg, pickActive(cfg, heating)), true);
});

/* ---------------- active entity ---------------- */

test('pickActive: highest-priority active entity wins', () => {
  const cfg = resolveConfig({ type: 'x', entities: ['climate.a', 'climate.b', 'climate.c'] });
  const hass = hassOf(ent('climate.a', 'off'), ent('climate.b', 'cool'), ent('climate.c', 'heat'));
  const a = pickActive(cfg, hass)!;
  assert.equal(a.entityConfig.entity, 'climate.b');
  assert.equal(a.mode, 'cool');
});

test('pickActive: reordering the list changes the winner', () => {
  const cfg = resolveConfig({ type: 'x', entities: ['climate.c', 'climate.b'] });
  const hass = hassOf(ent('climate.b', 'cool'), ent('climate.c', 'heat'));
  assert.equal(pickActive(cfg, hass)!.entityConfig.entity, 'climate.c');
});

test('pickActive: nothing on → first available entity, mode off', () => {
  const cfg = resolveConfig({ type: 'x', entities: ['climate.a', 'climate.b'] });
  const hass = hassOf(ent('climate.a', 'unavailable'), ent('climate.b', 'off'));
  const a = pickActive(cfg, hass)!;
  assert.equal(a.entityConfig.entity, 'climate.b');
  assert.equal(a.mode, 'off');
});

test('pickActive: idle devices (hvac_action) are skipped', () => {
  const cfg = resolveConfig({ type: 'x', entities: ['climate.a', 'climate.b'] });
  const hass = hassOf(
    ent('climate.a', 'heat', { hvac_action: 'idle' }),
    ent('climate.b', 'cool', { hvac_action: 'cooling' }),
  );
  assert.equal(pickActive(cfg, hass)!.entityConfig.entity, 'climate.b');
});

test('pickActive: falls back to a mode-on idle device', () => {
  const cfg = resolveConfig({ type: 'x', entities: ['climate.a', 'climate.b'] });
  const hass = hassOf(ent('climate.a', 'off'), ent('climate.b', 'heat', { hvac_action: 'idle' }));
  assert.equal(pickActive(cfg, hass)!.entityConfig.entity, 'climate.b');
});

test('pickActive: no entities → undefined; missing state does not throw', () => {
  assert.equal(pickActive(resolveConfig({ type: 'x' }), hassOf()), undefined);
  const a = pickActive(resolveConfig({ type: 'x', entities: ['climate.ghost'] }), hassOf())!;
  assert.equal(a.mode, 'off');
});

/* ---------------- setpoint ---------------- */

test('getTarget: single, range, none', () => {
  const modes = ['heat', 'cool', 'auto', 'heat_cool'];
  assert.deepEqual(getTarget(ent('c', 'cool', { temperature: 22 }), 'cool', modes), { kind: 'single', value: 22 });
  assert.deepEqual(
    getTarget(ent('c', 'heat_cool', { target_temp_low: 19, target_temp_high: 24, temperature: null }), 'heat_cool', modes),
    { kind: 'range', low: 19, high: 24 },
  );
  assert.deepEqual(getTarget(ent('c', 'cool', { temperature: null }), 'cool', modes), { kind: 'none' });
});

test('getTarget: modes without a setpoint never show the second dot', () => {
  const st = ent('c', 'dry', { temperature: 21 });
  assert.deepEqual(getTarget(st, 'dry', ['heat', 'cool']), { kind: 'none' });
  assert.deepEqual(getTarget(st, 'dry', ['heat', 'cool', 'dry']), { kind: 'single', value: 21 });
});

test('roundToStep has no float noise', () => {
  assert.equal(roundToStep(21.5 + 0.5, 0.5), 22);
  assert.equal(roundToStep(0.1 + 0.2, 0.1), 0.3);
  assert.equal(roundToStep(21.3, 0.5), 21.5);
});

/* ---------------- display ---------------- */

test('splitNumber', () => {
  assert.deepEqual(splitNumber(17.24, 1), { int: '17', dec: '2' });
  assert.deepEqual(splitNumber(17.96, 1), { int: '18', dec: '0' });
  assert.deepEqual(splitNumber(17.2, 0), { int: '17', dec: '' });
  assert.deepEqual(splitNumber(17.256, 2), { int: '17', dec: '26' });
  assert.deepEqual(splitNumber(-3.5, 1), { int: '-3', dec: '5' });
});

/* ---------------- buttons ---------------- */

test('buttonsFor: defaults vs custom, [] means "no pills"', () => {
  const targetModes = ['heat', 'cool'];
  const e = { entity: 'climate.a', modes: { cool: [{ type: 'custom' as const, icon: 'mdi:fan' }], heat: [] } };
  assert.equal(buttonsFor(e, 'cool', targetModes)[0].type, 'custom');
  assert.deepEqual(buttonsFor(e, 'heat', targetModes), []);
  assert.deepEqual(buttonsFor({ entity: 'x' }, 'heat', targetModes), defaultButtons('heat', targetModes));
  assert.deepEqual(buttonsFor({ entity: 'x' }, 'dry', targetModes), []);
});

test('modesFor: canonical order, off always present', () => {
  const st = ent('c', 'cool', { hvac_modes: ['fan_only', 'cool', 'heat'] });
  assert.deepEqual(modesFor(st), ['off', 'heat', 'cool', 'fan_only']);
  assert.equal(modesFor(undefined).length, 7);
});

/* ---------------- arc limits per mode ---------------- */

test('resolveScale: the entity/mode limits win, with fallbacks to the card-level ones', () => {
  const cfg = resolveConfig({
    type: 'x',
    min: 10,
    max: 30,
    entities: [
      { entity: 'climate.a', scale: { heat: { min: 15, max: 25 }, cool: { max: 40 }, dry: { min: 50 } } },
      { entity: 'climate.b' },
    ],
  });
  assert.deepEqual(resolveScale(cfg, cfg.entities[0], 'heat'), { min: 15, max: 25 });
  assert.deepEqual(resolveScale(cfg, cfg.entities[0], 'cool'), { min: 10, max: 40 }); // missing min → card-level
  assert.deepEqual(resolveScale(cfg, cfg.entities[0], 'dry'), { min: 10, max: 30 }); // max <= min → ignored
  assert.deepEqual(resolveScale(cfg, cfg.entities[0], 'auto'), { min: 10, max: 30 }); // mode without limits
  assert.deepEqual(resolveScale(cfg, cfg.entities[1], 'heat'), { min: 10, max: 30 }); // other entity
  assert.deepEqual(resolveScale(cfg, undefined, 'heat'), { min: 10, max: 30 });
});

test('isActive: no hvac_action → on whenever the mode is not off; the old `active_when` key is ignored', () => {
  assert.equal(isActive(ent('climate.a', 'heat')), true);
  assert.equal(isActive(ent('climate.a', 'off')), false);
  assert.equal(isActive(ent('climate.a', 'heat', { hvac_action: 'heating' })), true);
  assert.equal(isActive(ent('climate.a', 'heat', { hvac_action: 'idle' })), false);
  const cfg = resolveConfig({ type: 'x', entities: ['climate.a'], active_when: 'mode' } as any);
  assert.equal(glowVisible(cfg, pickActive(cfg, hassOf(ent('climate.a', 'heat', { hvac_action: 'idle' })))), false);
});

test('resolveConfig: the border is off by default and only a literal true enables it', () => {
  assert.equal(resolveConfig({ type: 'x' }).border, false);
  assert.equal(resolveConfig({ type: 'x', border: true }).border, true);
  for (const v of [false, 'true', 1, 'yes', null]) {
    assert.equal(resolveConfig({ type: 'x', border: v as never }).border, false, String(v));
  }
});

test('resolveConfig: border thickness must be positive, the color is a component color', () => {
  assert.equal(resolveConfig({ type: 'x', border: true, border_width: 3 }).border_width, 3);
  assert.equal(resolveConfig({ type: 'x', border_width: '2' as never }).border_width, 2);
  for (const v of [0, -4, 'abc', null]) {
    assert.equal(resolveConfig({ type: 'x', border_width: v as never }).border_width, 1, String(v));
  }
  // not customized -> the CSS default (#242529) is used; customized -> inline variable
  assert.equal(resolveConfig({ type: 'x', border: true }).ui_colors.border, undefined);
  assert.equal(resolveConfig({ type: 'x', border: true, colors: { border: '#FFFFFF80' } }).ui_colors.border, '#ffffff80');
  assert.equal(DEFAULT_UI_COLORS.border, '#242529');
  assert.equal(THEME_VAR.border, 'border');
});
