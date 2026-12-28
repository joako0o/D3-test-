/* quote-focus.browser.mjs — regresión real del retorno de foco en las citas.
 *
 * Usa el Chromium de @sparticuz/chromium mediante scripts/lib/chromium.mjs.
 * Levanta su propio servidor estático, sin depender de un servidor ya activo.
 * Ejecución: `npm run test:browser`.
 *
 * El caso fija un defecto real: al cerrar con Escape o el botón ✕, el focus
 * y el focusout programados por el navegador eran interpretados como un peek
 * nuevo. Eso volvía a abrir la cita y, con closeQuotePanel en la cadena,
 * producía recursión hasta RangeError: Maximum call stack size exceeded.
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

async function panelState(page) {
  return page.evaluate(() => {
    const panel = document.getElementById('quotePanel');
    const active = document.activeElement;
    return {
      hidden: panel.hidden,
      visible: panel.classList.contains('visible'),
      ariaHidden: panel.getAttribute('aria-hidden'),
      activeId: active?.id || active?.tagName,
      activeQuote: active?.dataset?.quoteIndex || null,
    };
  });
}

test(
  'las citas no reentran al devolver el foco: Enter, Escape, ✕ y previews posteriores',
  {
    timeout: 120000,
  },
  async () => {
    const { server, origin } = await serveSite();
    let browser;
    try {
      const launched = await launchChromium({ width: 1440, height: 900, headless: 'shell' });
      browser = launched.browser;
      const page = launched.page;
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.stack || String(error)));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });

      const response = await page.goto(`${origin}/index.html`, { waitUntil: 'domcontentloaded', timeout: 90000 });
      assert.equal(response?.status(), 200);
      // #load tiene z-index 100: mientras no esté hidden intercepta el puntero
      // y cualquier clic en ✕ se interpretaría como clic en el fondo.
      await page.waitForFunction(
        () => {
          const load = document.getElementById('load');
          return load?.classList.contains('hidden') && getComputedStyle(load).pointerEvents === 'none';
        },
        { timeout: 30000 }
      );
      await page.waitForFunction(() => document.querySelector('#roomVoiceNavList button'), { timeout: 30000 });
      // La lista se crea al cargar, pero solo se habilita al entrar en La Sala.
      await page.evaluate(() => document.getElementById('stageRoom')?.scrollIntoView({ block: 'start' }));
      await page.waitForFunction(
        () => {
          const nav = document.getElementById('roomVoiceNav');
          return nav && !nav.hidden && document.querySelector('#roomVoiceNavList button');
        },
        { timeout: 30000 }
      );

      const firstQuote = await page.evaluate(() => {
        const button = document.querySelector('#roomVoiceNavList button');
        button.focus();
        return button.dataset.quoteIndex;
      });
      assert.ok(firstQuote, 'la lista de voces debe tener botones con quoteIndex');
      await sleep(100);
      await page.keyboard.press('Enter');
      await sleep(300);

      const opened = await panelState(page);
      assert.equal(opened.visible, true, 'Enter debe abrir la cita');
      assert.equal(opened.ariaHidden, 'false');
      assert.equal(opened.activeId, 'quotePanelClose', 'al abrir, el foco debe ir al botón de cierre');

      await page.keyboard.press('Escape');
      await sleep(700);
      const escaped = await panelState(page);
      assert.equal(escaped.hidden, true, 'Escape debe ocultar la cita');
      assert.equal(escaped.visible, false);
      assert.equal(escaped.ariaHidden, 'true');
      assert.equal(escaped.activeQuote, firstQuote, 'Escape debe devolver el foco al botón que abrió la cita');

      await page.keyboard.press('Enter');
      await sleep(300);
      assert.equal((await panelState(page)).visible, true, 'la cita debe poder reabrirse después de Escape');
      await page.waitForFunction(
        () => {
          const close = document.getElementById('quotePanelClose');
          const rect = close.getBoundingClientRect();
          return document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2) === close;
        },
        { timeout: 5000 }
      );

      await page.click('#quotePanelClose');
      await sleep(700);
      const clicked = await panelState(page);
      assert.equal(clicked.hidden, true, 'el clic de ✕ debe ocultar la cita');
      assert.equal(clicked.visible, false);
      assert.equal(clicked.ariaHidden, 'true');
      assert.equal(clicked.activeQuote, firstQuote, 'el clic de ✕ debe devolver el foco al botón');

      // Comprobar que el bloqueo es solo transitorio: el focus normal sigue abriendo previews.
      const nextQuote = await page.evaluate(() => {
        const button = document.querySelectorAll('#roomVoiceNavList button')[1];
        if (!button) return null;
        button.focus();
        return button.dataset.quoteIndex;
      });
      assert.ok(nextQuote, 'debe existir una segunda cita para comprobar el preview posterior');
      await sleep(300);
      const peeked = await panelState(page);
      assert.equal(peeked.visible, true, 'el focus posterior debe seguir abriendo previews');
      assert.equal(peeked.activeQuote, nextQuote);

      assert.deepEqual(errors, [], 'no debe haber errores de página ni de consola durante el flujo');
    } finally {
      if (browser) await browser.close();
      await new Promise((resolve) => server.close(resolve));
    }
  }
);
