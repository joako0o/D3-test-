/* topics.test.mjs — topicHasTerm busca PALABRAS, no subcadenas.
 *
 * Antes: `normalizedText.includes(term)`. Eso metía «meta» dentro de «metal»,
 * «peso» dentro de «pesado» o «liquidez» dentro de «iliquidez». La regla actual
 * exige frontera de palabra y admite flexión de número/género y el enclítico
 * `se`, pero no prefijos ni compuestos.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPIC_DEFINITIONS, normalizeTopicText, topicHasTerm } from '../js/data/topics.js';

test('normalizeTopicText quita tildes y baja a minúsculas', () => {
  assert.equal(normalizeTopicText('INFLACIÓN'), 'inflacion');
  assert.equal(normalizeTopicText('Petróleo'), 'petroleo');
  assert.equal(normalizeTopicText(null), '');
  assert.equal(normalizeTopicText('política monetaria'), 'politica monetaria');
});

test('no casa subcadenas: «meta» ya no está dentro de «metal»', () => {
  assert.equal(topicHasTerm(normalizeTopicText('el metal y la energía'), 'meta'), false);
  assert.equal(topicHasTerm(normalizeTopicText('un pesado informe'), 'peso'), false);
  assert.equal(topicHasTerm(normalizeTopicText('la iliquidez interbancaria'), 'liquidez'), false);
  assert.equal(topicHasTerm(normalizeTopicText('el desempleo subió'), 'empleo'), false);
});

test('sí casa palabras con flexión de número/género y enclítico', () => {
  assert.equal(topicHasTerm(normalizeTopicText('las holguras de capacidad'), 'holgura'), true);
  assert.equal(topicHasTerm(normalizeTopicText('presiones inflacionarias'), 'inflación'), true);
  assert.equal(topicHasTerm(normalizeTopicText('esta debiese mantenerse baja'), 'mantener'), true);
  assert.equal(topicHasTerm(normalizeTopicText('las tasas de interés'), 'tasa'), true);
  assert.equal(topicHasTerm(normalizeTopicText('la meta de inflación'), 'meta'), true);
});

test('respeta términos de varias palabras y signos alrededor', () => {
  assert.equal(topicHasTerm(normalizeTopicText('la política monetaria se mantiene'), 'política monetaria'), true);
  assert.equal(topicHasTerm(normalizeTopicText('(meta) de inflación'), 'meta'), true);
  assert.equal(topicHasTerm(normalizeTopicText('política monetariax'), 'política monetaria'), false);
});

test('un término vacío nunca casa y la taxonomía tiene ids únicos', () => {
  assert.equal(topicHasTerm('texto cualquiera', ''), false);
  assert.equal(topicHasTerm('', 'meta'), false);
  const ids = TOPIC_DEFINITIONS.map((d) => d.id);
  assert.equal(new Set(ids).size, ids.length);
});
