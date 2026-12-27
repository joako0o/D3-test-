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
import { renderAnnualDetail, bindAnnualPointInteractions, getTimelineNote, getAnnualComposition, annualPointLabel } from '../js/sections/timeline.js';
import { renderCompactMeetingEvidence, initActBrowser } from '../js/sections/act-browser.js';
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

test('the voice profile keeps only the six FASE_2 axes and discloses excluded components separately', () => {
  const corpus = loadCorpus();
  const actor = corpus.actores.find((item) => item.actor === 'Enrique Marshall Rivera');
  const axes = actor.perfilTematico.ejes;
  assert.equal(axes.length, 6);
  assert.ok(Math.abs(axes.reduce((sum, axis) => sum + axis.prop, 0) - 1) < 0.001);
  assert.deepEqual(axes.map((axis) => axis.id), [
    'actividad_demanda_ciclo',
    'mercado_laboral_empleo',
    'inflacion_expectativas_meta',
    'entorno_externo_commodities_economias',
    'tipo_cambio_real_nominal',
    'tasas_interes_plazos',
  ]);
  assert.equal(actor.perfilTematico.otrosComponentes.reduce((sum, topic) => sum + topic.proporcionSobre14, 0), actor.perfilTematico.otrosProp);
  assert.ok(Math.abs(actor.perfilTematico.otrosProp - 0.2457) < 0.0001, 'the residual keeps its original fourteen-topic denominator, separate from six-axis normalization');
  assert.equal(actor.perfilTematico.otrosComponentes.length, 6);
  assert.deepEqual(actor.perfilTematico.otrosComponentes.map((item) => item.id), [
    'tema_nmf_04', 'tema_nmf_05', 'tema_nmf_06', 'tema_nmf_07', 'tema_nmf_11', 'tema_nmf_14',
  ]);
  const radarCsv = read('data/fase-2/resultados/analisis_descriptivo/radar_tematico_actores.csv');
  const rows = radarCsv.trim().split(/\r?\n/);
  const header = rows[0].split(',');
  const data = rows.slice(1).map((line) => line.split(','));
  const councilRows = data.filter((columns) => columns[header.indexOf('tipo_actor')] === 'miembro_consejo'
    && columns[header.indexOf('actor')] === actor.actor);
  for (const axis of axes) {
    const source = councilRows.find((columns) => columns[header.indexOf('eje_radar')] === axis.id);
    assert.ok(source, `FASE_2 provides canonical radar row ${axis.id}`);
    assert.ok(Math.abs(axis.indiceBase100 - Number(source[header.indexOf('indice_especializacion_base100')])) < 0.11);
    assert.ok(Math.abs(axis.proporcionCorpus - Number(source[header.indexOf('proporcion_corpus')])) < 0.00011);
  }
});

test('the requested footer is removed without leaving visible metadata', () => {
  const html = read('index.html');
  assert.doesNotMatch(html, /<footer class="footer"[\s\S]*?<\/footer>/i);
  assert.doesNotMatch(html, /class="footer-sep"/);
});

test('compact meeting evidence keeps date, meeting/fragment signal distinction, attribution and original source', () => {
  const { window } = new JSDOM(`<!doctype html><section id="compact">
    <h3 id="activeMeetingDate"></h3><p id="activeMeetingMeta"></p>
    <p id="activeMeetingSignal"></p><blockquote id="activeMeetingQuote"></blockquote>
    <cite id="activeMeetingCitation"></cite><a id="activeActSourceLink"></a>
  </section>`);
  const documentRef = window.document;
  renderCompactMeetingEvidence(documentRef, {
    participant: 'Jorge Desormeaux Jiménez',
    formatted_date: '9 de octubre de 2008',
    date: '2008-10-09',
    text: 'La incertidumbre que persiste en torno a la crisis financiera…',
    source: 'https://www.bcentral.cl/areas/politica-monetaria/reunion-de-politica-monetaria-rpm#RPM-2008-10-09',
  });
  assert.equal(documentRef.getElementById('activeMeetingDate').textContent, '9 de octubre de 2008');
  assert.equal(documentRef.getElementById('activeMeetingMeta').textContent, 'Acta de Reunión de Política Monetaria');
  assert.equal(documentRef.getElementById('activeMeetingSignal').textContent, '');
  assert.match(documentRef.getElementById('activeMeetingQuote').textContent, /incertidumbre que persiste/);
  assert.match(documentRef.getElementById('activeMeetingCitation').textContent, /Jorge Desormeaux Jiménez/);
  assert.match(documentRef.getElementById('activeActSourceLink').href, /^https:\/\/www\.bcentral\.cl\/.*#RPM-2008-10-09$/);
  assert.equal(documentRef.getElementById('activeActSourceLink').hidden, false);
  window.close();
});

test('compact evidence initializes from profile quote handoff and updates from later profile events', () => {
  const { window } = new JSDOM(`<!doctype html><article id="activeMeetingEvidence">
    <h3 id="activeMeetingDate"></h3><p id="activeMeetingMeta"></p>
    <blockquote id="activeMeetingQuote"></blockquote><cite id="activeMeetingCitation"></cite>
    <a id="activeActSourceLink"></a>
  </article>`);
  const quote = {
    id: 'RPM-2009-02-12:2373:1',
    date: '2009-02-12',
    formatted_date: '12 de febrero de 2009',
    participant: 'Enrique Marshall Rivera',
    text: 'La demanda y la inflación muestran una trayectoria que requiere cautela.',
    source: 'https://www.bcentral.cl/areas/politica-monetaria/reunion-de-politica-monetaria-rpm#RPM-2009-02-12',
  };
  window.__pendingVoiceEvidence = { date: quote.date, quoteId: quote.id, participant: quote.participant };
  initActBrowser({ quotes: [quote], windowRef: window });
  assert.equal(window.document.getElementById('activeMeetingDate').textContent, quote.formatted_date);
  assert.match(window.document.getElementById('activeMeetingQuote').textContent, /demanda y la inflación/);
  assert.match(window.document.getElementById('activeMeetingCitation').textContent, /Enrique Marshall Rivera/);
  assert.match(window.document.getElementById('activeActSourceLink').href, /#RPM-2009-02-12$/);
  assert.equal(window.__pendingVoiceEvidence, null);

  const nextQuote = { ...quote, id: 'RPM-2009-03-12:2438:2', date: '2009-03-12', formatted_date: '12 de marzo de 2009', text: 'El Consejo acordó reducir la tasa de política monetaria.' };
  const bothQuotes = [quote, nextQuote];
  const { window: updatedWindow } = new JSDOM(`<!doctype html><article id="activeMeetingEvidence">
    <h3 id="activeMeetingDate"></h3><p id="activeMeetingMeta"></p>
    <blockquote id="activeMeetingQuote"></blockquote><cite id="activeMeetingCitation"></cite>
    <a id="activeActSourceLink"></a>
  </article>`);
  initActBrowser({ quotes: bothQuotes, windowRef: updatedWindow });
  updatedWindow.dispatchEvent(new updatedWindow.CustomEvent('open-act-date', { detail: { date: nextQuote.date, quoteId: nextQuote.id } }));
  assert.equal(updatedWindow.document.getElementById('activeMeetingDate').textContent, nextQuote.formatted_date);
  assert.match(updatedWindow.document.getElementById('activeMeetingQuote').textContent, /acordó reducir la tasa/);
  assert.match(updatedWindow.document.getElementById('activeActSourceLink').href, /#RPM-2009-02-12$/);
  updatedWindow.close();
});

test('compact evidence initializes with a source from the currently selected voice', () => {
  const { window } = new JSDOM(`<!doctype html><article id="activeMeetingEvidence">
    <h3 id="activeMeetingDate"></h3><p id="activeMeetingMeta"></p>
    <blockquote id="activeMeetingQuote"></blockquote><cite id="activeMeetingCitation"></cite>
    <a id="activeActSourceLink"></a>
  </article><h3 id="voiceDetailName">Enrique Marshall Rivera</h3>`);
  const quotes = [
    {
      id: 'RPM-2007-06-14:1306:1', date: '2007-06-14', formatted_date: '14 de junio de 2007',
      participant: 'Jorge Desormeaux Jiménez', text: 'Cita de Jorge.',
      source: 'https://www.bcentral.cl/areas/politica-monetaria/reunion-de-politica-monetaria-rpm#RPM-2007-06-14',
    },
    {
      id: 'RPM-2009-02-12:2373:1', date: '2009-02-12', formatted_date: '12 de febrero de 2009',
      participant: 'Enrique Marshall Rivera', text: 'Cita seleccionada de Enrique.',
      source: 'https://www.bcentral.cl/areas/politica-monetaria/reunion-de-politica-monetaria-rpm#RPM-2009-02-12',
    },
  ];
  initActBrowser({ quotes, windowRef: window });
  assert.equal(window.document.getElementById('activeMeetingCitation').textContent, '— Enrique Marshall Rivera, 12 de febrero de 2009');
  assert.match(window.document.getElementById('activeMeetingQuote').textContent, /Cita seleccionada de Enrique/);
  assert.match(window.document.getElementById('activeActSourceLink').href, /#RPM-2009-02-12$/);
  window.close();
});

test('compact evidence clears stale content and rejects non-official source URLs', () => {
  const { window } = new JSDOM(`<!doctype html><section id="compact">
    <h3 id="activeMeetingDate"></h3><p id="activeMeetingMeta"></p>
    <p id="activeMeetingSignal"></p><blockquote id="activeMeetingQuote"></blockquote>
    <cite id="activeMeetingCitation"></cite><a id="activeActSourceLink"></a>
  </section>`);
  const documentRef = window.document;
  renderCompactMeetingEvidence(documentRef, {
    participant: 'persona', formatted_date: '9 de octubre de 2008', date: '2008-10-09',
    text: 'Texto atribuido', source: 'https://evil.example/acta',
  });
  assert.equal(documentRef.getElementById('activeActSourceLink').hidden, true);
  assert.equal(documentRef.getElementById('activeActSourceLink').getAttribute('href'), null);
  renderCompactMeetingEvidence(documentRef, null);
  assert.equal(documentRef.getElementById('activeMeetingDate').textContent, '—');
  assert.equal(documentRef.getElementById('activeMeetingQuote').textContent, 'Selecciona una intervención atribuida en el perfil para ver su acta.');
  window.close();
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

test('compact evidence replaces the meeting browser in the default reading path', () => {
  const html = read('index.html');
  const stageStart = html.indexOf('id="stageActs"');
  const stageEnd = html.indexOf('id="stageClosing"');
  const stage = html.slice(stageStart, stageEnd);
  assert.ok(stage.includes('id="activeMeetingDate"'));
  assert.ok(stage.includes('id="activeMeetingQuote"'));
  assert.ok(stage.includes('id="activeMeetingCitation"'));
  assert.ok(stage.includes('id="activeActSourceLink"'));
  assert.ok(!stage.includes('id="actsBrowser"'), 'the act browser is removed, not merely hidden in a disclosure');
  assert.ok(!stage.includes('id="actsList"'));
  assert.ok(!stage.includes('id="actYearFilter"'));
  assert.match(stage, /blockquote id="activeMeetingQuote"/);
});

test('annual composition chart uses the analyzable H/D/N total as denominator for each year', () => {
  const years = loadCorpus().anios;
  const composition = getAnnualComposition(years);
  const year2005 = composition.find((row) => row.year === 2005);
  const year2009 = composition.find((row) => row.year === 2009);
  assert.equal(year2005.total, 675);
  assert.equal(year2005.hawkish, 113);
  assert.equal(year2005.dovish, 0);
  assert.equal(year2005.neutral, 562);
  assert.ok(Math.abs(year2005.shares.hawkish - 113 / 675) < 0.000001);
  assert.equal(year2009.total, 1093);
  assert.equal(year2009.dovish, 91);
  assert.ok(Math.abs(Object.values(year2009.shares).reduce((sum, share) => sum + share, 0) - 1) < 0.000001);
  assert.equal(years.reduce((sum, row) => sum + row.n, 0), loadCorpus().resumen.filasValidas);
});

test('annual composition chart normalizes safely when a year row is empty', () => {
  const [year] = getAnnualComposition([{ anio: 2026, n: 0, h: 0, d: 0, n_: 0 }]);
  assert.deepEqual(year.shares, { hawkish: 0, dovish: 0, neutral: 0 });
});

test('annual explanatory note uses analyzable rows, not raw archive size, and avoids unsupported annotation', () => {
  const corpus = loadCorpus();
  const note = getTimelineNote(corpus.resumen);
  assert.ok(note.includes('9.724 intervenciones clasificables'));
  assert.ok(note.includes('9.725 filas'));
  assert.ok(note.includes('1 no decidible queda fuera'));
  assert.ok(note.includes('señal textual, no una medición de la decisión efectiva'));
  assert.ok(note.includes('91,2 %'), 'neutral share uses 8,865 / 9,724, not the raw archive size');
  assert.equal(corpus.anios.reduce((sum, row) => sum + row.n, 0), corpus.resumen.filasValidas);
  const timeline = read('js/sections/timeline.js');
  const html = read('index.html');
  assert.doesNotMatch(timeline, /Crisis financiera externa/, 'the 2008 annotation needs a cited source before use');
  assert.match(html, /aria-label="Composición anual H\/D\/N: hawkish es dorado, dovish azul y neutral gris/i);
  assert.match(html, /id="timelineYearSelect"/);
  assert.ok(timeline.includes('aria-pressed'), 'the chart points expose selected state accessibly');
});

test('annual point labels use one accessible name and tooltip text', () => {
  const row = { year: 2009, value: -0.08, total: 1093, h: 4, d: 91, n_: 998, reuniones: 12 };
  assert.equal(
    annualPointLabel(row),
    '2009: señal textual −0,080 · 1.093 intervenciones (H 4 / D 91 / N 998) · 12 reuniones'
  );
  const timeline = read('js/sections/timeline.js');
  assert.ok(timeline.includes("point.setAttribute('aria-label', annualPointLabel(point.__data__))"));
  assert.ok(timeline.includes("points.append('title').text(annualPointLabel)"));
});

test('annual detail renders exact yearly counts and accessible H/D/N composition', () => {
  const { window } = new JSDOM(`<!doctype html><section id="detail" aria-live="polite" aria-atomic="true">
    <strong id="timelineSelectedYear"></strong><p id="timelineSelectedSummary"></p>
    <div><i id="timelineHawkish"></i><i id="timelineDovish"></i><i id="timelineNeutral"></i></div>
    <p id="timelineCompositionText"></p>
  </section>`);
  const row = loadCorpus().anios.find((item) => item.anio === 2009);
  const chartRow = {
    year: row.anio,
    total: row.n,
    h: row.h,
    d: row.d,
    n_: row.n_,
    reuniones: row.reuniones,
    value: row.tono,
  };
  renderAnnualDetail(window.document, chartRow);
  assert.equal(window.document.getElementById('timelineSelectedYear').textContent, '2009');
  assert.match(window.document.getElementById('timelineSelectedSummary').textContent, /1\.093 intervenciones/);
  assert.match(window.document.getElementById('timelineCompositionText').textContent, /Hawkish 4/);
  assert.match(window.document.getElementById('timelineCompositionText').textContent, /Dovish 91/);
  assert.match(window.document.getElementById('timelineCompositionText').textContent, /Neutral 998/);
  assert.equal(window.document.querySelector('#timelineHawkish').style.width, `${4 / 1093 * 100}%`);
  window.close();
});

test('annual detail accepts chart rows and synchronizes the selected year and signal', () => {
  const { window } = new JSDOM(`<!doctype html><select id="timelineYearSelect"><option value="2005">2005</option><option value="2009">2009</option></select>
    <strong id="timelineSelectedYear"></strong><p id="timelineSelectedSummary"></p>
    <i id="timelineHawkish"></i><i id="timelineDovish"></i><i id="timelineNeutral"></i>
    <p id="timelineCompositionText"></p>`);
  const row = { year: 2009, value: -0.08, total: 1093, h: 4, d: 91, n_: 998, reuniones: 12 };
  renderAnnualDetail(window.document, row);
  assert.equal(window.document.getElementById('timelineSelectedYear').textContent, '2009');
  assert.equal(window.document.getElementById('timelineYearSelect').value, '2009');
  assert.match(window.document.getElementById('timelineSelectedSummary').textContent, /−0,080/);
  assert.equal(window.document.getElementById('timelineDovish').style.width, `${91 / 1093 * 100}%`);
  window.close();
});

test('native year selector updates annual detail through the same selection handler', () => {
  const { window } = new JSDOM('<!doctype html><select id="timelineYearSelect"><option value="2005">2005</option><option value="2006">2006</option></select><svg><circle></circle><circle></circle></svg>');
  const points = [...window.document.querySelectorAll('circle')];
  const rows = [{ year: 2005 }, { year: 2006 }];
  const selected = [];
  bindAnnualPointInteractions(points, rows, (row) => selected.push(row.year));
  const selector = window.document.getElementById('timelineYearSelect');
  selector.value = '2006';
  selector.dispatchEvent(new window.Event('change', { bubbles: true }));
  assert.deepEqual(selected, [2005, 2006]);
  assert.equal(points[1].getAttribute('aria-pressed'), 'true');
  assert.equal(points[1].getAttribute('tabindex'), '0');
  assert.equal(points[0].getAttribute('aria-pressed'), 'false');
  window.close();
});

test('annual composition buttons and signal points remain one synchronized selection', () => {
  const { window } = new JSDOM('<!doctype html><select id="timelineYearSelect"><option value="2005">2005</option><option value="2006">2006</option></select><svg><circle></circle><circle></circle></svg><div><button></button><button></button></div>');
  const circles = [...window.document.querySelectorAll('circle')];
  const bars = [...window.document.querySelectorAll('button')];
  const rows = [{ year: 2005 }, { year: 2006 }];
  const selected = [];
  bindAnnualPointInteractions([circles, bars], rows, (row) => selected.push(row.year), 2005);
  bars[1].click();
  assert.deepEqual(selected, [2005, 2006]);
  assert.equal(circles[1].getAttribute('aria-pressed'), 'true');
  assert.equal(bars[1].getAttribute('aria-pressed'), 'true');
  assert.equal(window.document.getElementById('timelineYearSelect').value, '2006');
  window.close();
});

test('annual chart rebuild preserves the currently selected year after a viewport resize', () => {
  const { window } = new JSDOM('<!doctype html><select id="timelineYearSelect"><option value="2005">2005</option><option value="2006">2006</option></select><svg id="plot"><circle></circle><circle></circle></svg>');
  const rows = [{ year: 2005 }, { year: 2006 }];
  const selector = window.document.getElementById('timelineYearSelect');
  const initialSelection = [];
  bindAnnualPointInteractions([...window.document.querySelectorAll('circle')], rows, (row) => initialSelection.push(row.year));
  selector.value = '2006';
  selector.dispatchEvent(new window.Event('change', { bubbles: true }));

  const plot = window.document.getElementById('plot');
  plot.replaceChildren(window.document.createElementNS('http://www.w3.org/2000/svg', 'circle'), window.document.createElementNS('http://www.w3.org/2000/svg', 'circle'));
  const restoredSelection = [];
  bindAnnualPointInteractions([...plot.querySelectorAll('circle')], rows, (row) => restoredSelection.push(row.year), selector.value);

  assert.deepEqual(initialSelection, [2005, 2006]);
  assert.deepEqual(restoredSelection, [2006]);
  assert.equal(selector.value, '2006');
  assert.equal(plot.querySelectorAll('circle')[1].getAttribute('aria-pressed'), 'true');
  assert.equal(plot.querySelectorAll('circle')[0].getAttribute('tabindex'), '-1');
  window.close();
});

test('annual pointer composition and keyboard selection work without breaking scroll-scrub', () => {
  const { window } = new JSDOM('<!doctype html><div id="points"><button></button><button></button><button></button></div>');
  const points = [...window.document.querySelectorAll('button')];
  const rows = [2005, 2006, 2007].map((anio) => ({ anio }));
  const selected = [];
  bindAnnualPointInteractions(points, rows, (row) => selected.push(row.anio));
  points[1].dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  assert.deepEqual(selected, [2005, 2006]);
  assert.equal(points[1].getAttribute('aria-pressed'), 'true');
  assert.equal(points[1].getAttribute('tabindex'), '0');
  assert.equal(points[0].getAttribute('tabindex'), '-1');
  points[1].dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
  assert.deepEqual(selected, [2005, 2006, 2007]);
  assert.equal(window.document.activeElement, points[2]);
  assert.equal(points[2].getAttribute('aria-pressed'), 'true');
  points[2].dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true }));
  assert.deepEqual(selected, [2005, 2006, 2007, 2005]);
  assert.equal(window.document.activeElement, points[0]);
  window.close();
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
  const { window } = new JSDOM(read('index.html'));
  const results =
    window.document.querySelector('#stageResults .stage-results-note')?.textContent.replace(
      /\s+/g,
      ' ',
    ) || '';
  window.close();
  assert.ok(results.includes('una no decidible') && results.includes('9.724 analizables'), 'separate the 9,725 raw rows from valid H/D/N rows');
  assert.ok(results.includes('regla canónica') && results.includes('tabla_maestra.csv') && results.includes('relevancia_analisis'), 'apply and disclose the canonical label and relevance rule');
  assert.ok(results.includes('salidas crudas difieren en 68 etiquetas y 10 relevancias'), 'keep the raw-versus-master discrepancy visible');
  assert.ok(results.includes('9.725 filas brutas'));
  const voices = html.slice(html.indexOf('id="stageVoices"'), html.indexOf('id="stageClosing"'));
  assert.ok(voices.includes('id="activeMeetingDate"') && voices.includes('id="activeMeetingQuote"') && voices.includes('id="activeActSourceLink"'), 'the compact evidence keeps the date, attributed quote and direct source link');
  assert.doesNotMatch(voices, /id="actsList"|id="actYearFilter"|id="actEvidenceList"/, 'the default Act V no longer renders an acts browser or its repeated filters/list');
  const profileMarkup = html.slice(html.indexOf('id="voiceProfilePanel"'), html.indexOf('id="canvas"'));
  assert.ok(profileMarkup.includes('id="voiceTopicList"') && profileMarkup.includes('id="voiceTopicOther"'));
  assert.match(profileMarkup, /id="voiceTopicLegend"[^>]*>[\s\S]*la cita vinculada al perfil es de la misma voz/i);
  assert.doesNotMatch(profileMarkup, /id="voiceRadar"/);
  assert.match(read('css/19-stage-closing.css'), /min-height:\s*\d+vh/);
  assert.match(read('css/17-stage-timeline.css'), /min-height:\s*270vh/, 'annual profile pin gets a 1.7-viewport chart runway instead of a near-instant pass');
  assert.match(read('css/16-stage-voices.css'), /\.voice-profile-phase\s*\{[^}]*height:\s*180vh/s);
  assert.match(read('css/16-stage-voices.css'), /\.voice-evidence-phase\s*\{[^}]*height:\s*180vh/s, 'profile and evidence get comparable visual dwell');
  const appMarkup = read('index.html');
  assert.equal((appMarkup.match(/js\/app\.js\?v=132/g) || []).length, 2, 'preload and module script use the same fresh app bundle version');
  assert.ok(!appMarkup.includes('js/app.js?v=102'), 'no stale module app version remains in HTML');
  assert.equal((appMarkup.match(/css\/bundle\.css\?v=134/g) || []).length, 1, 'HTML points to the freshly rebuilt stylesheet bundle');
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
  assert.ok(eligible.every((actor) => actor.perfilTematico.ejes.length === 6));
  const axes = eligible[0].perfilTematico.ejes;
  assert.equal(eligible[0].perfilTematico.otrosComponentes.length, 6);
  assert.equal(new Set(axes.flatMap((axis) => axis.componentes)).size, 8, 'selected axes only expose the eight components FASE_2 assigns to comparable economic axes');
  for (const actor of eligible) {
    const sixAxisSum = actor.perfilTematico.ejes.reduce((total, axis) => total + axis.prop, 0);
    assert.ok(Math.abs(sixAxisSum - 1) < 0.002, `${actor.actor} six-axis proportions normalize within the comparable profile`);
    const otherShare = actor.perfilTematico.otrosComponentes.reduce((sum, topic) => sum + topic.proporcionSobre14, 0);
    assert.ok(Math.abs(otherShare - actor.perfilTematico.otrosProp) < 0.001, `${actor.actor} excluded component shares reconstruct the residual NMF mass`);
    assert.equal(actor.perfilTematico.otrosComponentes.length, 6);
  }

  const html = `${read('index.html')}\n${read('js/sections/voice-explorer.js')}\n${read('js/data/corpus.js')}\n${read('scripts/build-web-corpus.py')}`.toLowerCase();
  assert.ok(html.includes('otros componentes'), 'the residual NMF mass remains separately disclosed');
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
