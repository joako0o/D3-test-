import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  getQuadraticPoint,
  getBridgeReveal,
  getQuadraticPoint3D,
  getTrailProgress,
  getOrbitOffset,
  getCameraOrbitOffset,
  getCompanionOffset,
  getHeraldPathProgress,
  getCompanionProgress,
  getDoorwaySwarmPhase,
  getDoorwayFunnelMix,
  getDoorwaySwarmLead,
} from '../js/core/transition-geometry.js';

test('the Act IV demo only activates quote highlights through its own frame state', () => {
  const css = readFileSync(resolve('css/13-stage-pipeline.css'), 'utf8');
  assert.match(css, /#demoFrame\.s1 \.demo-mark--hawk/);
  assert.match(css, /#demoFrame\.s2 \.demo-mark--dove/);
  assert.match(css, /#demoFrame\.s3 \.demo-mark--hawk/);
  assert.match(css, /#demoFrame\.s3 \.demo-mark--dove/);
  assert.match(css, /color-mix\(in srgb, #d9dbe2/);
  assert.doesNotMatch(css, /color-mix\(in srgb,\s*currentColor/);
  assert.doesNotMatch(css, /(?:^|\n)\.s[123] \.demo-mark--/);
});
test('the transition curve begins at the statue and lands on the signal', () => {
  const start = { x: 80, y: 360 };
  const control = { x: 300, y: 120 };
  const end = { x: 520, y: 180 };

  assert.deepEqual(getQuadraticPoint(0, start, control, end), start);
  assert.deepEqual(getQuadraticPoint(1, start, control, end), end);
});

test('the handoff signal begins only during bridge travel', () => {
  assert.equal(getBridgeReveal(0).evidence, 0);
  assert.equal(getBridgeReveal(0.56).evidence, 0);
  assert.ok(getBridgeReveal(0.66).evidence > 0, 'the highlight appears during the approach');
});

test('the handoff highlight fades back to neutral at Act IV arrival', () => {
  assert.ok(getBridgeReveal(0.8).evidence > 0.99);
  assert.equal(getBridgeReveal(0.94).evidence, 0, 'the highlight should be off before the first demo step is visible');
  assert.equal(getBridgeReveal(1).evidence, 0, 'the arriving demonstration starts with no preselected signal');
});

test('the handoff heading arrives late while the destination highlight releases before the demo', () => {
  assert.deepEqual(getBridgeReveal(0), { header: 0, evidence: 0, camera: 0, zoom: 0, zoomIn: 0 });
  assert.ok(getBridgeReveal(0.56).header > 0.99);
  assert.equal(getBridgeReveal(0.56).evidence, 0);
  assert.ok(getBridgeReveal(0.8).evidence > 0.99);
  assert.equal(getBridgeReveal(0.94).header, 1);
  assert.equal(getBridgeReveal(0.94).evidence, 0, 'the highlight should be off before the first demo step is visible');
});

test('the camera follows the particle through its flight, then hands the frame to the evidence', () => {
  assert.equal(getBridgeReveal(0).camera, 0);
  assert.ok(getBridgeReveal(0.48).camera > 0.95);
  assert.ok(getBridgeReveal(0.82).camera > 0.3);
  assert.equal(getBridgeReveal(1).camera, 0);
  assert.equal(getBridgeReveal(1).evidence, 0);
});

test('the transition pushes in on the particle, then widens to the full method act', () => {
  assert.equal(getBridgeReveal(0).zoom, 0);
  assert.ok(getBridgeReveal(0.6).zoom > 0.9);
  assert.ok(getBridgeReveal(0.88).zoom > 0.7);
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

test('companion timing follows the leader easing, not raw bridge scroll', () => {
  assert.equal(getHeraldPathProgress(0), 0);
  assert.ok(getHeraldPathProgress(0.66) > 0.8, 'leader eases ahead by two thirds of the bridge');
  assert.ok(getHeraldPathProgress(0.66) < 0.9, 'companions still have orbital time before handoff');
  assert.equal(getHeraldPathProgress(1), 1);
  assert.equal(getHeraldPathProgress(-1), 0);
});

test('the companions keep formation through the landing and finish before the Act IV title', () => {
  const midBridge = getCompanionProgress(0.66);
  const landing = getCompanionProgress(0.8);
  assert.ok(midBridge > 0.65 && midBridge < 0.85, 'companions are in their orbit through the bridge middle');
  assert.ok(getCompanionOffset(landing, 0).opacity > 0.5, 'pair is still visible just before the statue lands');
  assert.equal(getCompanionProgress(0.9), 1, 'companions are done when the Act IV title starts (0.90)');
  assert.equal(getCompanionOffset(getCompanionProgress(0.9), 1).opacity, 0);
});

test('doorway swarm gathers, travels with the camera, then releases inside', () => {
  const before = getDoorwaySwarmPhase(0.02);
  const gather = getDoorwaySwarmPhase(0.22);
  const transit = getDoorwaySwarmPhase(0.58);
  const release = getDoorwaySwarmPhase(0.9);
  const inside = getDoorwaySwarmPhase(0.995);

  assert.equal(before.escort, 0);
  assert.ok(gather.escort > 0.8, 'gathered as the leaves open');
  assert.equal(transit.escort, 1, 'holds a visible current through the threshold');
  assert.ok(transit.leadMix > 0.9, 'the group stays close to the camera during passage');
  assert.ok(release.escort > 0 && release.escort < 1, 'releases gradually after crossing');
  assert.equal(inside.escort, 0);
  assert.equal(inside.leadMix, 0, 'settles into the interior swarm spacing');
  assert.equal(getDoorwaySwarmPhase(0.58).escort, transit.escort, 'reverse scroll maps to the same phase');
  assert.equal(getDoorwayFunnelMix(0.08, before.escort), 0);
  assert.ok(getDoorwayFunnelMix(0.5, transit.escort) > 0.9, 'funnels the group at the threshold crossing');
  assert.equal(getDoorwayFunnelMix(0.995, inside.escort), 0, 'releases the lanes after the crossing');
  let previousEscort = 0;
  for (let step = 1; step <= 34; step++) {
    const phase = getDoorwaySwarmPhase(step / 100).escort;
    assert.ok(phase + 1e-12 >= previousEscort, 'escort gathers monotonically as the door opens');
    previousEscort = phase;
  }
  assert.equal(getDoorwaySwarmPhase(0.6).escort, 1, 'holds the full gathered group through the central transit');
  previousEscort = 1;
  for (let step = 80; step <= 100; step++) {
    const phase = getDoorwaySwarmPhase(step / 100).escort;
    assert.ok(phase <= previousEscort + 1e-12, 'escort releases monotonically after the threshold');
    previousEscort = phase;
  }
});

test('doorway swarm visibly advances ahead of the reader before settling back to interior spacing', () => {
  const before = getDoorwaySwarmLead(0.08, 0.1, 1.2, 2.8, 2.0);
  const crossing = getDoorwaySwarmLead(0.58, 0.7, 1.2, 2.8, 2.0);
  const inside = getDoorwaySwarmLead(0.995, 1, 1.2, 2.8, 2.0);

  assert.ok(crossing > before + 1.2, 'during transit the group moves noticeably deeper than its opening position');
  assert.ok(crossing > 2.6, 'the particle cloud leads the camera enough to read as crossing ahead');
  assert.ok(Math.abs(inside - 2.0) < 0.01, 'after release the normal in-room lead is restored');
  assert.equal(
    getDoorwaySwarmLead(0.58, 0.7, 1.2, 2.8, 2.0),
    crossing,
    'reverse scroll replays the same world-space placement'
  );
});

test('two companions enter in staggered positions, orbit the leader, and settle reversibly', () => {
  const hidden = getCompanionOffset(0.25, 0);
  const joiningNeutral = getCompanionOffset(0.43, 0);
  const joiningDovish = getCompanionOffset(0.43, 1);
  const orbitNeutral = getCompanionOffset(0.66, 0);
  const orbitDovish = getCompanionOffset(0.66, 1);
  const settledNeutral = getCompanionOffset(0.9, 0);
  const settledDovish = getCompanionOffset(0.9, 1);

  assert.equal(hidden.opacity, 0);
  assert.ok(joiningNeutral.opacity > 0 && joiningNeutral.opacity < 1);
  assert.ok(joiningDovish.opacity > 0 && joiningDovish.opacity < 1);
  assert.ok(Math.abs(joiningNeutral.x) > 0.4, 'the pair first joins from a visibly spread formation');
  assert.ok(Math.hypot(joiningNeutral.x - joiningDovish.x, joiningNeutral.y - joiningDovish.y) > 0.5);
  assert.ok(Math.hypot(orbitNeutral.x - joiningNeutral.x, orbitNeutral.y - joiningNeutral.y) > 0.12);
  assert.ok(Math.abs(orbitNeutral.x + orbitDovish.x) < 1e-10, 'the orbital pair mirrors on the horizontal axis');
  assert.ok(Math.abs(orbitNeutral.y + orbitDovish.y) < 1e-10, 'the orbital pair mirrors on the vertical axis');
  assert.ok(Math.abs(orbitNeutral.z + orbitDovish.z + 0.12) < 1e-10, 'depth offsets stay balanced around the leader');
  assert.ok(orbitNeutral.x * orbitDovish.x < 0, 'neutral and dovish remain on opposite sides during the orbit');
  assert.ok(Math.hypot(settledNeutral.x, settledNeutral.y) < 0.3);
  assert.ok(Math.hypot(settledDovish.x, settledDovish.y) < 0.3);
  assert.equal(getCompanionOffset(0.66, 0).x, orbitNeutral.x, 'scroll reverse reuses the exact same orbit position');
  assert.equal(getCompanionOffset(1, 1).opacity, 0);
});

test('neutral and dovish companion heads have separate DOM glow anchors for screen-space visibility', () => {
  const html = readFileSync(resolve('index.html'), 'utf8');
  assert.match(html, /id="heraldCompanionNeutral"/);
  assert.match(html, /id="heraldCompanionDovish"/);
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

test('the Sala-to-Método bridge reserves a longer scroll runway for the particle travel', () => {
  const css = readFileSync(resolve('css/13-stage-pipeline.css'), 'utf8');
  const desktop = css.match(/\.stage-bridge\s*\{[^}]*height:\s*(\d+)vh/s);
  const mobile = css.match(/@media \(max-width: 768px\)\s*\{\s*\.stage-bridge\s*\{\s*height:\s*(\d+)vh/s);
  const shortDesktop = css.match(
    /@media \(min-width: 769px\) and \(max-height: 760px\)\s*\{\s*\.stage-bridge\s*\{\s*height:\s*(\d+)vh/s
  );
  assert.ok(desktop && Number(desktop[1]) >= 350, 'desktop should budget at least 350vh to the passage');
  assert.ok(mobile && Number(mobile[1]) >= 310, 'mobile should budget at least 310vh to the passage');
  assert.ok(
    shortDesktop && Number(shortDesktop[1]) >= 300,
    'short desktop should budget at least 300vh to the passage'
  );
});

test('the bridge zoom-in never releases before the Method takes over (no push-out and push-in)', () => {
  // zoomIn sólo sube; la bajada la controla methodT en main.js.
  assert.equal(getBridgeReveal(0.5).zoomIn, 1);
  assert.equal(getBridgeReveal(0.84).zoomIn, 1);
  assert.equal(getBridgeReveal(0.94).zoomIn, 1);
  assert.equal(getBridgeReveal(1).zoomIn, 1);
});
