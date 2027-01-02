/* timeline-formation.test.mjs — el contrato puro de la formación (ADR 0022).
 *
 * Lo que se protege aquí: las proporciones son las reales del corpus, la
 * nube es determinista (misma semilla tras cada rebuild), las ventanas de
 * fase respetan el reparto del pin y nada escapa del área del gráfico. El
 * dibujo en sí lo cubre la QA de navegador (capturas por fase). */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  aggregationFactorForWidth,
  buildFormationParticles,
  formationAt,
  formationStyleAt,
  particlePositionAt,
  CLASS_NEUTRAL,
  CLASS_HAWKISH,
  CLASS_DOVISH,
} from '../js/sections/timeline-formation.js';

/* Conteos anuales reales (window.CORPUS.anios): 9.724 analizables. */
const SERIES = [
  { year: 2005, h: 113, d: 0, n_: 562, value: 0.1674 },
  { year: 2006, h: 74, d: 6, n_: 596, value: 0.1006 },
  { year: 2007, h: 70, d: 17, n_: 731, value: 0.0648 },
  { year: 2008, h: 73, d: 10, n_: 874, value: 0.0658 },
  { year: 2009, h: 4, d: 91, n_: 998, value: -0.0796 },
  { year: 2010, h: 78, d: 8, n_: 1063, value: 0.0609 },
  { year: 2011, h: 59, d: 15, n_: 988, value: 0.0414 },
  { year: 2012, h: 0, d: 16, n_: 893, value: -0.0176 },
  { year: 2013, h: 1, d: 58, n_: 757, value: -0.0699 },
  { year: 2014, h: 1, d: 107, n_: 640, value: -0.1417 },
  { year: 2015, h: 26, d: 32, n_: 763, value: -0.0073 },
];

const geomFor = (innerW, innerH = 220) => ({
  innerW,
  innerH,
  zeroY: innerH / 2,
  xForYear: (year) => (year - 2005) * (innerW / 10),
  yearStep: innerW / 10,
});

test('aggregationFactorForWidth agrupa solo en pantallas estrechas', () => {
  assert.equal(aggregationFactorForWidth(1200), 1);
  assert.equal(aggregationFactorForWidth(760), 1);
  assert.equal(aggregationFactorForWidth(759), 2);
  assert.equal(aggregationFactorForWidth(520), 2);
  assert.equal(aggregationFactorForWidth(519), 4);
  assert.equal(aggregationFactorForWidth(320), 4);
});

test('a factor 1 cada partícula es una intervención y las proporciones son las reales', () => {
  const formation = buildFormationParticles(SERIES, geomFor(900));
  assert.equal(formation.factor, 1);
  assert.deepEqual(formation.counts, { neutral: 8865, hawkish: 499, dovish: 360 });
  assert.equal(formation.total, 9724);
  assert.equal(formation.byClass[CLASS_NEUTRAL].length, 8865);
  assert.equal(formation.byClass[CLASS_HAWKISH].length, 499);
  assert.equal(formation.byClass[CLASS_DOVISH].length, 360);
  assert.equal(formation.minValue, -0.1417);
  assert.equal(formation.maxValue, 0.1674);
});

test('la nube es determinista: misma semilla, mismas partículas', () => {
  const a = buildFormationParticles(SERIES, geomFor(900));
  const b = buildFormationParticles(SERIES, geomFor(900));
  assert.deepEqual(a.byClass, b.byClass);
});

test('ninguna partícula escapa del área y cada clase apunta a su lado del cero', () => {
  const geom = geomFor(900);
  const formation = buildFormationParticles(SERIES, geom);
  formation.byClass.flat().forEach((particle) => {
    assert.ok(particle.x0 >= 0 && particle.x0 <= geom.innerW, `x0 fuera: ${particle.x0}`);
    assert.ok(particle.y0 >= 0 && particle.y0 <= geom.innerH, `y0 fuera: ${particle.y0}`);
    assert.ok(particle.y1 >= 3 && particle.y1 <= geom.innerH - 3, `y1 fuera: ${particle.y1}`);
    assert.ok(particle.x1 >= 2 && particle.x1 <= geom.innerW - 2, `x1 fuera: ${particle.x1}`);
  });
  formation.byClass[CLASS_HAWKISH].forEach((p) => assert.ok(p.y1 < geom.zeroY));
  formation.byClass[CLASS_DOVISH].forEach((p) => assert.ok(p.y1 > geom.zeroY));
});

test('a factor 4 el punto representa ~4 intervenciones sin perder ninguna clase', () => {
  const formation = buildFormationParticles(SERIES, geomFor(320));
  assert.equal(formation.factor, 4);
  const points = formation.byClass.reduce((sum, group) => sum + group.length, 0);
  assert.ok(points > (9724 / 4) * 0.9 && points < (9724 / 4) * 1.1, `puntos: ${points}`);
  assert.ok(formation.byClass[CLASS_HAWKISH].length > 100);
  assert.ok(formation.byClass[CLASS_DOVISH].length > 70);
  assert.ok(formation.byClass[CLASS_NEUTRAL].length > 2000);
  /* Los totales de los captions siguen siendo los conteos reales. */
  assert.deepEqual(formation.counts, { neutral: 8865, hawkish: 499, dovish: 360 });
});

test('formationAt reparte el pin en los cuatro tiempos del ADR', () => {
  const at = (p) => formationAt(p);
  assert.equal(at(0).captionIndex, 0);
  assert.equal(at(0).tint, 0);
  assert.equal(at(0.14).tint, 0);
  assert.equal(at(0.36).tint, 1);
  assert.equal(at(0.2).captionIndex, 1);
  assert.equal(at(0.34).dim, 0);
  assert.equal(at(0.54).dim, 1);
  assert.equal(at(0.45).captionIndex, 2);
  assert.equal(at(0.56).line, 0);
  assert.equal(at(0.8).line, 1);
  assert.equal(at(0.6).captionIndex, 3);
  assert.equal(at(0.88).fade, 1);
  assert.equal(at(1).fade, 1);
  assert.equal(at(1).line, 1);
});

test('formationStyleAt tiñe a los colores del gráfico y desvanece al final', () => {
  const start = formationStyleAt(CLASS_HAWKISH, { tint: 0, dim: 0, fade: 0 });
  assert.deepEqual(start.color, [233, 237, 246]);
  const gold = formationStyleAt(CLASS_HAWKISH, { tint: 1, dim: 1, fade: 0 });
  assert.deepEqual(gold.color, [255, 215, 106]);
  const neutralDim = formationStyleAt(CLASS_NEUTRAL, { tint: 1, dim: 1, fade: 0 });
  assert.ok(Math.abs(neutralDim.alpha - 0.16) < 1e-9);
  const gone = formationStyleAt(CLASS_DOVISH, { tint: 1, dim: 1, fade: 1 });
  assert.equal(gone.alpha, 0);
});

test('particlePositionAt viaja de dispersa a destino y la deriva decae al asentarse', () => {
  const formation = buildFormationParticles(SERIES, geomFor(900));
  const particle = formation.byClass[CLASS_HAWKISH][0];
  const out = { x: 0, y: 0 };
  particlePositionAt(particle, 0, 3.3, out);
  assert.ok(Math.abs(out.x - particle.x0) <= particle.wobAmp + 1e-9);
  assert.ok(Math.abs(out.y - particle.y0) <= particle.wobAmp * 0.7 + 1e-9);
  particlePositionAt(particle, 1, 0, out);
  const settled = { ...out };
  particlePositionAt(particle, 1, 42, out);
  assert.deepEqual(out, settled);
  assert.ok(Math.abs(out.x - particle.x1) < 1e-9);
  assert.ok(Math.abs(out.y - particle.y1) < 1e-9);
});
