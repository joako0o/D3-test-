/*data-contract.test.mjs — regresiones del denominador y de la transparencia
 * del payload web. Las pruebas de CSV y de la regla fila por fila están en
 * tests/test_fase2.py; aquí se comprueba lo que realmente recibe el navegador.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { corpusAnalyzableTotal } from '../js/core/utils.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relative) => fs.readFileSync(path.join(ROOT, relative), 'utf8');
const loadCorpus = () => {
  const source = read('js/data/corpus.js');
  const match = source.match(/window\.CORPUS\s*=\s*(\{[\s\S]*\});?\s*$/);
  assert.ok(match, 'window.CORPUS debe ser un objeto JSON');
  return JSON.parse(match[1]);
};

test('el payload distingue las filas brutas de las filas H/D/N analizables', () => {
  const corpus = loadCorpus();
  assert.equal(corpus.resumen.filas, 9725);
  assert.equal(corpus.resumen.filasValidas, 9724);
  assert.equal(corpus.resumen.noDecidibles, 1);
  assert.equal(corpus.resumen.relevantes, 7814);
  assert.equal(corpus.resumen.irrelevantes, 1911);
  assert.equal(corpus.resumen.relevantesAnalizables, 7813);
  assert.equal(corpus.resumen.irrelevantesAnalizables, 1911);
  assert.equal(corpus.prediccionV3.hawkish, 513);
  assert.equal(corpus.prediccionV3.dovish, 380);
  assert.equal(corpus.prediccionV3.neutral, 8832);
  assert.equal(corpus.prediccionV3.relevantes, 7806);
  assert.equal(corpus.prediccionV3.irrelevantes, 1919);
});

test('todas las series del payload suman el denominador analizable', () => {
  const corpus = loadCorpus();
  for (const collection of ['anios', 'reuniones', 'actores']) {
    assert.equal(
      corpus[collection].reduce((sum, row) => sum + row.n, 0),
      corpus.resumen.filasValidas,
      collection
    );
    for (const row of corpus[collection]) {
      assert.equal(row.h + row.d + row.n_, row.n, `${collection}: ${row.anio || row.id || row.actor}`);
    }
  }
  assert.equal(corpus.anios.find((row) => row.anio === 2010).n, 1149);
  assert.equal(corpus.reuniones.find((row) => row.id === 'RPM-2010-02-11').n, 133);
});

test('el denominador compartido usa filasValidas y conserva el fallback', () => {
  assert.equal(corpusAnalyzableTotal({ filas: 9725, filasValidas: 9724 }), 9724);
  assert.equal(corpusAnalyzableTotal({ filas: 9725 }), 9725);
  assert.equal(corpusAnalyzableTotal(null), null);
});

test('el texto-visible distingue el universo y no mezcla denominadores', () => {
  const html = read('index.html');
  assert.ok(!html.includes('La gu&iacute;a few-shot usa ejemplos'), 'la descripción del modelo está desactualizada');
  assert.ok(html.includes('9.724'), 'falta el universo H/D/N analizable');
  assert.ok(html.includes('relevancia_analisis'), 'falta la capa de relevancia canónica');
  assert.ok(html.includes('data-corpus-stat="filasValidas"'), 'falta el contador dinámico del denominador');
  assert.ok(html.includes('data-corpus-stat="relevantesAnalizables"'), 'falta el contador dinámico de relevantes');
  assert.ok(html.includes('data-corpus-stat="irrelevantesAnalizables"'), 'falta el contador dinámico de irrelevantes');
  const main = read('js/main.js');
  assert.ok(main.includes('relevantesAnalizables:'), 'falta actualizar relevantes desde el payload');
  assert.ok(main.includes('irrelevantesAnalizables:'), 'falta actualizar irrelevantes desde el payload');
});
