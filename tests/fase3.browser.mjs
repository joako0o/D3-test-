/* fase3.browser.mjs — regresión real de la sección de validación (Fase 3).
 *
 * Sigue el patrón de quote-focus.browser.mjs: Chromium de @sparticuz/chromium
 * vía scripts/lib/chromium.mjs y servidor estático propio en puerto efímero.
 * Ejecución: `npm run test:browser`.
 *
 * Cubre lo que los tests unitarios no ven:
 *   · el payload núcleo carga al acercarse y pinta los 6 bloques;
 *   · el payload de citas NO se pide hasta acercarse al explorador (es el
 *     contrato del split núcleo/citas) y entonces pobla las citas;
 *   · el bloque 01 es un canvas de partículas estilo Hamilton (ADR 0031):
 *     chips operables por teclado y cursor que identifica un conjunto y
 *     abre su reunión en el explorador;
 *   · si el payload núcleo se bloquea, queda el resumen estático del HTML;
 *   · si D3 se bloquea, citas/heatmap/explorador se pintan igual (sin gráficos);
 *   · sin JavaScript, el resumen estático es legible.
 * Los console.warn de degradación son esperados en los casos de bloqueo; lo
 * que no se tolera es un error de página o un console.error.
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

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function trackErrors(page, { ignoreResourceErrors = false } = {}) {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.stack || String(error)));
  page.on('console', (message) => {
    /* En los casos de bloqueo, el navegador registra el recurso abortado
       como console.error («Failed to load resource»): es el disparador
       esperado, no un defecto — el código degrada con warn y sigue. */
    if (ignoreResourceErrors && message.text().includes('Failed to load resource')) return;
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  return errors;
}

async function gotoValidation(page, origin) {
  const response = await page.goto(`${origin}/index.html`, { waitUntil: 'domcontentloaded', timeout: 90000 });
  assert.equal(response?.status(), 200);
  await page.waitForFunction(
    () => {
      const load = document.getElementById('load');
      return load?.classList.contains('hidden') && getComputedStyle(load).pointerEvents === 'none';
    },
    { timeout: 30000 }
  );
  await page.evaluate(() => document.getElementById('stageValidation')?.scrollIntoView({ block: 'start' }));
}

test('Fase 3 pinta los 6 bloques, difiere las citas y opera por teclado', { timeout: 180000 }, async () => {
  const { server, origin } = await serveSite();
  let browser;
  try {
    const launched = await launchChromium({ width: 1440, height: 900, headless: 'shell' });
    browser = launched.browser;
    const page = launched.page;
    const errors = trackErrors(page);
    await gotoValidation(page, origin);

    /* Núcleo cargado: fallback fuera, gráficos y bloques no-D3 pintados. */
    await page.waitForFunction(() => document.querySelector('#tpmChart canvas.dispersion-canvas'), {
      timeout: 30000,
    });
    await page.waitForFunction(() => !document.getElementById('validationFallback'), { timeout: 10000 });
    const estado = await page.evaluate(() => ({
      /* Bloque 01 en partículas (ADR 0031): canvas oculto a AT, chips de
         formación y alternativa textual en el contenedor. */
      tpmCanvas: !!document.querySelector('#tpmChart canvas.dispersion-canvas'),
      tpmCanvasAria: document.querySelector('#tpmChart canvas.dispersion-canvas')?.getAttribute('aria-hidden') || '',
      tpmChips: [...document.querySelectorAll('#tpmChart .dispersion-chip')].map((b) => b.textContent),
      tpmAria: document.getElementById('tpmChart')?.getAttribute('aria-label') || '',
      tpmCaptionMotor: document.querySelector('#tpmChart .dispersion-caption')?.textContent || '',
      anclas: [...document.querySelectorAll('#anchorQuotes .anchor-card')].map((c) => c.textContent),
      heatRows: document.querySelectorAll('#heatmapGrid tbody tr').length,
      dispersionCanvas: !!document.querySelector('#dispersionChart canvas.dispersion-canvas'),
      dispersionCanvasAria:
        document.querySelector('#dispersionChart canvas.dispersion-canvas')?.getAttribute('aria-hidden') || '',
      dispersionNote: document.getElementById('dispersionNote')?.textContent || '',
      dispersionChips: document.querySelectorAll('#dispersionChart .dispersion-chip').length,
      leyendaPrevalencia: document.querySelector('#prevalenceBanner .prevalence-legend')?.textContent || '',
      chips: document.querySelector('#prevalenceBanner .prevalence-chips')?.textContent || '',
      opciones: document.querySelectorAll('#meetingSelect option').length,
      caption: document.getElementById('tpmCaption')?.textContent || '',
      citasPayload: typeof window.FASE3_CITAS,
    }));
    assert.equal(estado.tpmCanvas, true);
    assert.equal(estado.tpmCanvasAria, 'true');
    assert.deepEqual(
      estado.tpmChips.map((t) => t.trim()),
      ['El fondo', 'En el tiempo', 'Por decisión', 'Tono × TPM', 'Reproducir el recorrido']
    );
    assert.match(estado.tpmAria, /Gráfico de tono contra TPM formado por intervenciones/);
    assert.ok(estado.tpmCaptionMotor.length > 20, 'leyenda de la formación visible');
    assert.equal(estado.anclas.length, 3);
    assert.ok(
      estado.anclas.some((t) => t.includes('mantener la TPM')),
      'ancla neutral debe hablar de mantener la TPM'
    );
    assert.equal(estado.heatRows, 6);
    /* Bloque 04 (ADR 0030): nube de partículas con canvas oculto a AT y nota textual. */
    assert.equal(estado.dispersionCanvas, true);
    assert.equal(estado.dispersionCanvasAria, 'true');
    assert.match(estado.dispersionNote, /Cada punto es una intervención/);
    assert.equal(estado.dispersionChips, 6, 'cinco formaciones + reproducir el recorrido');
    assert.match(estado.dispersionNote, /Muestra determinista: 1 de cada 3/);
    assert.match(estado.leyendaPrevalencia, /gold enriquecido/);
    assert.match(estado.leyendaPrevalencia, /prevalencia natural/);
    assert.match(estado.chips, /no recalculada en esta entrega/);
    assert.equal(estado.opciones, 132);
    assert.match(estado.caption, /131 de 132 reuniones/);
    assert.match(estado.caption, /2009/);
    assert.match(estado.caption, /2015/);
    /* El split: con los gráficos ya pintados, las citas todavía no se piden. */
    assert.equal(estado.citasPayload, 'undefined');

    /* Al acercarse al explorador llegan las citas y la ficha tiene rótulo de lectura. */
    await page.evaluate(() => document.getElementById('meetingExplorer')?.scrollIntoView({ block: 'center' }));
    await page.waitForFunction(
      () =>
        typeof window.FASE3_CITAS !== 'undefined' &&
        document.querySelectorAll('#meetingQuotes .meeting-quote').length >= 1,
      { timeout: 20000 }
    );
    const ficha = await page.evaluate(() => ({
      summary: document.getElementById('meetingSummary')?.textContent || '',
      quotes: document.querySelectorAll('#meetingQuotes .meeting-quote').length,
      flag: document.getElementById('meetingFlag')?.textContent || '',
    }));
    assert.match(ficha.summary, /una lectura|más hawkish|más dovish/);
    assert.ok(ficha.quotes >= 1);
    assert.match(ficha.flag, /incertidumbre|firme/);

    /* El selector cambia la reunión y repuebla las citas. */
    await page.evaluate(() => {
      const select = document.getElementById('meetingSelect');
      select.value = 'RPM-2015-12-17';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await page.waitForFunction(
      () =>
        document.getElementById('meetingSelect')?.value === 'RPM-2015-12-17' &&
        (document.getElementById('meetingSummary')?.textContent || '').includes('diciembre'),
      { timeout: 10000 }
    );

    /* Teclado: el chip «Tono × TPM» es un botón real; Enter lo activa. */
    await page.evaluate(() => {
      document.querySelector('#stageValidation')?.scrollIntoView({ block: 'start' });
      document.querySelectorAll('#tpmChart .dispersion-chip')[3]?.focus();
    });
    await page.keyboard.press('Enter');
    await page.waitForFunction(
      () => document.querySelectorAll('#tpmChart .dispersion-chip')[3]?.getAttribute('aria-pressed') === 'true',
      { timeout: 10000 }
    );
    const capTono = await page.evaluate(
      () => document.querySelector('#tpmChart .dispersion-caption')?.textContent || ''
    );
    assert.match(capTono, /Tono × TPM: cada intervención queda sobre el acuerdo/);

    /* Cursor: al asentarse la formación, barrer el canvas identifica un
       conjunto y su tarjeta abre esa reunión en el explorador. */
    const caja = await page.evaluate(() => {
      const r = document.querySelector('#tpmChart canvas.dispersion-canvas')?.getBoundingClientRect();
      return r ? { x: r.x, y: r.y, w: r.width, h: r.height } : null;
    });
    assert.ok(caja, 'canvas del bloque 01 presente');
    const antesDelPick = await page.evaluate(() => document.getElementById('meetingSelect')?.value || '');
    let textoTarjeta = '';
    let encontrada = false;
    const limite = Date.now() + 60000;
    /* Dos pasadas: la primera puede barrer mientras la física aún asienta. */
    while (!encontrada && Date.now() < limite) {
      for (let gy = caja.y + 34; gy < caja.y + caja.h - 24 && !encontrada && Date.now() < limite; gy += 24) {
        for (let gx = caja.x + 64; gx < caja.x + caja.w - 24 && Date.now() < limite; gx += 26) {
          await page.mouse.move(gx, gy);
          await sleep(60);
          textoTarjeta = await page.evaluate(() => {
            const t = document.querySelector('#tpmChart .dispersion-card');
            return t && !t.hidden ? t.textContent : '';
          });
          if (textoTarjeta) {
            encontrada = true;
            break;
          }
        }
      }
    }
    assert.ok(textoTarjeta, 'el cursor identifica un conjunto del gráfico');
    assert.match(textoTarjeta, /Ver esta reunión en el explorador/);
    await page.click('#tpmChart .dispersion-card .dispersion-card-btn');
    await page.waitForFunction(
      (prev) => {
        const v = document.getElementById('meetingSelect')?.value || '';
        return v.startsWith('RPM-') && v !== prev;
      },
      antesDelPick,
      { timeout: 10000 }
    );

    assert.deepEqual(errors, []);
  } finally {
    await browser?.close();
    server.close();
  }
});

test('Fase 3 sin payload núcleo: queda el resumen estático y ningún error de página', { timeout: 180000 }, async () => {
  const { server, origin } = await serveSite();
  let browser;
  try {
    const launched = await launchChromium({ width: 1440, height: 900, headless: 'shell' });
    browser = launched.browser;
    const page = launched.page;
    const errors = trackErrors(page, { ignoreResourceErrors: true });
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      if (req.url().includes('fase3.min.js')) req.abort();
      else req.continue();
    });
    await gotoValidation(page, origin);
    await sleep(2500);
    const texto = await page.evaluate(() => document.getElementById('validationFallback')?.textContent || '');
    assert.match(texto, /correlaciona 0,484/);
    assert.deepEqual(errors, []);
  } finally {
    await browser?.close();
    server.close();
  }
});

test(
  'Fase 3 sin D3: heatmap, anclas, explorador y partículas se pintan; el TPM avisa',
  { timeout: 180000 },
  async () => {
    const { server, origin } = await serveSite();
    let browser;
    try {
      const launched = await launchChromium({ width: 1440, height: 900, headless: 'shell' });
      browser = launched.browser;
      const page = launched.page;
      const errors = trackErrors(page, { ignoreResourceErrors: true });
      await page.setRequestInterception(true);
      page.on('request', (req) => {
        if (req.url().includes('vendor/d3.min.js')) req.abort();
        else req.continue();
      });
      await gotoValidation(page, origin);
      await page.waitForFunction(() => document.querySelectorAll('#heatmapGrid tbody tr').length === 6, {
        timeout: 30000,
      });
      await page.evaluate(() => document.getElementById('meetingExplorer')?.scrollIntoView({ block: 'center' }));
      await page.waitForFunction(() => document.querySelectorAll('#meetingQuotes .meeting-quote').length >= 1, {
        timeout: 20000,
      });
      const estado = await page.evaluate(() => ({
        anclas: document.querySelectorAll('#anchorQuotes .anchor-card').length,
        tpm: document.getElementById('tpmChart')?.textContent || '',
        dispersionCanvas: !!document.querySelector('#dispersionChart canvas.dispersion-canvas'),
      }));
      assert.equal(estado.anclas, 3);
      assert.match(estado.tpm, /no se pudo cargar D3/);
      /* Sin D3 el bloque 04 igual dibuja: su motor es canvas vanilla, sin d3. */
      assert.equal(estado.dispersionCanvas, true);
      assert.deepEqual(errors, []);
    } finally {
      await browser?.close();
      server.close();
    }
  }
);

test('Fase 3 sin JavaScript: el resumen estático se lee igual', { timeout: 120000 }, async () => {
  const { server, origin } = await serveSite();
  let browser;
  try {
    const launched = await launchChromium({ width: 1440, height: 900, headless: 'shell' });
    browser = launched.browser;
    const page = await browser.newPage();
    await page.setJavaScriptEnabled(false);
    await page.goto(`${origin}/index.html`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    const texto = await page.evaluate(() => document.getElementById('validationFallback')?.textContent || '');
    assert.match(texto, /0,484/);
    assert.match(texto, /0,696/);
  } finally {
    await browser?.close();
    server.close();
  }
});
