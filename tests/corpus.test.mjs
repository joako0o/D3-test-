/* corpus.test.mjs — la capa de corpus (window.CORPUS) y el orden de actos.
 *
 * `js/data/corpus.js` lo genera scripts/build-web-corpus.py desde
 * data/fase-2/. Este test fija las cifras que el copy promete (11 años, 132
 * reuniones, 55 actores, 9 perfiles aptos para el radar), exige las
 * advertencias metodológicas que el texto debe repetir y comprueba que el
 * orden de <section> en index.html sigue el arco de docs/NARRATIVA.md.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { wrapQuote, isComunicado } from '../js/core/utils.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const loadCorpus = () => {
  const src = read('js/data/corpus.js');
  const m = src.match(/window\.CORPUS\s*=\s*(\{[\s\S]*\});?\s*$/);
  assert.ok(m, 'js/data/corpus.js debe asignar window.CORPUS = {...}');
  return JSON.parse(m[1]);
};

test('corpus.js trae el corpus real: 11 años, 132 reuniones, 55 actores', () => {
  const corpus = loadCorpus();
  assert.equal(corpus.anios.length, 11);
  assert.equal(corpus.anios[0].anio, 2005);
  assert.equal(corpus.anios[10].anio, 2015);
  assert.equal(corpus.reuniones.length, 132);
  assert.equal(corpus.actores.length, 55);
  assert.equal(corpus.resumen.filas, 9725);
  assert.equal(corpus.resumen.reuniones, 132);
  const aptos = corpus.actores.filter((a) => a.apta);
  assert.equal(aptos.length, 9, '9 consejeros con ≥100 intervenciones');
  for (const a of aptos) assert.equal(a.radar.length, 6);
});

test('las advertencias obligatorias están en corpus.advertencias', () => {
  const corpus = loadCorpus();
  const all = corpus.advertencias.join(' ').toLowerCase();
  assert.ok(all.includes('no está calibrado'), 'score no calibrado');
  assert.ok(all.includes('transcripciones'), 'actas no son transcripciones');
  assert.ok(all.includes('énfasis relativo'), 'el radar mide énfasis relativo');
});

test('el arco de actos en index.html sigue docs/NARRATIVA.md', () => {
  const html = read('index.html');
  const ids = [...html.matchAll(/<section[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
  const order = [
    'stageObjective',
    'stageRoom',
    'stageHook',
    'stagePipeline',
    'stageCounters',
    'stageResults',
    'stageTimeline',
    'stageAxes',
    'stageWordEvolution',
    'stageVoices',
    'stageActs',
    'stageQuotes',
    'stageClosing',
  ];
  const positions = order.map((id) => ids.indexOf(id));
  assert.ok(
    positions.every((p) => p >= 0),
    `falta una sección: ${order.filter((id, i) => positions[i] < 0).join(', ')}`
  );
  assert.deepEqual(
    positions,
    [...positions].sort((a, b) => a - b),
    'las secciones están fuera de orden'
  );
});

test('el pipeline habla de score, no de confianza, y cita su falta de calibración', () => {
  const html = read('index.html');
  assert.ok(!/confianza del ejemplo/i.test(html));
  assert.ok(html.includes('score del ejemplo'));
  assert.ok(/no est&aacute; calibrado/.test(html), 'falta la advertencia de calibración del score');
});

test('wrapQuote no anida comillas dobles y el comunicado se cita sin envolver', () => {
  assert.equal(wrapQuote('texto normal'), '\u201Ctexto normal\u201D');
  assert.equal(wrapQuote('actividad \u201Cresto\u201D'), '«actividad \u201Cresto\u201D»');
  const comunicado = 'Comunicado \u201CEn su reunión mensual\u201D';
  assert.equal(wrapQuote(comunicado), `«${comunicado}»`);
  assert.equal(isComunicado({ text: comunicado }), true);
  assert.equal(isComunicado({ text: 'El Consejo acordó' }), false);
});
