/* Fluidez del scroll: recorre el documento a velocidad constante y mide el
   frame a frame (dt de requestAnimationFrame) junto con las tareas largas y
   las long animation frames (LoAF) con su atribución.
   El rasterizado por software de este entorno marca el suelo: los números
   sirven para comparar contra sí mismos y para localizar DÓNDE se atasca.
   Uso: node scripts/perf/scroll-fluidity.mjs [--json=salida.json] [--seconds=30]
   `--seconds` es la duración del recorrido completo; en este entorno, con
   SwiftShader, 30 s dan ~20 frames para todo el documento, así que para mirar
   una sección concreta conviene subirlo. */
import fs from 'node:fs';
import { launchChromium, openSite, sleep } from '../lib/chromium.mjs';

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const OUT = arg('json');
const SECONDS = Number(arg('seconds') || 30);

const { browser, page, errors } = await launchChromium({ width: 1440, height: 900 });
await page.evaluateOnNewDocument(() => {
  window.__f = { frames: [], long: [], loaf: [] };
  let last = null;
  const tick = (t) => {
    if (last !== null) window.__f.frames.push([Math.round(t), Math.round(window.scrollY), Math.round(t - last)]);
    last = t;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.__f.long.push([Math.round(e.startTime), Math.round(e.duration)]);
    }).observe({ type: 'longtask', buffered: true });
  } catch {
    /* sin longtask */
  }
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        window.__f.loaf.push([
          Math.round(e.startTime),
          Math.round(e.duration),
          Math.round(e.blockingDuration || 0),
          (e.scripts || []).map((s) => [s.invoker || '', Math.round(s.duration), (s.sourceURL || '').split('/').pop()]),
        ]);
      }
    }).observe({ type: 'long-animation-frame', buffered: true });
  } catch {
    /* sin LoAF */
  }
});

await openSite(page, 'http://127.0.0.1:8000', { settleMs: 9000 });
await page.evaluate(() => window.scrollTo(0, 0));
await sleep(1500);

/* Scroll continuo a ritmo constante EN EL TIEMPO, no por frame.

   Antes se avanzaba un paso fijo por `requestAnimationFrame` (max/(seconds*60),
   o sea 9,3 px por frame con 30 s). Eso asume 60 fps: en este entorno, donde un
   frame tarda ~1,5 s, los 30 s de recorrido se quedaban en 781 px de 20 634 —
   el 3,8 % del documento— y el informe hablaba de fluidez midiendo solo el
   hero. Con la posición derivada del reloj, el mismo `--seconds` recorre el
   documento entero aunque los frames sean lentos; el reparto de frames, que es
   lo que se mide, no depende de la velocidad del rasterizador. */
await page.evaluate((seconds) => {
  window.__f.frames.length = 0;
  window.__f.long.length = 0;
  window.__f.loaf.length = 0;
  window.__scrollDone = false;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const t0 = performance.now();
  const drive = () => {
    const t = (performance.now() - t0) / 1000;
    const y = Math.min(max, Math.round((max * t) / seconds));
    window.scrollTo(0, y);
    if (y < max && t < 120) requestAnimationFrame(drive);
    else window.__scrollDone = true;
  };
  requestAnimationFrame(drive);
}, SECONDS);

for (let i = 0; i < 240; i += 1) {
  const done = await page.evaluate(() => window.__scrollDone);
  if (done) break;
  await sleep(500);
}
await sleep(800);

const data = await page.evaluate(() => {
  const { frames, long, loaf } = window.__f;
  const sections = [...document.querySelectorAll('.hero, main#mainContent section[id]')].map((el) => ({
    id: el.id || 'hero',
    top: Math.round(el.getBoundingClientRect().top + window.scrollY),
    height: Math.round(el.getBoundingClientRect().height),
  }));
  return { frames, long, loaf, sections, scrollHeight: document.documentElement.scrollHeight };
});

const dts = data.frames.map(([, , dt]) => dt).sort((a, b) => a - b);
const q = (p) => dts[Math.min(dts.length - 1, Math.floor(dts.length * p))] || 0;
const at = (y) => data.sections.filter((s) => y >= s.top && y < s.top + s.height).map((s) => s.id)[0] || '—';
const worst = [...data.frames]
  .sort((a, b) => b[2] - a[2])
  .slice(0, 8)
  .map(([t, y, dt]) => ({ t, y, dt, seccion: at(y) }));

console.log(`frames ${data.frames.length} · p50 ${q(0.5)} ms · p95 ${q(0.95)} ms · máx ${dts[dts.length - 1]} ms`);
console.log(
  `frames > 32 ms: ${dts.filter((d) => d > 32).length} · > 50 ms: ${dts.filter((d) => d > 50).length} · > 100 ms: ${dts.filter((d) => d > 100).length}`
);
console.log(
  `tareas largas: ${data.long.length}`,
  data.long.length
    ? `· total ${Math.round(data.long.reduce((s, x) => s + x[1], 0))} ms · peor ${Math.max(...data.long.map((x) => x[1]))} ms`
    : ''
);
console.log(
  `LoAF: ${data.loaf.length}`,
  data.loaf.length ? `· peor ${Math.max(...data.loaf.map((x) => x[1]))} ms` : ''
);
console.log('\npeores frames (dónde):');
for (const w of worst) console.log('  ', String(w.dt).padStart(6), 'ms  y=' + String(w.y).padStart(6), w.seccion);
if (data.loaf.length) {
  console.log('\nlong animation frames (ms, atribución):');
  for (const l of [...data.loaf].sort((a, b) => b[1] - a[1]).slice(0, 6))
    console.log(
      '  ',
      String(l[1]).padStart(6),
      'bloqueo',
      String(l[2]).padStart(5),
      'y=',
      at(data.frames.find((f) => f[0] >= l[0])?.[1] ?? 0),
      JSON.stringify(l[3].slice(0, 2))
    );
}
if (OUT) {
  fs.writeFileSync(OUT, JSON.stringify({ ...data, errors }, null, 1));
  console.log('\nguardado en', OUT);
}
console.log(
  'errores del arnés:',
  errors.length,
  '· errores de página:',
  errors.filter((e) => e.type === 'page').length
);
await browser.close();
