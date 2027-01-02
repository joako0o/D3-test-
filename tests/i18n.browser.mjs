/* i18n.browser.mjs — el toggle ES/EN en caliente en el navegador real (ADR 0016).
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
 *   · pulsar el toggle cambia el idioma EN EL SITIO: no hay navegación (una
 *     marca en window sobrevive), la URL y localStorage se actualizan, los
 *     bloques dinámicos se re-renderizan sin duplicarse y el scroll queda
 *     en la misma sección; el segundo clic vuelve al inglés igual.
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

test('?lang=en traduce la página y el toggle cambia en caliente, ida y vuelta', { timeout: 300000 }, async () => {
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
    /* El intercambio en caliente exige el módulo completo (pageReady). */
    await page.waitForFunction(() => window.__rpmReady === true, { timeout: 120000 });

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

    /* hreflang: Google debe poder mostrar la versión EN (ADR 0017). */
    const hreflang = await page.evaluate(() =>
      [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => [
        l.getAttribute('hreflang'),
        l.getAttribute('href'),
      ])
    );
    assert.ok(
      hreflang.some(([l]) => l === 'es'),
      JSON.stringify(hreflang)
    );
    assert.ok(
      hreflang.some(([l, h]) => l === 'en' && h.includes('?lang=en')),
      JSON.stringify(hreflang)
    );
    assert.ok(hreflang.some(([l]) => l === 'x-default'));

    /* Barra de herramientas (ADR 0017): el toggle vive dentro, Compartir
       dice «Share» y GitHub está preparado pero inerte (aria-disabled). */
    const toolsEn = await page.evaluate(() => ({
      dentro: document.getElementById('shareTools')?.contains(document.getElementById('langToggle')),
      share: document.querySelector('#shareTools button')?.textContent.trim(),
      shareAria: document.querySelector('#shareTools button')?.getAttribute('aria-label'),
      githubAria: document.querySelector('#shareTools a')?.getAttribute('aria-disabled'),
    }));
    assert.equal(toolsEn.dentro, true, 'el toggle vive dentro de la barra');
    assert.equal(toolsEn.share, 'Share');
    assert.equal(toolsEn.shareAria, 'Share this page');
    assert.equal(toolsEn.githubAria, 'true');

    /* Validación dinámica en inglés: gráficos, heatmap y ficha de reunión. */
    await page.evaluate(() => document.getElementById('stageValidation')?.scrollIntoView({ block: 'start' }));
    await page.waitForFunction(() => document.querySelectorAll('#meetingSelect option').length === 132, {
      timeout: 60000,
    });
    /* Marca de documento: si el toggle recargara, esto se perdería. */
    await page.evaluate(() => {
      window.__noReloadMark = 42;
    });

    const readValidation = () =>
      page.evaluate(() => ({
        /* Bloque 01 en partículas (ADR 0031): sin nodos SVG; el contrato EN
           son los chips y la leyenda estática, ya traducidos. */
        tpmChips: [...document.querySelectorAll('#tpmChart .dispersion-chip')].map((b) => b.textContent.trim()),
        tpmCaption: document.getElementById('tpmCaption')?.textContent || '',
        heatHead: document.querySelector('#heatmapGrid thead th')?.textContent,
        heatCaption: document.getElementById('heatmapCaption')?.textContent || '',
        opcion0: document.querySelector('#meetingSelect option')?.textContent || '',
        summary: document.getElementById('meetingSummary')?.textContent || '',
        chips: document.querySelector('#prevalenceBanner .prevalence-chips')?.textContent || '',
        tablasHeat: document.querySelectorAll('#heatmapGrid table').length,
        chipsN: document.querySelectorAll('#prevalenceBanner .prevalence-chips').length,
        leyendasN: document.querySelectorAll('#prevalenceBanner .prevalence-legend').length,
        anclasN: document.querySelectorAll('#anchorQuotes .anchor-card').length,
        seccionTop: document.getElementById('stageValidation')?.getBoundingClientRect().top ?? null,
      }));

    const valEn = await readValidation();
    assert.deepEqual(valEn.tpmChips, ['The background', 'Over time', 'By decision', 'Tone × TPM', 'Replay the tour']);
    assert.match(valEn.tpmCaption, /2009 dovish crisis/);
    assert.equal(valEn.heatHead, 'Thematic axis');
    assert.match(valEn.heatCaption, /Only inflation is directional: hawkish 20\.4%/);
    assert.match(valEn.opcion0, /policy rate/);
    assert.match(valEn.summary, /February 12, 2009/);
    assert.match(valEn.summary, /Agreed policy rate: Cut 250 bp/);
    assert.match(valEn.chips, /gold standard is an enriched sample/);
    assert.equal(valEn.tablasHeat, 1);
    assert.equal(valEn.chipsN, 1);
    assert.ok(valEn.anclasN > 0, 'hay tarjetas ancla renderizadas');

    /* Idioma de las partes (WCAG 3.1.2): las citas literales en español van
       marcadas lang="es" también en modo EN — demo, tarjetas del cierre y
       blockquotes de Validación. */
    const langParts = await page.evaluate(() => ({
      demo: document.querySelector('.demo-text')?.getAttribute('lang'),
      cierre: document.querySelector('#stageClosing .quote-text')?.getAttribute('lang'),
      ancla: document.querySelector('#anchorQuotes blockquote')?.getAttribute('lang'),
    }));
    assert.equal(langParts.demo, 'es');
    assert.equal(langParts.cierre, 'es');
    assert.equal(langParts.ancla, 'es');

    /* Compartir sin hoja nativa (headless): copia la URL del idioma vigente
       y confirma con la etiqueta transitoria. El portapapeles se sustituye:
       aquí se prueba la lógica del botón, no el sistema operativo. */
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: async () => {} },
        configurable: true,
      });
    });
    await page.click('#shareTools button');
    await page.waitForFunction(
      () => document.querySelector('#shareTools button')?.textContent.includes('Link copied'),
      { timeout: 15000 }
    );

    /* ── Primer clic: EN → ES en el sitio, sin recargar ────────────────── */
    await page.click('#langToggle');
    await page.waitForFunction(
      () =>
        document.documentElement.lang === 'es' &&
        document.getElementById('langToggle')?.textContent === 'EN' &&
        document.querySelector('.hero-title h1')?.textContent.includes('En la sala'),
      { timeout: 60000 }
    );
    const back = await page.evaluate(() => ({
      search: location.search,
      stored: localStorage.getItem('rpm-lang'),
      toggle: document.getElementById('langToggle')?.textContent,
      mark: window.__noReloadMark,
      h1: document.querySelector('.hero-title h1')?.textContent.replace(/\s+/g, ' ').trim(),
      demoQuote: document.querySelector('.demo-text')?.textContent || '',
    }));
    assert.equal(back.mark, 42, 'no hubo navegación: es el mismo documento');
    assert.match(back.search, /lang=es/);
    assert.equal(back.stored, 'es');
    assert.equal(back.toggle, 'EN', 'en español el toggle ofrece el inglés');
    assert.match(back.h1, /^En la sala donde ocurre la política monetaria:/);
    assert.match(back.demoQuote, /las holguras se han estrechado/, 'la cita sigue literal en español');

    /* La barra sigue al idioma: Compartir vuelve a «Compartir» cuando pasa
       el transitorio de copiado, y el aria de GitHub queda en español. */
    await page.waitForFunction(() => document.querySelector('#shareTools button')?.textContent.trim() === 'Compartir', {
      timeout: 15000,
    });
    const githubEs = await page.evaluate(() => document.querySelector('#shareTools a')?.getAttribute('aria-label'));
    assert.match(githubEs || '', /próximamente/);

    const valEs = await readValidation();
    assert.notEqual(valEs.heatHead, 'Thematic axis', 'el heatmap volvió al español');
    assert.match(valEs.heatCaption, /inflación es direccional/i);
    assert.doesNotMatch(valEs.opcion0, /policy rate/);
    assert.match(valEs.summary, /febrero de 2009/);
    assert.doesNotMatch(valEs.summary, /February/);
    assert.match(valEs.chips, /muestra enriquecida/);
    /* Sin duplicados tras re-renderizar: los contenedores se limpian antes. */
    assert.equal(valEs.tablasHeat, 1);
    assert.equal(valEs.chipsN, 1);
    assert.equal(valEs.leyendasN, 1);
    assert.equal(valEs.anclasN, valEn.anclasN, 'las tarjetas ancla no se duplicaron');
    /* El scroll quedó en la misma sección (Validación), no arriba de todo. */
    assert.ok(
      Math.abs((valEs.seccionTop ?? 99999) - (valEn.seccionTop ?? 0)) < 300,
      `stageValidation top EN=${valEn.seccionTop} ES=${valEs.seccionTop}`
    );

    /* ── Segundo clic: ES → EN en el sitio ─────────────────────────────── */
    await page.click('#langToggle');
    await page.waitForFunction(
      () =>
        document.documentElement.lang === 'en' &&
        document.getElementById('langToggle')?.textContent === 'ES' &&
        /February 12, 2009/.test(document.getElementById('meetingSummary')?.textContent || ''),
      { timeout: 60000 }
    );
    const again = await page.evaluate(() => ({
      mark: window.__noReloadMark,
      stored: localStorage.getItem('rpm-lang'),
      search: location.search,
    }));
    assert.equal(again.mark, 42, 'tampoco hubo navegación al volver al inglés');
    assert.equal(again.stored, 'en');
    assert.match(again.search, /lang=en/);

    const valEn2 = await readValidation();
    assert.equal(valEn2.heatHead, 'Thematic axis');
    assert.match(valEn2.summary, /February 12, 2009/);
    assert.match(valEn2.chips, /gold standard is an enriched sample/);
    assert.equal(valEn2.tablasHeat, 1);
    assert.equal(valEn2.chipsN, 1);
    assert.equal(valEn2.anclasN, valEn.anclasN);

    assert.deepEqual(errors, []);
  } finally {
    await browser?.close();
    server.close();
  }
});
