/* quote-axis.test.mjs — regresión del bug que colapsaba todas las citas dovish.
 *
 * El score de js/data/quotes.js es score_hd_continuo CON SIGNO: positivo hacia
 * hawkish, negativo hacia dovish. getQuoteAxisSentiment hacía clamp(score, 0, 1)
 * sobre ese valor, así que las 33 citas dovish (score −0,67…−0,92) caían todas
 * a 0 y se pintaban en la MISMA posición del eje (−0,30 exacto).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getQuoteAxisSentiment, getQuoteScoreMagnitude } from '../js/core/utils.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(ROOT, 'js/data/quotes.js'), 'utf8');
const QUOTES = JSON.parse(source.match(/window\.QUOTES = (\[[\s\S]*\]);/)[1]);

test('quotes.js trae 99 citas con los campos mínimos', () => {
  assert.equal(QUOTES.length, 99);
  for (const q of QUOTES) {
    assert.equal(typeof q.text, 'string');
    assert.ok(q.text.length > 20);
    assert.ok(Number.isFinite(q.score));
    assert.ok(['hawkish', 'dovish', 'neutral'].includes(q.label));
    assert.match(q.date, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test('la magnitud ignora el signo: dovish y hawkish del mismo |score| valen igual', () => {
  assert.equal(getQuoteScoreMagnitude({ score: 0.8 }), getQuoteScoreMagnitude({ score: -0.8 }));
  assert.equal(getQuoteScoreMagnitude({ score: -0.85 }), 0.85);
  assert.equal(getQuoteScoreMagnitude({ score: 0 }), 0);
  assert.equal(getQuoteScoreMagnitude({ score: null }), 0.7, 'sin score cae al valor por defecto');
  assert.equal(getQuoteScoreMagnitude({ score: -2 }), 1, 'se acota a [0,1]');
});

test('las 33 dovish NO colapsan en la misma posición del eje', () => {
  const dovish = QUOTES.filter((q) => q.label === 'dovish');
  assert.equal(dovish.length, 33);
  const ys = dovish.map((q) => getQuoteAxisSentiment(q));
  assert.equal(new Set(ys.map((y) => y.toFixed(4))).size, dovish.length, 'cada cita dovish tiene una altura propia');
  assert.ok(Math.min(...ys) < -0.55, 'las más dovish deben bajar de −0,55');
  /* El eje de la muestra va de 0,30 a 0,70 en magnitud: con score −0,67 la
     dovish más suave queda en −0,57, no en −0,60 (el tope superior de
     magnitud del corpus es 0,9628, no 1). */
  assert.ok(Math.max(...ys) > -0.58, 'y las menos dovish quedarse cerca de −0,57');
  assert.ok(
    ys.every((y) => y < 0),
    'ninguna dovish cruza el cero'
  );
});

test('hawkish y dovish usan la misma escala de magnitud, con signo opuesto', () => {
  const hawkish = QUOTES.filter((q) => q.label === 'hawkish');
  const uniqueH = new Set(hawkish.map((q) => getQuoteAxisSentiment(q).toFixed(4))).size;
  assert.equal(uniqueH, hawkish.length, 'las 33 hawkish también se reparten');
  for (const score of [0.7, 0.85, 0.96]) {
    const base = { score, date: '2007-09-13', text: 'fragmento' };
    const h = getQuoteAxisSentiment({ ...base, label: 'hawkish' });
    const d = getQuoteAxisSentiment({ ...base, label: 'dovish' });
    assert.ok(Math.abs(h + d) < 1e-12, `mismo |score| = ${score}: ${h} vs ${d}`);
    assert.ok(h > 0 && d < 0);
  }
});

test('las neutrales se quedan en la banda central y son estables', () => {
  const neutral = QUOTES.filter((q) => q.label === 'neutral');
  for (const q of neutral) {
    const y = getQuoteAxisSentiment(q);
    assert.ok(Math.abs(y) <= 0.09, `neutral fuera de la banda: ${y}`);
    assert.equal(getQuoteAxisSentiment(q), y, 'el jitter se siembra con la cita, no con Math.random()');
  }
});

test('cada cita trae id, meeting_id y source trazables al corpus', () => {
  for (const q of QUOTES) {
    assert.match(q.id, /^RPM-\d{4}-\d{2}-\d{2}:\d+:\d+$/, `id inválido: ${q.id}`);
    assert.ok(q.id.startsWith(q.meeting_id), 'id debe empezar por meeting_id');
    assert.match(q.meeting_id, /^RPM-\d{4}-\d{2}-\d{2}$/);
    assert.ok(q.source.includes(q.meeting_id));
  }
});
