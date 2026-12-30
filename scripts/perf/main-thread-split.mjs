/* main-thread-split.mjs — ¿el hilo principal se va en WebGL (software) o en
 * nuestro código?
 *
 * POR QUÉ EXISTE
 *   Tres presupuestos de `npm run perf` siguen en rojo (scripting/s, peor tarea
 *   larga, arranque hasta la cortina) y la explicación que se venía dando era
 *   "lo domina el rasterizado por software (SwiftShader)". Eso era una
 *   hipótesis razonable, no una medición: nada separaba el tiempo que el hilo
 *   principal pasa DENTRO de una llamada a WebGL —que en SwiftShader bloquea
 *   de verdad, porque compila shaders y dibuja en CPU— del tiempo que pasa en
 *   el resto del código. Sin esa resta, un `scripting/s` alto se puede leer
 *   como "hay JavaScript lento" cuando puede ser "hay una tarjeta dibujando en
 *   CPU". Este script hace la resta.
 *
 * QUÉ MIDE
 *   1. Tiempo dentro de las llamadas a WebGL, por categoría: dibujo
 *      (`drawElements`…), subida (`texImage2D`, `bufferData`…), compilación
 *      (`compileShader`, `linkProgram` y las consultas que fuerzan a esperar)
 *      y sincronización (`finish`, `readPixels`).
 *   2. Los hitos del arranque: navegación, DOMContentLoaded, FCP, cada
 *      `experience:phase` que anuncia la cortina y `experience:ready`.
 *   3. Las LoAF (frames de animación largos) con su atribución por script, que
 *      dice qué archivo firma el tiempo que queda FUERA de WebGL.
 *   4. Qué programas de shader se enlazan y cuándo, identificados por el
 *      conjunto de `#define` de su GLSL. Responde si lo que se compila durante
 *      el scroll son programas nuevos (falta precalentar) o los mismos del
 *      arranque reenlazados (se está tirando caché).
 *
 * CÓMO SE LEE
 *   Si la mayor parte del tiempo hasta la cortina transcurre dentro de
 *   llamadas a WebGL, esos presupuestos miden la tarjeta por software: no se
 *   arreglan escribiendo menos JavaScript. Si el tiempo está fuera, la
 *   atribución por script de las LoAF dice dónde.
 *
 * USO
 *   npm start                                   # el servidor, en otra terminal
 *   npm run perf:split                          # informe
 *   npm run perf:split -- --json=.shots/split.json
 *   npm run perf:split -- --scroll=0            # solo el arranque
 *
 * LÍMITES
 *   - Envolver cada llamada con `performance.now()` cuesta del orden de
 *     microsegundos; con las llamadas que se cuentan aquí es despreciable
 *     frente a los miles de milisegundos que se reparten.
 *   - Sigue siendo SwiftShader: los milisegundos de dibujo no son los de una
 *     GPU real. Lo que se mide es el REPARTO del tiempo en este entorno, que
 *     es justo la pregunta.
 */

import fs from 'node:fs';
import path from 'node:path';
import { ROOT, parseArgs, launchChromium } from '../lib/chromium.mjs';

const args = parseArgs();
const W = Number(args.w || 1440);
const H = Number(args.h || 900);
const ORIGIN = args.origin || 'http://127.0.0.1:8000';
const SCROLL_MS = Number(args.scroll || 12000);
const JSON_OUT = args.json ? path.resolve(ROOT, args.json) : null;

const { browser, page, errors } = await launchChromium({ width: W, height: H });

/* ── Instrumentación instalada antes de que exista ningún script del sitio ──
   Mismo aprendizaje que en `measure.mjs`: los métodos de WebGL no son
   escribibles con asignación directa y Chromium los instala de forma
   perezosa, así que se parchean con `defineProperty` y se reintenta cada
   frame hasta que están.

   UN SOLO envoltorio por método (tiempo + huella del GLSL). Con dos
   parcheadores separados cada uno envolvía al del otro y los conteos salían
   al doble: el guardia tiene que mirar la función, no la propiedad. */
await page.evaluateOnNewDocument(() => {
  /* cat = categoría de tiempo · glsl = qué se hace con el shader */
  const SPEC = {
    drawArrays: { cat: 'dibujo' },
    drawElements: { cat: 'dibujo' },
    drawArraysInstanced: { cat: 'dibujo' },
    drawElementsInstanced: { cat: 'dibujo' },
    drawRangeElements: { cat: 'dibujo' },
    texImage2D: { cat: 'subida' },
    texSubImage2D: { cat: 'subida' },
    texImage3D: { cat: 'subida' },
    texSubImage3D: { cat: 'subida' },
    compressedTexImage2D: { cat: 'subida' },
    bufferData: { cat: 'subida' },
    bufferSubData: { cat: 'subida' },
    generateMipmap: { cat: 'subida' },
    compileShader: { cat: 'compilacion', glsl: 'compile' },
    attachShader: { glsl: 'attach' },
    linkProgram: { cat: 'compilacion', glsl: 'link' },
    getProgramParameter: { cat: 'compilacion' },
    getShaderParameter: { cat: 'compilacion' },
    getProgramInfoLog: { cat: 'compilacion' },
    getShaderInfoLog: { cat: 'compilacion' },
    finish: { cat: 'sincronizacion' },
    flush: { cat: 'sincronizacion' },
    readPixels: { cat: 'sincronizacion' },
    getError: { cat: 'sincronizacion' },
    /* Si un material se libera, three.js borra su programa y el siguiente
       dibujo lo vuelve a compilar: eso convierte un programa ya caliente en
       una compilación nueva durante el scroll. Contarlas separa "falta
       precalentar" de "algo se está tirando". */
    deleteProgram: { cat: 'liberacion' },
    deleteShader: { cat: 'liberacion' },
    deleteTexture: { cat: 'liberacion' },
    deleteBuffer: { cat: 'liberacion' },
  };

  const state = {
    gl: { dibujo: 0, subida: 0, compilacion: 0, sincronizacion: 0, liberacion: 0 },
    glTotal: 0,
    calls: {},
    marks: [],
    loaf: [],
    frames: [],
    tasks: [],
    patched: false,
    wrapped: 0,
    programs: [],
    phase: 'arranque',
    shaderSource: new Map(),
    programShaders: new Map(),
  };
  window.__split = state;

  const mark = (name) => state.marks.push([name, performance.now()]);
  for (const ev of ['experience:ready', 'experience:phase', 'DOMContentLoaded', 'load']) {
    window.addEventListener(ev, (e) => mark(ev === 'experience:phase' ? `fase:${e.detail}` : ev));
  }
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) mark(`paint:${e.name}`);
    }).observe({ entryTypes: ['paint'] });
  } catch {
    /* sin paint timing no hay FCP; el resto del informe sigue valiendo */
  }
  /* Tareas largas (longtask) además de LoAF: la tarea es la unidad con la
     que el navegador dice "esto bloqueó el hilo N ms", y es la que usan los
     presupuestos de `npm run perf`. Las LoAF son frames y suman varias. */
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) state.tasks.push({ phase: state.phase, at: e.startTime, dur: e.duration });
    }).observe({ entryTypes: ['longtask'] });
  } catch {
    /* sin longtask queda LoAF */
  }
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        state.loaf.push({
          phase: state.phase,
          start: e.startTime,
          duration: e.duration,
          blocking: e.blockingDuration,
          scripts: (e.scripts || []).map((s) => ({
            invoker: s.invoker,
            source: (s.sourceURL || '').split('/').pop(),
            duration: s.duration,
            styleLayout: s.forcedStyleAndLayoutDuration,
          })),
        });
      }
    }).observe({ type: 'long-animation-frame', buffered: true });
  } catch {
    /* sin LoAF queda el reparto por llamadas, que es el punto del script */
  }

  const fnv = (str) => {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return (h >>> 0).toString(16);
  };
  /* El conjunto de #define es la huella del programa en three.js: dos
     materiales con el mismo GLSL comparten programa; uno con otra cuenta de
     luces o con otro mapa es otro programa. Se guardan solo los rasgos para
     que el informe se lea. */
  const TRAIT_RE =
    /NUM_\w+_LIGHTS|USE_MAP|USE_ENVMAP|USE_NORMALMAP|USE_ROUGHNESSMAP|USE_METALNESSMAP|USE_BUMPMAP|PHYSICAL|TOON|STANDARD|USE_UV|USE_COLOR|SHADOWMAP|USE_FOG|TONE_MAPPING|USE_SKINNING|USE_MORPHTARGETS|VERTEX_TANGENTS|USE_INSTANCING|USE_ALPHAMAP|USE_EMISSIVEMAP|USE_LIGHTMAP|FLAT_SHADED|DOUBLE_SIDED/;

  function recordLink(gl, program, dur) {
    try {
      const shaders = state.programShaders.get(program) || [];
      let glsl = '';
      for (const sh of shaders) glsl += state.shaderSource.get(sh) || '';
      const defines = [];
      const re = /^\s*#define\s+(\w+)\s*(.*)$/gm;
      let m;
      while ((m = re.exec(glsl))) defines.push(`${m[1]} ${m[2]}`.trim());
      state.programs.push({
        phase: state.phase,
        at: performance.now(),
        y: Math.round(window.scrollY),
        dur: Math.round(dur || 0),
        /* huella del GLSL COMPLETO: dos enlaces con la misma clave son el
           mismo shader compilado dos veces (programa duplicado), no dos
           variantes parecidas. */
        key: fnv(glsl),
        len: glsl.length,
        traits: defines
          .filter((l) => TRAIT_RE.test(l))
          .join(' ')
          .replace(/\s+/g, ' '),
      });
    } catch {
      /* sin huella, el reparto por llamadas sigue valiendo */
    }
  }

  function makeWrapper(method, orig, spec) {
    const wrapped = function (...a) {
      const t = spec.cat ? performance.now() : 0;
      try {
        return orig.apply(this, a);
      } finally {
        if (spec.cat) {
          const dt = performance.now() - t;
          state.gl[spec.cat] += dt;
          state.glTotal += dt;
          state.calls[method] = (state.calls[method] || 0) + 1;
        }
        if (spec.glsl === 'compile') {
          try {
            state.shaderSource.set(a[0], this.getShaderSource(a[0]));
          } catch {
            /* un shader borrado no tiene fuente */
          }
        } else if (spec.glsl === 'attach') {
          const list = state.programShaders.get(a[0]) || [];
          list.push(a[1]);
          state.programShaders.set(a[0], list);
        } else if (spec.glsl === 'link') {
          /* la duración del enlace es el tirón: linkProgram en SwiftShader
             compila el shader entero, así que se guarda por programa */
          recordLink(this, a[0], spec.cat ? performance.now() - t : 0);
        }
      }
    };
    wrapped.__split = true;
    return wrapped;
  }

  function tryPatch() {
    if (state.patched) return true;
    const protos = [window.WebGLRenderingContext, window.WebGL2RenderingContext].filter(Boolean);
    if (!protos.length) return false;
    for (const proto of protos.map((P) => P.prototype)) {
      for (const [method, spec] of Object.entries(SPEC)) {
        if (!Object.prototype.hasOwnProperty.call(proto, method)) continue;
        const d = Object.getOwnPropertyDescriptor(proto, method);
        const orig = d.value;
        /* El guardia vive en la FUNCIÓN: con dos capas de envoltorio cada una
           envolvía a la otra y los enlaces salían contados dos veces. */
        if (typeof orig !== 'function' || orig.__split) continue;
        const wrapped = makeWrapper(method, orig, spec);
        Object.defineProperty(proto, method, {
          value: wrapped,
          writable: true,
          configurable: true,
          enumerable: d.enumerable,
        });
        state.wrapped++;
      }
    }
    if (
      window.WebGLRenderingContext &&
      window.WebGLRenderingContext.prototype.drawArrays &&
      window.WebGLRenderingContext.prototype.drawArrays.__split
    ) {
      state.patched = true;
      return true;
    }
    return false;
  }

  /* Frame a frame: cuánto del intervalo se fue dentro de WebGL. Es la unidad
     con la que se ve un tirón, así que se guarda igual que en `measure.mjs`
     para poder comparar las dos herramientas. */
  let glAtFrameStart = 0;
  let last = performance.now();
  (function loop() {
    tryPatch();
    const now = performance.now();
    state.frames.push([now, now - last, state.glTotal - glAtFrameStart]);
    glAtFrameStart = state.glTotal;
    last = now;
    requestAnimationFrame(loop);
  })();
});

async function snapshot(label) {
  return page.evaluate((lbl) => {
    const s = window.__split;
    return {
      label: lbl,
      gl: { ...s.gl },
      glTotal: s.glTotal,
      calls: { ...s.calls },
      marks: s.marks.slice(),
      loaf: s.loaf.slice(),
      tasks: s.tasks.slice(),
      frames: s.frames.slice(),
      wrapped: s.wrapped,
      patched: s.patched,
      programs: s.programs.slice(),
      programsAtScrollStart: s.programsAtScrollStart || 0,
      /* cuándo llegó cada GLB: si un GLB termina DESPUÉS de la cortina, sus
         materiales compilan con el lector ya mirando, que es el tirón */
      resources: performance
        .getEntriesByType('resource')
        .filter((r) => /\.glb|draco/.test(r.name))
        .map((r) => ({
          name: r.name.split('/').pop(),
          start: Math.round(r.startTime),
          end: Math.round(r.responseEnd),
        })),
    };
  }, label);
}

/* ── Arranque: se espera a la cortina, sin recorrer nada ─────────────────── */
try {
  await page.goto(`${ORIGIN}/index.html`, { waitUntil: 'domcontentloaded', timeout: 90000 });
} catch {
  console.error(`No respondió ${ORIGIN}. ¿Está corriendo "npm start"?`);
  process.exit(2);
}
let ready = true;
try {
  await page.waitForFunction(() => window.__split.marks.some(([n]) => n === 'experience:ready'), {
    timeout: 60000,
    polling: 100,
  });
} catch {
  ready = false;
}
const start = await snapshot('arranque');

/* ── Scroll: impulsos de rueda durante N ms, por si el tirón está ahí ────── */
let scroll = null;
if (SCROLL_MS > 0) {
  await page.evaluate(() => {
    window.__split.glTotal = 0;
    for (const k of Object.keys(window.__split.gl)) window.__split.gl[k] = 0;
    /* `calls` también a cero: si no, el informe del scroll suma las del
       arranque y los enlaces del scroll parecen seis veces más. */
    for (const k of Object.keys(window.__split.calls)) delete window.__split.calls[k];
    window.__split.phase = 'scroll';
    window.__split.programsAtScrollStart = window.__split.programs.length;
  });
  const t0 = Date.now();
  await page.evaluate(async (ms) => {
    const id = setInterval(() => window.scrollBy(0, 60), 80);
    await new Promise((r) => setTimeout(r, ms));
    clearInterval(id);
  }, SCROLL_MS);
  scroll = await snapshot('scroll');
  scroll.wall = Date.now() - t0;
}

await browser.close();

/* ── Informe ─────────────────────────────────────────────────────────────── */
const pct = (a, b) => (b > 0 ? ((a / b) * 100).toFixed(1) : '0.0');
const ms = (n) => Math.round(n).toLocaleString('es-CL');
const readyMark = start.marks.find(([n]) => n === 'experience:ready');
const curtainMs = readyMark ? readyMark[1] : null;

console.log(`\nviewport ${W}×${H} · parcheado ${start.patched ? `sí (${start.wrapped} métodos)` : 'NO'}\n`);
if (start.resources && start.resources.length) {
  console.log('recursos 3D (ms desde la navegación)');
  for (const r of start.resources)
    console.log(`  ${r.name.padEnd(28)} pide ${String(r.start).padStart(7)} · llega ${String(r.end).padStart(7)}`);
  console.log('');
}
console.log('hitos del arranque (ms desde la navegación)');
for (const [name, t] of start.marks) console.log(`  ${name.padEnd(34)} ${ms(t).padStart(8)}`);

console.log(`\narranque${ready ? '' : ' (sin cortina: 60 s de espera)'}`);
console.log(`  hasta la cortina                    ${ms(curtainMs ?? 0).padStart(8)} ms`);
console.log(
  `  dentro de llamadas WebGL            ${ms(start.glTotal).padStart(8)} ms  ${pct(start.glTotal, curtainMs ?? 1)} %`
);
for (const [cat, t] of Object.entries(start.gl)) {
  if (t > 0)
    console.log(
      `    ${cat.padEnd(16)} ${ms(t).padStart(8)} ms  ${pct(t, start.glTotal).padStart(5)} % del total WebGL`
    );
}
const topCalls = Object.entries(start.calls)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 8);
console.log(`  llamadas contadas: ${topCalls.map(([m, n]) => `${m} ${n}`).join(' · ')}`);
console.log(
  `  el resto (JS, estilo, layout, ─)      ${ms((curtainMs ?? 0) - start.glTotal).padStart(8)} ms  ${pct((curtainMs ?? 0) - start.glTotal, curtainMs ?? 1)} %`
);

const startTasks = (start.tasks || []).filter((t) => t.phase === 'arranque').sort((a, b) => b.dur - a.dur);
if (startTasks.length) {
  console.log(
    `  tareas largas al arrancar: ${startTasks.length} · peor ${ms(startTasks[0].dur)} ms · mediana ${ms(startTasks[Math.floor(startTasks.length / 2)].dur)} ms`
  );
}
const worstFrame = start.frames.reduce((m, f) => (f[1] > (m ? m[1] : 0) ? f : m), null);
if (worstFrame)
  console.log(
    `  peor frame: ${ms(worstFrame[1])} ms, de los cuales ${ms(worstFrame[2])} ms dentro de WebGL (${pct(worstFrame[2], worstFrame[1])} %)`
  );

/* Detalle de los enlaces del scroll: cuándo, a qué altura y cuánto costó cada
   uno. Es lo que permite decir "este tirón es de esta sección" en vez de "el
   scroll va a tirones". */
if (scroll) {
  const after = scroll.programs.slice(scroll.programsAtScrollStart || 0);
  if (after.length) {
    console.log('\nenlaces durante el scroll (ms desde que empezó · altura · coste)');
    const base = after[0].at;
    for (const p of after)
      console.log(
        `  ${ms(p.at - base).padStart(7)} · y ${String(p.y).padStart(6)} · ${ms(p.dur).padStart(5)} ms · ${(p.traits || '(sin rasgos)').slice(0, 70)}`
      );
  }
}

/* ¿Los programas que se enlazan durante el scroll son NUEVOS o son los mismos
   del arranque reenlazados? Es la diferencia entre "falta precalentar más
   cosas" y "three.js está tirando programas que ya tenía". */
const progs = start.programs;
if (progs.length) {
  const startKeys = new Set(progs.map((p) => p.key));
  const scrollProgs = scroll ? scroll.programs : [];
  const scrollKeys = new Set(scrollProgs.map((p) => p.key));
  const repeated = scrollProgs.filter((p) => startKeys.has(p.key)).length;
  console.log('\nprogramas de shader enlazados');
  console.log(
    `  arranque   ${String(progs.length).padStart(4)} enlaces · ${String(startKeys.size).padStart(3)} distintos`
  );
  if (scroll) {
    console.log(
      `  scroll     ${String(scrollProgs.length).padStart(4)} enlaces · ${String(scrollKeys.size).padStart(3)} distintos · ${repeated} ya existían`
    );
    const fresh = scrollProgs.filter((p) => !startKeys.has(p.key));
    if (fresh.length) {
      const byTraits = new Map();
      for (const p of fresh) byTraits.set(p.traits, (byTraits.get(p.traits) || 0) + 1);
      console.log('  variantes nuevas en el scroll:');
      for (const [traits, n] of [...byTraits.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)) {
        console.log(`    ${String(n).padStart(3)} × ${traits.slice(0, 130) || '(sin rasgos)'}`);
      }
    }
    /* Duplicados: mismo GLSL enlazado más de una vez. Es el síntoma de un
       material que se recrea (o de un programa que se libera y se vuelve a
       pedir), no de una variante nueva. */
    const dupes = [...scrollProgs.reduce((m, p) => m.set(p.key, (m.get(p.key) || 0) + 1), new Map())]
      .filter(([, n]) => n > 1)
      .sort((a, b) => b[1] - a[1]);
    if (dupes.length) {
      console.log(`  mismo GLSL enlazado varias veces durante el scroll: ${dupes.length} shaders`);
      for (const [key, n] of dupes.slice(0, 5)) {
        const one = scrollProgs.find((p) => p.key === key);
        console.log(`    ${String(n).padStart(3)} × ${(one.traits || '(sin rasgos)').slice(0, 120)}`);
      }
    }
  }
}

const loafStart = start.loaf.sort((a, b) => b.duration - a.duration).slice(0, 4);
if (loafStart.length) {
  console.log('\nLoAF más largas del arranque (atribución por script)');
  for (const l of loafStart) {
    console.log(`  ${ms(l.start).padStart(8)} ms · ${ms(l.duration).padStart(6)} ms · bloqueo ${ms(l.blocking)} ms`);
    for (const s of l.scripts.sort((a, b) => b.duration - a.duration).slice(0, 3)) {
      console.log(`      ${(s.source || '—').slice(0, 26).padEnd(26)} ${ms(s.duration).padStart(7)} ms · ${s.invoker}`);
    }
  }
}

if (scroll && scroll.wall > 0) {
  console.log(`\nscroll (${ms(scroll.wall)} ms de pared)`);
  console.log(
    `  dentro de llamadas WebGL            ${ms(scroll.glTotal).padStart(8)} ms  ${pct(scroll.glTotal, scroll.wall)} %`
  );
  for (const [cat, t] of Object.entries(scroll.gl)) {
    if (t > 0) console.log(`    ${cat.padEnd(16)} ${ms(t).padStart(8)} ms`);
  }
  const del = Object.entries(scroll.calls).filter(([k]) => k.startsWith('delete'));
  if (del.length) console.log(`  liberados: ${del.map(([k, n]) => `${k} ${n}`).join(' · ')}`);
  const frames = scroll.frames.filter((f) => f[1] > 0);
  const dts = frames.map((f) => f[1]).sort((a, b) => a - b);
  if (dts.length) {
    console.log(
      `  frames ${dts.length} · p50 ${ms(dts[Math.floor(dts.length * 0.5)])} ms · p95 ${ms(dts[Math.floor(dts.length * 0.95)])} ms`
    );
  }
  const worstScroll = scroll.frames.reduce((m, f) => (f[1] > (m ? m[1] : 0) ? f : m), null);
  if (worstScroll)
    console.log(
      `  peor frame ${ms(worstScroll[1])} ms, ${ms(worstScroll[2])} ms dentro de WebGL (${pct(worstScroll[2], worstScroll[1])} %)`
    );
}

if (JSON_OUT) {
  fs.writeFileSync(JSON_OUT, JSON.stringify({ start, scroll, errors }, null, 1));
  console.log(`\nguardado en ${path.relative(ROOT, JSON_OUT)}`);
}
console.log(`errores del arnés: ${errors.length}`);
for (const e of (errors || []).slice(0, 5)) console.log('  ' + e);
