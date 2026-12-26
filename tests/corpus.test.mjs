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
    'stagePipeline',
    'stageResults',
    'stageTimeline',
    'stageVoices',
    'stageActs',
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

test('el Acto IV explica la clasificación y la evaluación ciega con sus límites', () => {
  const html = read('index.html');
  const stagePipelineStart = html.indexOf('<section class="stage-pipeline"');
  const stageResultsStart = html.indexOf('<section class="stage-results"', stagePipelineStart);
  const method = html.slice(stagePipelineStart, stageResultsStart).replace(/&[a-z]+;/gi, ' ');
  for (const claim of ['W+C+600', '1.596', 'irrelevante', 'TF', '299', 'Macro', 'calibrados']) {
    assert.ok(method.toLowerCase().includes(claim.toLowerCase()), `la metodología debe cubrir: ${claim}`);
  }
  assert.ok(method.includes('0,746'), 'macro-F1 reportado para el gold congelado v2');
  assert.ok(method.includes('0,663'), 'F1 H/D reportado para el gold congelado v2');
  assert.ok(method.includes('21 dovish'), 'debe advertir que el gold ciego contiene solo 21 ejemplos dovish');
  assert.ok(method.includes('85,6'), 'exactitud del conjunto ciego');
  assert.ok(method.includes('234 neutrales'), 'composición del gold de evaluación');
  assert.ok(method.includes('gold v2'), 'advertir que el conjunto es histórico y no prueba la v3');
  assert.ok(/no mide el desempeño de una revisión v3/i.test(method), 'no presentar estas métricas como validación v3');
  assert.ok(/test se cerró tras una apertura/i.test(method), 'exponer el límite de independencia del gold');
  assert.ok(!/guía few-shot usa ejemplos/i.test(method), 'no confundir selección de ejemplos con modelo entrenado');
  assert.ok(!/score del ejemplo/i.test(method), 'la metodología no debe mostrar un score ficticio de ejemplo');
  assert.ok(/demostración conceptual/i.test(method), 'la demo pedagógica debe distinguirse de la inferencia real');
});

test('el Acto IV organiza método y evaluación en cuatro pasos comprensibles', () => {
  const html = read('index.html');
  const steps = [...html.matchAll(/data-pipe-step="(\d+)"/g)].map((match) => match[1]);
  assert.deepEqual(steps, ['1', '2', '3', '4']);
  for (const id of ['methodDataFlow', 'methodMatrix', 'methodEvaluation']) {
    assert.ok(html.includes(`id="${id}"`), `falta la unidad visual accesible ${id}`);
  }
});


test('wrapQuote no anida comillas dobles y el comunicado se cita sin envolver', () => {
  assert.equal(wrapQuote('texto normal'), '\u201Ctexto normal\u201D');
  assert.equal(wrapQuote('actividad \u201Cresto\u201D'), '«actividad \u201Cresto\u201D»');
  const comunicado = 'Comunicado \u201CEn su reunión mensual\u201D';
  assert.equal(wrapQuote(comunicado), `«${comunicado}»`);
  assert.equal(isComunicado({ text: comunicado }), true);
  assert.equal(isComunicado({ text: 'El Consejo acordó' }), false);
});
