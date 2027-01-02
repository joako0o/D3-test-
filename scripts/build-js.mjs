/* build-js.mjs — bundlea el JS propio + three.js con tree-shaking, y minifica.
 *
 * POR QUÉ EXISTE
 *   El JS de primera parte se servía sin minificar (lo arregló la versión
 *   anterior de este script) y three.js viajaba como MONOLÍTICO
 *   (`js/lib/three/three.module.min.js`, 654 KiB) más 4 addons servidos SIN
 *   minificar (GLTFLoader 105 KiB, BufferGeometryUtils 31, DRACOLoader 13,
 *   RoomEnvironment 3). El informe de Lighthouse lo marcaba en "Reducir
 *   JavaScript sin usar" (~76 KiB de three y ~70 de d3, comprimidos).
 *
 * QUÉ HACE
 *   Un solo bundle ES2018+: `js/app.js` contiene main.js, su grafo estático
 *   (core/, scene/), three.js TREE-SHAKEADO desde su fuente modular y los
 *   addons que se usan, todo minificado. Es la suma de lo que antes eran
 *   ~15 peticiones de módulos (three + 4 addons + ~10 módulos propios) en
 *   UNA: sobre HTTP/1.1 (seis conexiones por origen) esa cola era el grueso
 *   del arranque. Se elimina el <script type=importmap> de index.html: el
 *   bundle no tiene especificadores desnudos.
 *   Los import() dinámicos de las cinco secciones se INLINAN en el bundle
 *   (sin code-splitting): pierden la carga perezosa por red (~12 KiB
 *   comprimidos en total) pero conservan el DIFERIDO de hilo principal, que
 *   es lo que importa para el TBT — el orden y el "cuándo" de cada init()
 *   lo sigue mandando js/core/deferred-boot.js.
 *
 * QUÉ NO HACE
 *   · `js/vendor/` (GSAP, ScrollTrigger, SplitText, CustomEase, Lenis) sigue
 *     como <script defer>: son globales clásicos, no módulos, y no se
 *     importan desde los fuentes. Igual d3, que lo inyecta loadD3() a pedido.
 *   · `js/data/quotes.js` es un <script> clásico (window.QUOTES): no entra al
 *     bundle. Se minifica aparte en js/data/quotes.min.js.
 *   · three.js se RESUELVE desde node_modules (`three@0.160.0`, dependencia de
 *     desarrollo): el specifier exacto 'three' se re-apunta al fuente modular
 *     `three/src/Three.js` para que el tree-shaking funcione (el monolítico
 *     build/three.module.js no se puede podar). 'three/addons/*' lo resuelve
 *     el export map del paquete (examples/jsm/*), byte-idéntico a los addons
 *     vendidos en js/lib/three/addons/ (verificado).
 *
 * CACHÉ Y `?v=`
 *   `js/app.js` es un nombre estable con `?v=` (igual que css/bundle.css): el
 *   número se sube a mano en index.html. Al ser UN solo archivo no hay el
 *   problema de los chunks con hash (un app.js viejo en caché apuntando a
 *   chunks borrados): solo hay que subir el `?v=` del propio app.js. El
 *   bundle es un DERIVADO que se regenera; no se edita.
 *
 * USO
 *   npm run build:js                      # regenera js/app.js + quotes.min.js
 *   node scripts/build-js.mjs --check     # sale con 1 si quedaron viejos
 *
 *   `npm start` lo corre solo (prestart). Y `npm run check` avisa si quedó
 *   desactualizado respecto a los fuentes.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build, transform } from 'esbuild';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENTRY = path.join(ROOT, 'js', 'main.js');
const OUT = path.join(ROOT, 'js', 'app.js');
const QUOTES_SRC = path.join(ROOT, 'js', 'data', 'quotes.js');
const QUOTES_OUT = path.join(ROOT, 'js', 'data', 'quotes.min.js');
const CORPUS_SRC = path.join(ROOT, 'js', 'data', 'corpus.js');
const CORPUS_OUT = path.join(ROOT, 'js', 'data', 'corpus.min.js');
const FASE3_SRC = path.join(ROOT, 'js', 'data', 'fase3.js');
const FASE3_OUT = path.join(ROOT, 'js', 'data', 'fase3.min.js');
const FASE3_CITAS_SRC = path.join(ROOT, 'js', 'data', 'fase3-citas.js');
const FASE3_CITAS_OUT = path.join(ROOT, 'js', 'data', 'fase3-citas.min.js');
const I18N_EN_SRC = path.join(ROOT, 'js', 'data', 'i18n-en.js');
const I18N_EN_OUT = path.join(ROOT, 'js', 'data', 'i18n-en.min.js');
const IMPOSTOR_SRC = path.join(ROOT, 'js', 'scene', 'impostor.js');
const IMPOSTOR_OUT = path.join(ROOT, 'js', 'impostor.min.js');
const FORMATION_SRC = path.join(ROOT, 'js', 'sections', 'timeline-formation.js');
const FORMATION_OUT = path.join(ROOT, 'js', 'timeline-formation.min.js');
const DISPERSION_SRC = path.join(ROOT, 'js', 'data', 'dispersion.js');
const DISPERSION_OUT = path.join(ROOT, 'js', 'data', 'dispersion.min.js');
const PARTICULAS_SRC = path.join(ROOT, 'js', 'sections', 'dispersion-particulas.js');
const PARTICULAS_OUT = path.join(ROOT, 'js', 'dispersion-particulas.min.js');
const TPM_SRC = path.join(ROOT, 'js', 'sections', 'tpm-particulas.js');
const TPM_OUT = path.join(ROOT, 'js', 'tpm-particulas.min.js');

const APP_HEADER =
  '/* app.js — GENERADO por scripts/build-js.mjs. No editar: se pisa al correr\n' +
  '   `npm run build:js` (que `npm start` ejecuta solo).\n' +
  '   Fuentes: js/*.js (ver js/README.md) + three@0.160.0 (tree-shaken).\n' +
  '   Edítalas y corre `npm run build:js`. */\n';

const QUOTES_HEADER =
  '/* quotes.min.js — GENERADO por scripts/build-js.mjs. No editar: se pisa al\n' +
  '   correr `npm run build:js`. Fuente: js/data/quotes.js. */\n';

const CORPUS_HEADER =
  '/* corpus.min.js — GENERADO por scripts/build-js.mjs. No editar: se pisa al\n' +
  '   correr `npm run build:js`. Fuente: js/data/corpus.js (a su vez generado\n' +
  '   por scripts/build-web-corpus.py desde data/fase-2/). */\n';

const FASE3_HEADER =
  '/* fase3.min.js — GENERADO por scripts/build-js.mjs. No editar: se pisa al\n' +
  '   correr `npm run build:js`. Fuente: js/data/fase3.js (a su vez generado\n' +
  '   por scripts/build-fase3-data.py desde data/fase-2/). Se pide a pedido\n' +
  '   al acercarse a la sección de resultados, como d3 (ver validation.js). */\n';

const I18N_EN_HEADER =
  '/* i18n-en.min.js — GENERADO por scripts/build-js.mjs. No editar: se pisa al\n' +
  '   correr `npm run build:js`. Fuente: js/data/i18n-en.js (diccionario inglés\n' +
  '   de la página; solo se pide en modo(en) — ver js/core/i18n.js y ADR 0016). */\n';

const IMPOSTOR_HEADER =
  '/* impostor.min.js — GENERADO por scripts/build-js.mjs. No editar: se pisa al\n' +
  '   correr `npm run build:js`. Fuente: js/scene/impostor.js (motor 2.5D de\n' +
  '   degradación intermedia; solo se pide sin WebGL o al colapsar al póster\n' +
  '   — ver js/main.js y ADR 0020). */\n';

const FORMATION_HEADER =
  '/* timeline-formation.min.js — GENERADO por scripts/build-js.mjs. No editar: se pisa al\n' +
  '   correr `npm run build:js`. Fuente: js/sections/timeline-formation.js (partículas\n' +
  '   que forman el gráfico anual; solo se pide al acercarse a Resultados — ADR 0022). */\n';

const FASE3_CITAS_HEADER =
  '/* fase3-citas.min.js — GENERADO por scripts/build-js.mjs. No editar: se\n' +
  '   pisa al correr `npm run build:js`. Fuente: js/data/fase3-citas.js\n' +
  '   (window.FASE3_CITAS; a su vez generado por scripts/build-fase3-data.py).\n' +
  '   Se pide recién al acercarse al explorador por reunión: es el payload\n' +
  '   pesado y los gráficos no lo necesitan (ver validation.js). */\n';

/* El especifier EXACTO 'three' se re-apunta al fuente modular. 'three/addons/*'
   NO se toca: lo resuelve el export map de npm (examples/jsm/*), idéntico a lo
   vendido. Sin esto esbuild resolvería 'three' al build/three.module.js
   monolítico y no habría nada que podar. */
const threeModular = {
  name: 'three-modular',
  setup(b) {
    b.onResolve({ filter: /^three$/ }, (args) =>
      b.resolve('three/src/Three.js', { resolveDir: args.resolveDir, kind: args.kind })
    );
  },
};

async function bundleApp() {
  const result = await build({
    entryPoints: [ENTRY],
    bundle: true,
    write: false,
    format: 'esm',
    target: 'es2022',
    minify: true,
    treeShaking: true,
    plugins: [threeModular],
    logLevel: 'silent',
  });
  if (result.outputFiles.length !== 1) {
    throw new Error('Se esperaba un solo archivo de salida (sin code-splitting).');
  }
  return APP_HEADER + result.outputFiles[0].text;
}

async function minifyQuotes() {
  const src = fs.readFileSync(QUOTES_SRC, 'utf8');
  const { code } = await transform(src, { loader: 'js', format: 'esm', target: 'es2022', minify: true });
  return QUOTES_HEADER + code;
}

async function minifyCorpus() {
  const src = fs.readFileSync(CORPUS_SRC, 'utf8');
  const { code } = await transform(src, { loader: 'js', format: 'esm', target: 'es2022', minify: true });
  return CORPUS_HEADER + code;
}

async function minifyFase3() {
  const src = fs.readFileSync(FASE3_SRC, 'utf8');
  const { code } = await transform(src, { loader: 'js', format: 'esm', target: 'es2022', minify: true });
  return FASE3_HEADER + code;
}

async function minifyI18nEn() {
  const src = fs.readFileSync(I18N_EN_SRC, 'utf8');
  const { code } = await transform(src, { loader: 'js', format: 'esm', target: 'es2022', minify: true });
  return I18N_EN_HEADER + code;
}

async function minifyImpostor() {
  const src = fs.readFileSync(IMPOSTOR_SRC, 'utf8');
  const { code } = await transform(src, { loader: 'js', format: 'esm', target: 'es2022', minify: true });
  return IMPOSTOR_HEADER + code;
}

async function minifyFormation() {
  /* IIFE y no transform: la fuente es un módulo ES (los tests la importan),
     pero viaja como <script> clásico que registra window — un `export`
     suelto en un script clásico es SyntaxError (medido en test:browser). */
  const result = await build({
    entryPoints: [FORMATION_SRC],
    bundle: true,
    write: false,
    format: 'iife',
    target: 'es2022',
    minify: true,
    logLevel: 'silent',
  });
  return FORMATION_HEADER + result.outputFiles[0].text;
}

const DISPERSION_HEADER =
  '/* dispersion.min.js — GENERADO por scripts/build-js.mjs. No editar: se pisa al\n' +
  '   correr `npm run build:js`. Fuente: js/data/dispersion.js (a su vez\n' +
  '   generado por scripts/build-fase3-data.py desde data/fase-2/). Se pide a\n' +
  '   pedido al acercarse a la sección de resultados (ADR 0030). */\n';

const PARTICULAS_HEADER =
  '/* dispersion-particulas.min.js — GENERADO por scripts/build-js.mjs. No\n' +
  '   editar: se pisa al correr `npm run build:js`. Fuente:\n' +
  '   js/sections/dispersion-particulas.js (nube de intervenciones del\n' +
  '   bloque 04; solo se pide al acercarse a Resultados — ADR 0030). */\n';

const TPM_HEADER =
  '/* tpm-particulas.min.js — GENERADO por scripts/build-js.mjs. No editar: se\n' +
  '   pisa al correr `npm run build:js`. Fuente: js/sections/tpm-particulas.js\n' +
  '   (partículas del fondo que forman el tono contra TPM; solo se pide al\n' +
  '   acercarse a Resultados — ADR 0031). */\n';

async function minifyTpm() {
  const src = fs.readFileSync(TPM_SRC, 'utf8');
  const { code } = await transform(src, { loader: 'js', format: 'esm', target: 'es2022', minify: true });
  return TPM_HEADER + code;
}

async function minifyDispersion() {
  const src = fs.readFileSync(DISPERSION_SRC, 'utf8');
  const { code } = await transform(src, { loader: 'js', format: 'esm', target: 'es2022', minify: true });
  return DISPERSION_HEADER + code;
}

async function minifyParticulas() {
  const src = fs.readFileSync(PARTICULAS_SRC, 'utf8');
  const { code } = await transform(src, { loader: 'js', format: 'esm', target: 'es2022', minify: true });
  return PARTICULAS_HEADER + code;
}

async function minifyFase3Citas() {
  const src = fs.readFileSync(FASE3_CITAS_SRC, 'utf8');
  const { code } = await transform(src, { loader: 'js', format: 'esm', target: 'es2022', minify: true });
  return FASE3_CITAS_HEADER + code;
}

/* index.html debe servir js/app.js (no js/main.js ni js/main.min.js) y el
   importmap ya no debe existir (el bundle es autónomo). */
function wiringCheck() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const problems = [];
  if (!html.includes('src="js/app.js')) problems.push('index.html no referencia src="js/app.js"');
  for (const stale of ['src="js/main.js', 'src="js/main.min.js', 'type="importmap"', 'href="js/main.min.js']) {
    if (html.includes(stale)) problems.push(`index.html aún referencia ${stale}`);
  }
  return problems;
}

/* ── Versión de la caché (igual que build-css.mjs) ──────────────────────
   index.html referencia js/app.js con `?v=` en DOS sitios: el <script
   type=module> y el <link rel=modulepreload> que adelanta su descarga. Si
   los dos números no coinciden, el navegador trata el preload como un recurso
   distinto del script y baja app.js DOS veces en la primera visita fría.
   Antes el número se subía a mano, así que se quedaba viejo (135 cuando el
   CSS ya iba por 141): mismo síntoma que en build-css —parece bien en local
   y mal en producción. Aquí se incrementan A LA VEZ cada vez que el contenido
   del bundle cambia, para que preload y script apunten siempre al mismo. */
const HTML = path.join(ROOT, 'index.html');
const APP_V_RE = /(src="js\/app\.js\?v=)(\d+)(")|(href="js\/app\.js\?v=)(\d+)(")/g;

function bumpAppVersion(appChanged) {
  if (!appChanged) return null;
  const html = fs.readFileSync(HTML, 'utf8');
  const versions = [...html.matchAll(APP_V_RE)].map((m) => Number(m[2] ?? m[5]));
  if (!versions.length) {
    console.warn('  aviso: no encontré `js/app.js?v=` en index.html; no toco la versión.');
    return null;
  }
  const nextVersion = Math.max(...versions) + 1;
  const next = html.replace(APP_V_RE, (m, s1, v1, q1, s2, v2, q2) =>
    s1 ? `${s1}${nextVersion}${q1}` : `${s2}${nextVersion}${q2}`
  );
  fs.writeFileSync(HTML, next);
  return nextVersion;
}

const CHECK = process.argv.includes('--check');
const [app, quotes, corpus, fase3, fase3citas, i18nEn, impostor, formation, dispersion, particulas, tpm] =
  await Promise.all([
    bundleApp(),
    minifyQuotes(),
    minifyCorpus(),
    minifyFase3(),
    minifyFase3Citas(),
    minifyI18nEn(),
    minifyImpostor(),
    minifyFormation(),
    minifyDispersion(),
    minifyParticulas(),
    minifyTpm(),
  ]);

if (CHECK) {
  const stale = [];
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== app) stale.push(path.relative(ROOT, OUT));
  if (!fs.existsSync(QUOTES_OUT) || fs.readFileSync(QUOTES_OUT, 'utf8') !== quotes)
    stale.push(path.relative(ROOT, QUOTES_OUT));
  if (!fs.existsSync(CORPUS_OUT) || fs.readFileSync(CORPUS_OUT, 'utf8') !== corpus)
    stale.push(path.relative(ROOT, CORPUS_OUT));
  if (!fs.existsSync(FASE3_OUT) || fs.readFileSync(FASE3_OUT, 'utf8') !== fase3)
    stale.push(path.relative(ROOT, FASE3_OUT));
  if (!fs.existsSync(FASE3_CITAS_OUT) || fs.readFileSync(FASE3_CITAS_OUT, 'utf8') !== fase3citas)
    stale.push(path.relative(ROOT, FASE3_CITAS_OUT));
  if (!fs.existsSync(I18N_EN_OUT) || fs.readFileSync(I18N_EN_OUT, 'utf8') !== i18nEn)
    stale.push(path.relative(ROOT, I18N_EN_OUT));
  if (!fs.existsSync(IMPOSTOR_OUT) || fs.readFileSync(IMPOSTOR_OUT, 'utf8') !== impostor)
    stale.push(path.relative(ROOT, IMPOSTOR_OUT));
  if (!fs.existsSync(FORMATION_OUT) || fs.readFileSync(FORMATION_OUT, 'utf8') !== formation)
    stale.push(path.relative(ROOT, FORMATION_OUT));
  if (!fs.existsSync(DISPERSION_OUT) || fs.readFileSync(DISPERSION_OUT, 'utf8') !== dispersion)
    stale.push(path.relative(ROOT, DISPERSION_OUT));
  if (!fs.existsSync(PARTICULAS_OUT) || fs.readFileSync(PARTICULAS_OUT, 'utf8') !== particulas)
    stale.push(path.relative(ROOT, PARTICULAS_OUT));
  if (!fs.existsSync(TPM_OUT) || fs.readFileSync(TPM_OUT, 'utf8') !== tpm) stale.push(path.relative(ROOT, TPM_OUT));
  const wiring = wiringCheck();
  if (!stale.length && !wiring.length) {
    console.log('  ok   js/app.js, quotes.min.js y corpus.min.js al día · index.html apunta al bundle');
    process.exit(0);
  }
  if (stale.length) {
    console.error(
      '  FALLA estos derivados están desactualizados respecto a sus fuentes:\n' +
        stale.map((f) => `        · ${f}`).join('\n') +
        '\n      Corre `npm run build:js` y sube el resultado con el commit.'
    );
  }
  if (wiring.length) console.error('  FALLA ' + wiring.join('; '));
  process.exit(1);
}

const appChanged = !fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== app;
fs.writeFileSync(OUT, app);
fs.writeFileSync(QUOTES_OUT, quotes);
fs.writeFileSync(CORPUS_OUT, corpus);
fs.writeFileSync(FASE3_OUT, fase3);
fs.writeFileSync(FASE3_CITAS_OUT, fase3citas);
fs.writeFileSync(I18N_EN_OUT, i18nEn);
fs.writeFileSync(IMPOSTOR_OUT, impostor);
fs.writeFileSync(FORMATION_OUT, formation);
fs.writeFileSync(DISPERSION_OUT, dispersion);
fs.writeFileSync(PARTICULAS_OUT, particulas);
fs.writeFileSync(TPM_OUT, tpm);
const version = bumpAppVersion(appChanged);
console.log(
  `  js/app.js + quotes.min.js + corpus.min.js + fase3.min.js + fase3-citas.min.js + i18n-en.min.js + impostor.min.js + timeline-formation.min.js · ${((app.length + quotes.length + corpus.length + fase3.length + fase3citas.length + i18nEn.length) / 1024).toFixed(1)} KiB` +
    ` (app.js ${(app.length / 1024).toFixed(1)} KiB → gzip ${(gzipSync(app).length / 1024).toFixed(1)} KiB` +
    ` · quotes.min.js ${(quotes.length / 1024).toFixed(1)} KiB · corpus.min.js ${(corpus.length / 1024).toFixed(1)} KiB` +
    ` · fase3.min.js ${(fase3.length / 1024).toFixed(1)} KiB · fase3-citas.min.js ${(fase3citas.length / 1024).toFixed(1)} KiB` +
    ` · i18n-en.min.js ${(i18nEn.length / 1024).toFixed(1)} KiB → gzip ${(gzipSync(i18nEn).length / 1024).toFixed(1)} KiB` +
    ` · impostor.min.js ${(impostor.length / 1024).toFixed(1)} KiB → gzip ${(gzipSync(impostor).length / 1024).toFixed(1)} KiB` +
    ` · timeline-formation.min.js ${(formation.length / 1024).toFixed(1)} KiB → gzip ${(gzipSync(formation).length / 1024).toFixed(1)} KiB` +
    ` · dispersion.min.js ${(dispersion.length / 1024).toFixed(1)} KiB → gzip ${(gzipSync(dispersion).length / 1024).toFixed(1)} KiB` +
    ` · dispersion-particulas.min.js ${(particulas.length / 1024).toFixed(1)} KiB → gzip ${(gzipSync(particulas).length / 1024).toFixed(1)} KiB` +
    ` · tpm-particulas.min.js ${(tpm.length / 1024).toFixed(1)} KiB → gzip ${(gzipSync(tpm).length / 1024).toFixed(1)} KiB)` +
    (version ? ` · caché ?v=${version}` : ' · sin cambios')
);
