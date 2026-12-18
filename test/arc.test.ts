import { test } from 'node:test';
import assert from 'node:assert/strict';

import { buildArc, polar, valueToDeg, R } from '../src/arc';

const near = (a: number, b: number, eps = 0.01) => assert.ok(Math.abs(a - b) < eps, `${a} ≉ ${b}`);

test('valueToDeg maps min/max to the ends of the sweep and clamps', () => {
  assert.equal(valueToDeg(10, 10, 30, 240), -120);
  assert.equal(valueToDeg(30, 10, 30, 240), 120);
  assert.equal(valueToDeg(20, 10, 30, 240), 0);
  assert.equal(valueToDeg(0, 10, 30, 240), -120);
  assert.equal(valueToDeg(99, 10, 30, 240), 120);
});

test('polar: 0° is the top, 90° the right', () => {
  const top = polar(0);
  near(top.x, 50);
  near(top.y, 50 - R);
  const right = polar(90);
  near(right.x, 50 + R);
  near(right.y, 50);
});

test('buildArc: only the current dot when there is no setpoint', () => {
  const a = buildArc({ min: 10, max: 30, sweep: 240, current: 20 });
  assert.ok(a.current);
  assert.equal(a.targets.length, 0);
  assert.equal(a.fill, undefined);
});

test('buildArc: `full` colours the whole arc (modes without a setpoint)', () => {
  const a = buildArc({ min: 10, max: 30, sweep: 235, current: 20, full: true });
  assert.equal(a.fill, a.track);
  assert.ok(a.current);
  // without `full` the same input draws no band
  assert.equal(buildArc({ min: 10, max: 30, sweep: 235, current: 20 }).fill, undefined);
});

test('buildArc: band between current and setpoint, either direction', () => {
  const heating = buildArc({ min: 10, max: 30, sweep: 240, current: 18, targets: [22] });
  const cooling = buildArc({ min: 10, max: 30, sweep: 240, current: 26, targets: [22] });
  assert.ok(heating.fill && cooling.fill);
  assert.equal(heating.targets.length, 1);
});

test('buildArc: no band when setpoint equals current', () => {
  const a = buildArc({ min: 10, max: 30, sweep: 240, current: 22, targets: [22] });
  assert.equal(a.fill, undefined);
  assert.equal(a.targets.length, 1);
});

test('buildArc: dual setpoint draws the band between low and high', () => {
  const a = buildArc({ min: 10, max: 30, sweep: 240, current: 21, targets: [19, 24] });
  assert.ok(a.fill);
  assert.equal(a.targets.length, 2);
});

test('buildArc: large sweeps use the large-arc flag', () => {
  const a = buildArc({ min: 10, max: 30, sweep: 240 });
  assert.match(a.track, / 0 1 1 /); // large-arc=1, sweep=1
  const b = buildArc({ min: 10, max: 30, sweep: 120 });
  assert.match(b.track, / 0 0 1 /);
});
