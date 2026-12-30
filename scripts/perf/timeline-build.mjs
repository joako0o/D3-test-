/* timeline-build.mjs — cuánto bloquea el hilo la construcción del gráfico.
 *
 * POR QUÉ EXISTE
 *   Desde el ADR 0008, la línea de tiempo se construye cuando el lector se
 *   acerca a `#stageResults`, no en el arranque. Eso saca 273 KiB de d3 de la
 *   ruta de carga, pero mueve trabajo desde "detrás de la cortina" a "durante
 *   el scroll". Este script mide ese trabajo: salta a 1,5 pantallas del gráfico
 *   y registra las long animation frames (LoAF) y las tareas largas que
 *   aparecen, con su bloqueo.
 *
 * CÓMO LEERLO
 *   · `bloqueo` es lo que el lector podría notar como tirón. Es un coste de una
 *     sola vez, no por frame.
 *   · En este entorno el rasterizado es por software y una frame cualquiera ya
 *     tarda segundos: el número absoluto no es comparable con un equipo real,
 *     pero sí lo es consigo mismo entre versiones.
 *
 * Uso: node scripts/perf/timeline-build.mjs [--json=salida.json]
 */
import fs from 'node:fs';
import { launchChromium, openSite, sleep } from '../lib/chromium.mjs';

const argJson = process.argv.find((a) => a.startsWith('--json='));
const OUT = argJson ? argJson.slice('--json='.length) : null;

const { browser, page, errors } = await launchChromium({ width: 1440, height: 900 });
await page.evaluateOnNewDocument(() => {
  window.__m = { loaf: [], long: [] };
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        window.__m.loaf.push([Math.round(e.startTime), Math.round(e.duration), Math.round(e.blockingDuration || 0)]);
      }
    }).observe({ type: 'long-animation-frame', buffered: true });
  } catch {
    /* sin LoAF */
  }
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.__m.long.push([Math.round(e.startTime), Math.round(e.duration)]);
    }).observe({ type: 'longtask', buffered: true });
  } catch {
    /* sin longtask */
  }
});
await openSite(page, 'http://127.0.0.1:8000', { settleMs: 8000 });

const start = await page.evaluate(() => {
  const section = document.getElementById('stageResults');
  /* 0,55 pantallas por encima del corte que dispara el build ('top 85%'). */
  const y = section.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.55;
  window.__m.loaf.length = 0;
  window.__m.long.length = 0;
  window.__t0 = performance.now();
  window.scrollTo(0, y);
  return { y: Math.round(y), t0: Math.round(window.__t0) };
});
await sleep(9000);

const result = await page.evaluate(() => {
  const t0 = Math.round(window.__t0);
  return {
    built: !!document.querySelector('#timelineContainer svg'),
    d3: !!window.d3,
    y: Math.round(window.scrollY),
    loaf: window.__m.loaf.map(([s, d, b]) => [s - t0, d, b]),
    long: window.__m.long.map(([s, d]) => [s - t0, d]),
  };
});

const blocking = result.loaf.reduce((sum, entry) => sum + entry[2], 0);
console.log(
  `salto a ${start.y} px · gráfico construido: ${result.built ? 'sí' : 'NO'} · d3 cargado: ${result.d3 ? 'sí' : 'no'}`
);
console.log(`bloqueo total del hilo tras el salto: ${blocking} ms`);
console.log('LoAF [ms desde el salto, duración, bloqueo]:', JSON.stringify(result.loaf));
console.log('tareas largas [ms, duración]:', JSON.stringify(result.long));
console.log('errores del arnés:', errors.length);
if (OUT) {
  fs.writeFileSync(OUT, JSON.stringify({ ...result, start, blocking, errors }, null, 1));
  console.log('guardado en', OUT);
}
await browser.close();
