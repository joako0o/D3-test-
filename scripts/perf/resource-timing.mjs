/* Cuándo se pide cada recurso, medido desde la navegación. Sirve para dos
   cosas que Lighthouse no da ordenadas: si un archivo entra antes o después de
   la primera pinta, y si entra antes o después de que se levante la cortina.
   Uso: node scripts/perf/resource-timing.mjs [--json=salida.json] */
import fs from 'node:fs';
import { launchChromium, openSite, sleep } from '../lib/chromium.mjs';

const argJson = process.argv.find((a) => a.startsWith('--json='));
const OUT = argJson ? argJson.slice('--json='.length) : null;

const { browser, page, errors } = await launchChromium({ width: 1440, height: 900 });
/* experience:ready lo dispara la app cuando termina su arranque diferido; la
   marca sirve de referencia para saber qué se pidió antes y qué después. */
await page.evaluateOnNewDocument(() => {
  window.__marks = { ready: null, errors: [] };
  window.addEventListener('experience:ready', () => {
    if (window.__marks.ready === null) window.__marks.ready = performance.now();
  });
  window.addEventListener('error', (e) => window.__marks.errors.push(String(e.message)));
});
await openSite(page, 'http://127.0.0.1:8000', { settleMs: 12000 });
/* Un scroll hasta La Reunión: lo que se pide al acercarse al vano (GLB de
   figuras, por ejemplo) también interesa. */
await page.evaluate(() => {
  const el = document.getElementById('stageRoom');
  if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
});
await sleep(3000);

const data = await page.evaluate(() => {
  const r = (v) => (typeof v === 'number' ? Number(v.toFixed(1)) : v);
  const paints = performance.getEntriesByType('paint').map((p) => [p.name, r(p.startTime)]);
  const lcp = performance.getEntriesByType('largest-contentful-paint').pop();
  const res = performance.getEntriesByType('resource').map((e) => ({
    url: e.name.replace(location.origin, ''),
    start: r(e.startTime),
    end: r(e.responseEnd || e.startTime + e.duration),
    /* transferSize puede venir 0 si el servidor no manda Content-Length o
       si el recurso sale de caché: se cae a encodedBodySize. */
    kb: Number(((e.transferSize || e.encodedBodySize || e.decodedBodySize || 0) / 1024).toFixed(1)),
    type: e.initiatorType,
  }));
  return {
    paints,
    lcp: lcp ? r(lcp.startTime) : null,
    ready: r(window.__marks.ready),
    errors: window.__marks.errors,
    res,
  };
});

const biggest = [...data.res.slice()].sort((a, b) => b.kb - a.kb).slice(0, 12);
console.log('FCP/LCP:', JSON.stringify(data.paints), '· LCP', data.lcp, 'ms · experience:ready', data.ready, 'ms');
console.log('recursos:', data.res.length, '· bytes totales', Math.round(data.res.reduce((s, r) => s + r.kb, 0)), 'KB');
console.log('\nlos 12 más pesados (ms desde la navegación):');
for (const r of biggest)
  console.log(String(r.start).padStart(8), '→', String(r.end).padStart(8), String(r.kb).padStart(7) + 'KB', r.url);
const late = data.res.filter((r) => r.start > (data.ready ?? 0)).sort((a, b) => a.start - b.start);
console.log(`\npedidos DESPUÉS de experience:ready (${late.length}):`);
for (const r of late.slice(0, 15)) console.log(String(r.start).padStart(8), String(r.kb).padStart(7) + 'KB', r.url);
console.log('\nerrores de página:', data.errors.length ? data.errors : 0, '· errores del arnés:', errors.length);
if (OUT) {
  fs.writeFileSync(OUT, JSON.stringify({ ...data, harnessErrors: errors }, null, 1));
  console.log('guardado en', OUT);
}
await browser.close();
