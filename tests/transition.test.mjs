import test from 'node:test';
import assert from 'node:assert/strict';
import { getQuadraticPoint, getBridgeReveal, getQuadraticPoint3D, getTrailProgress, getOrbitOffset, getCameraOrbitOffset } from '../js/core/transition-geometry.js';

test('the transition curve begins at the statue and lands on the signal', () => {
  const start = { x: 80, y: 360 };
  const control = { x: 300, y: 120 };
  const end = { x: 520, y: 180 };

  assert.deepEqual(getQuadraticPoint(0, start, control, end), start);
  assert.deepEqual(getQuadraticPoint(1, start, control, end), end);
});

test('the method header is revealed before the evidence card, both fully visible at handoff', () => {
  assert.deepEqual(getBridgeReveal(0), { header: 0, evidence: 0, camera: 0, zoom: 0 });
  assert.ok(getBridgeReveal(0.38).header > 0.99);
  assert.ok(getBridgeReveal(0.5).evidence > 0);
  assert.equal(getBridgeReveal(0.86).header, 1);
  assert.equal(getBridgeReveal(0.86).evidence, 1);
});
test('the camera follows the particle through its flight, then hands the frame to the evidence', () => {
  assert.equal(getBridgeReveal(0).camera, 0);
  assert.ok(getBridgeReveal(0.35).camera > 0.95);
  assert.ok(getBridgeReveal(0.86).camera > 0.3);
  assert.equal(getBridgeReveal(1).camera, 0);
  assert.equal(getBridgeReveal(1).evidence, 1);
});

test('the transition pushes in on the particle, then widens to the full method act', () => {
  assert.equal(getBridgeReveal(0).zoom, 0);
  assert.ok(getBridgeReveal(0.5).zoom > 0.9);
  assert.ok(getBridgeReveal(0.82).zoom > 0.7);
  assert.ok(getBridgeReveal(0.98).zoom < 0.01);
});

test('the particle makes one subtle orbit after clearing the statue and settles back onto the destination path', () => {
  const start = getOrbitOffset(0.2);
  const middle = getOrbitOffset(0.35);
  const end = getOrbitOffset(0.52);
  assert.deepEqual(start, { x: 0, y: 0, z: 0 });
  assert.ok(Math.hypot(middle.x, middle.z) > 0.2);
  assert.ok(getOrbitOffset(0.38).z < -0.2);
  assert.deepEqual(end, { x: 0, y: 0, z: 0 });
});

test('the camera adds a bounded orbit while following, then returns to a centered wide handoff', () => {
  assert.deepEqual(getCameraOrbitOffset(0), { x: 0, y: 0, weight: 0 });
  assert.ok(getCameraOrbitOffset(0.55).weight > 0.8);
  assert.ok(Math.abs(getCameraOrbitOffset(0.55).x) <= 0.28);
  assert.ok(getCameraOrbitOffset(1).weight < 0.01);
});

test('the particle trail stays behind the particle when scroll direction reverses', () => {
  assert.ok(getTrailProgress(0.6, 0.08, 1) < 0.6);
  assert.ok(getTrailProgress(0.6, 0.08, -1) > 0.6);
  assert.equal(getTrailProgress(0.02, 0.08, 1), 0);
  assert.equal(getTrailProgress(0.98, 0.08, -1), 1);
});

test('the world-space departure curve begins behind the statue and reaches its clear shoulder point', () => {
  const start = { x: 0.1, y: 0.8, z: -5.2 };
  const control = { x: 0.3, y: 1.1, z: -5.0 };
  const end = { x: 0.7, y: 0.95, z: -4.4 };

  assert.deepEqual(getQuadraticPoint3D(0, start, control, end), start);
  assert.deepEqual(getQuadraticPoint3D(1, start, control, end), end);
  assert.ok(getQuadraticPoint3D(0.5, start, control, end).z > start.z);
});
test('the transition curve clamps scroll progress to its endpoints', () => {
  const start = { x: 0, y: 0 };
  const control = { x: 50, y: 100 };
  const end = { x: 100, y: 0 };

  assert.deepEqual(getQuadraticPoint(-1, start, control, end), start);
  assert.deepEqual(getQuadraticPoint(2, start, control, end), end);
});
