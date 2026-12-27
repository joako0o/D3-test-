import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { initVoiceExplorer } from '../js/sections/voice-explorer.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const loadCorpus = () => {
  const source = read('js/data/corpus.js');
  const match = source.match(/window\.CORPUS\s*=\s*(\{[\s\S]*\});?\s*$/);
  assert.ok(match);
  return JSON.parse(match[1]);
};

function createExplorer() {
  const markup = `<!doctype html><html><body>
    <div id="voiceRail" role="list"></div><p id="voiceDirectoryMeta"></p>
    <div id="voiceDetailEmpty"></div><div id="voiceDetailContent" hidden>
      <h2 id="voiceDetailName"></h2><p id="voiceDetailMeta"></p><p id="voiceDetailSummary"></p>
      <blockquote id="voiceDetailQuote"></blockquote><cite id="voiceDetailCitation"></cite>
      <button id="voiceDetailOpen"></button><p id="voiceDetailCorpus"></p>
      <a id="voiceDetailSource"></a>
    </div>
    <button id="voiceProfileOpen"></button>
    <div id="voiceProfilePanel" class="voice-profile-panel" role="dialog" aria-modal="true" aria-labelledby="voiceProfileTitle" aria-describedby="voiceProfileInstructions" hidden>
      <div data-voice-profile-close></div><section class="voice-profile-dialog">
        <p id="voiceProfileInstructions"></p><button id="voiceProfileClose"></button>
        <h2 id="voiceProfileTitle"></h2><p id="voiceProfileSubtitle"></p>
        <svg id="voiceRadar" aria-labelledby="voiceRadarTitle voiceRadarDesc"><title id="voiceRadarTitle"></title><desc id="voiceRadarDesc"></desc></svg>
        <div id="voiceTopicList"></div><blockquote id="voiceProfileEvidenceQuote"></blockquote>
        <cite id="voiceProfileEvidenceCitation"></cite><a id="voiceProfileSource" hidden></a>
        <button id="voiceProfileExploreAct"></button>
      </section>
    </div>
  </body></html>`;
  const dom = new JSDOM(markup, { url: 'https://example.test/' });
  const { window } = dom;
  window.CORPUS = loadCorpus();
  window.gsap = { fromTo() { return { then() {} }; } };
  const previous = {};
  for (const key of ['window', 'document', 'Element', 'CustomEvent', 'requestAnimationFrame', 'gsap']) {
    previous[key] = globalThis[key];
  }
  Object.assign(globalThis, {
    window,
    document: window.document,
    Element: window.Element,
    CustomEvent: window.CustomEvent,
    requestAnimationFrame: (callback) => callback(),
    gsap: window.gsap,
  });
  const quotes = JSON.parse(read('js/data/quotes.js').match(/window\.QUOTES\s*=\s*(\[[\s\S]*\]);?\s*$/)[1]);
  initVoiceExplorer({ quotes, openQuote() {}, closeQuotePanel() {} });
  return { ...dom, window, previous };
}

function restoreGlobals(previous) {
  for (const [key, value] of Object.entries(previous)) {
    if (value === undefined) delete globalThis[key];
    else globalThis[key] = value;
  }
}

test('profile dialog exposes a seven-axis NMF radar, descriptive sample, and traced quote', () => {
  const { window, previous } = createExplorer();
  try {
    const { document } = window;
    const card = [...document.querySelectorAll('.voice-card')].find((button) => button.textContent.includes('Enrique Marshall Rivera'));
    assert.ok(card, 'council member with curated quotes appears in the directory');
    assert.equal(document.getElementById('voiceDetailName').textContent, 'Enrique Marshall Rivera', 'the default council profile is selected');
    document.getElementById('voiceProfileOpen').click();
    const panel = document.getElementById('voiceProfilePanel');
    assert.equal(panel.hidden, false);
    assert.equal(panel.getAttribute('aria-hidden'), 'false');
    assert.equal(document.activeElement.id, 'voiceProfileClose');
    assert.equal(document.getElementById('voiceProfileTitle').textContent, 'Enrique Marshall Rivera');
    assert.equal(document.querySelectorAll('.voice-topic-row').length, 7);
    assert.ok(document.getElementById('voiceRadarDesc').textContent.includes('no califica'));
    assert.ok(document.getElementById('voiceProfileSubtitle').textContent.includes('muestra curada visible'));
    assert.match(document.getElementById('voiceProfileSource').href, /^https:\/\/www\.bcentral\.cl\//);
    assert.equal(document.getElementById('voiceProfileExploreAct').hidden, false);
  } finally {
    restoreGlobals(previous);
    window.close();
  }
});

test('profile dialog disclaims a council sample below the 100-intervention comparison threshold', () => {
  const { window, previous } = createExplorer();
  try {
    const { document } = window;
    const card = [...document.querySelectorAll('.voice-card')].find((button) => button.textContent.includes('María Elena Ovalle Molina'));
    assert.ok(card, 'small-sample council member still appears in the directory');
    card.click();
    document.getElementById('voiceProfileOpen').click();
    assert.ok(document.getElementById('voiceProfileSubtitle').textContent.includes('bajo el mínimo de 100'), 'small sample must be labelled descriptive only');
  } finally {
    restoreGlobals(previous);
    window.close();
  }
});

test('profile dialog traps Tab, closes with Escape, and restores focus', async () => {
  const { window, previous } = createExplorer();
  try {
    const { document, KeyboardEvent } = window;
    const opener = document.getElementById('voiceProfileOpen');
    opener.focus();
    opener.click();
    const panel = document.getElementById('voiceProfilePanel');
    const last = document.getElementById('voiceProfileExploreAct');
    last.focus();
    const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    window.dispatchEvent(tab);
    assert.equal(tab.defaultPrevented, true);
    assert.equal(document.activeElement.id, 'voiceProfileClose');
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    assert.equal(panel.getAttribute('aria-hidden'), 'true');
    await new Promise((resolve) => window.setTimeout(resolve, 360));
    assert.equal(panel.hidden, true);
    assert.equal(document.activeElement.id, opener.id);
  } finally {
    restoreGlobals(previous);
    window.close();
  }
});

test('profile action carries the exact meeting and quote identifiers to the act browser', async () => {
  const { window, previous } = createExplorer();
  try {
    const { document } = window;
    document.getElementById('voiceProfileOpen').click();
    const button = document.getElementById('voiceProfileExploreAct');
    const expected = { date: button.dataset.date, participant: button.dataset.participant, quoteId: button.dataset.quoteId };
    let received = null;
    window.addEventListener('open-act-date', (event) => { received = event.detail; }, { once: true });
    button.click();
    await new Promise((resolve) => window.setTimeout(resolve, 360));
    assert.deepEqual(JSON.parse(JSON.stringify(received)), expected);
    assert.ok(received.date && received.quoteId);
    assert.deepEqual(JSON.parse(JSON.stringify(window.__pendingVoiceEvidence)), expected);
  } finally {
    restoreGlobals(previous);
    window.close();
  }
});