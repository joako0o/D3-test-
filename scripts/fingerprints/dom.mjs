/* Huella determinista del DOM y de la escena, para comparar antes/después de
   un refactor sin depender de píxeles (que en SwiftShader varían 2-12 % entre
   corridas idénticas). */
import fs from 'node:fs';
import { launchChromium, openSite, sleep } from '../lib/chromium.mjs';

const OUT = process.argv[2] || '.shots/fp-dom.json';
const { browser, page, errors } = await launchChromium({ width: 1440, height: 900 });

/* Mismo método que scripts/perf/measure.mjs: los métodos WebGL no son
   escribibles (hay que defineProperty) y Chromium los instala de forma
   perezosa, así que se reintenta hasta que están. */
await page.evaluateOnNewDocument(() => {
  window.__gl = { draws: 0, bufferData: 0, texImage2D: 0, patched: false };
  const NAMES = ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements'];
  const EXTRA = ['bufferData', 'texImage2D'];
  function tryPatch() {
    if (window.__gl.patched) return true;
    const protos = [window.WebGLRenderingContext, window.WebGL2RenderingContext]
      .filter(Boolean)
      .map((P) => P.prototype);
    for (const proto of protos) {
      for (const name of [...NAMES, ...EXTRA]) {
        if (!Object.prototype.hasOwnProperty.call(proto, name)) continue;
        const d = Object.getOwnPropertyDescriptor(proto, name);
        if (typeof d.value !== 'function' || d.value.__counted) continue;
        const original = d.value;
        const wrapped = function (...args) {
          window.__gl[NAMES.includes(name) ? 'draws' : name]++;
          return original.apply(this, args);
        };
        wrapped.__counted = true;
        Object.defineProperty(proto, name, {
          value: wrapped,
          writable: true,
          configurable: true,
          enumerable: d.enumerable,
        });
      }
    }
    if (
      window.WebGLRenderingContext &&
      Object.prototype.hasOwnProperty.call(WebGLRenderingContext.prototype, 'drawArrays') &&
      WebGLRenderingContext.prototype.drawArrays.__counted
    ) {
      window.__gl.patched = true;
      return true;
    }
    return false;
  }
  const timer = setInterval(() => {
    if (tryPatch()) clearInterval(timer);
  }, 5);
});

await openSite(page, 'http://127.0.0.1:8000', { settleMs: 9000 });

/* Volcado del DOM. Se hace DOS veces: al cargar (`initial`) y después de
   recorrer todas las secciones (`final`). La segunda es la que vale como gate:
   desde que d3 y la línea de tiempo se cargan a pedido, el DOM al cargar puede
   legítimamente no tener todavía el SVG del gráfico, pero el DOM final —el que
   ve el lector cuando llega— sí tiene que ser idéntico al de antes. */
const dumpDom = () =>
  page.evaluate(() => {
    const q = (sel) => document.querySelectorAll(sel).length;
    const sections = [...document.querySelectorAll('.hero, main#mainContent section[id]')].map((el) => ({
      id: el.id || 'hero',
      top: Math.round(el.getBoundingClientRect().top + window.scrollY),
      height: Math.round(el.getBoundingClientRect().height),
      elements: el.querySelectorAll('*').length,
      svg: el.querySelectorAll('svg').length,
      path: el.querySelectorAll('path').length,
      circle: el.querySelectorAll('circle').length,
      rect: el.querySelectorAll('rect').length,
      line: el.querySelectorAll('line').length,
      text: el.querySelectorAll('text').length,
      g: el.querySelectorAll('g').length,
      buttons: el.querySelectorAll('button').length,
    }));
    const canvas = document.querySelector('canvas');
    return {
      scrollHeight: document.documentElement.scrollHeight,
      bodyHeight: document.body.scrollHeight,
      totalElements: document.getElementsByTagName('*').length,
      ids: q('[id]'),
      svg: q('svg'),
      path: q('path'),
      circle: q('circle'),
      rect: q('rect'),
      text: q('text'),
      buttons: q('button'),
      canvases: q('canvas'),
      videos: q('video'),
      imgs: q('img'),
      canvasSize: canvas
        ? { width: canvas.width, height: canvas.height, cssW: canvas.clientWidth, cssH: canvas.clientHeight }
        : null,
      sections,
      dpr: window.devicePixelRatio,
    };
  });

const counts = await dumpDom();

const dumpTriggers = () =>
  page.evaluate(() => {
    if (typeof ScrollTrigger === 'undefined') return null;
    return ScrollTrigger.getAll().map((t) => ({
      trigger: t.trigger && (t.trigger.id || t.trigger.className || t.trigger.tagName),
      start: Math.round(t.start),
      end: Math.round(t.end),
      pin: !!t.pin,
      scrub: !!t.scrub,
    }));
  });

/* Triggers al cargar. Ojo: si una sección se construye al acercarse (d3 a
   pedido), las posiciones de aquí todavía no incluyen su altura final; el gate
   son las de `finalTriggers`. */
const scrollTriggers = await dumpTriggers();

/* draw calls en reposo (2 s) y por sección (1 s cada una) */
async function drawsAt(y) {
  await page.evaluate((yy) => {
    if (window.lenis && typeof window.lenis.scrollTo === 'function')
      window.lenis.scrollTo(yy, { immediate: true, force: true });
    window.scrollTo(0, yy);
    if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.update();
    window.__gl.draws = 0;
    window.__gl.bufferData = 0;
    window.__gl.texImage2D = 0;
  }, y);
  await sleep(1200);
  const gl = await page.evaluate(() => ({ ...window.__gl }));
  return { y, draws: gl.draws, bufferData: gl.bufferData, texImage2D: gl.texImage2D };
}

const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
const draws = [{ y: 0, idle: true, ...(await drawsAt(0)) }];
for (const s of counts.sections) {
  const y = Math.max(0, Math.min(maxScroll, s.top + s.height / 2 - 450));
  draws.push(await drawsAt(y));
}

const finalCounts = await dumpDom();
const finalTriggers = await dumpTriggers();

const fp = { counts, finalCounts, scrollTriggers, finalTriggers, draws, errors: [...new Set(errors)] };
fs.writeFileSync(OUT, JSON.stringify(fp, null, 2));
console.log('escrito', OUT);
console.log(
  'elementos',
  counts.totalElements,
  '· ScrollTriggers',
  scrollTriggers ? scrollTriggers.length : 'n/a',
  '· canvas',
  JSON.stringify(counts.canvasSize)
);
console.log('draws reposo', JSON.stringify(draws[0]));
console.log('errores', fp.errors);
await browser.close();
