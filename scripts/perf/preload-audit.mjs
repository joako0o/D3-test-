/* preload-audit.mjs — ¿el navegador reutiliza los <link rel=preload>, o el
 * archivo se baja dos veces?
 *
 * POR QUÉ EXISTE
 *   `index.html` declara cuatro preloads `as=fetch` (los dos GLB y los dos
 *   archivos de Draco). Un preload solo se reutiliza si la petición posterior
 *   coincide en URL, modo, credenciales y si la respuesta se puede guardar. El
 *   servidor de este repo manda `Cache-Control: no-store`, que impide
 *   guardarla: si es así, el preload no ahorra nada y además duplica la
 *   descarga. Esto lo mide a nivel de red (CDP), no por tiempos.
 *
 * Uso: node scripts/perf/preload-audit.mjs [--json=salida.json] */
import fs from 'node:fs';
import { launchChromium, openSite, sleep } from '../lib/chromium.mjs';

const argJson = process.argv.find((a) => a.startsWith('--json='));
const OUT = argJson ? argJson.slice('--json='.length) : null;

const { browser, page, errors } = await launchChromium({ width: 1440, height: 900 });
const cdp = await page.createCDPSession();
await cdp.send('Network.enable');

const requests = [];
cdp.on('Network.requestWillBeSent', (e) => {
  requests.push({
    id: e.requestId,
    url: e.request.url.replace('http://127.0.0.1:8000', ''),
    type: e.type,
    initiator: e.initiator.type + (e.initiator.url ? `:${e.initiator.url.split('/').pop()}` : ''),
    start: Number(e.timestamp ? e.timestamp * 1000 : 0),
  });
});
const finished = new Map();
cdp.on('Network.loadingFinished', (e) => finished.set(e.requestId, e.encodedDataLength));
cdp.on('Network.responseReceived', (e) => {
  const hit = requests.find((r) => r.id === e.requestId);
  if (hit) {
    hit.status = e.response.status;
    hit.fromDiskCache = !!e.response.fromDiskCache;
    hit.fromPrefetchCache = !!e.response.fromPrefetchCache;
    hit.cacheControl = (e.response.headers['cache-control'] || e.response.headers['Cache-Control'] || '') + '';
  }
});

await openSite(page, 'http://127.0.0.1:8000', { settleMs: 12000 });
await sleep(3000);

/* Agrupar por URL: la pregunta es cuántas veces viaja cada archivo. */
const byUrl = new Map();
for (const r of requests) {
  const list = byUrl.get(r.url) || [];
  list.push({ ...r, bytes: finished.get(r.id) || 0 });
  byUrl.set(r.url, list);
}
const rows = [...byUrl.entries()]
  .map(([url, list]) => ({
    url,
    requests: list.length,
    bytes: list.reduce((s, x) => s + (x.bytes || 0), 0),
    cached: list.some((x) => x.fromDiskCache || x.fromPrefetchCache),
    cacheControl: list[0].cacheControl || '',
    initiators: [...new Set(list.map((x) => x.initiator))],
  }))
  .sort((a, b) => b.bytes - a.bytes);

const duplicated = rows.filter((r) => r.requests > 1);
const wasted = duplicated.reduce((s, r) => s + r.bytes - r.bytes / r.requests, 0);

console.log(`peticiones ${requests.length} · URLs ${rows.length} · duplicadas ${duplicated.length}`);
console.log(
  `bytes totales ${Math.round(rows.reduce((s, r) => s + r.bytes, 0) / 1024)} KB · desperdiciados por duplicados ~${Math.round(wasted / 1024)} KB\n`
);
console.log('URL                                          veces      KB  caché  cache-control      iniciadores');
for (const r of rows.slice(0, 16)) {
  console.log(
    `${r.url.slice(0, 44).padEnd(44)} ${String(r.requests).padStart(4)} ${String(Math.round(r.bytes / 1024)).padStart(7)}  ${(r.cached ? 'sí' : 'no').padEnd(5)}  ${(r.cacheControl || '—').slice(0, 16).padEnd(16)} ${r.initiators.join(', ')}`
  );
}
if (duplicated.length) {
  console.log('\nduplicadas en detalle:');
  for (const r of duplicated) {
    console.log(`  ${r.url} · ${r.requests} peticiones · ${Math.round(r.bytes / 1024)} KB en total`);
  }
}
if (OUT) {
  fs.writeFileSync(OUT, JSON.stringify({ rows, duplicated, errors }, null, 1));
  console.log('\nguardado en', OUT);
}
console.log('errores del arnés:', errors.length);
await browser.close();
