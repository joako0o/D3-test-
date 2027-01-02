/* i18n.browser.mjs — el toggle ES/EN en el navegador real (ADR 0016).
 *
 * Sigue el patrón de fase3.browser.mjs: Chromium de @sparticuz/chromium vía
 * scripts/lib/chromium.mjs y servidor estático propio en puerto efímero.
 * Ejecución: `npm run test:browser`.
 *
 * Cubre lo que el test unitario no ve:
 *   · con ?lang=en la página se sirve traducida (lang, <title>, hero, la
 *     cortina de carga) y el toggle ofrece volver a ES;
 *   · Validación pinta sus textos dinámicos en inglés (anotaciones,
 *     encabezados, ficha de reunión) con separador decimal de punto;
 *   · las citas literales NO se traducen: el fragmento del método y el
 *     texto de las actas siguen en español en ambos idiomas;
 *   · pulsar el toggle guarda la elección, recarga en español y a partir
 *     de ahí el idioma recordado manda aunque la URL no traiga ?lang=.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChromium } from '../scripts/lib/chromium.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.woff2': 'font/woff2',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.wasm': 'application/wasm',
};

function serveSite() {
  const server = http.createServer((req, res) => {
    let rel;
    try {
      rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/^\/+/, '') || 'index.html';
    } catch {
      res.writeHead(400).end('bad request');
      return;
    }
    const file = path.resolve(ROOT, rel);
    if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end('not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, origin: `http://127.0.0.1:${server.address().port}` });
    });
  });
}

function trackErrors(page) {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.stack || String(error)));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  return errors;
}

const waitLoaderHidden = (page) =>
  page.waitForFunction(
    () => {
      const load = document.getElementById('load');
      return load?.classList.contains('hidden') && getComputedStyle(load).pointerEvents === 'none';
    },
    { timeout: 120000 }
  );

test('?lang=en traduce la página y el toggle vuelve a español (recargando)', { timeout: 300000 }, async () => {
  const { server, origin } = await serveSite();
  let browser;
  try {
    const launched = await launchChromium({ width: 1350, height: 900, headless: 'shell' });
    browser = launched.browser;
    const page = launched.page;
    const errors = trackErrors(page);

    const response = await page.goto(`${origin}/index.html?lang=en`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    assert.equal(response?.status(), 200);
    await page.waitForSelector('#langToggle', { timeout: 60000 });
    await waitLoaderHidden(page);

    const en = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      title: document.title,
      h1: document.querySelector('.hero-title h1')?.textContent.replace(/\s+/g, ' ').trim(),
      loadTitle: document.querySelector('.load-title')?.textContent,
      toggle: document.getElementById('langToggle')?.textContent,
      toggleAria: document.getElementById('langToggle')?.getAttribute('aria-label'),
      dict: typeof window.__I18N_EN,
      demoQuote: document.querySelector('.demo-text')?.textContent || '',
      demoNote: document.querySelector('.demo-quote-note')?.textContent || '',
    }));
    assert.equal(en.lang, 'en');
    assert.match(en.title, /^In the room where monetary policy happens/);
    assert.match(en.h1, /eleven years of deliberation/);
    assert.equal(en.loadTitle, 'Opening the archive');
    assert.equal(en.toggle, 'ES', 'en inglés el toggle ofrece el español');
    assert.match(en.toggleAria, /español/);
    assert.equal(en.dict, 'object', 'el diccionario inglés se descargó en modo EN');
    /* La cita es evidencia: literal en español, también en modo inglés. */
    assert.match(en.demoQuote, /las holguras se han estrechado/);
    assert.match(en.demoNote, /view minutes at bcentral\.cl/);

    /* Validación dinámica en inglés: gráficos, heatmap y ficha de reunión. */
    await page.evaluate(() => document.getElementById('stageValidation')?.scrollIntoView({ block: 'start' }));
    await page.waitForFunction(() => document.querySelectorAll('#meetingSelect option').length === 132, {
      timeout: 60000,
    });
    const val = await page.evaluate(() => ({
      anotaciones: [...document.querySelectorAll('#tpmChart .chart-annotation')].map((n) => n.textContent),
      heatHead: document.querySelector('#heatmapGrid thead th')?.textContent,
      heatCaption: document.getElementById('heatmapCaption')?.textContent || '',
      opcion0: document.querySelector('#meetingSelect option')?.textContent || '',
      summary: document.getElementById('meetingSummary')?.textContent || '',
      chips: document.querySelector('#prevalenceBanner .prevalence-chips')?.textContent || '',
    }));
    assert.ok(
      val.anotaciones.some((t) => t.includes('dovish turn')),
      val.anotaciones.join(' | ')
    );
    assert.equal(val.heatHead, 'Thematic axis');
    assert.match(val.heatCaption, /Only inflation is directional: hawkish 20\.4%/);
    assert.match(val.opcion0, /policy rate/);
    assert.match(val.summary, /February 12, 2009/);
    assert.match(val.summary, /Agreed policy rate: Cut 250 bp/);
    assert.match(val.chips, /gold standard is an enriched sample/);

    /* El toggle guarda la elección y recarga: la URL trae ?lang=es y el
       idioma recordado ya no necesita que nadie lo pida. */
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 60000 }),
      page.click('#langToggle'),
    ]);
    await page.waitForFunction(
      () =>
        document.documentElement.lang === 'es' &&
        document.querySelector('.hero-title h1')?.textContent.includes('En la sala'),
      { timeout: 90000 }
    );
    const back = await page.evaluate(() => ({
      search: location.search,
      stored: localStorage.getItem('rpm-lang'),
      toggle: document.getElementById('langToggle')?.textContent,
      dict: typeof window.__I18N_EN,
      h1: document.querySelector('.hero-title h1')?.textContent.replace(/\s+/g, ' ').trim(),
    }));
    assert.match(back.search, /lang=es/);
    assert.equal(back.stored, 'es');
    assert.equal(back.toggle, 'EN', 'en español el toggle ofrece el inglés');
    assert.match(back.h1, /^En la sala donde ocurre la política monetaria:/);
    /* En español el diccionario ni siquiera se descargó (presupuesto). */
    assert.equal(back.dict, 'undefined');

    assert.deepEqual(errors, []);
  } finally {
    await browser?.close();
    server.close();
  }
});
