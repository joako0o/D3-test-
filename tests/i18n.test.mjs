/* i18n.test.mjs — el toggle ES/EN traduce la página, nunca las citas.
 *
 * Dos capas:
 *   · Unitario (este archivo): la resolución de idioma y la traducción de
 *     plantillas de js/core/i18n.js, que son puras a propósito.
 *   · El contrato del diccionario: cada clave de `texts` en
 *     js/data/i18n-en.js tiene que existir como frase fuente en el código
 *     (si mañana se reescribe una frase y la traducción vieja queda huérfana,
 *     el diccionario miente en silencio). Y al revés no se exige: una frase
 *     sin traducción cae al español, que es el degradado correcto.
 * El comportamiento en el navegador (intercambio en caliente, toggle, HTML aplicado) lo
 * cubre tests/i18n.browser.mjs.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeLang, detectLang, translateWith, dateLongFor } from '../js/core/i18n.js';
import { formatEs, meetingRankLabel } from '../js/sections/validation.js';
import { annualPointLabel, getTimelineNote } from '../js/sections/timeline.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('normalizeLang solo reconoce el inglés como inglés', () => {
  assert.equal(normalizeLang('en'), 'en');
  assert.equal(normalizeLang('en-US'), 'en');
  assert.equal(normalizeLang('EN'), 'en');
  assert.equal(normalizeLang('es'), 'es');
  assert.equal(normalizeLang('es-CL'), 'es');
  assert.equal(normalizeLang(''), 'es');
  assert.equal(normalizeLang(null), 'es');
  assert.equal(normalizeLang(undefined), 'es');
});

test('detectLang: ?lang= manda sobre lo guardado; sin nada, español', () => {
  assert.equal(detectLang('?lang=en', 'es'), 'en');
  assert.equal(detectLang('?lang=es', 'en'), 'es');
  assert.equal(detectLang('', 'en'), 'en');
  assert.equal(detectLang('?debug=1', 'en'), 'en');
  assert.equal(detectLang('', null), 'es');
  assert.equal(detectLang('?lang=en-US&x=1', null), 'en');
});

test('translateWith sustituye variables y conserva el español si no hay clave', () => {
  const texts = { 'Hola {who}': 'Hello {who}' };
  assert.equal(translateWith(texts, 'Hola {who}', { who: 'María' }), 'Hello María');
  assert.equal(translateWith(texts, 'Adiós', {}), 'Adiós');
  assert.equal(translateWith(null, 'Hola {who}', { who: 'María' }), 'Hola María');
  assert.equal(translateWith(null, 'Hola {who}'), 'Hola {who}');
  /* Una variable que la plantilla no declara no rompe nada. */
  assert.equal(translateWith(texts, 'Hola {who}', { otro: 1 }), 'Hello {who}');
});

test('dateLongFor formatea la fecha de una cita en cada idioma', () => {
  assert.match(dateLongFor('es', '2007-06-14'), /junio/);
  assert.match(dateLongFor('es', '2007-06-14'), /2007/);
  assert.equal(dateLongFor('en', '2007-06-14'), 'June 14, 2007');
  assert.equal(dateLongFor('en', ''), '');
  assert.equal(dateLongFor('en', 'basura'), '');
});

test('en español (sin diccionario) las plantillas no cambian ni un carácter', () => {
  /* Este proceso de Node corre sin window: LANG cae a 'es' y tr() es la
     identidad. Es el contrato que protege el camino español: todo lo que el
     test suite ya medía debe seguir midiendo lo mismo. */
  assert.equal(formatEs(0.484, 3), '0,484');
  assert.equal(formatEs(-0.182, 3), '−0,182');
  const label = annualPointLabel({ year: 2009, value: -0.182, total: 900, h: 40, d: 204, n_: 656, reuniones: 12 });
  assert.match(label, /^2009: señal textual −0,182 · 900 intervenciones/);
  assert.match(
    meetingRankLabel({ id: 'x', indice: 5 }, [{ id: 'x', indice: 5 }]),
    /la lectura más hawkish de las 1 reuniones/
  );
  assert.match(
    getTimelineNote({ filas: 9725, filasValidas: 9724, neutral: 8860, noDecidibles: 1 }),
    /9\.724 intervenciones clasificables/
  );
  assert.match(getTimelineNote({ filas: 9725, filasValidas: 9724, neutral: 8860, noDecidibles: 1 }), /91,1 %/);
});

test('cada clave de texts del diccionario EN existe como frase fuente', () => {
  const dictSrc = read('js/data/i18n-en.js');
  const sandbox = { window: {} };
  const run = new Function('window', `${dictSrc}; return window.__I18N_EN;`);
  const dict = run(sandbox.window);
  assert.ok(dict && dict.texts, 'el diccionario existe y trae texts');
  /* Los nombres de ejes y tópicos viven en los DATOS (corpus/fase3): se
     traducen en el punto de render vía tr(nombre), así que la frase fuente
     está en el payload, no en el módulo. */
  const sources = [
    'js/main.js',
    'js/scene/figures.js',
    'js/sections/validation.js',
    'js/sections/timeline.js',
    'js/sections/voice-explorer.js',
    'js/data/topics.js',
    'js/data/corpus.js',
    'js/data/fase3.js',
  ]
    .map(read)
    .join('\n');
  const orphanKeys = Object.keys(dict.texts).filter((key) => !sources.includes(key));
  assert.deepEqual(orphanKeys, [], `claves sin frase fuente en el código: ${orphanKeys.join(' | ')}`);
  /* Y ninguna traducción puede ser la cadena vacía (hueco visible). */
  const empty = Object.entries(dict.texts)
    .filter(([, v]) => !v || !v.trim())
    .map(([k]) => k);
  assert.deepEqual(empty, []);
});
