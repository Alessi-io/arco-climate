import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  buttonsFor,
  defaultButtons,
  getTarget,
  hexToRgb,
  modesFor,
  pickActive,
  pillsWidth,
  resolveConfig,
  roundToStep,
  splitNumber,
} from '../src/logic';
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
  assert.equal(c.min, 10);
  assert.equal(c.max, 35);
  assert.equal(c.arc_angle, 240);
  assert.equal(c.decimals, 1);
  assert.equal(c.decimals_position, 'top');
  assert.deepEqual(c.entities.map((e) => e.entity), ['climate.a', 'climate.b']);
  assert.throws(() => resolveConfig({ type: 'x', min: 30, max: 20 }));
  assert.throws(() => resolveConfig({ type: 'x', entities: 'climate.a' as never }));
});

test('resolveConfig: colors accept hex strings and rgb arrays', () => {
  const c = resolveConfig({ type: 'x', colors: { heat: [255, 0, 0], cool: '#00f' } });
  assert.equal(c.colors.heat, 'rgb(255, 0, 0)');
  assert.equal(c.colors.cool, '#00f');
  assert.ok(c.colors.dry); // default kept
});

test('resolveConfig: clamps decimals and arc angle', () => {
  const c = resolveConfig({ type: 'x', decimals: 9, arc_angle: 10 });
  assert.equal(c.decimals, 2);
  assert.equal(c.arc_angle, 90);
});

test('hexToRgb', () => {
  assert.deepEqual(hexToRgb('#ff8a3d'), [255, 138, 61]);
  assert.deepEqual(hexToRgb('#fff'), [255, 255, 255]);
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

test('pickActive: active_when=action ignores idle devices', () => {
  const cfg = resolveConfig({ type: 'x', active_when: 'action', entities: ['climate.a', 'climate.b'] });
  const hass = hassOf(
    ent('climate.a', 'heat', { hvac_action: 'idle' }),
    ent('climate.b', 'cool', { hvac_action: 'cooling' }),
  );
  assert.equal(pickActive(cfg, hass)!.entityConfig.entity, 'climate.b');
});

test('pickActive: active_when=action falls back to a mode-on idle device', () => {
  const cfg = resolveConfig({ type: 'x', active_when: 'action', entities: ['climate.a', 'climate.b'] });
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

test('pillsWidth: 2 pills match the reference photo (55.7%)', () => {
  assert.ok(Math.abs(pillsWidth(2) - 55.8) < 0.2);
  assert.equal(pillsWidth(0), 0);
  assert.ok(pillsWidth(5) <= 66);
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
