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
import { JSDOM } from 'jsdom';
import { wrapQuote, isComunicado } from '../js/core/utils.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const loadCorpus = () => {
  const src = read('js/data/corpus.js');
  const m = src.match(/window\.CORPUS\s*=\s*(\{[\s\S]*\});?\s*$/);
  assert.ok(m, 'js/data/corpus.js debe asignar window.CORPUS = {...}');
  return JSON.parse(m[1]);
};

const loadSummary = () => JSON.parse(read('data/fase-2/resultados/analisis_descriptivo/resumen.json'));

test('corpus.js trae el corpus real: 11 años, 132 reuniones, 55 actores', () => {
  const corpus = loadCorpus();
  const summary = loadSummary();
  assert.equal(corpus.anios.length, 11);
  assert.equal(corpus.anios[0].anio, 2005);
  assert.equal(corpus.anios[10].anio, 2015);
  assert.equal(corpus.reuniones.length, 132);
  assert.equal(corpus.actores.length, 55);
  assert.deepEqual(
    {
      filas: corpus.resumen.filas,
      filasValidas: corpus.resumen.filasValidas,
      relevantes: corpus.resumen.relevantes,
      relevantesAnalizables: corpus.resumen.relevantesAnalizables,
      noDecidibles: corpus.resumen.noDecidibles,
    },
    {
      filas: summary.filas,
      filasValidas: summary.filas_validas,
      relevantes: summary.relevantes,
      relevantesAnalizables: summary.relevantes_analizables,
      noDecidibles: summary.no_decidibles,
    },
    'web corpus summary mirrors the canonical source summary',
  );
  assert.equal(summary.filas - summary.filas_validas, summary.no_decidibles, 'the one undecidable row is excluded from valid H/D/N rows');
  assert.equal(summary.relevantes_analizables + summary.irrelevantes, summary.filas_validas, 'analyzable relevant and irrelevant rows partition the 9,724 valid rows');
  assert.equal(summary.relevantes - summary.relevantes_analizables, summary.no_decidibles, 'all-relevance count includes the single undecidable row');
  const aptos = corpus.actores.filter((a) => a.apta);
  assert.equal(aptos.length, 9, '9 consejeros con ≥100 intervenciones');
  for (const actor of aptos) assert.equal(actor.radar.length, 6);
});

test('las advertencias obligatorias están en corpus.advertencias', () => {
  const corpus = loadCorpus();
  const all = corpus.advertencias.join(' ').toLowerCase();
  assert.ok(all.includes('no está calibrado'), 'score no calibrado');
  assert.ok(all.includes('transcripciones'), 'actas no son transcripciones');
  assert.ok(all.includes('énfasis relativo'), 'el radar mide énfasis relativo');
});

test('la fila no decidible de FASE_2 queda fuera del H/D/N analizable', () => {
  const summary = loadSummary();
  const corpus = loadCorpus();
  assert.deepEqual(
    {
      filas: corpus.resumen.filas,
      filasValidas: corpus.resumen.filasValidas,
      relevantes: corpus.resumen.relevantes,
      relevantesAnalizables: corpus.resumen.relevantesAnalizables,
      noDecidibles: corpus.resumen.noDecidibles,
    },
    {
      filas: summary.filas,
      filasValidas: summary.filas_validas,
      relevantes: summary.relevantes,
      relevantesAnalizables: summary.relevantes_analizables,
      noDecidibles: summary.no_decidibles,
    },
    'web corpus summary mirrors the canonical source summary',
  );
  assert.equal(summary.filas - summary.filas_validas, summary.no_decidibles, 'the one undecidable row is excluded from valid H/D/N rows');
  assert.equal(summary.relevantes_analizables + summary.irrelevantes, summary.filas_validas, 'analyzable relevant and irrelevant rows partition the 9,724 valid rows');
  assert.equal(summary.relevantes - summary.relevantes_analizables, summary.no_decidibles, 'all-relevance count includes the single undecidable row');
  const csv = read('data/fase-2/resultados/clasificacion_wc600_9725.csv');
  const rows = csv.trim().split(/\r?\n/).slice(1).map((line) => line.split(','));
  const header = csv.split(/\r?\n/, 1)[0].split(',');
  const relevanceIndex = header.indexOf('pred_relevancia_v3');
  const damagedIndex = header.indexOf('flag_texto_danado');
  const predictions = rows.map((columns) => ({
    relevant: columns[relevanceIndex],
    damaged: columns[damagedIndex],
  }));
  assert.equal(predictions.length, summary.filas);
  assert.equal(predictions.filter((row) => row.relevant === '1').length, 7806);
  assert.equal(predictions.filter((row) => row.relevant === '0').length, 1919);
  assert.equal(predictions.filter((row) => row.relevant === '0' && row.damaged === 'True').length, 8, 'the 8 damaged rows account for the difference between summary counts and v3 predictions');
});

test('the requested footer is removed without leaving visible metadata', () => {
  const html = read('index.html');
  assert.doesNotMatch(html, /<footer class="footer"[\s\S]*?<\/footer>/i);
  assert.doesNotMatch(html, /class="footer-sep"/);
});

test('el arco de actos en index.html sigue docs/NARRATIVA.md', () => {
  const html = read('index.html');
  const ids = [...html.matchAll(/<section[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
  const order = ['stageObjective', 'stageRoom', 'stagePipeline', 'stageResults', 'stageVoices', 'stageClosing'];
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

test('después del Acto IV el lector sigue el hilo: panorama, voz y su evidencia', () => {
  const html = read('index.html').replace(/<!--[\s\S]*?-->/g, '');
  const sections = [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map((match) => match[1]);
  const order = ['stagePipeline', 'stageResults', 'stageVoices', 'stageClosing'];
  const positions = order.map((id) => sections.indexOf(id));
  assert.ok(positions.every((position) => position >= 0), 'the method, results, voice journey, and closing sections exist');
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b), 'the post-method story moves from results to voice to closing');
  for (const id of ['stageTimeline', 'stageActs']) {
    assert.equal((html.match(new RegExp(`\\bid="${id}"`, 'g')) || []).length, 1, `${id} stays as one integrated beat`);
    assert.equal((html.match(new RegExp(`<section[^>]*\\bid="${id}"`, 'g')) || []).length, 0, `${id} is no longer a detached section`);
  }
  assert.ok(html.indexOf('id="stageResults"') < html.indexOf('id="stageTimeline"'), 'the annual overview follows its results doorway');
  assert.ok(html.indexOf('id="stageVoices"') < html.indexOf('id="stageActs"'), 'the act evidence follows the voice profile');
});

test('the voice profile and meeting evidence are sequential sibling scroll phases', () => {
  const { window } = new JSDOM(read('index.html'));
  const profile = window.document.querySelector('.voice-profile-phase');
  const evidence = window.document.querySelector('#stageActs');
  assert.ok(profile, 'the voice profile phase exists');
  assert.ok(evidence, 'the meeting evidence phase exists');
  assert.equal(profile.parentElement, evidence.parentElement, 'the profile and evidence phases must be siblings, not nested overlapping sticky regions');
  assert.ok(profile.compareDocumentPosition(evidence) & window.Node.DOCUMENT_POSITION_FOLLOWING, 'evidence follows the profile phase');
  window.close();
});

test('new post-Act-IV narration preserves the historical Act IV notes and all mandatory caveats', () => {
  const narrative = read('docs/NARRATIVA.md');
  for (const phrase of ['## 6. Recorte de 2026-12 — primer recorte', '### Acto IV · contenido metodológico', '## 7. Arco actualizado después del Acto IV']) {
    assert.ok(narrative.includes(phrase), `preserve and distinguish documentation section: ${phrase}`);
  }
  const html = read('index.html');
  const results = html.slice(html.indexOf('id="stageResults"'), html.indexOf('id="stageVoices"'));
  assert.ok(results.includes('una no decidible') && results.includes('9.724 analizables'), 'separate the 9,725 raw rows from valid H/D/N rows');
  assert.ok(results.includes('No mostramos aquí un reparto agregado') && results.includes('pred_relevancia_v3') && results.includes('discrepan y requieren reconciliación'), 'do not collapse the inconsistent relevance counts into a single reported partition');
  assert.ok(results.includes('9.725 filas'));
  const voices = html.slice(html.indexOf('id="stageVoices"'), html.indexOf('id="stageClosing"'));
  assert.ok(voices.includes('class="voice-profile-phase"') && voices.includes('class="voice-evidence-phase stage-acts"'));
  const profileMarkup = html.slice(html.indexOf('id="voiceProfilePanel"'), html.indexOf('id="canvas"'));
  assert.ok(profileMarkup.includes('id="voiceRadar" viewBox="0 0 320 270" role="img" aria-labelledby="voiceRadarTitle voiceRadarDesc"'), 'radar must have accessible title and description that JS refreshes per voice');
  assert.match(read('css/19-stage-closing.css'), /min-height:\s*\d+vh/);
  assert.match(read('css/17-stage-timeline.css'), /min-height:\s*270vh/, 'annual profile pin gets a 1.7-viewport chart runway instead of a near-instant pass');
  assert.match(read('css/16-stage-voices.css'), /\.voice-profile-phase\s*\{[^}]*height:\s*180vh/s);
  assert.match(read('css/16-stage-voices.css'), /\.voice-evidence-phase\s*\{[^}]*height:\s*180vh/s, 'profile and evidence get comparable visual dwell');
  const appMarkup = read('index.html');
  assert.equal((appMarkup.match(/js\/app\.js\?v=126/g) || []).length, 2, 'preload and module script use the same fresh app bundle version');
  assert.ok(!appMarkup.includes('js/app.js?v=102'), 'no stale module app version remains in HTML');
  assert.equal((appMarkup.match(/css\/bundle\.css\?v=125/g) || []).length, 1, 'HTML points to the freshly rebuilt stylesheet bundle');
  for (const section of ['#stageResults', '#stageTimeline', '.voice-profile-phase', '#stageActs']) {
    assert.ok(read('js/main.js').includes(section), `animation choreography includes ${section}`);
  }
});

test('FASE_2 voice explorer uses the audited six axes plus an explicit residual, never rank as a score', () => {
  const corpus = loadCorpus();
  assert.equal(corpus.radarEjes.length, 6);
  const council = corpus.actores.filter((actor) => actor.tipo === 'miembro_consejo');
  const eligible = council.filter((actor) => actor.apta);
  assert.equal(eligible.length, 9);
  assert.ok(eligible.every((actor) => actor.radar.length === 6));
  assert.ok(eligible.every((actor) => actor.temas.length === 14));
  assert.ok(eligible.every((actor) => actor.perfilTematico.ejes.length === 7));
  const axes = eligible[0].perfilTematico.ejes;
  assert.equal(axes.filter((axis) => axis.id === 'otros_temas').length, 1);
  assert.equal(axes.find((axis) => axis.id === 'otros_temas').componentes.length, 6);
  assert.equal(new Set(axes.flatMap((axis) => axis.componentes)).size, 14, 'all 14 audited NMF topics are represented exactly once');
  assert.deepEqual(axes.find((axis) => axis.id === 'otros_temas').componentes.sort(), ['tema_nmf_04', 'tema_nmf_05', 'tema_nmf_06', 'tema_nmf_07', 'tema_nmf_11', 'tema_nmf_14']);
  for (const actor of eligible) {
    const sum = actor.perfilTematico.ejes.reduce((total, axis) => total + axis.prop, 0);
    assert.ok(Math.abs(sum - 1) < 0.002, `${actor.actor} thematic profile must retain all topics including Other`);
  }

  const html = `${read('index.html')}\n${read('js/sections/voice-explorer.js')}\n${read('js/data/corpus.js')}\n${read('scripts/build-web-corpus.py')}`.toLowerCase();
  assert.ok(html.includes('otros temas'), 'residual topics must remain visible');
  assert.ok(html.includes('énfasis temático'), 'the chart must be described as thematic emphasis');
  assert.ok(html.includes('no miden habilidad'), 'the display must reject a skill rating interpretation');
  assert.ok(html.includes('reuniones del corpus') && html.includes('muestra curada visible'), 'profile sample size and scope must be visible');
  assert.ok(html.includes('fuente del acta'), 'the profile must hand off to the primary document');
  assert.ok(html.includes('abrir esta intervención en la reunión'), 'profile action must lead to a matching meeting');
  assert.ok(html.includes('minimocomparativo') && html.includes('100'), 'the profile stores the comparison sample threshold');
  assert.ok(html.includes('open-act-date'), 'the meeting handoff is connected to the act browser');
  assert.ok(html.includes('reunión'), 'the act evidence should be framed as the voice-to-meeting connection');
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
