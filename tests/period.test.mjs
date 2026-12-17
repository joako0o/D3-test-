/* period.test.mjs — el período declarado tiene que ser el del corpus.
 *
 * El corpus real (data/fase-2/corpus_bcch_2005_2015.csv) cubre 2005–2015. El
 * copy y el código declaraban antes 2000–2015 / «16 años» / «182 reuniones» /
 * «17 participantes». Este test ata js/core/period.js al CSV, a quotes.js y al
 * HTML que ve el lector, para que la próxima vez que se cambie uno de los tres
 * el otro no se quede mintiendo en silencio.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PERIOD_START,
  PERIOD_END,
  PERIOD_YEARS,
  PERIOD_YEAR_COUNT,
  PERIOD_LABEL,
  PERIOD_SPAN,
  inPeriod,
  periodT,
} from '../js/core/period.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('el período constante es 2005–2015 y son 11 años', () => {
  assert.equal(PERIOD_START, 2005);
  assert.equal(PERIOD_END, 2015);
  assert.equal(PERIOD_YEAR_COUNT, 11);
  assert.equal(PERIOD_YEARS.length, 11);
  assert.equal(PERIOD_YEARS[0], 2005);
  assert.equal(PERIOD_YEARS[PERIOD_YEARS.length - 1], 2015);
  assert.equal(PERIOD_LABEL, '2005–2015');
  assert.equal(PERIOD_SPAN, 10);
});

test('inPeriod y periodT se comportan en los bordes', () => {
  assert.equal(inPeriod(2004), false);
  assert.equal(inPeriod(2005), true);
  assert.equal(inPeriod(2015), true);
  assert.equal(inPeriod(2016), false);
  assert.equal(inPeriod(NaN), false);
  assert.equal(periodT(2005), 0);
  assert.equal(periodT(2015), 1);
  assert.equal(periodT(2010), 0.5);
  assert.equal(periodT(1900), 0, 'se acota por abajo');
  assert.equal(periodT(2100), 1, 'se acota por arriba');
});

test('el corpus no tiene filas fuera de 2005–2015', () => {
  const csv = read('data/fase-2/corpus_bcch_2005_2015.csv').replace(/^\uFEFF/, '');
  /* Los registros tienen saltos de línea DENTRO de comillas, así que se
     separan respetando comillas; después el año se toma de meeting_id
     (RPM-AAAA-MM-DD), que es el identificador de la reunión. */
  const records = [];
  let cur = '',
    inQuotes = false;
  for (const ch of csv) {
    if (ch === '"') inQuotes = !inQuotes;
    if (ch === '\n' && !inQuotes) {
      if (cur.trim()) records.push(cur);
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) records.push(cur);
  /* 9.725 intervenciones (data/fase-2/README.md). El archivo tiene 16.237
     LÍNEAS físicas, pero los saltos de línea dentro de comillas no son filas. */
  assert.equal(records.length - 1, 9725, `filas del corpus: ${records.length - 1}`);
  const years = new Set();
  for (const record of records.slice(1)) {
    const m = record.match(/^RPM-(\d{4})-\d{2}-\d{2}:/);
    assert.ok(m, `fila sin meeting_id RPM-AAAA-MM-DD: ${record.slice(0, 40)}`);
    years.add(Number(m[1]));
  }
  const out = [...years].filter((y) => !inPeriod(y));
  assert.deepEqual(out, [], `años fuera de período en el corpus: ${out.join(', ')}`);
  assert.equal(Math.min(...years), PERIOD_START);
  assert.equal(Math.max(...years), PERIOD_END);
  assert.equal(years.size, PERIOD_YEAR_COUNT);
});

test('quotes.js solo trae citas dentro de 2005–2015', () => {
  const src = read('js/data/quotes.js');
  const quotes = JSON.parse(src.match(/window\.QUOTES = (\[[\s\S]*\]);/)[1]);
  for (const q of quotes) {
    assert.ok(inPeriod(q.year), `cita de ${q.year}: ${q.id}`);
  }
  const years = new Set(quotes.map((q) => q.year));
  assert.ok(years.size >= 10, 'la muestra debe cubrir casi todo el período');
});

test('el HTML ya no promete 2000–2015, 16 años, 182 reuniones ni 17 participantes', () => {
  const html = read('index.html');
  assert.ok(!html.includes('2000–2015'), 'queda «2000–2015» en index.html');
  assert.ok(!html.includes('2000-2015'), 'queda «2000-2015» en index.html');
  assert.ok(!html.includes('16 a&ntilde;os'), 'queda «16 años» en index.html');
  assert.ok(!html.includes('16 años'), 'queda «16 años» en index.html');
  assert.ok(!html.includes('diecis&eacute;is a'), 'queda «dieciséis años» en index.html');
  assert.ok(!html.includes('data-target="182"'), 'queda el contador 182 en index.html');
  assert.ok(!html.includes('data-target="17"'), 'queda el contador 17 en index.html');
  assert.ok(html.includes('2005&ndash;2015'), 'debe declarar 2005–2015 en el marcado');
  assert.ok(html.includes('data-target="11"'), 'el contador de años debe ser 11');
  assert.ok(html.includes('data-target="132"'), 'el contador de reuniones debe ser 132');
  assert.ok(html.includes('data-target="9725"'), 'el contador de intervenciones debe ser 9.725');
  assert.ok(html.includes('data-target="55"'), 'el contador de actores debe ser 55');
  assert.ok(!html.includes('data-target="99"'), 'no debe anunciarse 99 como tamaño de la pieza');
});

test('las dos tarjetas del epílogo apuntan a citas reales de quotes.js', () => {
  const html = read('index.html');
  const src = read('js/data/quotes.js');
  const quotes = JSON.parse(src.match(/window\.QUOTES = (\[[\s\S]*\]);/)[1]);
  const ids = [...html.matchAll(/data-quote-id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, 2, 'deben ser exactamente dos tarjetas con id');
  for (const id of ids) {
    const q = quotes.find((item) => item.id === id);
    assert.ok(q, `data-quote-id="${id}" no existe en quotes.js`);
    assert.ok(html.includes(q.date) || html.includes(q.formatted_date), 'la fecha visible debe coincidir');
  }
});
