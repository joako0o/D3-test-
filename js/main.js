/* main.js — punto de entrada de la escena y del scrollytelling.
 *
 * Vivia como <script type="module"> dentro de index.html (4.713 lineas).
 * Al moverlo aqui, OJO con las rutas:
 *   - los import relativos se resuelven contra ESTE archivo (js/),
 *   - fetch(), los GLB y el importmap se resuelven contra index.html (raiz).
 * Por eso los módulos de escena viven en js/scene/, la lógica pura en
 * js/core/ y el código no usado en js/legacy/.
 *
 * Ver README.md > "Como se trabaja en este repo" antes de anadir codigo.
 * (El ?v= de app.js se sube solo en scripts/build-js.mjs; no tocar a mano.)
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { initFigureSystem } from './scene/figures.js';
import { buildCentralBankDoor } from './scene/build-door.js';
import { CONFIG, HERO_DOOR_LOCKUP, HERO } from './core/config.js';
import { getViewportSize, getViewportSnapshot, isCompactWidth } from './core/viewport.js';
import {
  selection, activeQuoteIndex, isPinned, peekQuote, clearPeek, pinQuote, clearSelection,
  voiceFocus, focusReturn, particleFocus,
} from './core/interaction-state.js';
/* Las tres secciones de datos (navegador de actas, voces, línea de tiempo
   y la muestra de El método) NO se importan aquí.
   Se cargan con `import()` dinámico y se construyen DESPUÉS de la primera
   pinta, desde js/core/deferred-boot.js: son ~1.500 nodos entre SVG de D3,
   tarjetas y ScrollTriggers que nadie ve en la portada y que antes se
   construían antes de que el navegador pintara nada. Cada `init…` se importa
   en el punto del archivo donde se llamaba, para que el orden de creación de
   los ScrollTrigger —que es parte del contrato del relato— siga leyéndose
   igual que antes. */
import {
  deferBoot, onDeferredBootDone, flushDeferredBoot, deferredBootDone,
} from './core/deferred-boot.js';
import {
  particleRandom, getQuoteAxisSentiment, frameDamp, frameDampT,
  wrapQuote, isComunicado, corpusSummary, corpusAnalyzableTotal,
} from './core/utils.js';
import { getBridgeReveal, getCameraOrbitOffset, getCompanionOffset, getCompanionProgress, getDoorwayFunnelMix, getDoorwaySwarmLead, getDoorwaySwarmPhase, getHeraldPathProgress, getOrbitOffset, getQuadraticPoint3D, getTrailProgress, getViewportTarget } from './core/transition-geometry.js';
import { PERIOD_START, PERIOD_END, PERIOD_YEARS, PERIOD_SPAN } from './core/period.js';
import {
  awaitLangDict, applyStaticTranslations, initLangToggle,
  setLang, snapshotStatic, restoreStatic,
  onLanguageChange, runLanguageRefreshers,
  updateLangToggle, setLangToggleBusy,
  tr, fmtInt, DEC_SEP, quoteDateLabel, isEN,
} from './core/i18n.js';

/* Idioma de la página (es/en; ver js/core/i18n.js y el ADR 0016): si toca
   inglés, el diccionario se baja y el HTML servido se traduce ANTES de
   construir escena, animaciones y secciones — la cortina de carga tapa la
   portada durante el arranque, así que no hay destello en español visible.
   En español esto no pide nada ni cambia nada. Las citas quedan literales
   en español en ambos idiomas. */
await awaitLangDict();
/* La foto del HTML en español se toma ANTES de aplicar el inglés (o en el
   primer intercambio desde español): es lo que permite volver sin recargar. */
snapshotStatic();
applyStaticTranslations();

/* Estado del intercambio en caliente (switchLanguageHot, más abajo): un clic
   en el toggle durante el arranque queda en cola y se aplica en cuanto el
   módulo termina de construirse. */
let pageReady = false;
let queuedLanguageToggle = false;
let languageSwitching = false;
/* Constantes de la barra de herramientas (initShareTools, más abajo):
   van ANTES de la llamada porque el módulo las lee al ejecutarse el
   arranque — declaradas después llegarían undefined (sin TDZ en el bundle). */
const GITHUB_URL = '';
const SHARE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>';
const CHECK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
initLangToggle(() => { switchLanguageHot(); });
initShareTools();

/* Los timelines de la escena se crean durante la inicialización de los
   gráficos. Registrar los plugins antes de construir cualquiera de ellos
   evita que el primer scroll-trigger nazca como una propiedad ignorada. */
gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
CustomEase.create("cinematicIn", "0.22,1,0.36,1");
CustomEase.create("cinematicOut", "0.61,1,0.88,1");
CustomEase.create("cinematicInOut", "0.65,0,0.35,1");
CustomEase.create("cinematicSilk", "0.45,0.05,0.55,0.95");
CustomEase.create("cinematicSnap", "0.16,1,0.3,1");

/* ────────────────────────────────
   Entrar siempre por la portada
────────────────────────────────
   Sin esto el navegador restaura el scroll de la visita anterior y la página
   "nace" a mitad de documento. Eso deja dos cosas mal a la vez: el lector
   aterriza sin contexto y la escena arranca con scatterProgress=1, o sea con
   la moneda invisible y Lenis desincronizado del scroll real; al subir rápido
   al inicio ese estado puede tardar en reconverger. Forzamos el inicio arriba
   antes de que se creen observadores, ScrollTriggers y Lenis, para que todo se
   inicialice contra un scroll 0 coherente. */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);
/* La restauración del reload ocurre ANTES de que este módulo corra, así que el
   scrollTo de arriba puede llegar tarde: en `load` el usuario aún no ha podido
   interactuar, de modo que cualquier scroll distinto de 0 es una restauración
   y lo devolvemos a la portada (observadores, ScrollTrigger y Lenis convergen
   con el evento de scroll resultante). */
window.addEventListener('load', () => { if (window.scrollY !== 0) window.scrollTo(0, 0); });
/* bfcache (atrás/adelante) también restaura el scroll: lo mismo. */
window.addEventListener('pageshow', (e) => { if (e.persisted) window.scrollTo(0, 0); });

/* ────────────────────────────────
   Modo debug: solo con ?debug en la URL se muestran los HUDs
   (panel de debug, scrubber lateral, indicador de sección).
──────────────────────────────── */
const DEBUG_MODE = /[?&]debug\b/.test(location.search);
if (!DEBUG_MODE) {
  ['debugPanel', 'timelineScrubber', 'figureCabinet'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
} else {
  const cabinet = document.getElementById('figureCabinet');
  if (cabinet) cabinet.style.display = 'block';
}

/* ────────────────────────────────
   Detección de capacidades del dispositivo
   (WebGL no se sondea aparte: la sonda pedía un contexto en un canvas
   desechable y costaba 1,6 s de arranque en el perfil de CPU —crear un
   contexto es lo caro, no el renderer—. El `new WebGLRenderer` de abajo ya
   va en try/catch y deja `renderer = null` si no hay WebGL.)
──────────────────────────────── */
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const animMul = reduceMotion ? 0 : 1;

/* ────────────────────────────────
   Pintar ANTES de construir la escena
────────────────────────────────
   Todo lo que sigue —crear el contexto WebGL, generar el environment con
   PMREM, construir la puerta, rellenar los búferes de partículas, registrar
   los ScrollTrigger— ocurre de forma SÍNCRONA en la evaluación de este
   módulo. Si el JS ya está en caché (segunda visita) main.js arranca en cuanto
   termina de parsearse, o sea ANTES de la primera pinta: la cortina de carga y
   el <h1> del hero aparecen recién cuando todo ese trabajo terminó.

   `await` en el nivel superior del módulo (los módulos lo permiten) cede el
   hilo: el navegador pinta la cortina y la portada, y recién después seguimos.
   El coste, si el navegador no iba a pintar de todos modos, es como máximo los
   100 ms del `race` de abajo.

   OJO con cómo se mide esto: aquí no se ve. Con el servidor local respondiendo
   al instante, el navegador pinta a los ~0,7 s en las dos versiones (caché
   fría) porque three.js tarda más en llegar que el resto del módulo en
   evaluarse. Con caché llena manda el raster por software. El cambio se nota
   en un navegador real, con la red rápida y el JS en caché.

   Dos rAF y no `setTimeout(0)`: un rAF se sirve al PRINCIPIO del frame, antes
   de pintar, así que el anidado es el que garantiza que ya hubo una pinta
   (misma razón que documenta `breathe()` más abajo).
   El `race` contra 100 ms es la red de seguridad: en una pestaña en segundo
   plano rAF no se dispara nunca, y en un equipo muy lento dos frames pueden
   tardar bastante más que el beneficio que se busca. Pasado ese plazo se
   sigue igual —se pierde la pinta anticipada, no la página. */
await Promise.race([
  new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
  new Promise((resolve) => setTimeout(resolve, 100)),
]);

const canvas = document.getElementById('canvas');
const loadEl = document.getElementById('load');
/* ¿Ya se levantó la cortina de carga? Mientras está arriba el canvas vive
   DETRÁS de un fondo opaco (#load): dibujarlo no aporta ningún píxel visible
   y cuesta carísimo. Medido con scripts/perf/mint-curtain.mjs y
   scripts/perf/startup.mjs: los primeros renders reales —que corren desde
   que este módulo se evalúa, con la cortina aún puesta— estrenaban programas
   de shaders DENTRO del frame (WebGLUniforms: 2,4-3,1 s seguidos de hilo
   principal) y además saturaban el rasterizador, así que el compositor no
   llegaba a producir fotogramas de la cortina: la acuñación se veía
   CONGELADA justo cuando más falta hace que gire. Con el render apagado
   hasta que la cortina se levanta, TODO el estreno de programas ocurre en
   warmUpScene() —que cede el hilo programa a programa— y el compositor
   queda libre para animar la moneda. */
let curtainUp = false;
/* Fase de la cortina "archivo": un solo punto de verdad para el texto de
   estado (loadPhase) y el evento experience:phase, para que cualquier
   instrumento externo pueda seguir el arranque real. */
/* Sin WebGL (renderer=null) el aviso de la versión simplificada es el único
   texto de fase que debe leerse: se anuncia una vez y este flag impide que
   el «Listo para explorar» del levantamiento (o el aviso de carga lenta) lo
   pise antes de que el lector lo vea. La cortina se levanta igual. */
let webglFallbackPhase = false;
function setLoadPhase(text) {
  if (webglFallbackPhase) return;
  const el = document.getElementById('loadPhase');
  if (el && el.textContent !== text) el.textContent = text;
  /* Una oración larga como rótulo en mayúsculas salta de línea alineada a la
     izquierda y se ve descentrada: .is-sentence la presenta como mensaje
     centrado (ver .load-phase en css/19-stage-closing.css). */
  el?.classList.toggle('is-sentence', text.length > 42);
  try { window.dispatchEvent(new CustomEvent('experience:phase', { detail: text })); } catch { /* sin CustomEvent no pasa nada */ }
}
let heroEntrancePlayed = false;
/* Piezas que entran con el fade del hero. Lista unica: el ocultado inicial
   (al cargar el script) y la linea temporal de entrada deben apuntar a lo
   mismo — si difieren, algo queda invisible o parpadea. */
const HERO_INTRO_SELS = ['.top', '.hero-title h1', '.hero-title p', '.scroll-hint'];
/* Entrada del hero, versi\u00f3n sobria: la ceremonia YA la hace la cortina
   ("Abriendo el archivo"), as\u00ed que el texto no necesita la suya. La
   primera versi\u00f3n tra\u00eda al titular desde abajo con desenfoque
   (blur 14px\u2192n\u00edtido + y:36, 1,5 s): doble ceremonia y el \u00faltimo gesto
   "de plantilla" que quedaba \u2014 el lector ped\ueda el texto de una. Ahora
   solo OPACIDAD: fades cortos (0,6\u20130,7 s) con un escalonado de ~0,2 s
   entre piezas, que no se percibe como efecto sino como orden \u2014 el
   texto "ya estaba ah\u00ed" cuando el tel\u00f3n termina de subir. Nada se
   desplaza, nada se enfoca. Apunta a los HIJOS (.hero-title h1/p) y no
   al contenedor, para no pelear con el heroGroup de GSAP que desvanece
   el contenedor al hacer scroll. Con reduced-motion no se hace nada:
   el contenido ya est\u00e1 visible en su estado natural.

   El ocultado previo NO vive en playHeroEntrance: esa funcion corre 250 ms
   DESPUES de empezar a disolverse la cortina (liftCurtain), y si las piezas
   se ocultan ahi se ven un instante a opacidad plena y luego saltan a 0
   antes del fade — parpadeo que delata el truco. El opacity:0 se aplica al
   cargar el script, con la cortina aun tapandolo todo, y la entrada solo
   sube a 1. */
function playHeroEntrance() {
  if (heroEntrancePlayed || reduceMotion || typeof gsap === 'undefined') return;
  heroEntrancePlayed = true;
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
  tl.to('.top', { opacity: 1, duration: 0.6 }, 0.1)
    .to('.hero-title h1', { opacity: 1, duration: 0.7 }, 0.25)
    .to('.hero-title p', { opacity: 1, duration: 0.7 }, 0.45)
    .to('.scroll-hint', { opacity: 1, duration: 0.6 }, 0.75)
    /* Al terminar se limpia el inline: sin restos que creen contexto de
       apilamiento tras la entrada. */
    .set(HERO_INTRO_SELS, { clearProps: 'opacity' });
}
function liftCurtain() {
  curtainUp = true;
  setLoadPhase(tr('Listo para explorar'));
  try { window.dispatchEvent(new Event('experience:ready')); } catch { /* idem */ }
  if (loadEl) loadEl.classList.add('hidden');
  /* La entrada espera a que la cortina empiece a disolverse para que el
     titular emerja DE la cortina, no detrás de ella. */
  setTimeout(playHeroEntrance, 250);
}
const haloWrap = document.getElementById('haloWrap');
const objectReflection = document.getElementById('objectReflection');
const scrollHint = document.getElementById('scrollHint');
const heroEl = document.getElementById('hero');
const heroTitle = document.querySelector('.hero-title');

/* Las piezas del hero nacen OCULTAS aqui, al cargar el script, mientras la
   cortina todavia tapa toda la pantalla. Si el ocultado esperara a
   playHeroEntrance (250 ms despues de empezar a disolverse la cortina), el
   titular se veria un instante a opacidad plena y luego saltaria a 0 antes
   del fade: un parpadeo visible. Con reduced-motion no se toca nada: el
   contenido queda visible en su estado natural. */
if (!reduceMotion && typeof gsap !== 'undefined') gsap.set(HERO_INTRO_SELS, { opacity: 0 });

/* En algunos teléfonos la captura física puede ser mucho más ancha que el
   viewport CSS por el DPR/zoom. El CSS ve el ancho lógico, pero el titular se
   percibe grande en la pantalla. Ajustamos solo ese caso usando el ancho
   lógico efectivo y dejamos desktop bajo control de CSS. */
function syncHeroTitleType() {
  const title = heroTitle?.querySelector('h1');
  if (!title) return;
  const dpr = Math.max(window.devicePixelRatio || 1, 1);
  const effectiveWidth = window.innerWidth / dpr;
  if (effectiveWidth <= 900) {
    const px = THREE.MathUtils.clamp(effectiveWidth * 0.04, 16, 24);
    title.style.setProperty('font-size', `${px}px`, 'important');
    title.style.setProperty('line-height', '1.16', 'important');
  } else {
    title.style.removeProperty('font-size');
    title.style.removeProperty('line-height');
  }
}
syncHeroTitleType();
function syncCompactObjectiveType() {
  const title = document.getElementById('stageObjectiveTitle');
  const paragraph = document.getElementById('stageObjectiveParagraph');
  const dpr = Math.max(window.devicePixelRatio || 1, 1);
  const effectiveWidth = window.innerWidth / dpr;
  const compact = effectiveWidth <= 900 || window.innerHeight <= 760;
  if (compact) {
    const titlePx = THREE.MathUtils.clamp(effectiveWidth * 0.04, 15, 20);
    const paragraphPx = THREE.MathUtils.clamp(effectiveWidth * 0.032, 14, 17);
    title?.style.setProperty('font-size', `${titlePx}px`, 'important');
    paragraph?.style.setProperty('font-size', `${paragraphPx}px`, 'important');
    paragraph?.style.setProperty('line-height', '1.32', 'important');
  } else {
    title?.style.removeProperty('font-size');
    paragraph?.style.removeProperty('font-size');
    paragraph?.style.removeProperty('line-height');
  }
}
syncCompactObjectiveType();
window.addEventListener('resize', syncHeroTitleType);
window.addEventListener('resize', syncCompactObjectiveType);
if (window.visualViewport) window.visualViewport.addEventListener('resize', syncHeroTitleType);

let currentStage = 1;
function setStage(stage) {
  if (stage === currentStage) return;
  currentStage = stage;
  if (stage === 1) {
    haloWrap.classList.remove('hidden-stage');
    scrollHint.classList.remove('hidden');
  } else {
    haloWrap.classList.add('hidden-stage');
    scrollHint.classList.add('hidden');
  }
  if (coin.children.length > 0) coin.visible = (stage === 1) && coinFade > 0.01;
}

/* El cursor de reposo es SIEMPRE la pluma (css/30-polish-wow.css, en
   html): ni el hero ni las etapas lo pisan. La única excepción dinámica
   es el agarre — 'grabbing' solo MIENTRAS se arrastra la escena— y el
   pointer puntual sobre una partícula (updateHover). */


const stageObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    /* El hero informa también al SALIR: un salto instantáneo (ancla,
       scrollTo, restauración de posición) cruza el 45 % sin que ninguna
       sección "entre" a tiempo, y la etapa quedaba pegada en 1 — con la
       mano de arrastre puesta a mitad del relato. */
    if (entry.target === heroEl) {
      setStage(entry.isIntersecting ? 1 : 2);
      return;
    }
    if (!entry.isIntersecting) return;
    /* Las partículas se interactúan desde listeners globales (window),
       no desde el canvas fijo: así se pueden presionar aunque un marco o
       una sección esté visualmente por encima, sin bloquear el scroll. */
    setStage(2);
  });
}, { threshold: 0.45 });
stageObserver.observe(heroEl);
document.querySelectorAll('.stage-voices, .stage-pipeline, .stage-timeline, .stage-closing, .stage-results, #stageObjective, #stageRoomContainer')
  .forEach(el => stageObserver.observe(el));

const scene = new THREE.Scene();
const camBaseY = 0.7;
scene.fog = new THREE.FogExp2(CONFIG.door?.fog ?? 0x0a0e1a, 0);
const initialVp = getViewportSnapshot();
const camera = new THREE.PerspectiveCamera(CONFIG.camera.fov, initialVp.width / initialVp.height, 0.1, 100);
camera.position.set(CONFIG.camera.x, CONFIG.camera.y, CONFIG.camera.z);
camera.lookAt(0, HERO_DOOR_LOCKUP ? 0.95 : 0.7, HERO_DOOR_LOCKUP ? -0.25 : 0);

let renderer = null;
/* ═══════════════════════════════════════════════════════════════
   TIER DE CALIDAD — quién paga el 3D completo
═══════════════════════════════════════════════════════════════
   La escena es ligera en triángulos (puerta ~3,3k, moneda ~18k); el
   coste por frame son PÍXELES: DPR × antialias × materiales PBR ×
   luces por fragmento. Una GPU integrada (Intel HD/UHD, Adreno o
   Mali de entrada) rellena esos píxeles 4–8× más lento que una dGPU,
   y eso es lo que se lee como "la moneda y la puerta van lentas,
   pero las secciones D3 vuelan": el DOM es barato, el canvas no.
   Tres capas, de la más barata a la más radical:
   1. Techo de DPR por memoria declarada (deviceMemory ≤ 4: además
      sin MSAA — 4 muestras a DPR 1,25 son ~6× el coste de fragmento
      de un búfer plano a 1,0).
   2. GPU conocida débil (nombre leído del contexto REAL, sin
      segunda sonda: un contexto desechable cuesta ~1,6 s de
      arranque, medido) → arrancar a DPR 1,0 de entrada.
   3. DPR adaptable con la métrica correcta — el tiempo REAL de
      frame, no el coste de CPU de render() (ver animate()).
   Y si aun así no alcanza: MODO PÓSTER — el 3D se congela como
   imagen fija y la historia sigue en el DOM (ver enterPosterMode).
   En headless (shots/perf/hero:check) nada de esto cambia: el
   harness ya va a DPR 1 y la lógica queda desactivada, para que
   las mediciones no se muevan. */
const IS_HEADLESS = /HeadlessChrome|Headless/.test(navigator.userAgent);
/* Tier de CPU (Chrome 152+, estable agosto 2026): `navigator.cpuPerformance`.
   Nivel 0–4 clasificado por el propio navegador, con entropía a propósito
   baja (0 = "desconocido", que la spec manda tratar como capaz; se planifica
   para niveles 5+). Es la ÚNICA señal disponible ANTES de crear el contexto:
   el antialias se fija en la creación y el nombre de la GPU solo se conoce
   después, y sondear con un contexto desechable cuesta 1,6 s (medido).
   Nivel 1 —"básicamente usable", según el propio ejemplo de la spec— se
   trata como LOW_MEM: sin MSAA + techo de DPR 1,0. GitHub Pages es HTTPS,
   requisito de la API. */
const CPU_TIER = (typeof navigator.cpuPerformance === 'number') ? navigator.cpuPerformance : 0;
const LOW_MEM = ((typeof navigator.deviceMemory === 'number') && navigator.deviceMemory <= 4) || CPU_TIER === 1;
let dprCap = Math.min(window.devicePixelRatio || 1, LOW_MEM ? 1 : 1.25);
let adaptiveDpr = dprCap;
/* Estado del modo póster (se declara aquí, no junto a animate(),
   porque los handlers de contexto perdido de abajo lo consultan). */
let posterMode = false;
let perfAvgMs = 0;
/* Motor impostor 2.5D (payload diferido, ADR 0020): nivel intermedio entre
   WebGL y póster. Se inyecta como <script> solo cuando hace falta (sin
   WebGL, en tier lite con la cortina ya levantada, o al colapsar al póster)
   — espejo del patrón de js/data/i18n-en.min.js en core/i18n.js. La promesa
   se cachea: inyectar el mismo script dos veces no se hace. */
let impostorPromise = null;
function loadImpostorModule() {
  if (!impostorPromise) {
    impostorPromise = new Promise((resolve) => {
      const W = /** @type {any} */ (window);
      if (W.__rpmImpostor && W.__rpmImpostor.libReady) { resolve(true); return; }
      let settled = false;
      const done = (/** @type {boolean} */ v) => { if (!settled) { settled = true; resolve(v); } };
      const script = document.createElement('script');
      script.src = 'js/impostor.min.js';
      script.async = true;
      script.onload = () => done(!!(W.__rpmImpostor && W.__rpmImpostor.libReady));
      script.onerror = () => done(false);
      document.head.appendChild(script);
      /* Red de seguridad: un payload colgado no puede frenar el degradado. */
      setTimeout(() => done(!!(W.__rpmImpostor && W.__rpmImpostor.libReady)), 4000);
    });
  }
  return impostorPromise;
}
function engageImpostor(reason, canvasEl) {
  return loadImpostorModule().then((ok) => {
    const W = /** @type {any} */ (window);
    if (!ok || !W.__rpmImpostor || typeof W.__rpmImpostor.engage !== 'function') return false;
    return W.__rpmImpostor.engage(reason, canvasEl).then((bien) => !!bien).catch(() => false);
  }).catch(() => false);
}
{
  try {
    /* Los ornamentos de la puerta viven en pocos píxeles; con antialias=false
       los filetes y aristas se rompen justo donde necesitamos legibilidad.
       En LOW_MEM se sacrifica el MSAA primero: es lo que más multiplica
       el coste por píxel y lo que menos se nota en esta escena. */
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !LOW_MEM, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(adaptiveDpr);
    renderer.setSize(initialVp.width, initialVp.height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = CONFIG.exposure;
    renderer.shadowMap.enabled = false;
    /* Three.js pregunta al driver por el log de CADA shader la primera vez que
       usa un programa, para avisar de errores de compilación. En producción eso
       es trabajo tirado: medido con `npm run perf`, getShaderInfoLog +
       getProgramInfoLog eran 13,5 s de los 19,5 s que el hilo principal estuvo
       ocupado en 92 s de scroll (69 %), y la peor tarea larga —11 s de página
       congelada al empezar a bajar— era exactamente eso. Con `?debug` se
       conserva el aviso, que es cuando hace falta. */
    renderer.debug.checkShaderErrors = DEBUG_MODE;
  } catch (e) {
    renderer = null;
  }
}

/* Gancho de revisión (ADR 0020): ?impostor=1 fuerza el nivel 2.5D aun con
   WebGL sano, para inspeccionarlo en cualquier máquina sin esperar a que
   el adaptativo colapse. Sin el parámetro no se pide nada. */
if (new URLSearchParams(window.location.search).has('impostor')) {
  engageImpostor('forced', canvas);
}

if (!renderer) {
  /* Solo la fase: la estructura de la cortina (moneda, título, barra) se queda. */
  if (document.getElementById('loadPhase')) setLoadPhase(tr('Tu dispositivo no soporta WebGL. Se muestra una versión simplificada.'));
  else loadEl.innerHTML = '<span style="opacity:.9">' + tr('Tu dispositivo no soporta WebGL. Se muestra una versión simplificada.') + '</span>';
  webglFallbackPhase = true;
  /* Nivel intermedio (ADR 0020): en vez de quedarse solo el aviso, se
     intenta el escenario 2.5D animado; si entra, el módulo retira el texto
     por su cuenta (setLoadPhase ya no escribe con el fallback activo). */
  engageImpostor('nogl', canvas);
}

// WebGL context loss handler
if (renderer) {
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    /* El modo póster pierde el contexto A PROPÓSITO (para liberar VRAM):
       el canvas conserva el último frame pintado y no hay que asustar. */
    if (posterMode) return;
    if (document.getElementById('loadPhase')) setLoadPhase(tr('Conexión WebGL perdida. Recargue la página.'));
    else loadEl.innerHTML = '<span style="opacity:.9">' + tr('Conexión WebGL perdida. Recargue la página.') + '</span>';
    loadEl.style.display = 'flex';
  }, false);

  canvas.addEventListener('webglcontextrestored', () => {
    if (posterMode) return; // no restaurar: la escena ya no se va a pintar
    window.location.reload();
  }, false);
}

/* Nombre de la GPU, leído del contexto PRINCIPAL: cero coste (no se crea
   contexto de sonda — medido: ~1,6 s de arranque, y es justo lo que este
   proyecto dejó de hacer). Si es una iGPU conocida débil, el techo baja a
   DPR 1,0 y se aplica YA: la cortina de carga aún está arriba, así que el
   cambio no se ve como un tirón, sino como un arranque más ligero.
   La lista es conservadora, lo que de verdad se nota: Intel HD/UHD y TODOS
   los Iris (incluido el Xe), Adreno de entrada, Mali antiguos, y los
   renderizadores por software SwiftShader/llvmpipe. El Iris Xe se sumó
   después del reporte 2026-09-13: es una iGPU y a DPR 1,5 renderiza 2,25×
   los píxeles de DPR 1,0 — ese relleno era justo lo que se arrastraba en
   los portátiles, y arrancar a 1,0 (tier lite) lo evita sin esperar a que
   el paso adaptable lo descubra a los 90 frames. `.{0,6}` y no un espacio
   fijo porque el string real trae el símbolo entre nombre y generación:
   "Intel(R) Iris(R) Xe Graphics" (Windows/ANGLE) o "Intel Iris Xe"
   (macOS); con espacio fijo los Iris Plus/Pro de Windows ("Iris(R) Plus")
   se colaban en el tier high por el mismo hueco, así que el tramo leniente
   cubre los tres. Un Adreno 650+ NO entra aquí: para él ya está el paso
   adaptable por tiempo real de frame. */
let gpuName = '';
let weakGpu = false;
const WEAK_GPU_RE = /intel.*(hd graphics|uhd graphics|iris.{0,6}(xe|plus|pro)|gen[5-9])|adreno.*\b(3\d\d|4\d\d|5[01]\d|6[01]\d|64\d)\b|powervr|mali-t\d{2}|swiftshader|llvmpipe/i;
if (renderer) {
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) gpuName = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    weakGpu = WEAK_GPU_RE.test(gpuName);
  } catch { /* sin la extensión, el paso adaptable decide solo */ }
}
if (weakGpu && !IS_HEADLESS) {
  dprCap = Math.min(dprCap, 1);
  adaptiveDpr = dprCap;
  const vpNow = getViewportSnapshot();
  renderer.setPixelRatio(adaptiveDpr);
  renderer.setSize(vpNow.width, vpNow.height, false);
}
/* Batería (techo blando, ahorro de energía): un portátil con batería baja
   también está limitando por calor, y el lector está pagando la energía.
   Si hay señal (Chrome/Edge, HTTPS; la API sigue disponible en 2026),
   batería ≤ 20 % y sin cargador → el techo de DPR baja a 1,0 y el
   adaptable trabaja dentro de ese techo (ya sabe bajar/subir solo).
   Solo se consulta una vez al arranque: si se enchufa más tarde se queda
   el modo conservador hasta recargar, que es un estado seguro. */
if (renderer && typeof navigator.getBattery === 'function' && !IS_HEADLESS) {
  navigator.getBattery().then((battery) => {
    if (battery && !battery.charging && battery.level <= 0.2 && dprCap > 1) {
      dprCap = Math.min(dprCap, 1);
      applyAdaptiveDpr(Math.min(adaptiveDpr, dprCap));
    }
  }).catch(() => { /* sin la API (Firefox/Safari), nada cambia */ });
}
/* Diagnóstico en caliente para `?debug` (y para depurar en un portátil
   concreto sin abrir consola):
   `window.__D3_PERF.tier / .gpu / .dpr / .cap / .poster / .avgMs`. */
window.__D3_PERF = {
  get gpu() { return gpuName; },
  get tier() { return !renderer ? 'none' : (weakGpu || LOW_MEM) ? 'lite' : 'high'; },
  lowMem: LOW_MEM,
  cpuTier: CPU_TIER,
  headless: IS_HEADLESS,
  get armed() { return adaptiveArmed; },
  get frames() { return frameCount; },
  get samples() { return frameSamples.length; },
  get dpr() { return adaptiveDpr; },
  get cap() { return dprCap; },
  get poster() { return posterMode; },
  get impostor() { const W = /** @type {any} */ (window); return !!(W.__rpmImpostor && W.__rpmImpostor.engaged); },
  get avgMs() { return perfAvgMs; },
};

if (renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
}

/* ────────────────────────────────
   Precalentado de la escena
────────────────────────────────
   La primera vez que un material se dibuja pasan dos cosas caras y
   SÍNCRONAS: three.js compila y enlaza su programa, y el navegador sube sus
   texturas a la GPU. Si eso ocurre mientras el lector baja, se ve como un
   tirón — y ocurría: medido con `npm run perf`, el scroll entero se gastaba
   13,5 s en getProgramParameter y hasta 10 s en texSubImage2D, con una tarea
   larga de 11 s justo al empezar a bajar (la página congelada).

   Aquí se paga todo de una vez, con la cortina de carga todavía encima.

   Se compila en los DOS estados de luces del relato —la puerta encendida y
   apagada— porque el número de luces visibles forma parte de la clave con la
   que three.js cachea los programas: si solo se precalienta uno de los dos,
   el otro se compila en mitad del cruce a La Sala, que es justo lo que se
   quiere evitar. Las texturas se suben una sola vez cada una (uuid). */
const TEXTURE_SLOTS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap',
  'emissiveMap', 'bumpMap', 'alphaMap', 'displacementMap', 'lightMap', 'envMap'];
const warmedTextures = new Set();

let warmUpRuns = 0;
/* Visibilidad original de las luces de la moneda mientras el precalentado
   recorre sus estados (se restaura en el `finally`). */
let coinLightsWas = null;
let warmUpChain = null;
/* true mientras el precalentado espera a que los programas enlacen en
   segundo plano: `renderScene` no dibuja en ese intervalo (ver
   `warmUpLightStates`). */
let warmUpRenderHold = false;
/* Pase completo (escena entera) encolado y raíces encoladas para pases
   acotados a un subárbol (puerta, figuras). Un pase completo satisface
   también las raíces encoladas: al correr, las limpia. */
let warmUpQueuedFull = false;
/** @type {Set<object>} */
const warmUpPendingRoots = new Set();
/* Escena lista (markStagePrimed, desde manager.onLoad; el pase que destraba
   la cortina es el del hero —moneda+puerta—, ADR 0021)
   cuando la puerta ya se construyó). Antes de esto, un aviso de
   precalentado NO corre un pase: compilar sobre el elenco a medio montar
   desperdicia el pase entero (medido: 8,2 s sobre placeholders + 1,9 s tras
   la puerta). Los avisos tempranos esperan en stageWaiters; las raíces que
   llegan tarde (figuras reales) se calientan con pases acotados. */
let stagePrimed = false;
/** @type {Array<() => void>} */
let stageWaiters = [];

/* Ceder el hilo principal entre fases. Antes el precalentado era UNA sola
   tarea: la sonda del arranque midió 2 631 ms de bloqueo continuo con la
   moneda "acuñando" encima, y 15 frames en 6 s no es una animación, es una
   foto. Cada `breathe` deja pintar.

   `setTimeout(0)` y no `requestAnimationFrame`: rAF se sirve al principio del
   siguiente frame, así que encadenar fases con rAF las deja todas dentro del
   mismo presupuesto y no garantiza un paint entre medias. */
const breathe = () => new Promise((resolve) => setTimeout(resolve, 0));

/* opts.root: pase acotado a ese subárbol (puerta, figuras) en vez de la
   escena entera. Los avisos de contenido que llega tarde piden su raíz; el
   pase de la cortina pide solo el hero (moneda+puerta); el completo corre tras levantarla (ADR 0021). */
function warmUpScene(opts) {
  if (!renderer) return Promise.resolve();
  const root = opts?.root || null;
  if (!stagePrimed) {
    /* Antes del pase completo el aviso no corre ningún pase: queda en espera
       (markStagePrimed lo resuelve con el drenaje posterior). Correrlo ahora
       calentaría placeholders y, cuando llegara el contenido, tocaría repetir
       el pase entero — el coste que este gate elimina. */
    if (root) warmUpPendingRoots.add(root); else warmUpQueuedFull = true;
    return new Promise((resolve) => { stageWaiters.push(resolve); });
  }
  /* Las figuras y la moneda/puerta avisan por separado y pueden caer a la vez.
     Siendo síncrono el precalentado no se solapaba; ahora sí podría.

     OJO con "optimizar" esto fusionando pases: se probó compartir una sola
     promesa si ya había un pase en vuelo y `npm run perf` lo cazó — los tres
     pases de 659/405/217 ms se volvieron uno de 3 253 ms y aparecieron 5
     createProgram DENTRO del scroll. El mecanismo, para quien lo lea: `compile`
     recorre los MATERIALES con `scene.traverse` (todos, visibles u ocultos) pero
     recoge las LUCES con `traverseVisible` (three.module.js:29390 y 29344), así
     que un pase temprano calienta esos materiales con el juego de luces de ese
     instante y no con el que se usará después. Cada aviso merece su pase
     entero; lo único que se evita es que dos corran a la vez, y el que llega
     durante un pase se encola.

     La promesa devuelta se resuelve cuando la cola queda vacía, no al terminar
     el primer pase: quien la espera (la cortina) no debe destaparse con un
     precalentado todavía en marcha. Un aviso con raíz no repite lo que un
     pase completo ya encolado va a cubrir: al correr, el pase completo
     limpia las raíces pendientes. */
  if (root) warmUpPendingRoots.add(root); else warmUpQueuedFull = true;
  if (warmUpChain) return warmUpChain;
  warmUpChain = drainWarmUps();
  return warmUpChain;
}

async function drainWarmUps() {
  do {
    const full = warmUpQueuedFull;
    warmUpQueuedFull = false;
    const roots = full ? [] : [...warmUpPendingRoots];
    warmUpPendingRoots.clear();
    try { await runWarmUpRoots(full ? [null] : roots); } catch (e) { console.warn('Precalentado de la escena incompleto:', e); }
  } while (warmUpQueuedFull || warmUpPendingRoots.size);
  warmUpChain = null;
}

/* Raíces en secuencia (null = escena entera), cediendo entre pases: dos
   subárboles que avisan a la vez no deben fundirse en una sola tarea. */
async function runWarmUpRoots(roots) {
  for (const root of roots) {
    await runWarmUpPass(root);
    await breathe();
  }
}

/* manager.onLoad, cuando la construcción de la puerta ya terminó: corre EL
   pase del hero (moneda y puerta) y resuelve los avisos tempranos que
   esperaban en stageWaiters. */
function markStagePrimed() {
  if (stagePrimed) return warmUpChain || Promise.resolve();
  stagePrimed = true;
  /* Warmup por fases (ADR 0021): el pase que destraba la cortina calienta
     solo lo visible en el hero —moneda y puerta, con sus estados de luces—;
     el pase completo de la escena se encola tras levantarla (ver el
     `finally` de manager.onLoad). Medido con marcas del arnés de arranque:
     el pase completo era el 57% del tiempo hasta la cortina y este
     subconjunto ~42% de él. Las raíces ya encoladas por avisos tempranos
     quedan en la misma tanda (drainWarmUps las corre junto a estas) y los
     waiters se resuelven con este drenaje, como antes. */
  warmUpPendingRoots.add(coin);
  warmUpPendingRoots.add(doorModelGroup);
  if (!warmUpChain) warmUpChain = drainWarmUps();
  const waiters = stageWaiters;
  stageWaiters = [];
  warmUpChain.then(() => {
    waiters.forEach((resolve) => resolve());
    /* Red de seguridad de los 30 s ya levantó la cortina antes del primed:
       en ese camino el `finally` no volverá a levantarla ni a pedir el pase
       completo; se encola aquí (ADR 0021). */
    if (curtainUp) warmUpScene();
  });
  return warmUpChain;
}

/* Una pasada por estado de luces del relato. El número de luces visibles
   forma parte de la clave con la que three.js cachea los programas
   (three.module.js: `array.push(parameters.numPointLights)`), así que cada
   estado es un juego de programas distinto.

   Estados MEDIDOS con una sonda que cronometra cada `linkProgram` y anota qué
   luces hay visibles en ese instante:

   (a) hero con la moneda cargada — focos de la puerta encendidos, luces de la
       moneda encendidas (Ambient1 Dir5 Point4 Spot5);
   (b) portada antes de que llegue el GLB de la moneda y todo el Acto 2 —
       focos encendidos, moneda fuera (Ambient1 Dir4 Point3 Spot5);
   (c) El Método — puerta y moneda fuera (Ambient1 Dir4 Point3 Spot1). Solo
       las figuras estrenan esta variante; se calienta ese subárbol con las
       luces de la escena, sin recompilar toda la escena.

   El estado con todas las luces apagadas que se compilaba antes NO ocurre en
   ningún frame: esas pasadas eran trabajo tirado. Los estados (b) y (c) sí
   ocurrieron durante el scroll y dejaban programas fríos.

   Devuelve los programas a los que hay que introspeccionar los uniforms. */
/* root: pase acotado a un subárbol (puerta, figuras). Los estados son los
   mismos —la clave del programa incluye las luces de la ESCENA, no del
   subárbol— pero compile() recorre solo la raíz pedida. El estado (c) solo
   compila si la raíz son las figuras (o la escena entera): la puerta nunca
   se dibuja con las luces apagadas, y repetir su compilación ahí es tirado. */
async function warmUpLightStates(programs, root) {
  const coinLights = coin.children.filter((o) => o.isLight);
  coinLightsWas = coinLights.map((l) => [l, l.visible]);
  const doorWas = doorLightGroup ? doorLightGroup.visible : null;
  const lightStates =
    doorWas === null
      ? [{ door: true, coin: true }]
      : [
          ...(doorWas === false ? [{ door: false, coin: true }] : []),
          { door: true, coin: true },
          { door: true, coin: false },
          /* En El Método se apagan tanto la puerta como la moneda. Es el
             estado 4 directional / 3 point / 1 spot que usan las figuras. */
          { door: false, coin: false, figuresOnly: true },
        ];
  const pendingCompiles = [];
  try {
    /* Los renders se pausan mientras los programas enlazan en segundo plano:
       dibujar con un programa a medio enlazar bloquea el hilo en el primer
       draw (patrón three#36169) y competiría con la compilación. En el pase
       de la cortina no se dibuja de todos modos (`curtainUp`); en los pases
       acotados posteriores la pausa congela solo el canvas —el hilo sigue
       libre para el scroll—, frente al bloqueo total del compile síncrono. */
    warmUpRenderHold = true;
    /* Una pasada por estado de luces del relato; el último se limita a las
       figuras porque es el único subárbol que estrena esa variante.
       compileAsync y no compile: con KHR_parallel_shader_compile los enlaces
       siguen en el driver en paralelo mientras se originan los demás estados
       (en r160 el LINK_STATUS no se consulta hasta el primer uso, en
       `onFirstUse`); sin la extensión degrada al compile síncrono de siempre.
       Sin ceder entre estados: originar es trabajo síncrono barato (recorrer
       y registrar); lo caro ya no bloquea aquí. */
    for (const state of lightStates) {
      if (root && state.figuresOnly && root !== figureSystem.group) continue;
      if (doorLightGroup) doorLightGroup.visible = state.door;
      for (let i = 0; i < coinLights.length; i++) coinLights[i].visible = state.coin;
      const compileRoot = state.figuresOnly ? figureSystem.group : (root || scene);
      pendingCompiles.push(renderer.compileAsync(compileRoot, camera, scene));
      /* compile() deja el programa en el material, pero la INTROSPECCIÓN de
         uniforms (getProgramParameter + getActiveUniform, que es lo que
         bloquea el hilo principal) solo la hace la primera pinta. Se provoca
         aquí.

         Pintar una vez NO sirve como atajo: three.js elige otra variante de
         programa cuando el destino no es el canvas —el outputColorSpace cambia
         (js/lib/three/three.module.js:20753)—, así que una pinta de calentamiento
         calienta programas que después no usa nadie. Medido: 57 programas
         creados, 16 sin usar nunca, y 9 todavía fríos en el scroll. */
      compileRoot.traverse((obj) => {
        const mats = Array.isArray(obj.material) ? obj.material : (obj.material ? [obj.material] : []);
        for (let i = 0; i < mats.length; i++) {
          const m = mats[i];
          if (!m) continue;
          const program = renderer.properties.get(m)?.currentProgram;
          if (program) programs.add(program);
        }
      });
    }
    await Promise.allSettled(pendingCompiles);
    /* La promesa de compileAsync NO es prueba suficiente: sondea el
       `currentProgram` de cada material (three.module.js:29445) y al alternar
       estados ese programa cambia a mitad de espera, así que puede resolver
       con variantes todavía enlazando (three#36169). Se verifica la lista
       real de programas: al terminar el pase ninguno puede seguir sin estar
       listo. Sin la extensión, `isReady()` es siempre verdadero y este bucle
       no espera nada. El tope es solo un seguro: los enlaces reales terminan
       muy por debajo. */
    const livePrograms = renderer.info?.programs;
    if (Array.isArray(livePrograms)) {
      let guard = 0;
      while (guard++ < 500 && !livePrograms.every((p) => typeof p.isReady !== 'function' || p.isReady())) {
        await breathe();
      }
    }
  } finally {
    warmUpRenderHold = false;
    if (doorLightGroup) doorLightGroup.visible = doorWas;
    for (let i = 0; i < coinLightsWas.length; i++) coinLightsWas[i][0].visible = coinLightsWas[i][1];
  }
}

/* Un pase: completo (root=null) o acotado a un subárbol. Los pases acotados
   de puerta/figuras llegan tarde (su contenido se construye tras el pase
   completo) y no merecen recompilar la escena entera. */
async function runWarmUpPass(root) {
  /* User Timing, no console.log: deja el coste del precalentado registrado en
     la línea de tiempo del navegador, que es donde `npm run perf` lo lee. Si
     un precalentado cae en mitad del scroll se ve ahí, no hay que adivinarlo.
     La medida cubre el pase entero, cesiones incluidas: es tiempo de pared,
     que es lo que espera el lector con la cortina delante. */
  const markStart = `warmUpScene ${++warmUpRuns}`;
  try { performance.mark(`${markStart} start`); } catch { /* sin User Timing no pasa nada */ }
  const singlePassDuringWarmUp = [];
  const programs = new Set();
  try {
    /* compile() NO adquiere la variante a doble cara de los materiales
       transparentes: three.js los parte en dos pasadas (FrontSide y BackSide)
       y se deja el material con needsUpdate, así que la variante que de verdad
       se dibujará se compilaría en el primer render real. Con
       forceSinglePass=true durante el calentamiento se adquiere esa variante;
       el flag no forma parte de la clave del programa, así que el programa
       calentado es exactamente el que se usará después. */
    scene.traverse((obj) => {
      const mats = Array.isArray(obj.material) ? obj.material : (obj.material ? [obj.material] : []);
      for (let i = 0; i < mats.length; i++) {
        const m = mats[i];
        if (m && m.transparent && m.side === THREE.DoubleSide && m.forceSinglePass === false) {
          singlePassDuringWarmUp.push(m);
          m.forceSinglePass = true;
        }
      }
    });

    await breathe();

    await warmUpLightStates(programs, root);

    /* La introspección de uniforms es lo segundo más caro del arranque
       (1 595 ms medidos dentro de WebGLUniforms) y va programa por programa,
       así que es el sitio natural para ceder: se deja pintar entre programa
       y programa (ver el yield del bucle de abajo). */
    /* UN programa por hueco, no seis: ceder es gratis (un setTimeout) y el
       coste de introspeccionar UN programa ya es el que es —en el arnés con
       SwiftShader, hasta ~600 ms—, así que agruparlos de a seis convertía
       ese coste en una sola tarea de 2-3 s con la cortina encima: la
       acuñación quedaba congelada justo el rato que el lector la está
       mirando. Programa a programa, entre hueco y hueco el compositor
       alcanza a producir fotogramas de la cortina. */
    for (const program of programs) {
      try { program.getUniforms(); } catch { /* un programa roto ya fallará solo */ }
      await breathe();
    }

    /* Y las texturas: se suben a la GPU ahora, no en el primer fotograma que
       las necesite. Se recogen primero y se suben después porque dentro de un
       `traverse` no se puede ceder; `texSubImage2D` costó 287 ms en el
       arranque medido y repartido en lotes no bloquea ningún frame entero. */
    const pendingTextures = [];
    (root || scene).traverse((obj) => {
      const mats = Array.isArray(obj.material) ? obj.material : (obj.material ? [obj.material] : []);
      for (let i = 0; i < mats.length; i++) {
        const m = mats[i];
        if (!m) continue;
        for (let s = 0; s < TEXTURE_SLOTS.length; s++) {
          const tex = m[TEXTURE_SLOTS[s]];
          if (!tex || !tex.isTexture || warmedTextures.has(tex.uuid)) continue;
          warmedTextures.add(tex.uuid);
          pendingTextures.push(tex);
        }
      }
    });
    for (let i = 0; i < pendingTextures.length; i++) {
      renderer.initTexture(pendingTextures[i]);
      if (i % 4 === 3) await breathe();
    }
  } catch (e) {
    /* Un precalentado que falla no debe tumbar la página: en el peor de los
       casos se vuelve al comportamiento de antes (compilar al primer dibujo). */
    console.warn('Precalentado de la escena incompleto:', e);
  } finally {
    for (let i = 0; i < singlePassDuringWarmUp.length; i++) singlePassDuringWarmUp[i].forceSinglePass = false;
    /* Las luces las devuelve `warmUpLightStates` en su propio `finally`. */
    try {
      performance.mark(`${markStart} end`);
      performance.measure('warmUpScene', `${markStart} start`, `${markStart} end`);
    } catch { /* idem */ }
  }
}


const L = CONFIG.lights;
const ambient = new THREE.AmbientLight(L.ambient.color, L.ambient.intensity);
scene.add(ambient);
const key = new THREE.DirectionalLight(L.key.color, L.key.intensity); key.position.set(L.key.x, L.key.y, L.key.z);
const fill = new THREE.DirectionalLight(L.fill.color, L.fill.intensity); fill.position.set(L.fill.x, L.fill.y, L.fill.z);
const rim = new THREE.DirectionalLight(L.rim.color, L.rim.intensity); rim.position.set(L.rim.x, L.rim.y, L.rim.z);
const front = new THREE.DirectionalLight(L.front.color, L.front.intensity); front.position.set(L.front.x, L.front.y, L.front.z);
scene.add(key, fill, rim, front);
const mouseLight = new THREE.PointLight(0xfff1c8, 0.4, 8);
scene.add(mouseLight);

/* ────────────────────────────────
   Decodificador Draco (compartido por moneda, puerta y figuras)
──────────────────────────────── */
const dracoLoader = new DRACOLoader();
/* Decodificador Draco LOCAL primero (js/vendor/draco/): el proyecto ya era
   offline-first (three.js, GSAP y D3 se sirven de js/), pero el decoder seguía
   saliendo al CDN de Google — si ese CDN era inalcanzable (red filtrada, sin
   conexión, preview aislada) los GLB no decodificaban y el sitio se quedaba
   sin moneda ni puerta. Cadena: local → gstatic → jsDelivr.

   Un solo decodificador para TODO (moneda, puerta y figuras): antes
   figures.js creaba el suyo, con su propio worker y su propia descarga del
   wasm. */
/* preload(): el decodificador (wrapper 57 KB + wasm 188 KB) se baja AHORA, en
   paralelo con los GLB. Sin esto DRACOLoader lo pide perezosamente al primer
   parse, o sea cuando la moneda ya llegó: medido, el GLB estaba en memoria a
   los 0,2 s y el decoder no se pedía hasta los 6,4 s. La sonda HEAD que había
   aquí sobraba —duplicaba la petición del wrapper y salía abortada en la
   consola de red—; el respaldo al CDN se decide con el resultado real. */
const DRACO_CDN = 'https://www.gstatic.com/draco/versioned/decoders/1.5.6/';
const DRACO_MIRROR = 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/';
/* preload() devuelve el loader; la promesa de verdad es `decoderPending`.
   Si falla, dispose() la limpia y el siguiente preload() reintenta con otra
   ruta. Las cargas de GLB que ya estaban esperando reciben ese mismo
   decodificador (GLTFLoader llama a _initDecoder de nuevo por parse). */
const preloadDraco = (path) => {
  /* dispose() cierra workers pero no olvida la promesa fallida; sin esto el
     reintento devolvería el mismo rechazo. */
  dracoLoader.dispose();
  dracoLoader.decoderPending = null;
  dracoLoader.setDecoderPath(path);
  return dracoLoader.preload().decoderPending;
};
preloadDraco('js/vendor/draco/').catch(() => {
  console.warn('Draco local no disponible — usando CDN gstatic');
  return preloadDraco(DRACO_CDN);
}).catch(() => {
  console.warn('Draco CDN primario no disponible — usando mirror jsDelivr');
  return preloadDraco(DRACO_MIRROR);
}).catch((e) => console.warn('Ningún decodificador Draco disponible:', e));

/* ═══════════════════════════════════════════════════════════
   FIGURAS DE LA SALA — tu trabajo en Blender, con placeholders.
   Si un .glb de figures/ todavía no existe, se dibuja un
   icosaedro + halo y se marca "por modelar" en el gabinete.
═══════════════════════════════════════════════════════════ */
/* Las figuras no pasan por el LoadingManager de la moneda y la puerta: cargan
   por su cuenta. Precalientan al llegar, o su primer programa se compilaría
   al entrar en La Sala. El `setTimeout` no es decorativo: `onReady` puede
   dispararse de forma síncrona desde dentro de initFigureSystem (las figuras
   que aún no tienen GLB se resuelven como placeholder ahí mismo), y en ese
   instante `doorLightGroup` —que se declara más abajo— todavía está en zona
   muerta temporal. Es el mismo fallo que documenta el README en el Paso 2. */
const figureSystem = initFigureSystem(scene, {
  dracoLoader,
  debug: DEBUG_MODE,
  onReady: () => setTimeout(() => warmUpScene({ root: figureSystem.group }), 0),
});

/* ────────────────────────────────
   Luz de acento tipo museo para las figuras centrales de la sala.
   Se enciende al cruzar el umbral (figureReveal→1) y apunta al centro
   visual de la estatua: la piedra mate destaca sobre el navy sin volver
   a competir con la nube de partículas (que además se despeja al frente).
──────────────────────────────── */
const figureAccent = new THREE.SpotLight(0xffd9a8, 0, 9, 0.55, 0.62, 1.4);
figureAccent.position.set(0, 2.8, -3.0);
const figureAccentTarget = new THREE.Object3D();
figureAccentTarget.position.set(0, 0.6, -4.8);
figureAccent.target = figureAccentTarget;
scene.add(figureAccent);
scene.add(figureAccentTarget);
/* Relleno frío desde la izquierda para no dejar la piedra plana. */
const figureFill = new THREE.PointLight(0x9fb4d8, 0, 8, 1.8);
figureFill.position.set(-2.4, 1.4, -2.4);
scene.add(figureFill);

/* ────────────────────────────────
   Door light rig — spotlights dedicados (no reutiliza los de la moneda)
──────────────────────────────── */
const doorSpots = [];
function buildDoorSpots() {
  const S = CONFIG.door.spots;
  const doorLights = new THREE.Group();
  doorLights.name = 'doorLights';
  const make = (cfg) => {
    const sp = new THREE.SpotLight(cfg.color, cfg.intensity, cfg.distance, cfg.angle, cfg.penumbra, cfg.decay);
    sp.position.set(cfg.x, cfg.y, cfg.z);
    const t = new THREE.Object3D();
    t.position.set(cfg.tx, cfg.ty, cfg.tz);
    sp.target = t;
    doorLights.add(sp);
    doorLights.add(t);
    doorSpots.push(sp);
    return sp;
  };
  make(S.key);
  make(S.rim);
  make(S.under);
  /* Foco frontal cálido y TENUE sobre el vano: ayuda al latón a reflejar algo
     brillante sin quemar la piedra. La base del dorado la da el ajuste de
     metalness en makeBcchMesh (las hojas ya no son espejo puro). */
  const leafGlow = new THREE.SpotLight(0xffe2b0, 9, 0, 0.62, 0.9, 1.4);
  leafGlow.position.set(0, 1.3, 4.4);
  const leafGlowTarget = new THREE.Object3D();
  leafGlowTarget.position.set(0, 0.6, -0.4);
  leafGlow.target = leafGlowTarget;
  doorLights.add(leafGlow);
  doorLights.add(leafGlowTarget);
  doorSpots.push(leafGlow);
  scene.add(doorLights);
  doorLights.visible = false;
  return doorLights;
}
const doorLightGroup = buildDoorSpots();

/* Sombra de contacto suave (radial gradient) para la base de la puerta */
const shadowCanvas = document.createElement('canvas');
shadowCanvas.width = 256;
shadowCanvas.height = 256;
const sCtx = shadowCanvas.getContext('2d');
const grad = sCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
grad.addColorStop(0, 'rgba(0, 0, 0, 0.9)');
grad.addColorStop(0.4, 'rgba(0, 0, 0, 0.5)');
grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
sCtx.fillStyle = grad;
sCtx.fillRect(0, 0, 256, 256);
const shadowTex = new THREE.CanvasTexture(shadowCanvas);

/* Geometría 1×1 a propósito: applyDoorScale() la escala al tamaño real de la
   puerta, así que scale == tamaño en unidades de mundo (antes era un cuadrado
   fijo de 2.8 unidades que no seguía ni al modelo ni al viewport). */
const doorFloor = new THREE.Mesh(
  new THREE.PlaneGeometry(1, 1),
  new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    blending: THREE.MultiplyBlending
  })
);
doorFloor.rotation.x = -Math.PI / 2;
doorFloor.position.set(0, 0, 0);
scene.add(doorFloor);

const coin = new THREE.Group();
scene.add(coin);

/* Cache de materiales: recorrer el grafo con traverse() y aplanar arrays en
   cada frame generaba ~120 arrays/seg para el GC. Se resuelve una sola vez. */
const coinMats = [];
let coinModel = null;
let coinScaleBase = 0;
let coinTargetPx = 0;
/* Caja de la moneda en pantalla, cacheada. getHeroCoinFrame() lee offsetTop
   del titular, o sea que fuerza layout: NO se puede llamar por frame. Se
   recalcula en applyCoinScale(), que ya corre en cada resize y en
   fonts.ready, y animate() lee esta copia. */
let heroCoinFrame = { diameter: 0, centerY: 0, band: null };


function getHeroTitleTop() {
  if (!heroTitle) return NaN;
  /* offsetTop ignora el y temporal que GSAP aplica al hacer scroll, por lo
     que el cálculo sigue apuntando al layout del hero aunque se redimensione
     la ventana desde otra sección. */
  return Number.isFinite(heroTitle.offsetTop)
    ? heroTitle.offsetTop
    : heroTitle.getBoundingClientRect().top + (window.scrollY || 0);
}

/* ── Composición del hero: la BANDA LIBRE ────────────────────────────
   El hueco real que queda entre la barra de marca y el titular. Todo lo
   demás del hero (diámetro de la moneda y su altura en pantalla) se deriva
   de aquí, así que la proporción es la misma en cualquier viewport.
   Ver el diagrama y el porqué en js/core/config.js → HERO. */
function getHeroBand() {
  const { width: w, height: h } = getViewportSnapshot();
  const top = THREE.MathUtils.clamp(h * HERO.safeTopRatio, 56, 112);
  const titleTop = getHeroTitleTop();
  /* Si el título aún no ha maquetado (primer frame, fuentes sin cargar) se
     usa una estimación; refreshLayout() vuelve a llamar en fonts.ready. */
  const anchor = (Number.isFinite(titleTop) && titleTop > 0 && titleTop < h * 1.5)
    ? titleTop
    : h * 0.78;
  const bottom = anchor - Math.max(18, h * HERO.gapRatio);
  return { w, h, top, bottom, height: Math.max(0, bottom - top) };
}

/* Diámetro y centro de la moneda EN PÍXELES DE PANTALLA. Una sola función,
   una sola verdad: quien quiera saber dónde está la moneda pregunta aquí. */
function getHeroCoinFrame() {
  const band = getHeroBand();
  const { w, h } = band;

  if (!HERO_DOOR_LOCKUP) {
    /* Portada sin puerta: se conserva el encuadre histórico. */
    const fontPx = THREE.MathUtils.clamp(0.028 * w, 16, 34);
    const legacy = Math.min(
      Math.max(fontPx * 9, Math.min(w, h) * (isCompactWidth() ? 0.46 : 0.40)),
      Math.min(w * 0.5, 680),
      band.height > 0 ? band.height * 0.82 : Infinity
    );
    return { diameter: legacy, centerY: h * 0.41, band };
  }

  const diameter = Math.max(
    Math.min(w, h) * HERO.minSizeRatio,
    Math.min(
      band.height * HERO.fillRatio,
      w * HERO.coinWidthRatio,
      h * HERO.maxSizeRatio
    )
  );

  /* El centro va dentro de la banda; si la moneda no cabe (viewport
     bajísimo) se centra en la banda y el respiro se reparte solo. */
  const half = diameter / 2;
  const lo = band.top + half;
  const hi = band.bottom - half;
  const wanted = band.top + band.height * HERO.bandAnchor;
  const centerY = hi >= lo
    ? THREE.MathUtils.clamp(wanted, lo, hi)
    : (band.top + band.bottom) / 2;

  return { diameter, centerY, band };
}

function getResponsiveCoinTargetPx() {
  return getHeroCoinFrame().diameter;
}

function getResponsiveCoinScale() {
  const { height: h } = getViewportSnapshot();
  const tanHalf = Math.tan((CONFIG.camera.fov * Math.PI) / 360);
  const dist = CONFIG.camera.z;
  const worldPxPerUnit = h / (2 * tanHalf * dist);
  return THREE.MathUtils.clamp(
    getResponsiveCoinTargetPx() / (CONFIG.coin.scale * worldPxPerUnit),
    0.25,
    HERO_DOOR_LOCKUP ? 3.4 : 1.8
  );
}

/* Altura de la moneda EN EL MUNDO 3D.
 *
 * OJO, ESTO NO MUEVE LA MONEDA EN PANTALLA. La cámara del hero apunta a
 * CONFIG.coin.baseY (ver el bloque `lockupCamMix` en animate()), así que
 * subir baseY sube la cámara con ella y la moneda se queda donde estaba.
 * Lo que sí cambia es la posición RELATIVA de todo lo demás que vive en
 * coordenadas de mundo: sobre todo la puerta, que se planta y luego se
 * interpola hacia coin.baseY.
 *
 * Quien quiera mover la moneda en pantalla tiene que ir a getHeroCoinFrame()
 * / HERO.bandAnchor. Este número decide a qué altura queda el vano de la
 * puerta detrás de ella.
 */
function getResponsiveCoinBaseY() {
  const { height: h } = getViewportSnapshot();
  const centerY = h * (HERO_DOOR_LOCKUP ? HERO.centerYRatio : 0.41);
  const tanHalf = Math.tan((CONFIG.camera.fov * Math.PI) / 360);
  const worldPxPerUnit = h / (2 * tanHalf * CONFIG.camera.z);
  return THREE.MathUtils.clamp(
    camBaseY + (h * 0.5 - centerY) / worldPxPerUnit,
    0.15,
    2.5
  );
}

function applyCoinScale() {
  heroCoinFrame = getHeroCoinFrame();
  coinTargetPx = heroCoinFrame.diameter;
  if (coinModel && coinScaleBase) {
    coinModel.scale.setScalar(coinScaleBase * getResponsiveCoinScale());
  }
  CONFIG.coin.baseY = getResponsiveCoinBaseY();
}
/* Tamaño REAL de la moneda en unidades de mundo (su diámetro visible, ya con el
   factor responsive aplicado). Es la referencia con la que se dimensiona la
   puerta: comparar las dos figuras en el MISMO espacio es lo que las mantiene
   coherentes entre sí y entre viewports. */
function getCoinWorldSize() {
  return CONFIG.coin.scale * getResponsiveCoinScale();
}

/* Primer valor de la caja del hero, antes de que corra applyCoinScale(): sin
   esto la mira de la cámara arrancaría apuntando a centerY = 0 (el borde
   superior de la pantalla) durante los primeros frames. */
heroCoinFrame = getHeroCoinFrame();
coinTargetPx = heroCoinFrame.diameter;

/* Primera posición antes de que cargue el GLB; applyCoinScale() la recalcula
   al cargar fuentes, cambiar orientación o cambiar el viewport. */
CONFIG.coin.baseY = getResponsiveCoinBaseY();

const manager = new THREE.LoadingManager();
/* Se precalienta ANTES de levantar la cortina: el trabajo sucio de la primera
   pinta (compilar programas, subir texturas) ocurre tapado, no en el primer
   scroll del lector. */
manager.onLoad = () => {
  /* GLBs descargados: empieza la compilación/precalentado de shaders. */
  setLoadPhase(tr('Preparando la visualización…'));
  /* La cortina se levanta tras el pase del hero (moneda+puerta, ADR 0021):
     markStagePrimed espera a que la construcción de la puerta termine y
     calienta ese subconjunto; el pase completo corre tras levantarla. Solapar el pase con la
     construcción de la puerta se probó y midió peor (11,8 s → 13,0 s en el
     arnés): ambos trabajos saturan el mismo hilo y se estorban. `finally` y
     no `then` para que un fallo no deje la cortina puesta. */
  doorBuildDone
    .catch(() => {})
    .then(() => markStagePrimed())
    .finally(() => {
      setTimeout(() => {
        liftCurtain();
        armAdaptive(); // el arranque ya no contamina la muestra de fps
        /* Warmup por fases (ADR 0021): el pase que destrabó la cortina
           calentó solo el hero; el completo corre ahora, tras levantarla. */
        if (stagePrimed) warmUpScene();
      }, renderer ? 300 : 1200);
    });
};

/* Las secciones diferidas ya NO bloquean la cortina (ADR 0014): siguen su
   ritmo en huecos por detrás mientras el lector está en la portada, y
   refreshLayout() corre cuando la cola se vacía (onDeferredBootDone). Seguro
   contra el scroll impaciente: el primer intento de bajar —scroll o tecla—
   pasa la cola a modo apuro y las secciones se construyen ya, igual que
   antes, pero sin retener la portada en todos los casos. Los listeners se
   retiran cuando la cola termina. */
const flushOnIntent = () => flushDeferredBoot();
window.addEventListener('scroll', flushOnIntent, { passive: true });
window.addEventListener('keydown', flushOnIntent);
deferredBootDone().then(() => {
  window.removeEventListener('scroll', flushOnIntent);
  window.removeEventListener('keydown', flushOnIntent);
});
manager.onError = (url) => console.warn('Error cargando recurso:', url);

// Loading timeout - show helpful message if loading takes too long
setTimeout(() => {
  /* Sin WebGL el aviso de fallback es correcto; no debe convertirse en un
     timeout de red que el lector no puede resolver. */
  if (renderer && loadEl && !loadEl.classList.contains('hidden')) {
    /* Solo se cambia la fase: reemplazar el innerHTML borraría la moneda,
       el título y la barra de la cortina "archivo". */
    setLoadPhase(tr('La carga está tomando más tiempo del esperado. Verifique su conexión a internet.'));
  }
}, 15000);
/* Red de seguridad: si a los 30s nada terminó de cargar, liberar la página igual.
   (Antes el overlay bloqueaba la página para siempre si un GLB fallaba.) */
setTimeout(() => {
  if (loadEl && !loadEl.classList.contains('hidden')) liftCurtain();
  armAdaptive(); // si los GLB no llegan, el adaptable igualmente vigila
}, 30000);


const loader = new GLTFLoader(manager);
loader.setDRACOLoader(dracoLoader);
/* monedav7-draco.glb reemplaza a monedav5-draco.glb (medido, no al ojo):
   canto estriado realista y relieve fino frente a las facetas planas de v5,
   a cambio de 4,5× más triángulos (81k vs 18k) ya Draco-comprimidos — el
   coste de red extra es despreciable (+262 KB, ~0 ms medido en fetch) y el
   hero pinta la moneda UNA vez tras el load, sin re-render continuo, así
   que el triángulo extra no paga FPS. Misma escala (diámetro 1,37) → el
   encuadre y la corrección de rotación siguen valiendo. */
loader.load('monedav7-draco.glb', (gltf) => {
  const model = gltf.scene;
  /* El GLB se exportó con el disco en el plano Y-Z (su nodo raíz trae una
     rotación de +90° en X): sin corrección, el eje fino de la moneda queda
     en X y la cámara (en +Z) la ve DE CANTO en reposo, descuadrándose
     respecto a la aureola. Rotar el modelo -90° en Y lleva el eje fino a Z,
     es decir, la cara de la moneda mira a la cámara. El pivote es el centro
     geométrico (la traslación de centrado va en model.position, no en el
     giro), así que la proyección del halo no se altera. */
  model.rotation.y = -Math.PI / 2;
  const box = new THREE.Box3().setFromObject(model);
  if (!box.isEmpty()) {
    const center = box.getCenter(new THREE.Vector3());
    model.position.sub(center);
    const size = box.getSize(new THREE.Vector3());
    coinScaleBase = CONFIG.coin.scale / Math.max(size.x, size.y, size.z);
    coinModel = model;
    applyCoinScale();
  }
  model.traverse((object) => {
    if (!object.isMesh || !object.material) return;
    [object.material].flat().forEach((m) => {
      if (!m || !('metalness' in m)) return;
      m.side = THREE.FrontSide;
      /* Ajuste de tono (brief del artista): la moneda se veía naranja/cobriza
         y su lado derecho se apagaba a café. Se lleva a un oro más CLARO y
         suave: el color deja de ser blanco puro y se enfría un punto
         (menos naranja, más dorado pálido como el título y los faroles), la
         rugosidad sube para reflejos más suaves y menos espejo, y el realce
         ambiental baja para no quemar el grabado «RPM». */
      if (m.color) m.color.setRGB(1.0, 1.06, 1.18);
      m.roughness = Math.min(m.roughness ?? 0.22, 1.35);
      m.envMapIntensity = 1.1;
      m.needsUpdate = true;
      coinMats.push(m);
    });
  });
  coin.add(model);
  /* Luces SOLO para la moneda (no tocan la puerta de piedra): un rim cálido
     desde atrás-derecha levanta el borde metálico al girar (de canto un metal
     puro no emite luz, solo refleja el entorno), y un relleno suave desde la
     DERECHA evita que ese lado se apague a café. */
  if (HERO_DOOR_LOCKUP) {
    const coinRim = new THREE.PointLight(0xffd9a0, 0.55, 12, 1.8);
    const coinFill = new THREE.DirectionalLight(0xfff2dc, 0.7);
    coinFill.position.set(3.5, 1.2, 2.0); // relleno desde la derecha
    coin.add(coinFill);
    coin.add(coinFill.target);
    coinRim.position.set(3.2, 1.6, -2.6);
    coin.add(coinRim);
  }
}, undefined, (err) => {
  /* Sin renderer el GLB no se usa: no mostrar un error de moneda que
     contradiga el aviso de versión simplificada. */
  if (renderer) {
    console.error('Error cargando GLB:', err);
    loadEl.innerHTML = '<span style="opacity:.9">' + tr('No se pudo cargar la moneda') + '</span>';
  }
  setTimeout(liftCurtain, 1200);
});

/* ────────────────────────────────
   Door — Acto 2 (#stageObjective)
──────────────────────────────── */
const doorGroup = new THREE.Group();
scene.add(doorGroup);
doorGroup.visible = false;

/* La Sala (b1): luz cálida del INTERIOR de la sala. Vive siempre en la escena
   (intensity 0 hasta el cruce, así que en modo 'classic' no interviene).
   Se enciende cuando la cámara cruza el umbral y "ilumina" las voces. */
const roomLight = new THREE.PointLight(
  CONFIG.door?.roomLight?.color ?? 0xffbe73,
  0,
  16,
  1.8
);
roomLight.position.set(
  CONFIG.door?.roomLight?.x ?? 0,
  CONFIG.door?.roomLight?.y ?? 0.9,
  CONFIG.door?.roomLight?.z ?? -0.45
);
scene.add(roomLight);

/* Grupo intermedio dedicado a la escala de la puerta. Es imprescindible que
   la escala NO se aplique sobre el mismo Object3D al que se le hizo
   `position.sub(center)`: three.js compone `translate(position) × scale`,
   por lo que escalar el modelo desplazaría su centro a `(scale-1)·center`.
   Escalando un grupo padre en su lugar, la escala pivota alrededor del
   origen ya centrado (igual que la moneda, cuyo centro ≈ origen). */
const doorModelGroup = new THREE.Group();
doorGroup.add(doorModelGroup);

let doorModel = null;
const doorMats = [];
/* Huella del modelo en sus unidades originales (medida al cargar). Toda la
   escala de la puerta sale de applyDoorScale(), que es la ÚNICA fuente de
   tamaño: ancho objetivo = diámetro de la moneda × CONFIG.door.widthVsCoin. */
let doorFootprint = null;  // { width, depth } en unidades del modelo
/* GLB subido por el usuario en GitHub: será la base visual de la puerta.
   La puerta procedural queda como respaldo y conserva los pivotes de apertura
   hasta que el GLB esté recortado en hojas separadas. */
let bcchDoorModel = null;
let proceduralDoorModel = null;
let proceduralDoorStage = null;
let bcchPivotL = null;
let bcchPivotR = null;
const bcchDoorMats = [];
const bcchApertureMats = [];
const bcchEdgeMats = [];
const proceduralDoorMats = [];
/* Estado de la puerta del frame anterior. Los materiales solo se tocan cuando
   su input cambió: en portada y al final del recorrido el scroll no se mueve,
   y repintar ~20 materiales era trabajo tirado. */
const doorMatCache = {
  vis: -1, colorT: -1, crossT: -1, scatter: -1, exitT: -1, fade: -1,
};

function applyDoorScale() {
  if (!doorModel || !doorFootprint) return;
  const cfg = CONFIG.door;
  /* En ventanas muy anchas y bajas la moneda de referencia conserva un
     tamaño tipográfico que haría crecer demasiado la puerta en vertical.
     El límite solo actúa por encima de ~19:10; 16:9 y móvil no cambian. */
  const vp = getViewportSnapshot();
  const aspect = vp.width / Math.max(vp.height, 1);
  const aspectFit = THREE.MathUtils.clamp(1.9 / aspect, 0.78, 1);
  const widthWorld = getCoinWorldSize() * (cfg.widthVsCoin ?? 1.4) * aspectFit;
  const s = widthWorld / Math.max(doorFootprint.width, 1e-3);
  /* Squash de profundidad calculado sobre la escala FINAL. Antes se medía con
     una escala intermedia que nunca se llegaba a usar, así que el valor de Z
     salía prácticamente al azar según el viewport. */
  /* No aplastar en Z el GLB abrible: una escala padre no uniforme deforma
     cualquier hoja que rota dentro de él. La compresión se conserva solo para
     el respaldo procedural/fallback. */
  const isOpenableBcch = !!bcchDoorModel && doorModel === bcchDoorModel;
  const squash = isOpenableBcch ? 1 : THREE.MathUtils.clamp(cfg.doorDepthSquash ?? 1, 0.05, 1);
  const depthWorld = doorFootprint.depth * s * squash;
  const depthFix = Math.min(1, (cfg.maxDepthWorld ?? Infinity) / Math.max(depthWorld, 1e-6));
  doorModelGroup.scale.set(s, s, s * squash * depthFix);
  /* La sombra de contacto sigue a la puerta (en X y en Z), no es un cuadrado fijo. */
  doorFloor.scale.set(
    widthWorld * (cfg.shadowWidthMul ?? 1.3),
    depthWorld * depthFix * (cfg.shadowDepthMul ?? 2.2),
    1
  );
}

function isValidDoorBox(box) {
  return !!box && !box.isEmpty() && [
    box.min.x, box.min.y, box.min.z,
    box.max.x, box.max.y, box.max.z,
  ].every((value) => Number.isFinite(value));
}

function fitDoorModelToStage(model) {
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  if (!isValidDoorBox(box)) return null;
  const center = box.getCenter(new THREE.Vector3());
  model.position.sub(center);
  model.updateMatrixWorld(true);
  const fittedBox = new THREE.Box3().setFromObject(model);
  if (!isValidDoorBox(fittedBox)) return null;
  const size = fittedBox.getSize(new THREE.Vector3());
  doorFootprint = { width: Math.max(size.x, 1e-3), depth: Math.max(size.z, 1e-3) };
  doorLocalHeight = Math.max(size.y, 1e-3);
  doorBottomOffset = fittedBox.min.y;
  doorTopOffset = fittedBox.max.y;
  doorModel = model;
  applyDoorScale();
  return fittedBox;
}

function applyDoorTextStyle() {
  const cfg = CONFIG.doorText;
  if (!cfg) return;
  const container = document.getElementById('stageObjectiveContainer');
  const title = document.getElementById('stageObjectiveTitle');
  const p = document.getElementById('stageObjectiveParagraph');
  if (container) {
    if (cfg.bottomOffset) container.style.paddingBottom = cfg.bottomOffset;
    if (cfg.horizontalOffset) container.style.transform = `translateX(${cfg.horizontalOffset})`;
  }
  if (title) {
    if (cfg.titleSize) title.style.fontSize = cfg.titleSize;
    if (cfg.gap) title.style.marginBottom = cfg.gap;
    title.style.color = 'var(--color-gold)';
    title.style.letterSpacing = '0.34em';
  }
  if (p) {
    if (cfg.textSize) p.style.fontSize = cfg.textSize;
    if (cfg.maxWidth) p.style.maxWidth = cfg.maxWidth;
    p.style.lineHeight = '1.38';
    p.style.fontWeight = '500';
  }
  /* Reaplica el modo compacto después de los estilos base: esta función se
     ejecuta al cargar y en resize, y antes podía sobrescribir la escala móvil. */
  syncCompactObjectiveType();
}
applyDoorTextStyle();

function makeDoorCanvasTexture(size, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
function makeCarvedStoneMap() {
  return makeDoorCanvasTexture(512, (ctx, s) => {
    ctx.fillStyle = '#243044';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 5200; i++) {
      const a = 0.04 + Math.random() * 0.16;
      ctx.fillStyle = Math.random() > 0.45
        ? `rgba(210,224,240,${a})`
        : `rgba(4,8,14,${a * 1.5})`;
      ctx.fillRect(Math.random() * s, Math.random() * s, 1 + Math.random() * 4, 1 + Math.random() * 3);
    }
    ctx.globalAlpha = 0.22;
    for (let y = 0; y < s; y += 28) {
      ctx.fillStyle = y % 56 === 0 ? '#121820' : '#3a4c62';
      ctx.fillRect(0, y, s, 2);
    }
    ctx.globalAlpha = 1;
  });
}
function makeMeanderMap() {
  return makeDoorCanvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#1a222e';
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = '#c5b48a';
    ctx.lineWidth = 9;
    ctx.lineJoin = 'miter';
    ctx.lineCap = 'square';
    const cell = 64;
    for (let y = 0; y < s; y += cell) {
      for (let x = 0; x < s; x += cell) {
        ctx.beginPath();
        ctx.moveTo(x + 8, y + 18);
        ctx.lineTo(x + 46, y + 18);
        ctx.lineTo(x + 46, y + 50);
        ctx.lineTo(x + 22, y + 50);
        ctx.lineTo(x + 22, y + 34);
        ctx.lineTo(x + 8, y + 34);
        ctx.closePath();
        ctx.stroke();
      }
    }
  });
}
function makeBronzePatinaMap() {
  return makeDoorCanvasTexture(512, (ctx, s) => {
    /* Bronce vivo: base irregular con rayas verticales muy suaves. La textura
       se multiplica por la paleta de materiales, por eso se mantiene casi
       neutra y solo entrega variación/relieve. */
    const grd = ctx.createLinearGradient(0, 0, s, s);
    /* El mapa se mantiene claro porque Three multiplica `map × color`.
       Si el mapa ya es café oscuro, la puerta termina roja/negra. */
    grd.addColorStop(0, '#f0c875');
    grd.addColorStop(0.48, '#d8a653');
    grd.addColorStop(1, '#fff0b1');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 4200; i++) {
      const a = 0.025 + Math.random() * 0.10;
      ctx.fillStyle = Math.random() > 0.52
        ? `rgba(255,238,178,${a})`
        : `rgba(72,43,13,${a * 1.20})`;
      const x = Math.random() * s;
      const y = Math.random() * s;
      ctx.fillRect(x, y, 1 + Math.random() * 2.5, 3 + Math.random() * 16);
    }
    ctx.globalAlpha = 0.18;
    ctx.strokeStyle = '#211307';
    ctx.lineWidth = 1;
    for (let x = 6; x < s; x += 18 + Math.random() * 8) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + Math.sin(x) * 5, s);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  });
}
function makeDoorAuraMap() {
  return makeDoorCanvasTexture(512, (ctx, s) => {
    /* Luz editorial detrás del pórtico: no representa un objeto físico, sino
       un foco teatral que hace que la puerta sea el centro de la escena. */
    const g = ctx.createRadialGradient(s * 0.5, s * 0.45, 0, s * 0.5, s * 0.48, s * 0.52);
    g.addColorStop(0.00, 'rgba(255, 192, 94, 0.75)');
    g.addColorStop(0.30, 'rgba(255, 150, 46, 0.26)');
    g.addColorStop(0.58, 'rgba(146, 76, 20, 0.08)');
    g.addColorStop(1.00, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });
}
const doorStoneMap = makeCarvedStoneMap();
doorStoneMap.repeat.set(2.4, 3.0);
const doorBronzeMap = makeBronzePatinaMap();
doorBronzeMap.repeat.set(1.4, 4.6);
const doorMeanderMap = makeMeanderMap();
doorMeanderMap.repeat.set(6, 8);
const doorAuraMap = makeDoorAuraMap();
doorAuraMap.wrapS = doorAuraMap.wrapT = THREE.ClampToEdgeWrapping;
const doorAuraMat = new THREE.MeshBasicMaterial({
  map: doorAuraMap,
  transparent: true,
  opacity: 0,
  depthWrite: false,
  depthTest: false,
  blending: THREE.AdditiveBlending,
  toneMapped: false,
});
const doorAura = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), doorAuraMat);
doorAura.name = 'doorEditorialAura';
doorAura.renderOrder = -5;
doorAura.visible = false;
doorGroup.add(doorAura);
const doorLeafMats = [];
const doorLeafLineMats = [];
const doorFrameLineMats = [];
const doorFacadeMeshes = [];
const doorInteriorMeshes = [];
const doorLeafMeshes = [];
const doorFrameMats = [];
const doorLeafColorVoid = new THREE.Color('#07090f');
/* Paleta de la puerta: bronce envejecido + sombras incisas + oro solo en los
   relieves. Separar base / sombra / ornamento evita el amarillo plano que
   escondía los detalles de los paneles. */
const doorLeafBaseBronze = new THREE.Color('#6b4f28');
const doorLeafBaseGold = new THREE.Color('#d9a94f');
const doorLeafDarkBronze = new THREE.Color('#201307');
const doorLeafDarkGold = new THREE.Color('#2d1b08');
const doorLeafOrnBronze = new THREE.Color('#c9973f');
const doorLeafOrnGold = new THREE.Color('#ffd76a');
const doorFrameToneColors = {
  stone: {
    hero: new THREE.Color('#6e7d92'),
    meet: new THREE.Color('#3a4048'),
  },
  dark: {
    hero: new THREE.Color('#4c5666'),
    meet: new THREE.Color('#252b33'),
  },
  granite: {
    hero: new THREE.Color('#2a2724'),
    meet: new THREE.Color('#22201e'),
  },
  medal: {
    hero: new THREE.Color('#c9973f'),
    meet: new THREE.Color('#c9973f'),
  },
};
const doorSpotKeyHero = new THREE.Color(0xd4e0f2);
const doorSpotKeyMeet = new THREE.Color(0xe8eef6);
const doorSpotRimHero = new THREE.Color(0x6e819c);
const doorSpotRimMeet = new THREE.Color(0x8a93a3);
function doorFrameTone(matName) {
  if (matName === 'stone_dark') return 'dark';
  if (matName === 'granite') return 'granite';
  return 'stone';
}

/* Pivotes y glow del generador procedural (js/scene/build-door.js). */
let doorPivotL = null, doorPivotR = null, doorGlowMat = null;
/* Base real de la puerta relativa al pivote, en unidades del modelo. Se usa
   para apoyar la puerta en CONFIG.door.groundY y para la sombra de contacto.
   Se recalcula al cargar el modelo; -1.15 es solo el valor de reserva. */
let doorBottomOffset = -1.15;
/* Techo (pórtico) relativo al pivote, mismas unidades. Junto con
   doorBottomOffset da el centro VISUAL de la figura completa, que es el punto
   de mira durante el dolly de cruce (ver animate — rama 'doorway'). */
let doorTopOffset = 1.15;
/* Alto TOTAL del modelo en sus unidades (sin escala): con él animate limita
   el tamaño en pantalla del lockup para que el pórtico quepa en el viewport. */
let doorLocalHeight = 0;
{
  /* La puerta ya no es un GLB estático: la genera js/scene/build-door.js (port del
     Blender tools/build_door.py) con pivotes reales para abrir las hojas. */
  const built = buildCentralBankDoor();
  const model = built.group;
  proceduralDoorModel = model;
  /* El generador (port del Blender) construye con la fachada mirando a -Y;
     la cámara de la pieza mira hacia -Z: se rota -90° en X para encararla
     (el interior queda a -Z, detrás, y las bisagras verticales siguen
     siendo verticales). */
  model.rotation.x = -Math.PI / 2;
  doorPivotL = built.pivotL; doorPivotR = built.pivotR; doorGlowMat = built.glowMat;
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  if (!box.isEmpty()) {
    /* Pivote = centro de las HOJAS (rol 'leaf'), igual que antes con 'toroide'. */
    const leafBox = new THREE.Box3();
    model.traverse((o) => { if (o.userData.role === 'leaf') leafBox.expandByObject(o); });
    const pivotBox = leafBox.isEmpty() ? box : leafBox;
    const center = pivotBox.getCenter(new THREE.Vector3());
    model.position.sub(center);
    model.updateMatrixWorld(true);
    /* La huella de escala es el ANCHO TOTAL del conjunto, fachada incluida,
       igual que con el GLB anterior: la fachada se dibuja aunque no cuente
       para el pivote, y si se excluye de la huella la puerta entera se
       renderiza ~1,5× más grande de lo prometido (el fallo que se veía:
       pórtico gigante recortado en el Acto 2). */
    const wholeSize = box.getSize(new THREE.Vector3());
    doorFootprint = { width: Math.max(wholeSize.x, 1e-3), depth: Math.max(wholeSize.z, 1e-3) };
    doorLocalHeight = Math.max(wholeSize.y, 1e-3);
    doorBottomOffset = box.min.y - center.y;
    doorTopOffset = box.max.y - center.y;
    proceduralDoorStage = {
      footprint: doorFootprint,
      localHeight: doorLocalHeight,
      bottomOffset: doorBottomOffset,
      topOffset: doorTopOffset,
    };
    doorModel = model;
    applyDoorScale();
    /* El respaldo queda fuera de la escena mientras existe el GLB. No dejar
       `doorModel` apuntando a un modelo sin padre: updateDoorFade() usaría
       ese valor para encender el rig de una puerta que no se está dibujando. */
    doorModel = null;
  }
  model.traverse((object) => {
    if (!object.isMesh || !object.material) return;
    const m = object.material;
    if (!('metalness' in m)) return;
    const role = object.userData.role;
    const isDoorLeaf = role === 'leaf';
    const isGlow = role === 'glow';
    const isFacade = role === 'facade';
    const isMedal = role === 'medal';
    const isFrame = role === 'frame';
    /* La v6 preserva su PBR de fábrica: ni tintar ni tocar sus mapas. */
    const isGlb = !!object.userData.glbMat;
    /* La fachada (muros, pilastras, cornisa) vive en portada Y en el Acto 2:
       la puerta de la portada debe ser la MISMA figura completa que la del
       Acto 2 (antes le "faltaba parte del marco" respecto de La Reunión;
       en la versión de GitHub el pórtico entero estaba en el still). */
    if (isFacade) doorFacadeMeshes.push(object);
    if (object.userData.role === 'interior' || object.userData.role === 'glow') {
      doorInteriorMeshes.push(object);
    }
    if (isDoorLeaf) {
      if (!doorLeafMeshes.includes(object)) doorLeafMeshes.push(object);
      const matName = object.userData.matName || '';
      if (matName !== 'bronze_dark' && !isGlb) {
        m.map = null;
        m.bumpMap = null;
        m.bumpScale = 0;
      }
      /* Contorno técnico sutil: se dibuja una malla de aristas encima de las
         hojas para que los paneles sigan leyéndose cuando la puerta se achica.
         No se aplica a las perlas instanciadas ni a las ranuras negras. */
      if (!object.isInstancedMesh && matName !== 'bronze_dark' && object.geometry && !object.userData.edgeLinesAdded) {
        const lineMat = new THREE.LineBasicMaterial({
          color: 0x160b03,
          transparent: true,
          opacity: 0.42,
          depthTest: true,
          depthWrite: false,
        });
        const lines = new THREE.LineSegments(new THREE.EdgesGeometry(object.geometry, 38), lineMat);
        lines.name = `${object.name}_edgeLines`;
        lines.renderOrder = 3;
        object.add(lines);
        doorLeafLineMats.push(lineMat);
        object.userData.edgeLinesAdded = true;
      }
      /* La hoja cerrada SÍ se ve en portada (bronce casi noche): el nuevo
         modelo luce su relieve; el oro llega con leafT en el acto 2. */
    }
    if ((isFacade || isFrame) && object.geometry && !object.userData.edgeLinesAdded) {
      const tone = doorFrameTone(object.userData.matName || 'stone');
      const opacity = tone === 'dark' ? 0.22 : (tone === 'granite' ? 0.28 : 0.12);
      const lineMat = new THREE.LineBasicMaterial({
        color: tone === 'stone' ? 0x3c3327 : 0x110d09,
        transparent: true,
        opacity,
        depthTest: true,
        depthWrite: false,
      });
      const lines = new THREE.LineSegments(new THREE.EdgesGeometry(object.geometry, 36), lineMat);
      lines.name = `${object.name}_stoneEdges`;
      lines.renderOrder = 2;
      object.add(lines);
      doorFrameLineMats.push({ m: lineMat, baseOpacity: opacity });
      object.userData.edgeLinesAdded = true;
    }
    if (isGlow) {
      /* El glow es solo atmósfera del umbral. Si escribe profundidad u opacidad
         alta, se ve como una placa color piel justo cuando la cámara entra y
         oculta la estatua de La Sala. */
      m.transparent = true;
      m.opacity = 0;
      m.depthWrite = false;
      m.depthTest = true;
      m.side = THREE.DoubleSide;
      m.blending = THREE.AdditiveBlending;
      m.needsUpdate = true;
      return;
    }   // el glow lo gobierna el scroll
    m.side = THREE.FrontSide;
    if (isGlb) {
      /* Puerta v6: sus materiales GLB traen latón / piedra / faroles / globos
         con texturas WebP. El brief dice «no aplicar nada, solo iluminación»:
         no tintar, no meter doorStoneMap ni vertexColors. Solo se registra el
         material para que el fade de portada/acto siga controlando su opacidad
         (attachBcchMaterialHooks ya la puso transparente + opacity 0). Se le da
         un envMapIntensity generoso para que el latón y los globos lean con la
         RoomEnvironment tenue del hero. */
      /* vertexColors venía activado y multiplica el color/la textura por los
         colores horneados de Blender (que son ~#24251e, casi negros) → apaga
         toda la fachada. Se desactiva para que la piedra #C5B397 y el latón
         #B8994C lean con su color de textura real, sin ese oscurecimiento. */
      /* baseColorFactor #24251e (tinte oscuro de Blender) MULTIPLICA la
         textura beige (#7b6f5f medido) y la deja negra: 0.48 × 0.14 = 0.07.
         Se resetea a blanco para que la piedra #C5B397 y el latón #B8994C
         lean con el color real de su textura, como en el render del artista.
         (El brief: «no aplicar nada, solo iluminación» → esto NO añade color,
         solo quita el tinte que la apagaba.) */
      if (m.color) m.color.set('#ffffff');
      m.vertexColors = false;
      /* El tono de los GLB (penumbra en portada → color real al hacer scroll)
         lo gobierna updateDoor a partir del litColor guardado en makeBcchMesh.
         Aquí solo se registra el material para el fade de opacidad y se deja
         un envMap generoso a faroles/globos, que siempre brillan. */
      const matName = (object.userData.matName || '').toLowerCase();
      const isFarolOrGlobo = matName.includes('farol') || matName.includes('globo');
      if (isFarolOrGlobo) {
        m.envMapIntensity = Math.max(m.envMapIntensity ?? 1, 1.15);
      }
      if (!doorFrameMats.some((r) => r.m === m)) {
        const tone = matName.includes('granite') ? 'granite' : (matName.includes('farol') || matName.includes('placa') ? 'dark' : 'stone');
        doorFrameMats.push({ m, tone });
      }
      if (!doorMats.includes(m)) doorMats.push(m);
      if (!proceduralDoorMats.includes(m)) proceduralDoorMats.push(m);
      m.needsUpdate = true;
      return;
    }
    if (isDoorLeaf) {
      if (HERO_DOOR_LOCKUP) {
        /* Vano del still: las hojas se apagan a noche. El oro vuelve en el acto 2. */
        m.color.copy(doorLeafColorVoid);
        m.metalness = 0.12;
        m.roughness = 0.92;
        m.envMapIntensity = 0.12;
        if (!m.emissive) m.emissive = new THREE.Color();
        m.emissive.set('#000000');
        m.emissiveIntensity = 0;
        if (!doorLeafMats.some((r) => r.m === m)) {
          /* Tono por material horneado:
             - bronze_matte = paño base / paneles, bronce medio
             - bronze_dark  = ranuras y sombras, casi negro
             - bronze       = molduras, rosetas, perlas y herrajes, oro viejo */
          const matName = object.userData.matName || '';
          const tone = matName === 'bronze_dark' ? 'dark' : (matName === 'bronze_matte' ? 'base' : 'orn');
          doorLeafMats.push({ m, tone });
        }
      } else {
        m.color.set('#ffd76a');
        m.metalness = 1.0;
        m.roughness = 0.22;
        m.envMapIntensity = 1.3;
        if (!m.emissive) m.emissive = new THREE.Color();
        m.emissive.set('#3d2508');
        m.emissiveIntensity = 0.05;
      }
    } else if (isMedal) {
      /* Medallas de la pared (placa y medallón): siempre doradas; NO se
         repintan a piedra con el marco como antes. */
      m.color.set('#c9973f');
      m.metalness = 1.0;
      m.roughness = 0.35;
      m.envMapIntensity = 0.9;
      if (!m.emissive) m.emissive = new THREE.Color();
      m.emissive.set('#000000');
      m.emissiveIntensity = 0;
    } else if (HERO_DOOR_LOCKUP) {
      const tone = doorFrameTone(object.userData.matName || 'stone');
      const toneColors = doorFrameToneColors[tone] || doorFrameToneColors.stone;
      m.color.copy(toneColors.hero);
      m.metalness = tone === 'granite' ? 0.10 : 0.04;
      m.roughness = tone === 'granite' ? 0.68 : 0.86;
      m.map = doorStoneMap;
      m.bumpMap = doorStoneMap;
      m.bumpScale = tone === 'dark' ? 0.020 : 0.040;
      m.envMapIntensity = tone === 'granite' ? 0.20 : 0.26;
      if (!m.emissive) m.emissive = new THREE.Color();
      m.emissive.set('#000000');
      m.emissiveIntensity = 0;
      if (!doorFrameMats.some((r) => r.m === m)) doorFrameMats.push({ m, tone });
    } else {
      m.color.set('#0d0f16');
      m.metalness = 0.15;
      m.roughness = 0.75;
      m.envMapIntensity = 0.3;
      if (!m.emissive) m.emissive = new THREE.Color();
      m.emissive.set('#000000');
      m.emissiveIntensity = 0;
    }
    m.needsUpdate = true;
    if (!doorMats.includes(m)) doorMats.push(m);
    if (!proceduralDoorMats.includes(m)) proceduralDoorMats.push(m);
  });
  /* No se adjunta todavía: el GLB es el modelo principal y el procedural es
     solo el respaldo. Mantenerlo fuera de la escena evita compilar sus
     materiales durante el precalentado cuando el GLB sí carga. */
  /* La portada es un lockup: la puerta debe existir desde el primer frame,
     no esperar al primer cruce de ScrollTrigger. `animate()` la volverá a
     sincronizar con doorFade, pero esta inicialización evita el estado
     transitorio invisible que ocurría antes de que el primer trigger de
     #stageObjective se evaluara. */
  if (HERO_DOOR_LOCKUP) doorGroup.visible = true;
}

const bcchStoneLow = new THREE.Color('#2e3741');
const bcchStoneHigh = new THREE.Color('#5c6874');
const bcchStep = new THREE.Color('#232a32');
const bcchBronzeLow = new THREE.Color('#9f6118');
const bcchBronzeHigh = new THREE.Color('#d9a23a');
const bcchGold = new THREE.Color('#f2d16a');
const bcchDoorLight = new THREE.Color('#d6a030');
const bcchLineDark = new THREE.Color('#090502');
const bcchHeroTint = new THREE.Color('#24251e');
const bcchMeetTint = new THREE.Color('#f1f0e7');
const bcchLeafGlow = new THREE.Color('#211706');
const bcchFrameGlow = new THREE.Color('#05070a');
const bcchObsidianLeaf = new THREE.Color('#39434e');
function bcchSmooth(edge0, edge1, x) {
  const t = THREE.MathUtils.clamp((x - edge0) / Math.max(edge1 - edge0, 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
}
function bcchDoorMaskAt(x, y, isGoldMesh = false, z = 0) {
  /* La puerta v3 trae las hojas ya separadas: la máscara dorada cubre TODA la
     hoja (solo se atenúa en los cantos superior e inferior). Ya no se recorta
     por x como con el GLB anterior (que traía el dorado fundido en una sola
     lámina continua bajo los pilares). */
  if (!isGoldMesh) return 0;
  /* z: la hoja vive en [0.02,0.17]; las medallas, ya pegadas a la piedra,
     en [-0.14,-0.04]. Ambas son bronce. */
  if (y < -0.86 || y > 0.84 || z < -0.15 || z > 0.24) return 0;
  const doorY = bcchSmooth(-0.86, -0.72, y) * (1 - bcchSmooth(0.74, 0.86, y));
  return THREE.MathUtils.clamp(0.86 + 0.14 * doorY, 0, 1);
}
function bcchColorAt(point, isGoldMesh = false, target = new THREE.Color()) {
  const x = point.x;
  const y = point.y;
  const z = point.z;
  const ax = Math.abs(x);
  const isStep = y < -0.62 || (y < -0.48 && ax > 0.42);
  const isCornice = y > 0.82;
  const isSidePillar = ax > 0.47 && ax < 0.86 && y > -0.64 && y < 0.84;
  const doorMask = bcchDoorMaskAt(x, y, isGoldMesh, z);

  /* Dos capas reales del GLB, sin sobreinterpretar piezas:
     1) Material.023 / Cubo.064 = cuerpo completo: gris obsidiana/piedra.
     2) Material.002 / Toroide.001 = capa dorada actual. */
  if (isGoldMesh) {
    const goldLift = THREE.MathUtils.clamp(0.42 + 0.34 * (y + 0.85) / 1.7 + (x > 0 ? 0.03 : 0.0), 0, 0.86);
    target.copy(bcchBronzeLow).lerp(bcchBronzeHigh, goldLift);
    target.lerp(bcchDoorLight, 0.16);
    target.lerp(bcchGold, 0.16 + 0.10 * doorMask);
    const groove = (1 - bcchSmooth(0.00, 0.035, ax))
      * bcchSmooth(-0.70, -0.54, y) * (1 - bcchSmooth(0.64, 0.82, y));
    target.lerp(bcchLineDark, groove * 0.18);
    return 0.94;
  }

  const stoneLift = THREE.MathUtils.clamp(0.24 + 0.18 * (y + 0.9) / 1.8 + 0.05 * (1 - Math.min(ax, 1)), 0, 0.46);
  target.copy(bcchStoneLow).lerp(bcchStoneHigh, stoneLift);
  if (doorMask > 0.01) {
    /* La hoja-base también es de la capa obsidiana; las molduras/aros dorados
       vienen encima en Toroide. */
    target.lerp(bcchObsidianLeaf, 0.62);
  }
  if (isSidePillar) target.lerp(bcchStoneLow, 0.38);
  if (isCornice) target.lerp(bcchLineDark, 0.30);
  if (isStep) target.lerp(bcchStep, 0.78);
  return doorMask > 0.01 ? 0.16 : 0.08;
}
function makeBcchDoorMaterial(kind = 'frame') {
  const mat = new THREE.MeshStandardMaterial({
    color: bcchHeroTint.clone(),
    vertexColors: true,
    metalness: 0.1,
    roughness: 0.82,
    envMapIntensity: 0.72,
    emissive: 0x000000,
    emissiveIntensity: 0,
    transparent: true,
    opacity: 0,
    depthWrite: true,
    side: THREE.DoubleSide,
  });
  mat.userData.bcchKind = kind;
  /* La inyección de bcchDoorMask la hace attachBcchMaterialHooks (única,
     idempotente). Antes este material TAMBIÉN la inyectaba y, al encadenarse
     los dos onBeforeCompile, el atributo quedaba declarado dos veces →
     Shader Error 1282 (redefinition) y la puerta no renderizaba. El tinte
     procedural no necesita la máscara por píxel: usa valores fijos. */
  mat.customProgramCacheKey = () => `bcch-door-openable-recolor-v16-${kind}`;
  return mat;
}
function buildGeometryFromTriangles(tris, pivotX = 0, pivotZ = 0) {
  if (!tris.length) return null;
  /* Agrupa los triángulos por material para emitir UN BufferGeometry por
     material (malla multi-material vía geometry.groups es más frágil aquí).
     Así cada sub-geometría conserva su material GLB con sus texturas. */
  const byMat = new Map();
  for (const tri of tris) {
    const key = tri[0].mat;
    if (!byMat.has(key)) byMat.set(key, []);
    byMat.get(key).push(tri);
  }
  const buildOne = (list) => {
    /* Si el material GLB trae textura, sus colores horneados (~#24251e) la
       apagan vía vertexColors → se omite el atributo `color` por completo.
       En el fallback procedural (sin mapa) se conserva para el sombreado. */
    const hasMap = !!(list[0]?.mat?.map);
    const positions = new Float32Array(list.length * 9);
    const normals = new Float32Array(list.length * 9);
    const uvs = new Float32Array(list.length * 6);
    const colors = hasMap ? null : new Float32Array(list.length * 9);
    const masks = new Float32Array(list.length * 3);
    let hasUv = false;
    let pi = 0, ni = 0, ui = 0, ci = 0, mi = 0;
    for (const tri of list) {
      for (const v of tri) {
        positions[pi++] = v.x - pivotX;
        positions[pi++] = v.y;
        positions[pi++] = v.z - pivotZ;
        normals[ni++] = v.nx;
        normals[ni++] = v.ny;
        normals[ni++] = v.nz;
        if (v.uv) { uvs[ui++] = v.uv.u; uvs[ui++] = v.uv.v; hasUv = true; }
        else { uvs[ui++] = 0; uvs[ui++] = 0; }
        if (colors) { colors[ci++] = v.r; colors[ci++] = v.g; colors[ci++] = v.b; }
        masks[mi++] = v.mask;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    if (hasUv) geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    if (colors) geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('bcchDoorMask', new THREE.BufferAttribute(masks, 1));
    geo.computeBoundingSphere();
    return geo;
  };
  /* Si todo comparte un solo material (caso v3, que no preserva), devolvemos
     la geometría plana como antes para no cambiar el comportamiento. */
  if (byMat.size === 1) {
    const [mat, list] = [...byMat.entries()][0];
    return { geometry: buildOne(list), material: mat };
  }
  /* Varios materiales: devolvemos una lista de {geometry, material}. */
  return [...byMat.entries()].map(([mat, list]) => ({ geometry: buildOne(list), material: mat }));
}
/* Anexa al material los hooks de fade-in y de máscara de la puerta, sin
   pisar sus mapas ni su color (la v6 trae latón/piedra/faroles de fábrica).
   Se aplica tanto a materiales GLB preservados como al fallback procedural. */
function attachBcchMaterialHooks(mat, kind) {
  mat.transparent = true;
  if (mat.opacity === undefined || mat.opacity === 1) mat.opacity = 0;
  mat.depthWrite = true;
  mat.userData.bcchKind = kind;
  /* Marca GLB por material preservado, NO por tener mapa: los globos (emissive
     #FFE7BC) y el latón con baseColorFactor SIN textura también son de fábrica
     y hay que respetarlos. Antes era `!!mat.map` → los globos sin textura
     perdían el flag y los loops por frame les reseteaban color y emissive a 0. */
  mat.userData.bcchIsGlb = !!mat.userData.bcchIsGlb || mat.userData.bcchFromGlb === true;
  /* El atributo `bcchDoorMask` ya NO se inyecta en ningún shader: solo lo usaba
     el tinte procedural por píxel (eliminado) y los materiales GLB traen su
     propio acabado. Inyectarlo duplicaba la declaración (Shader Error 1282,
     redefinition) cuando el mismo programa se compilaba para varios materiales
     (hojas clonadas + frame) y la puerta dejaba de renderizar. */
  mat.needsUpdate = true;
}

/* Material de una pieza del GLB v6 —o el procedural de la v3— con los
   ajustes PBR medidos contra la referencia del artista. Compartido por todas
   las mallas de la puerta; el estado de revelado por scroll lo aplica
   applyBcchRevealState() justo después. */
function prepareBcchMaterial(glbMaterial, kind) {
  const isGlobeMesh = glbMaterial && /globo/i.test(glbMaterial.name || '');
  const mat = (glbMaterial && (kind === 'leaf' || isGlobeMesh))
    ? glbMaterial.clone()
    : (glbMaterial || makeBcchDoorMaterial(kind));
  mat.userData.bcchFromGlb = !!glbMaterial; // cualquier material preservado de la v6
  attachBcchMaterialHooks(mat, kind);
  if (glbMaterial) {
    /* baseColorFactor #24251e (tinte oscuro de Blender) MULTIPLICA la textura
       beige y la deja negra (0.48 × 0.14 ≈ 0.07). Se resetea a blanco para que
       la piedra #C5B397 / latón #B8994C lean con su color de textura real.
       (El traverse de tintado de doorModelGroup corre sobre la puerta
       procedural, que carga ANTES que el GLB — por eso la preservación vive
       aquí, en el punto de creación, no en ese traverse.) */
    if (mat.color) mat.color.set('#ffffff');
    mat.vertexColors = false;
    mat.envMapIntensity = Math.max(mat.envMapIntensity ?? 1, 1.15);
    /* Ajustes por material para que la puerta lea como en la referencia del
       artista (latón dorado brillante + globos encendidos), no apagada:
       - LATÓN (hojas, molduras, faroles, placas, perlas): viene metalness 1
         con roughness 1 de fábrica → espejo MATE que refleja el entorno
         oscuro y se ve negro. Se baja la rugosidad a su valor de diseño
         (~0.31) para que el metal brille y dore el env-map, y se sube el
         envMapIntensity para que el RoomEnvironment tenue dé qué reflejar.
       - GLOBOS: traen emissive #FFE7BC (KHR_materials_emissive_strength 1.6);
         se encienden con una intensidad que compita con la exposición 0.94. */
    const gname = (mat.name || '').toLowerCase();
    if (gname === 'globo') {
      if (mat.emissive) mat.emissive.set('#ffe7bc');
      mat.emissiveIntensity = 3.2;
      mat.envMapIntensity = 1.4;
    } else if (mat.metalness >= 0.9) {
      /* latón pulido: hojas Material.002, Laton_farol, placas, perlas.
         FÍSICA DEL PROBLEMA: metalness 1 es un espejo — su color de textura
         (#B8994C, medido #534321) SOLO tiñe el reflejo del entorno, y de cara
         a la cámara el entorno es el vacío oscuro → la hoja se ve negra pese
         a roughness 0.31 y envMapIntensity alto. La referencia del artista la
         muestra DORADA porque allí hay luz/entorno que reflejar. Aquí bajamos
         el metalness para que el color difuso del latón entre por luz difusa
         (la piedra lee igual), conservando el brillo metálico del reflejo. */
      const rough = { 'material.002': 0.31, 'laton_farol': 0.4, 'perlas': 0.3 }[gname];
      mat.roughness = rough ?? 0.3;
      /* metalness 1 es espejo → de cara a la cámara refleja el vacío oscuro
         y queda negro. Se baja para que el color difuso del latón entre por
         luz difusa, conservando brillo especular. El tinte dorado fino va por
         MESH abajo (solo hojas, que traen la textura más oscura) para no
         quemar las medallas, que comparten este mismo Material.002. */
      mat.metalness = 0.35;
      mat.envMapIntensity = 2.0;
      if (mat.emissive) { mat.emissive.set('#2a1a05'); mat.emissiveIntensity = 0.0; }
    }
    mat.needsUpdate = true;
  }
  return mat;
}

/* Estado inicial (penumbra) y color LIT de las piezas que se "encienden" con
   el scroll. updateDoor interpola entre ambos cada frame. */
function applyBcchRevealState(mat, kind, glbMaterial) {
  if (glbMaterial && kind === 'leaf' && mat.color) {
    /* SPOTLIGHT + REVELADO (referencia del artista): en portada las hojas van
       en PENUMBRA — latón casi negro que solo insinúa su relieve— y al hacer
       scroll "se encienden" a su latón dorado. Aquí se guarda el color LIT
       (dorado) y su envMap; el loop de scroll (updateDoor) las lleva de la
       penumbra a este dorado según bcchColorT. Las medallas comparten el
       material pero se dejan intactas. */
    mat.userData.litColor = new THREE.Color('#e8b45a');
    mat.userData.litEnv = 2.0;
    mat.userData.litEmissive = new THREE.Color('#3a2408');
    mat.userData.litEmissiveIntensity = 0.5;
    /* estado inicial: penumbra (se sobrescribe cada frame en updateDoor) */
    mat.color.set('#2a1c0d');
    mat.envMapIntensity = 0.4;
    if (mat.emissive) { mat.emissive.set('#1a0f04'); mat.emissiveIntensity = 0.12; }
  }
  if (glbMaterial && kind === 'frame' && mat.color) {
    /* Fachada de piedra con REVELADO: en portada va en penumbra sepia
       profunda (telón oscuro para la moneda) y al hacer scroll recupera su
       piedra clara #C5B397. Se guarda el color LIT y el loop de scroll la
       enciende. Los faroles/globos NO entran por esta rama (su propio ajuste
       arriba) y conservan su brillo siempre — son los puntos de luz fijos. */
    const nm = (mat.name || '').toLowerCase();
    const esFarolOGlobo = nm.includes('farol') || nm.includes('globo') || nm.includes('laton');
    if (!esFarolOGlobo) {
      /* color de fábrica real (blanco, para que la textura #C5B397 lea) */
      mat.userData.litColor = new THREE.Color('#ffffff');
      mat.userData.litEnv = Math.max(mat.envMapIntensity ?? 1, 1.15);
      /* estado inicial: penumbra (se sobrescribe cada frame en updateDoor) */
      mat.color.setRGB(0.30, 0.30, 0.30);
      mat.envMapIntensity = 0.32;
    }
  }
}

/* Aristas de tiza sobre la malla: una sola LineSegments por mesh, con su
   material propio registrado para el fundido (bcchEdgeMats). */
function addBcchEdges(mesh, geometry, name, kind) {
  if (geometry.attributes.position?.count > 0) {
    const bronzeEdges = kind === 'leaf' || kind === 'medal';
    const edgeMat = new THREE.LineBasicMaterial({
      color: bronzeEdges ? 0x120803 : 0x050403,
      transparent: true,
      opacity: 0,
      depthTest: true,
      depthWrite: false,
    });
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry, bronzeEdges ? 26 : 34), edgeMat);
    edges.name = `${name}_edgeLines`;
    edges.renderOrder = 6;
    mesh.add(edges);
    bcchEdgeMats.push({ m: edgeMat, baseOpacity: bronzeEdges ? 0.22 : 0.15, kind });
  }
}

function makeBcchMesh(geometry, name, kind = 'frame', glbMaterial = null) {
  if (!geometry) return null;
  const mat = prepareBcchMaterial(glbMaterial, kind);
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.name = name;
  mesh.renderOrder = 5;
  applyBcchRevealState(mat, kind, glbMaterial);
  /* Rol para el traverse de tintado: 'leaf' / 'medal' / 'frame'. La v6 marca
     glbMat → el tintado respeta su PBR de fábrica. */
  mesh.userData.role = kind === 'frame' ? 'frame' : kind;
  mesh.userData.glbMat = glbMaterial ? (glbMaterial.name || 'glb') : null;
  mesh.userData.matName = glbMaterial ? (glbMaterial.name || 'glb') : (mesh.userData.matName || '');
  addBcchEdges(mesh, geometry, name, kind);
  doorMats.push(mat);
  bcchDoorMats.push(mat);
  if (kind === 'aperture') bcchApertureMats.push(mat);
  return mesh;
}
/* ── Geometría de referencia de Puerta_bcch_v3.glb ────────────────────
   Medida sobre el archivo (unidades del modelo, relativas al centro de su
   caja). Lo que el GLB trae mal y aquí se corrige, en orden de lo que se ve:

   (a) El MURO trasero es una losa maciza x[-1,1] × y[-0.93,0.83] × z[-0.34,-0.14]
       SIN vano, triangulada con triángulos larguísimos (de x=-1 a x=0.23).
       El recorte anterior descartaba triángulos por su CENTROIDE (|cx|<0.6):
       de esos triángulos unos se iban y otros se quedaban, y lo que quedaba
       eran cuñas diagonales entre las pilastras y las hojas (la "pajarita"
       negra a cada lado en el hero) y alas cortadas en diagonal. Al abrir,
       las cuñas aparecían como alas doradas flotando junto a las hojas.
       → La losa (y la tabla interior fantasma que flota detrás de las hojas)
         se descartan enteras y el muro se reconstruye limpio: dos alas con
         el vano exacto de las hojas y jambas con derrame hacia la sala. No
         lleva dintel: las hojas llegan a 0.822 y la losa termina en 0.833;
         el dintel visual es la cornisa, que ya está en el modelo.

   (b) El pórtico NO está centrado en la caja del modelo (la caja la domina
       la losa, simétrica): pilastras -0.015, hojas -0.023, cornisa -0.011,
       escalinata -0.017, capiteles -0.006. La ranura junto a la hoja
       izquierda medía 0.108 y la derecha 0.123 (28 vs 33 px en el hero).
       → Todo se centra en el eje real de las pilastras; cada pieza suelta
         (hojas, cornisa, escalinata, capiteles) se recentra por separado.

   (c) Las bisagras del GLB (empties Bisagra_*) están en la ESQUINA de la
       caja de cada hoja: x en el extremo exterior de la bola decorativa
       (0.098 fuera del canto real) y z a media profundidad. Al girar, la
       hoja orbitaba ese eje en vez de girar sobre su canto: pasados ~60° la
       esquina trasera barría 0.1 hacia la pilastra, atravesando la jamba.
       → Pivote en el canto exterior-TRASERO de cada hoja (lado de la sala,
         hacia donde abre), como una bisagra real: ningún punto de la hoja
         cruza jamás el plano de su bisagra hacia la jamba.

   (d) Las MEDALLAS de bronce (los discos a la altura de las manillas) vienen
       fusionadas en la malla de cada hoja, así que giraban con la puerta y
       flotaban 0.21 por delante del muro. En el edificio real están fijas en
       la piedra, a cada lado del vano.
       → Se separan de las hojas (todo triángulo con vértices más allá del
         canto) y se montan en el muro estático, en el paño entre la jamba y
         la pilastra, apoyadas en la cara vista de la piedra. */
const BCCH_V3 = {
  axisX: -0.0153,           // eje de simetría de las pilastras (x rel. a la caja)
  slabZ: [-0.34, -0.14],    // profundidad de la losa original (se conserva)
  slabY: [-0.9267, 0.8333], // base y coronación de la losa
  slabX: 1.0,               // media anchura del bloque
  ballY: 0.0986,            // altura de la medalla (misma que las manillas); se excluye al medir el canto
  pilasterInnerX: 0.5053,   // cara interior de las pilastras (|x|, tras centrar): límite del paño de la medalla
  gap: 0.02,                // holgura hoja ↔ jamba
  splay: 0.06,              // derrame de las jambas hacia la sala
};

/* ══ Puerta GLB: recolección de triángulos ═══════════════════════════════
  /* La v6 trae materiales PBR propios (latón #B8994C, piedra #C5B397, faroles,
     globos) con texturas WebP: hay que preservarlos. Antes el builder tiraba
     los UVs y el índice de material y todo salía como un sólido gris (#24251e).
     Ahora cada triángulo lleva su UV y su material, y cada malla reconstruida
     se subdivide en grupos por material (geometry.groups) para renderizar con
     los materiales GLB originales. */
/* Vértice del constructor de la puerta. SIN `new THREE.Color()`: el color se
   calcula después en `paintBcchMasks` y se guarda en tres números (r, g, b).
   Antes cada vértice se llevaba un Color que se tiraba en el acto — son ~650.000
   objectos en la puerta v6 (217.558 triángulos × 3) y una parte del 1,1 s de
   recolector de basura medido en el arranque. */
const mkVert = (x, y, z, nx, ny, nz, uv, mat) => ({
  x, y, z, nx, ny, nz,
  uv: uv || null,
  mat, r: 0, g: 0, b: 0, mask: 0,
});
/* Vectores de trabajo del recorrido del GLB (uno de cada, reutilizados). */
const bcchVertPos = new THREE.Vector3();
const bcchVertNormal = new THREE.Vector3();
const isSlabZ = (z) => Math.abs(z - BCCH_V3.slabZ[0]) < 3e-3 || Math.abs(z - BCCH_V3.slabZ[1]) < 3e-3;


/* Recorre el GLB y clasifica cada triángulo: hojas (izquierda/derecha) o
   estático. Descarta la losa del muro (se reconstruye limpia más abajo). */
function collectBcchTriangles(sourceModel, center) {
  const staticTris = [];
  const leftTris = [];
  const rightTris = [];
  sourceModel.updateMatrixWorld(true);
  sourceModel.traverse((object) => {
    if (!object.isMesh || !object.geometry) return;
    const geo = object.geometry;
    const pos = geo.attributes.position;
    const normal = geo.attributes.normal;
    if (!pos || !normal) return;
    const uvAttr = geo.attributes.uv || null;
    const normalMatrix = new THREE.Matrix3().getNormalMatrix(object.matrixWorld);
    const isLeftLeaf = /Puerta_Izquierda/i.test(object.name);
    const isRightLeaf = /Puerta_Derecha/i.test(object.name);
    const meshMat = object.material || null;
    const index = geo.index;
    const triCount = index ? index.count / 3 : pos.count / 3;
    for (let t = 0; t < triCount; t++) {
      const ids = index
        ? [index.getX(t * 3), index.getX(t * 3 + 1), index.getX(t * 3 + 2)]
        : [t * 3, t * 3 + 1, t * 3 + 2];
      const tri = ids.map((id) => {
        /* Dos vectores de trabajo reutilizados en vez de dos nuevos por
           esquina: son 217.558 × 3 esquinas y solo se leen aquí. */
        bcchVertPos.fromBufferAttribute(pos, id).applyMatrix4(object.matrixWorld).sub(center);
        bcchVertNormal.fromBufferAttribute(normal, id).applyMatrix3(normalMatrix).normalize();
        return mkVert(
          bcchVertPos.x, bcchVertPos.y, bcchVertPos.z,
          bcchVertNormal.x, bcchVertNormal.y, bcchVertNormal.z,
          uvAttr ? { u: uvAttr.getX(id), v: uvAttr.getY(id) } : null,
          meshMat
        );
      });
      if (isLeftLeaf) { leftTris.push(tri); continue; }
      if (isRightLeaf) { rightTris.push(tri); continue; }
      /* (a) Losa y tabla interior: son las ÚNICAS piezas cuyos vértices viven
         todos en los planos z=-0.34 / z=-0.14. Se van enteras. */
      if (tri.every((v) => isSlabZ(v.z))) continue;
      staticTris.push(tri);
    }
  });

  return { staticTris, leftTris, rightTris };
}

/* Recentrado pieza a pieza del GLB (cornisa, capiteles, escalinata). */
function recenterBcchStaticPieces(staticTris) {
  /* (b) Recentrado pieza a pieza. Cada pieza se identifica por su banda
     vertical (y sus extensiones, para no confundirla con las pilastras). */
  const extentOf = (tri, axis) => {
    const vals = tri.map((v) => v[axis]);
    return Math.max(...vals) - Math.min(...vals);
  };
  const recenterPiece = (tris, pred) => {
    let min = Infinity, max = -Infinity;
    const picked = [];
    for (const tri of tris) {
      if (!pred(tri)) continue;
      picked.push(tri);
      for (const v of tri) { min = Math.min(min, v.x); max = Math.max(max, v.x); }
    }
    if (!picked.length) return 0;
    const dx = -(min + max) * 0.5;
    if (Math.abs(dx) > 1e-4) for (const tri of picked) for (const v of tri) v.x += dx;
    return dx;
  };
  const shifts = {
    cornice: recenterPiece(staticTris, (tri) =>
      tri.every((v) => v.y >= BCCH_V3.slabY[1] + 2e-3) && (extentOf(tri, 'x') > 0.5 || extentOf(tri, 'z') > 0.5)),
    capitals: recenterPiece(staticTris, (tri) =>
      tri.every((v) => v.y >= 0.63 - 1e-3 && v.y <= 0.845 && Math.abs(v.x) < 0.53)),
    steps: recenterPiece(staticTris, (tri) =>
      tri.every((v) => v.y <= -0.7038 + 1e-3 && v.z >= -0.27)),
  };
  return shifts;
}

/* Canto real de una hoja, ignorando la bola decorativa. */
function bcchLeafEdge(tris, sign) {
    let edge = sign < 0 ? Infinity : -Infinity;
    for (const tri of tris) for (const v of tri) {
      if (Math.abs(v.y - BCCH_V3.ballY) < 0.07) continue;
      edge = sign < 0 ? Math.min(edge, v.x) : Math.max(edge, v.x);
    }
    return edge;
}

/* Separación de las medallas: todo triángulo que sobresale del canto. */
function splitBcchMedals(tris, edge, sign) {
    const keep = [], medal = [];
    for (const tri of tris) {
      const beyond = tri.some((v) => (sign < 0 ? v.x < edge - 1e-4 : v.x > edge + 1e-4));
      (beyond ? medal : keep).push(tri);
    }
    return { keep, medal };
}

/* Disco de bronce limpio en el paño de pared, con su botón en relieve. */
  /* La geometría del GLB para el disco es de muy baja resolución y trae los
     triángulos "puente" con el canto (una cara diagonal en el frente). En
     lugar de recolocarla, se genera un disco limpio con SUS medidas (radio y
     grosor medidos de la pieza original) y se monta en el paño de pared
     entre la jamba y la pilastra, con la trasera apoyada en la cara vista
     de la piedra (z = slabZ[1]) y a la altura original (la de las manillas). */
function placeBcchMedal(medalTris, tris, side, ctx) {
  const medalBox = new THREE.Box3();
  medalBox.makeEmpty();
  for (const tri of tris) for (const v of tri) medalBox.expandByPoint(bcchBoxScratch.set(v.x, v.y, v.z));
  if (medalBox.isEmpty()) return;
  const size = medalBox.getSize(new THREE.Vector3());
  const radius = Math.min(size.x, size.y) * 0.5;
  const depth = Math.max(size.z, 0.02);
  const cy = (medalBox.min.y + medalBox.max.y) * 0.5;
  const paneInner = side < 0 ? (ctx.edgeL + ctx.leaves) - BCCH_V3.gap : (ctx.edgeR + ctx.leaves) + BCCH_V3.gap;
  const paneOuter = side * BCCH_V3.pilasterInnerX;
  const cx = (paneInner + paneOuter) * 0.5;
  const zBack = BCCH_V3.slabZ[1];
  const zFront = zBack + depth;
  const N = 28;
  const ring = (z) => Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2;
    return new THREE.Vector3(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, z);
  });
  const front = ring(zFront), back = ring(zBack);
  const cF = new THREE.Vector3(cx, cy, zFront), cB = new THREE.Vector3(cx, cy, zBack);
  const nF = new THREE.Vector3(0, 0, 1), nB = new THREE.Vector3(0, 0, -1);
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    /* tapa frontal (mira a la cámara, +z) */
    medalTris.push([mkVert(cF.x, cF.y, cF.z, nF.x, nF.y, nF.z), mkVert(front[i].x, front[i].y, front[i].z, nF.x, nF.y, nF.z), mkVert(front[j].x, front[j].y, front[j].z, nF.x, nF.y, nF.z)]);
    /* trasera (contra la piedra) */
    medalTris.push([mkVert(cB.x, cB.y, cB.z, nB.x, nB.y, nB.z), mkVert(back[j].x, back[j].y, back[j].z, nB.x, nB.y, nB.z), mkVert(back[i].x, back[i].y, back[i].z, nB.x, nB.y, nB.z)]);
    /* canto */
    const ni = new THREE.Vector3(front[i].x - cx, front[i].y - cy, 0).normalize();
    const nj = new THREE.Vector3(front[j].x - cx, front[j].y - cy, 0).normalize();
    medalTris.push([mkVert(back[i].x, back[i].y, back[i].z, ni.x, ni.y, ni.z), mkVert(front[j].x, front[j].y, front[j].z, nj.x, nj.y, nj.z), mkVert(front[i].x, front[i].y, front[i].z, ni.x, ni.y, ni.z)]);
    medalTris.push([mkVert(back[i].x, back[i].y, back[i].z, ni.x, ni.y, ni.z), mkVert(back[j].x, back[j].y, back[j].z, nj.x, nj.y, nj.z), mkVert(front[j].x, front[j].y, front[j].z, nj.x, nj.y, nj.z)]);
  }
  /* Botón central en relieve (como la roseta de la referencia): un
     disco menor sobre la tapa, para que el bronce lea volumen y no un
     círculo plano. */
  const z2 = zFront + depth * 0.35;
  const front2 = ring(z2).map((v) => v.sub(new THREE.Vector3(cx, cy, 0)).multiplyScalar(0.55).add(new THREE.Vector3(cx, cy, 0)));
  const c2 = new THREE.Vector3(cx, cy, z2);
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    medalTris.push([mkVert(c2.x, c2.y, c2.z, nF.x, nF.y, nF.z), mkVert(front2[i].x, front2[i].y, front2[i].z, nF.x, nF.y, nF.z), mkVert(front2[j].x, front2[j].y, front2[j].z, nF.x, nF.y, nF.z)]);
    const ni = new THREE.Vector3(front2[i].x - cx, front2[i].y - cy, 0).normalize();
    const nj = new THREE.Vector3(front2[j].x - cx, front2[j].y - cy, 0).normalize();
    const bi = new THREE.Vector3(front2[i].x, front2[i].y, zFront), bj = new THREE.Vector3(front2[j].x, front2[j].y, zFront);
    medalTris.push([mkVert(bi.x, bi.y, bi.z, ni.x, ni.y, ni.z), mkVert(front2[j].x, front2[j].y, front2[j].z, nj.x, nj.y, nj.z), mkVert(front2[i].x, front2[i].y, front2[i].z, ni.x, ni.y, ni.z)]);
    medalTris.push([mkVert(bi.x, bi.y, bi.z, ni.x, ni.y, ni.z), mkVert(bj.x, bj.y, bj.z, nj.x, nj.y, nj.z), mkVert(front2[j].x, front2[j].y, front2[j].z, nj.x, nj.y, nj.z)]);
  }
}

/* Hojas: recorte de medallas, recentrado del par y cotas del vano. */
function prepareBcchLeaves(leftTris, rightTris, shifts) {
  /* Hojas: se recentran como PAR por sus cantos reales (sin la bola), para
     conservar la ranura central original entre ambas. */
  let edgeL = bcchLeafEdge(leftTris, -1);
  let edgeR = bcchLeafEdge(rightTris, +1);

  /* (d) MEDALLAS. En el edificio real son dos discos de bronce FIJOS en la
     piedra, a la altura de las manillas, uno a cada lado del vano. En el GLB
     vienen fusionados dentro de la malla de cada hoja (un disco de r≈0.05 y
     0.10 de grosor que sobresale del canto exterior), así que giraban con la
     puerta y además flotaban 0.21 por delante de la pared. Se separan aquí:
     todo triángulo de la hoja con algún vértice más allá del canto es
     medalla (los 14–18 triángulos "puente" que la unían al canto también,
     para que no quede una oreja en la hoja). */
  const splitL = splitBcchMedals(leftTris, edgeL, -1);
  const splitR = splitBcchMedals(rightTris, edgeR, +1);
  leftTris.length = 0; leftTris.push(...splitL.keep);
  rightTris.length = 0; rightTris.push(...splitR.keep);
  const medalTris = [];
  shifts.leaves = -(edgeL + edgeR) * 0.5;
  const ctx = { edgeL, edgeR, leaves: shifts.leaves };
  placeBcchMedal(medalTris, splitL.medal, -1, ctx);
  placeBcchMedal(medalTris, splitR.medal, +1, ctx);
  for (const tris of [leftTris, rightTris]) for (const tri of tris) for (const v of tri) v.x += shifts.leaves;
  edgeL += shifts.leaves;
  edgeR += shifts.leaves;
  /* Plano posterior de las hojas (el que mira a la sala; la cámara está en +z). */
  let leafBackZ = Infinity;
  let leafTop = -Infinity;
  for (const tris of [leftTris, rightTris]) for (const tri of tris) for (const v of tri) {
    leafBackZ = Math.min(leafBackZ, v.z);
    leafTop = Math.max(leafTop, v.y);
  }

  const openL = edgeL - BCCH_V3.gap;
  const openR = edgeR + BCCH_V3.gap;
  return { edgeL, edgeR, backZ: leafBackZ, top: leafTop, openL, openR, medalTris, shifts };
}

/* Bisagras en el canto exterior-trasero de cada hoja. */
function createBcchPivots(edgeL, edgeR, hingeZ) {
  const hingeL = edgeL;
  const hingeR = edgeR;
  const pivotL = new THREE.Object3D();
  const pivotR = new THREE.Object3D();
  pivotL.name = 'Puerta_bcch_LeftPivot';
  pivotR.name = 'Puerta_bcch_RightPivot';
  pivotL.position.set(hingeL, 0, hingeZ);
  pivotR.position.set(hingeR, 0, hingeZ);
  pivotL.userData.openSign = 1;
  pivotR.userData.openSign = -1;

  return { pivotL, pivotR };
}

/* Muro reconstruido a partir de las cotas del vano. */
function buildBcchWall(staticTris, leaves) {
  /* (a) Muro reconstruido. Dos alas prismáticas (planta en trapecio: el
     vano se ensancha hacia la sala = derrame) a toda la altura de la losa,
     más el umbral que cierra el suelo del vano. Sin dintel (ver arriba). */
  const S = BCCH_V3.splay;
  const openL = leaves.openL;
  const openR = leaves.openR;
  const [zB, zF] = BCCH_V3.slabZ;     // zB = cara hacia la sala · zF = cara vista
  const [yB, yT] = BCCH_V3.slabY;
  const X = BCCH_V3.slabX;
  const quad = (a, b, c, d) => {        // antihorario visto desde fuera del sólido
    const P = [a, b, c, d].map((p) => new THREE.Vector3(...p));
    const n = new THREE.Vector3().crossVectors(
      new THREE.Vector3().subVectors(P[1], P[0]),
      new THREE.Vector3().subVectors(P[2], P[0])
    ).normalize();
    staticTris.push(
      [mkVert(P[0].x, P[0].y, P[0].z, n.x, n.y, n.z), mkVert(P[1].x, P[1].y, P[1].z, n.x, n.y, n.z), mkVert(P[2].x, P[2].y, P[2].z, n.x, n.y, n.z)],
      [mkVert(P[0].x, P[0].y, P[0].z, n.x, n.y, n.z), mkVert(P[2].x, P[2].y, P[2].z, n.x, n.y, n.z), mkVert(P[3].x, P[3].y, P[3].z, n.x, n.y, n.z)]
    );
  };
  /* Ala: planta A(front-ext) B(front-int) C(back-int) D(back-ext). */
  const wing = (side) => {
    const xo = side * X;                                  // extremo exterior
    const xf = side < 0 ? openL : openR;                  // canto del vano en la cara vista
    const xb = xf + side * S;                             // canto del vano en la cara de la sala (derrame)
    const A = [xo, zF], B = [xf, zF], C = [xb, zB], D = [xo, zB];
    const face = (p, q) => (side < 0
      ? quad([p[0], yB, p[1]], [q[0], yB, q[1]], [q[0], yT, q[1]], [p[0], yT, p[1]])
      : quad([q[0], yB, q[1]], [p[0], yB, p[1]], [p[0], yT, p[1]], [q[0], yT, q[1]]));
    face(A, B);   // cara vista
    face(B, C);   // jamba con derrame
    face(C, D);   // cara hacia la sala
    face(D, A);   // testero exterior
    /* Tapa (se ve desde arriba con la inclinación del hero) y base. */
    if (side < 0) {
      quad([A[0], yT, A[1]], [B[0], yT, B[1]], [C[0], yT, C[1]], [D[0], yT, D[1]]);
      quad([D[0], yB, D[1]], [C[0], yB, C[1]], [B[0], yB, B[1]], [A[0], yB, A[1]]);
    } else {
      quad([B[0], yT, B[1]], [A[0], yT, A[1]], [D[0], yT, D[1]], [C[0], yT, C[1]]);
      quad([C[0], yB, C[1]], [D[0], yB, D[1]], [A[0], yB, A[1]], [B[0], yB, B[1]]);
    }
  };
  wing(-1);
  wing(+1);
  /* Umbral: suelo del vano, entre las jambas. */
  quad([openL - S, yB, zB], [openR + S, yB, zB], [openR, yB, zF], [openL, yB, zF]);

}

/* Color y máscara por vértice, ya en coordenadas definitivas.
   En tandas de 20.000 triángulos cediendo el hilo: son ~650.000 vértices con
   matemática de color cada uno y de golpe era parte de la tarea más larga del
   arranque (`npm run perf:split` mide 3,1 s de bloqueo en la construcción de
   la puerta). El resultado es idéntico: se escribe el mismo `v.mask` y el
   mismo `v.c` en el mismo orden. */
const PAINT_SLICE = 20000;
/* Un solo Color de trabajo para todos los vértices: el resultado se copia a
   r/g/b del vértice, así que no hace falta uno por vértice. */
const bcchPaintScratch = new THREE.Color();
/* Vector de trabajo para expandir cajas con vértices planos. */
const bcchBoxScratch = new THREE.Vector3();
async function paintBcchMasks(staticTris, leftTris, rightTris, medalTris) {
  const paint = async (tris, isGold) => {
    for (let i = 0; i < tris.length; i += PAINT_SLICE) {
      const end = Math.min(i + PAINT_SLICE, tris.length);
      for (let t = i; t < end; t++) {
        const tri = tris[t];
        for (let k = 0; k < tri.length; k++) {
          const v = tri[k];
          v.mask = bcchColorAt(v, isGold, bcchPaintScratch);
          v.r = bcchPaintScratch.r;
          v.g = bcchPaintScratch.g;
          v.b = bcchPaintScratch.b;
        }
      }
      if (end < tris.length) await breathe();
    }
  };
  await paint(staticTris, false);
  await paint(leftTris, true);
  await paint(rightTris, true);
  await paint(medalTris, true);
}

/* Una malla por material del GLB (latón / piedra / faroles / globos). */
function buildBcchMeshParts(built, name, kind) {
  if (!built) return [];
  const list = Array.isArray(built) ? built : [built];
  return list
    .map((part, i) => makeBcchMesh(part.geometry, list.length > 1 ? `${name}_${i}` : name, kind, part.material))
    .filter(Boolean);
}

/* Mallas de la puerta colgadas de su grupo/pivote. */
async function assembleBcchMeshes(group, pivotL, pivotR, tris) {
  const { staticTris, leftTris, rightTris, medalTris, leaves } = tris;
  const hingeL = leaves.edgeL, hingeR = leaves.edgeR, hingeZ = leaves.backZ;
  /* buildGeometryFromTriangles devuelve {geometry, material} (un solo
     material) o una lista de ellos (la v6 separa latón / piedra / faroles /
     globos). Se expande a UNA malla por material, conservando el PBR GLB. */
  /* Una parte por hueco: cada `buildGeometryFromTriangles` de una hoja es un
     bloque de cientos de ms y las cuatro seguidas eran la tarea larga. */
  const staticMeshes = buildBcchMeshParts(buildGeometryFromTriangles(staticTris), 'Puerta_bcch_frame', 'frame');
  await breathe();
  const leftMeshes = buildBcchMeshParts(buildGeometryFromTriangles(leftTris, hingeL, hingeZ), 'Puerta_bcch_left_leaf', 'leaf');
  await breathe();
  const rightMeshes = buildBcchMeshParts(buildGeometryFromTriangles(rightTris, hingeR, hingeZ), 'Puerta_bcch_right_leaf', 'leaf');
  await breathe();
  /* Medallas: malla propia, estática (no gira con las hojas) y con el
     acabado de bronce de las hojas ('medal' hereda el material de 'leaf'
     salvo el fundido: se quedan en la pared cuando las hojas se disuelven). */
  const medalMeshes = buildBcchMeshParts(buildGeometryFromTriangles(medalTris), 'Puerta_bcch_medals', 'medal');
  for (const m of staticMeshes) group.add(m);
  for (const m of medalMeshes) group.add(m);
  for (const m of leftMeshes) pivotL.add(m);
  for (const m of rightMeshes) pivotR.add(m);
  group.add(pivotL, pivotR);
}

async function buildOpenableBcchDoor(sourceModel, rawCenter, rawBox) {
  /* Un glTF sin mallas todavía tiene un Scene válido. Sin esta validación,
     prepareBcchLeaves() obtiene bisagras infinitas y buildBcchWall() genera
     triángulos NaN antes de que fitDoorModelToStage() pueda rechazarlo. */
  if (!isValidDoorBox(rawBox)) {
    throw new Error('El GLB de la puerta no contiene geometría utilizable');
  }
  const group = new THREE.Group();
  group.name = 'Puerta_bcch_Openable';

  /* (b) Centro visual real del pórtico: el eje de las pilastras. */
  const center = rawCenter.clone();
  center.x += BCCH_V3.axisX;

  sourceModel.updateMatrixWorld(true);
  const { staticTris, leftTris, rightTris } = collectBcchTriangles(sourceModel, center);
  if (!leftTris.length || !rightTris.length) {
    throw new Error('El GLB de la puerta no contiene las dos hojas');
  }
  await breathe();
  /* (b) Recentrado, hojas y medallas van en este orden: el recentrado mueve
     los triángulos estáticos y las hojas se recentran como PAR por sus cantos. */
  const shifts = recenterBcchStaticPieces(staticTris);
  const leaves = prepareBcchLeaves(leftTris, rightTris, shifts);
  buildBcchWall(staticTris, leaves);
  await breathe();
  await paintBcchMasks(staticTris, leftTris, rightTris, leaves.medalTris);
  const { pivotL, pivotR } = createBcchPivots(leaves.edgeL, leaves.edgeR, leaves.backZ);
  await assembleBcchMeshes(group, pivotL, pivotR, {
    staticTris, leftTris, rightTris, medalTris: leaves.medalTris, leaves,
  });
  group.add(pivotL, pivotR);
  bcchPivotL = pivotL;
  bcchPivotR = pivotR;
  group.userData.bcchDoor = {
    hingeL: leaves.edgeL, hingeR: leaves.edgeR, hingeZ: leaves.backZ,
    edgeL: leaves.edgeL, edgeR: leaves.edgeR, leafTop: leaves.top,
    openL: leaves.openL, openR: leaves.openR, shifts,
  };
  return group;
}

/* Puerta v6 reemplaza a la v3: MISMO esqueleto (nodos Puerta_Izquierda /
   Puerta_Derecha / Bisagra_* / Cubo.015), así que buildOpenableBcchDoor y sus
   constantes BCCH_V3 siguen aplicando igual — es una v3 con 65× más detalle
   (217.558 tris vs 3.328): faroles, placas, globos y latón real. Trae sus
   propios materiales PBR (latón #B8994C, piedra #C5B397, faroles, globos con
   emissive) y texturas WebP + Draco, todo soportado por GLTFLoader nativo.
   La puerta está fija como telón del hero (HERO_DOOR_LOCKUP) y se pinta una
   vez tras load → los triángulos extra no pagan FPS. */
const doorGlbUrl = 'puerta-v7b-fix.glb';
console.info('[puerta] cargando GLB →', doorGlbUrl, '· build', '2026-12-29T17:00');
/* La construcción de la puerta ya no bloquea: se trocea y se espera con esta
   promesa (manager.onLoad la mete en el `Promise.all` de la cortina). Antes el
   trabajo caía DENTRO del callback de carga, así que el hilo se quedaba 3,1 s
   sin pintar y la acuñación de la cortina se congelaba. */
let doorBuildDone = Promise.resolve();

/* El procedural se construyó para el respaldo; si el GLB falla, hay que
   restituir también sus métricas y el caché, no solo volver a adjuntar la malla. */
function useProceduralDoorFallback() {
  if (!proceduralDoorModel) return Promise.resolve();
  if (bcchDoorModel) {
    doorModelGroup.remove(bcchDoorModel);
    bcchDoorModel = null;
  }
  bcchPivotL = null;
  bcchPivotR = null;
  if (proceduralDoorStage) {
    doorFootprint = proceduralDoorStage.footprint;
    doorLocalHeight = proceduralDoorStage.localHeight;
    doorBottomOffset = proceduralDoorStage.bottomOffset;
    doorTopOffset = proceduralDoorStage.topOffset;
  }
  if (!proceduralDoorModel.parent) doorModelGroup.add(proceduralDoorModel);
  doorModel = proceduralDoorModel;
  applyDoorScale();
  doorMatCache.vis = -1;
  doorMatCache.colorT = -1;
  doorMatCache.crossT = -1;
  doorMatCache.scatter = -1;
  doorMatCache.exitT = -1;
  doorMatCache.fade = -1;
  /* Si el escenario ya está listo, pase acotado a la puerta procedural. Si
     no, resolver ya: este fallback es lo que doorBuildDone espera para
     disparar markStagePrimed, y el pase del hero la calienta en la misma pasada (esperar aquí sería circular). */
  return stagePrimed ? warmUpScene({ root: doorModelGroup }) : Promise.resolve();
}

loader.load(doorGlbUrl, (gltf) => {
  const rawBox = new THREE.Box3().setFromObject(gltf.scene);
  const rawCenter = rawBox.getCenter(new THREE.Vector3());
  doorBuildDone = buildOpenableBcchDoor(gltf.scene, rawCenter, rawBox).then((model) => {
    model.visible = false;
    bcchDoorModel = model;
    const fitted = fitDoorModelToStage(model);
    if (!fitted || fitted.isEmpty()) throw new Error('El GLB de la puerta no contiene geometría utilizable');
    doorModelGroup.add(model);
    /* El GLB llega después del primer frame: sus materiales nacen con
       opacity 0 y el caché de materiales ya estaba "limpio". Invalidarlo
       obliga al siguiente frame a aplicar el tono y la opacidad de portada,
       en vez de esperar a que el usuario llegue al Acto 2. */
    doorMatCache.vis = -1;
    doorMatCache.colorT = -1;
    doorMatCache.crossT = -1;
    doorMatCache.scatter = -1;
    doorMatCache.exitT = -1;
    doorMatCache.fade = -1;
    if (HERO_DOOR_LOCKUP) doorGroup.visible = true;
    /* Sin aviso propio: el pase del hero (markStagePrimed) espera a esta
       construcción y calienta la puerta en su pasada (ADR 0021). */
  }).catch((err) => {
    console.warn('No se pudo construir ' + doorGlbUrl + '; se usa la puerta procedural:', err);
    return useProceduralDoorFallback();
  });
}, undefined, (err) => {
  console.warn('No se pudo cargar ' + doorGlbUrl + '; se usa la puerta procedural:', err);
  doorBuildDone = useProceduralDoorFallback();
});

const clock = new THREE.Clock();
const C = CONFIG.coin;
let coinBirth = -1;
let mouseX = 0, mouseY = 0, smoothMouseX = 0, smoothMouseY = 0;
let lastPointerX = 0, lastPointerY = 0;
let isDragging = false, dragStartX = 0, dragStartY = 0, dragRotY = 0, dragRotX = 0;

function onPointerMove(cx, cy) {
  const vp = getViewportSnapshot();
  mouseX = (cx / vp.width) * 2 - 1;
  mouseY = (cy / vp.height) * 2 - 1;
  if (isDragging) { dragRotY += (cx - dragStartX) * 0.005; dragRotX += (cy - dragStartY) * 0.005; dragStartX = cx; dragStartY = cy; }
}
function onPointerDown(cx, cy) {
  isDragging = true; dragStartX = cx; dragStartY = cy;
  if (currentStage === 1) document.body.style.cursor = 'grabbing';
}
function onPointerUp() {
  isDragging = false;
  if (document.body.style.cursor === 'grabbing') document.body.style.cursor = '';
}

/* Interacción global (no sobre el canvas, que está con pointer-events:none):
   así las partículas de fondo se pueden presionar en cualquier sección sin
   bloquear el contenido ni el scroll. En touch sólo se usa pointerdown para
   fijar el panel; el hover queda reservado al mouse. */
const isInteractiveTarget = (e) => !!(e.target && e.target.closest &&
  e.target.closest('a, button, .signal-card, #quotePanel, #timelineContainer, .closing-cta, .jargon-term, .voice-explorer, .voice-card, .voice-detail, .voice-profile-panel'));
window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch' || isInteractiveTarget(e)) return;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  onPointerMove(e.clientX, e.clientY);
});
/* Táctil: `pointerdown` llega en cuanto el dedo toca la pantalla, antes de
   saber si va a desplazar la página o a tocar una partícula. Elegir la cita
   ahí abría (y fijaba) el panel cada vez que un desplazamiento arrancaba
   sobre la nube, y cerraba el panel fijado al empezar a leerlo. La decisión
   se toma en `pointerup`: si el navegador convirtió el gesto en scroll llega
   `pointercancel` y no pasa nada; si el dedo soltó cerca de donde tocó
   (< 10 px) y rápido, es un toque. El ratón conserva el comportamiento
   inmediato de siempre. */
let pendingTap = null;
window.addEventListener('pointerdown', (e) => {
  /* No robar el click de tarjetas, botones, links ni del panel abierto. */
  if (isInteractiveTarget(e)) return;
  if (e.pointerType === 'touch') {
    pendingTap = { id: e.pointerId, x: e.clientX, y: e.clientY, at: performance.now() };
    return;
  }
  onPointerDown(e.clientX, e.clientY, e);
});
window.addEventListener('pointerup', (e) => {
  if (pendingTap && e.pointerType === 'touch' && e.pointerId === pendingTap.id) {
    const dx = e.clientX - pendingTap.x, dy = e.clientY - pendingTap.y;
    const isTap = (dx * dx + dy * dy) < 100 && (performance.now() - pendingTap.at) < 600;
    pendingTap = null;
    if (isTap && !isInteractiveTarget(e)) onPointerDown(e.clientX, e.clientY, e);
  }
  onPointerUp();
});
window.addEventListener('pointercancel', () => { pendingTap = null; onPointerUp(); });
window.addEventListener('blur', onPointerUp);
document.addEventListener('visibilitychange', onPointerUp);

const projectedPos = new THREE.Vector3();

/* ────────────────────────────────
   Enjambre de partículas — memoria trazable
   La misma geometría acompaña los estados narrativos; al llegar al plano,
   los puntos conservan color y separación en vez de quemarse en un disco de
   luz aditivo.
──────────────────────────────── */
const quotes = (window.QUOTES || []).slice();
const swarm = new THREE.Group();
scene.add(swarm);
const QUOTES_N = Math.max(quotes.length, 0);

const PCOUNT = QUOTES_N || 1;
const pPos = new Float32Array(PCOUNT * 3);
const pOriginalPos = new Float32Array(PCOUNT * 3);
const pScatterPos = new Float32Array(PCOUNT * 3);
/* Targets narrativos: una misma partícula puede pasar de memoria a plano,
   voz o timeline sin crear otra geometría. Todos se rellenan después de
   construir las escalas D3. */
const pVoiceFocusPos = new Float32Array(PCOUNT * 3);
const pTimelinePos = new Float32Array(PCOUNT * 3);
const pColors = new Float32Array(PCOUNT * 3);
const pParticipantRank = new Int16Array(PCOUNT);
const pParticipantCount = new Int16Array(PCOUNT);

const SW = CONFIG.room?.swarm ?? {};

/* Embudo del umbral (CONFIG.door.funnel): carril de cada partícula dentro
   del hueco de la puerta, y temporales para pasar de local a mundo y
   vuelta sin reservar memoria en cada frame. */
const FN = CONFIG.door?.funnel ?? null;
const funnelLane = FN ? new Float32Array(PCOUNT * 2) : null;
const funnelTmp = FN ? new THREE.Vector3() : null;
const funnelInv = FN ? new THREE.Matrix4() : null;
/* Apagado por proximidad a la lente (CONFIG.room.swarm.nearFade). */
const particleTmp = new THREE.Vector3();
const pNearFade = new Float32Array(PCOUNT).fill(1);

const colorHawkish = new THREE.Color(0xffd76a); // Oro / Hawkish
const colorDovish  = new THREE.Color(0x8ab4f8); // Azul suave / Dovish
const colorNeutral = new THREE.Color(0xcfd6e4); // Plata / Neutral

/* El fondo navy le suma azul a cualquier cosa que se le ponga encima: con
   el punto a baja intensidad el oro se queda corto contra ese azul y el ojo
   lo lee gris. Empujar cada canal lejos de la luminancia del color (sin
   tocar su brillo) hace que el tono aguante justo donde el punto es más
   tenue —que es casi todo el punto, por el degradado de la textura. */
function boostChroma(c, k) {
  if (!k || k === 1) return c;
  const l = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
  return new THREE.Color(
    THREE.MathUtils.clamp(l + (c.r - l) * k, 0, 1),
    THREE.MathUtils.clamp(l + (c.g - l) * k, 0, 1),
    THREE.MathUtils.clamp(l + (c.b - l) * k, 0, 1)
  );
}
const swarmHawkish = boostChroma(colorHawkish, SW.chroma);
const swarmDovish = boostChroma(colorDovish, SW.chroma);
const swarmNeutral = boostChroma(colorNeutral, SW.chroma);

for (let i = 0; i < PCOUNT; i++) {
  const q = quotes[i];
  const label = q ? q.label : 'neutral';
  let c = swarmNeutral;
  if (label === 'hawkish') c = swarmHawkish;
  else if (label === 'dovish') c = swarmDovish;

  pColors[i * 3 + 0] = c.r;
  pColors[i * 3 + 1] = c.g;
  pColors[i * 3 + 2] = c.b;

  const ang = (i / PCOUNT) * Math.PI * 2 + (particleRandom(i, 1) - 0.5) * 0.5;
  const radius = 2.1 + particleRandom(i, 2) * 1.5;
  const yOff = (particleRandom(i, 3) - 0.5) * 1.6;
  
  const ox = Math.cos(ang) * radius;
  const oy = yOff;
  const oz = Math.sin(ang) * radius;

  pOriginalPos[i * 3 + 0] = ox;
  pOriginalPos[i * 3 + 1] = oy;
  pOriginalPos[i * 3 + 2] = oz;

  pPos[i * 3 + 0] = ox;
  pPos[i * 3 + 1] = oy;
  pPos[i * 3 + 2] = oz;

  const scatterAng = particleRandom(i, 4) * Math.PI * 2;
  const scatterRad = 3.8 + particleRandom(i, 5) * 5.5;
  pScatterPos[i * 3 + 0] = Math.cos(scatterAng) * scatterRad;
  pScatterPos[i * 3 + 1] = (particleRandom(i, 6) - 0.5) * 6.5;
  pScatterPos[i * 3 + 2] = (particleRandom(i, 7) - 0.5) * 4.5 - 1.0;

  /* Carril de esta partícula dentro del hueco de la puerta: un punto fijo
     (mismo en cada cruce) adonde se estruja su lateral al pasar el umbral.
     Semillas 8 y 9: las 1–7 ya están usadas arriba. */
  if (FN) {
    funnelLane[i * 2] = (FN.cx ?? 0) + (particleRandom(i, 8) - 0.5) * 2 * (FN.halfW ?? 0.42);
    funnelLane[i * 2 + 1] = (FN.cy ?? 1.3) + (particleRandom(i, 9) - 0.5) * 2 * (FN.halfH ?? 0.85);
  }
}



/* ── Capa de corpus (js/data/corpus.js → window.CORPUS) ────────────────
   Se conservan las 9.725 filas brutas como total del corpus, pero los
   porcentajes H/D/N usan las 9.724 filas analizables: la fila no decidible no
   entra en esas series. Las cifras se escriben desde el dato oficial y no desde
   el marcado; sin CORPUS queda el respaldo del HTML. */
/* Función y no bloque suelto: el intercambio de idioma en caliente la
   re-ejecuta con el separador decimal vigente (DEC_SEP es binding en vivo). */
function renderCorpusStats() {
  const corpusMeta = corpusSummary();
  if (!corpusMeta) return;  const analyzableTotal = corpusAnalyzableTotal();
  const neutralPct = analyzableTotal ? ((corpusMeta.neutral / analyzableTotal) * 100).toFixed(1).replace('.', DEC_SEP) : null;
  const statValues = {
    filas: fmtInt(corpusMeta.filas),
    filasValidas: analyzableTotal ? fmtInt(analyzableTotal) : null,
    relevantesAnalizables: corpusMeta.relevantesAnalizables == null ? null : fmtInt(corpusMeta.relevantesAnalizables),
    irrelevantesAnalizables: corpusMeta.irrelevantesAnalizables == null ? null : fmtInt(corpusMeta.irrelevantesAnalizables),
    reuniones: fmtInt(corpusMeta.reuniones),
    actores: fmtInt(corpusMeta.actores),
    anios: String(PERIOD_YEARS.length),
    neutralPct: neutralPct ? `${neutralPct}\u2009%` : null,
  };
  document.querySelectorAll('[data-corpus-stat]').forEach((el) => {
    const value = statValues[el.dataset.corpusStat];
    if (value) el.textContent = value;
  });
}
renderCorpusStats();
onLanguageChange(renderCorpusStats);

function createParticleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(255,255,255,0.85)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.2)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  /* Canvas 2D deja RGB negro en los píxeles transparentes. Con
     NormalBlending eso puede producir pequeños halos negros sobre el fondo
     oscuro aunque la partícula sea dorada o azul. Hay que conservar RGB
     blanco en el borde y dejar que el alfa controle únicamente la intensidad.

     Cómo se hacía antes: fillRect(grad) → getImageData → un bucle sobre los
     16 384 píxeles poniendo RGB a 255 → putImageData. El getImageData fuerza
     una lectura SÍNCRONA del rasterizador, y medido con la sonda del arranque
     esta función sola se comía 2 037 ms — el 25,6 % del CPU de la carga, con
     la cortina todavía encima, o sea con la moneda congelada.

     El mismo resultado sin leer un solo píxel: se pinta blanco opaco y el
     degradado se aplica en `destination-in`, que conserva el color del
     destino y toma el alfa del origen. Mismos píxeles, cero readback.
     (Se descartó un DataTexture: en este three.js nace con NearestFilter y
     generateMipmaps=false —js/lib/three/three.module.js:32315— y las partículas se
     verían dentadas.) */
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 64, 64);
  ctx.globalCompositeOperation = 'destination-in';
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

let sharedTexture = null;
function getParticleTexture() {
  if (!sharedTexture) sharedTexture = createParticleTexture();
  return sharedTexture;
}

const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
/* OJO: el atributo de color NO puede compartir array con la paleta base.
   El bucle de color de animate() escribe en el atributo LEYENDO de la
   paleta (litR = lerp(pColors[idx], 1.00, warm)), así que si son el mismo
   array el tinte cálido de La Sala se reaplica frame a frame —1 − (1 −
   0,22)ⁿ— y en unos diez frames los tres tonos colapsan en el mismo blanco
   cálido. Medido dentro de la sala: hawkish 0,94/0,75/0,48, dovish
   0,98/0,79/0,54, neutral 0,99/0,80/0,53, es decir indistinguibles, y como
   nunca se deshacía, la nube se quedaba gris para el resto de la pieza.
   Era el origen de «las partículas se ven todas grises». */
pGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(pColors), 3));
/* El enjambre cambia de radio al dispersarse. Un bounding sphere estable
   evita que el raycaster conserve la caja pequeña del estado inicial y deje
   fuera los puntos lejanos del estado de memoria. */
pGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);

/* Tamaño base del punto de la nube. OJO: en three.js gl_PointSize usa el
   `size` del material y la distancia a la cámara —NO la matriz del objeto—,
   así que comprimir el enjambre (swarm.scale) NO comprime los puntos. Por
   eso el tamaño se reescribe cada frame multiplicado por la escala del
   grupo (ver el bloque del enjambre en animate()). */
const PARTICLE_SIZE = 0.14;

const pMat = new THREE.PointsMaterial({
  size: PARTICLE_SIZE,
  sizeAttenuation: true,
  vertexColors: true,
  map: getParticleTexture(),
  transparent: true,
  alphaTest: 0.06,
  opacity: 0.82,
  /* Aditivo, como los fragmentos que orbitan la estatua: el oro y el azul
     «encienden» el navy en vez de sustituirlo, y dos puntos que se cruzan
     suman luz en vez de taparse. Es lo que hace que el tono se lea cuando
     el punto va tenue —medido sobre el fondo real de la pieza, con
     NormalBlending y alfa bajo el oro no conseguía imponerse al azul del
     fondo y TODA la nube se veía gris. La textura conserva RGB blanco y es
     el alfa el que dibuja el degradado (ver createParticleTexture), así que
     aditivo no levanta halos negros. La profundidad queda activa para que la
     moneda y la puerta oculten los puntos que pasan por detrás. */
  blending: THREE.AdditiveBlending,
  /* La nube también debe respetar la profundidad en la portada: los
     fragmentos que orbitan por detrás de la moneda quedan ocultos por ella,
     en vez de dibujarse encima como si fueran una textura plana. */
  depthTest: true,
  depthWrite: false,
  fog: false,
});
const points = new THREE.Points(pGeo, pMat);
swarm.add(points);
/* Cache del color de la nube: con la escena quieta (o sin selección activa)
   el color no cambia y no hay que recorrer los 100 puntos cada frame. */
const particleColorCache = {
  roomWarm: -1, voiceFocusMix: -1, quoteStageMix: -1,
  focusName: null, activeQuoteIndex: -1,
};

/* ═══════════════════════════════════════════════════════════
   ÓRBITAS DE LA SALA — fragmentos que giran sobre el eje de la figura
   y dejan estela.

   Qué es: unos pocos fragmentos REALES (no decoración: cada uno es una
   cita del corpus, con su tono) girando alrededor del eje vertical de la
   estatua en planos inclinados distintos. Cada uno arrastra una cola que
   se apaga hacia atrás, así el ojo lee el RECORRIDO y no solo el punto.

   Cómo: la posición es analítica —función del tiempo—, así que la estela
   se calcula muestreando el pasado (t − k·trailStep) en vez de guardar un
   historial. Ventajas: la cola mide siempre el mismo arco (no depende de
   los FPS), no hay saltos al cambiar de pestaña y el coste es trivial
   (12 × 58 puntos por frame, un solo draw call).

   Todo vive en un único THREE.Points con atributos por vértice
   (color, tamaño y opacidad), con blending aditivo: el oro y el azul
   "encienden" el navy sin halos negros.
═══════════════════════════════════════════════════════════ */
const ORB = CONFIG.room?.orbit ?? {};
const ORB_N = Math.max(0, ORB.count ?? 12);
const ORB_T = Math.max(2, ORB.trail ?? 58);
const ORB_TOTAL = ORB_N * ORB_T;

/* Los fragmentos en órbita se reparten por tono (hawkish / dovish /
   neutral) y se toman espaciados dentro de cada grupo, para que no salgan
   cuatro citas seguidas del mismo año. */
const orbitQuoteIndex = [];
{
  const pools = { hawkish: [], dovish: [], neutral: [] };
  quotes.forEach((q, i) => {
    const tone = ['hawkish', 'dovish', 'neutral'].includes(q?.label) ? q.label : 'neutral';
    pools[tone].push(i);
  });
  const tones = ['hawkish', 'dovish', 'neutral'];
  for (let k = 0; orbitQuoteIndex.length < ORB_N && k < ORB_N * 3; k++) {
    const pool = pools[tones[k % 3]];
    if (!pool.length) continue;
    const step = Math.floor(k / 3);
    const pick = pool[Math.round((step + 0.5) * (pool.length / Math.max(1, Math.ceil(ORB_N / 3)))) % pool.length];
    if (pick != null) orbitQuoteIndex.push(pick);
  }
}

const orbitGroup = new THREE.Group();
orbitGroup.name = 'roomOrbitals';
orbitGroup.position.set(CONFIG.room?.figure?.x ?? 0, 0, CONFIG.room?.figure?.z ?? -4.8);
orbitGroup.visible = false;
scene.add(orbitGroup);

/* Parámetros de cada órbita: deterministas (mismo hash que la nube), así
   la coreografía es idéntica en cada carga y se puede afinar a ojo. */
const orbitParams = orbitQuoteIndex.map((qIndex, i) => {
  const rMin = ORB.minRadius ?? 0.46;
  const r = rMin + particleRandom(i, 11) * ((ORB.maxRadius ?? 0.95) - rMin);
  const tilt = THREE.MathUtils.degToRad((particleRandom(i, 12) - 0.5) * 2 * (ORB.tilt ?? 34));
  return {
    quoteIndex: qIndex,
    radius: r,
    ecc: 0.86 + particleRandom(i, 13) * 0.26,          // órbitas levemente elípticas
    y: (ORB.minY ?? 0.26) + particleRandom(i, 14) * ((ORB.maxY ?? 1.14) - (ORB.minY ?? 0.26)),
    tilt,
    node: particleRandom(i, 15) * Math.PI * 2,          // rotación del plano orbital
    phase: particleRandom(i, 16) * Math.PI * 2,
    /* Kepler de mentira: las órbitas cercanas giran más rápido. Da la
       sensación de sistema y evita que los 12 puntos vayan sincronizados. */
    speed: (ORB.speed ?? 0.24) / Math.pow(r / 0.6, 1.15) * (particleRandom(i, 17) > 0.5 ? 1 : -1),
    bob: 0.05 + particleRandom(i, 18) * 0.07,
  };
});

const orbitPos = new Float32Array(ORB_TOTAL * 3);
const orbitColor = new Float32Array(ORB_TOTAL * 3);
const orbitSize = new Float32Array(ORB_TOTAL);
const orbitFade = new Float32Array(ORB_TOTAL);
const orbitOwner = new Float32Array(ORB_TOTAL);

orbitParams.forEach((p, i) => {
  const q = quotes[p.quoteIndex];
  const tone = ['hawkish', 'dovish', 'neutral'].includes(q?.label) ? q.label : 'neutral';
  const c = tone === 'hawkish' ? colorHawkish : tone === 'dovish' ? colorDovish : colorNeutral;
  /* El plata neutral, sumado en aditivo sobre el navy, se va a blanco puro
     y se come al oro y al azul. Se atenúa solo en las órbitas: la nube y la
     leyenda conservan su color. */
  const dim = tone === 'neutral' ? (ORB.neutralDim ?? 0.78) : 1;
  for (let k = 0; k < ORB_T; k++) {
    const n = i * ORB_T + k;
    orbitColor[n * 3 + 0] = c.r * dim;
    orbitColor[n * 3 + 1] = c.g * dim;
    orbitColor[n * 3 + 2] = c.b * dim;
    orbitOwner[n] = i;
    if (k === 0) {
      orbitSize[n] = ORB.headSize ?? 0.175;
      orbitFade[n] = 1.0;
    } else {
      const t = 1 - (k - 1) / Math.max(1, ORB_T - 2);   // 1 = cerca de la cabeza
      orbitSize[n] = (ORB.tailSize ?? 0.095) * (0.34 + 0.66 * t);
      orbitFade[n] = Math.pow(t, 1.65) * 0.72;
    }
  }
});

const orbitGeo = new THREE.BufferGeometry();
orbitGeo.setAttribute('position', new THREE.BufferAttribute(orbitPos, 3));
orbitGeo.setAttribute('aColor', new THREE.BufferAttribute(orbitColor, 3));
orbitGeo.setAttribute('aSize', new THREE.BufferAttribute(orbitSize, 1));
orbitGeo.setAttribute('aFade', new THREE.BufferAttribute(orbitFade, 1));
orbitGeo.setAttribute('aOwner', new THREE.BufferAttribute(orbitOwner, 1));
orbitGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.7, 0), 2.4);

const orbitMat = new THREE.ShaderMaterial({
  uniforms: {
    uMap: { value: getParticleTexture() },
    uOpacity: { value: 0 },
    /* `uScale` replica el factor de THREE.PointsMaterial (alto del buffer
       de dibujo / 2): sin él los puntos cambiarían de tamaño al
       redimensionar o al cambiar el devicePixelRatio. */
    uScale: { value: 450 },
    uFocus: { value: -1 },
  },
  vertexShader: `
    attribute float aSize;
    attribute float aFade;
    attribute float aOwner;
    attribute vec3 aColor;
    uniform float uScale;
    uniform float uFocus;
    varying vec3 vColor;
    varying float vFade;
    void main() {
      /* 1.0 solo en el fragmento con la cita activa (hover / fijada) */
      float focus = 1.0 - step(0.5, abs(aOwner - uFocus));
      vColor = mix(aColor, min(aColor * 1.55 + 0.16, vec3(1.0)), focus);
      vFade = aFade * (1.0 + 0.45 * focus);
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = aSize * (1.0 + 0.35 * focus) * (uScale / max(-mv.z, 0.001));
      gl_Position = projectionMatrix * mv;
    }
  `,
  fragmentShader: `
    uniform sampler2D uMap;
    uniform float uOpacity;
    varying vec3 vColor;
    varying float vFade;
    void main() {
      float a = texture2D(uMap, gl_PointCoord).a * vFade * uOpacity;
      if (a < 0.004) discard;
      gl_FragColor = vec4(vColor, a);
      /* Un ShaderMaterial no aplica solo el tone mapping ni la conversión
         de espacio de color: sin estas dos líneas el oro y el azul de las
         estelas no coincidirían con los de la nube de partículas. */
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,
  transparent: true,
  /* depthTest SÍ (a diferencia de la nube): cuando un fragmento pasa por
     DETRÁS de la estatua queda oculto, y eso es justo lo que vende el giro
     alrededor del eje. depthWrite no, para que las estelas se sumen entre
     ellas sin recortarse. */
  depthTest: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
});

const orbitPoints = new THREE.Points(orbitGeo, orbitMat);
orbitPoints.frustumCulled = false;
orbitGroup.add(orbitPoints);

/* ────────────────────────────────────────────────────────────────
   LA CHISPA — la partícula que guía de La Sala a El Método
────────────────────────────────────────────────────────────────
   Un fragmento de la órbita se suelta y cruza el plano de la estatua
   rumbo a la lente. No es un adorno en DOM: es geometría de la escena, con
   `depthTest`, así la figura la TAPA cuando pasa por detrás y el cruce
   tiene profundidad real. Primero emerge desde la espalda de la estatua
   hacia su hombro; después la cámara acompaña el vuelo y entrega el encuadre
   a un punto de destino en la tipografía/evidencia del acto siguiente. */
const HERALD_TRAIL = 110;
const heraldGeo = new THREE.BufferGeometry();
const heraldPos = new Float32Array(HERALD_TRAIL * 3);
const heraldColor = new Float32Array(HERALD_TRAIL * 3);
const heraldSize = new Float32Array(HERALD_TRAIL);
const heraldFade = new Float32Array(HERALD_TRAIL);
for (let k = 0; k < HERALD_TRAIL; k++) {
  const c = colorHawkish;
  heraldColor[k * 3] = c.r;
  heraldColor[k * 3 + 1] = c.g;
  heraldColor[k * 3 + 2] = c.b;
  if (k === 0) {
    heraldSize[k] = 0.17;
    heraldFade[k] = 1;
  } else {
    const t = 1 - (k - 1) / Math.max(1, HERALD_TRAIL - 2);
    heraldSize[k] = 0.095 * (0.34 + 0.66 * t);
    heraldFade[k] = Math.pow(t, 1.7) * 0.7;
  }
}
heraldGeo.setAttribute('position', new THREE.BufferAttribute(heraldPos, 3));
heraldGeo.setAttribute('aColor', new THREE.BufferAttribute(heraldColor, 3));
heraldGeo.setAttribute('aSize', new THREE.BufferAttribute(heraldSize, 1));
heraldGeo.setAttribute('aFade', new THREE.BufferAttribute(heraldFade, 1));
heraldGeo.setAttribute('aOwner', new THREE.BufferAttribute(new Float32Array(HERALD_TRAIL).fill(-99), 1));
heraldGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 14);

const heraldMat = orbitMat.clone();
heraldMat.uniforms.uMap.value = getParticleTexture();
heraldMat.uniforms.uOpacity.value = 0;
heraldMat.uniforms.uFocus.value = -1;
const heraldBloomEl = document.getElementById('heraldBloom');
const heraldCompanionNeutralBloom = document.getElementById('heraldCompanionNeutral');
const heraldCompanionDovishBloom = document.getElementById('heraldCompanionDovish');
const heraldProjectedHead = new THREE.Vector3();
const heraldEmEl = document.querySelector('#stagePipeline .pipe-header h2 em');
const heraldMarkEl = document.querySelector('#stagePipeline .demo-mark--hawk');
const heraldPoints = new THREE.Points(heraldGeo, heraldMat);
heraldPoints.frustumCulled = false;
heraldPoints.visible = false;
scene.add(heraldPoints);

const HERALD_COMPANION_TRAIL = 28;
function createHeraldCompanion(color, bloomEl) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(HERALD_COMPANION_TRAIL * 3);
  const colors = new Float32Array(HERALD_COMPANION_TRAIL * 3);
  const sizes = new Float32Array(HERALD_COMPANION_TRAIL);
  const fades = new Float32Array(HERALD_COMPANION_TRAIL);
  const owners = new Float32Array(HERALD_COMPANION_TRAIL).fill(-99);
  for (let i = 0; i < HERALD_COMPANION_TRAIL; i++) {
    const progress = 1 - i / Math.max(1, HERALD_COMPANION_TRAIL - 1);
    const offset = i * 3;
    colors[offset] = color.r;
    colors[offset + 1] = color.g;
    colors[offset + 2] = color.b;
    sizes[i] = i === 0 ? 0.23 : 0.085 * (0.35 + 0.65 * progress);
    fades[i] = i === 0 ? 1.2 : Math.pow(progress, 1.6) * 0.78;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aFade', new THREE.BufferAttribute(fades, 1));
  geometry.setAttribute('aOwner', new THREE.BufferAttribute(owners, 1));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 16);

  const material = orbitMat.clone();
  material.uniforms.uMap.value = getParticleTexture();
  material.uniforms.uOpacity.value = 0;
  material.uniforms.uFocus.value = -1;
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.visible = false;
  scene.add(points);
  return {
    geometry,
    material,
    points,
    positions,
    head: new THREE.Vector3(),
    trail: new THREE.Vector3(),
    bloomEl,
    offset: { x: 0, y: 0, z: 0, opacity: 0 },
    trailOffset: { x: 0, y: 0, z: 0, opacity: 0 },
  };
}
const heraldCompanions = [
  createHeraldCompanion(colorNeutral, heraldCompanionNeutralBloom),
  createHeraldCompanion(colorDovish, heraldCompanionDovishBloom),
];

/* Progreso de la transición: la partícula sigue el scroll del puente sin secuencia bloqueante. */
let bridgeT = 0;
/* Progreso de la sección del Método (0→1): sostiene el encuadre de la estatua
   mientras se lee la demo y dispara su disolución al final. */
let methodT = 0;
const _heraldA = new THREE.Vector3();
const _heraldTailPos = new THREE.Vector3();
const _heraldWorld = new THREE.Vector3();
/* Camera displacement/aim weight follows the same scroll clock as the spark. */
const _heraldFollowDelta = new THREE.Vector3();

/* Punto del trazado para u ∈ [0,1]. Bezier cuadrática: A detrás de la
   estatua, B control a la derecha y más cerca, C delante de la lente. */

const _heraldControlWorld = new THREE.Vector3();
const _heraldDepartureControl = new THREE.Vector3();
const _heraldDepartureEnd = new THREE.Vector3();
const _heraldPathPoint = new THREE.Vector3();
const _heraldDestination = new THREE.Vector3();
const _heraldCameraOffset = new THREE.Vector3();
const _heraldCameraForward = new THREE.Vector3();
const _heraldCameraRight = new THREE.Vector3();
const _heraldCameraUp = new THREE.Vector3();
const _heraldOrbitOffset = { x: 0, y: 0, z: 0 };
const _heraldScreenTargets = {
  title: { x: 0, y: 0 },
  evidence: { x: 0, y: 0 },
};
const HERALD_DEPARTURE_END = 0.25;
let heraldHeadReady = false;
function heraldPoint(progress, out) {
  const t = THREE.MathUtils.clamp(progress, 0, 1);
  if (t <= HERALD_DEPARTURE_END) {
    const depart = THREE.MathUtils.smoothstep(t / HERALD_DEPARTURE_END, 0, 1);
    const point = getQuadraticPoint3D(depart, _heraldA, _heraldDepartureControl, _heraldDepartureEnd);
    _heraldPathPoint.set(point.x, point.y, point.z);
  } else {
    const flight = THREE.MathUtils.smoothstep(
      (t - HERALD_DEPARTURE_END) / (1 - HERALD_DEPARTURE_END), 0, 1
    );
    const point = getQuadraticPoint3D(flight, _heraldDepartureEnd, _heraldControlWorld, _heraldDestination);
    _heraldPathPoint.set(point.x, point.y, point.z);
  }
  _heraldPathPoint.add(getOrbitOffset(t, _heraldOrbitOffset));
  return out.copy(_heraldPathPoint);
}

function updateHeraldCompanions(progress, opacity) {
  heraldCompanions.forEach((companion, companionIndex) => {
    const offset = getCompanionOffset(progress, companionIndex, companion.offset);
    if (offset.opacity <= 0.005 || opacity <= 0.005) {
      companion.points.visible = false;
      companion.material.uniforms.uOpacity.value = 0;
      if (companion.bloomEl) companion.bloomEl.style.opacity = '0';
      return;
    }

    companion.head.copy(_heraldWorld).addScaledVector(_heraldCameraRight, offset.x)
      .addScaledVector(_heraldCameraUp, offset.y)
      .addScaledVector(_heraldCameraForward, offset.z);
    for (let i = 1; i < HERALD_COMPANION_TRAIL; i++) {
      const trailFormationProgress = getTrailProgress(progress, i * 0.0015, heraldTravelDirection);
      const trailPathProgress = getHeraldPathProgress(trailFormationProgress * 0.95);
      heraldPoint(trailPathProgress, companion.trail);
      const trailOffset = getCompanionOffset(trailFormationProgress, companionIndex, companion.trailOffset);
      companion.trail.addScaledVector(_heraldCameraRight, trailOffset.x)
        .addScaledVector(_heraldCameraUp, trailOffset.y)
        .addScaledVector(_heraldCameraForward, trailOffset.z);
      const index = i * 3;
      companion.positions[index] = companion.trail.x;
      companion.positions[index + 1] = companion.trail.y;
      companion.positions[index + 2] = companion.trail.z;
    }
    companion.positions[0] = companion.head.x;
    companion.positions[1] = companion.head.y;
    companion.positions[2] = companion.head.z;
    companion.geometry.attributes.position.needsUpdate = true;
    companion.material.uniforms.uOpacity.value = opacity * offset.opacity;
    companion.material.uniforms.uScale.value = heraldMat.uniforms.uScale.value;
    companion.points.visible = companion.material.uniforms.uOpacity.value > 0.01;
    if (companion.bloomEl) {
      heraldProjectedHead.copy(companion.head).project(camera);
      const px = (heraldProjectedHead.x * 0.5 + 0.5) * innerWidth;
      const py = (0.5 - heraldProjectedHead.y * 0.5) * innerHeight;
      companion.bloomEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${(0.78 + offset.opacity * 0.22).toFixed(3)})`;
      companion.bloomEl.style.opacity = (opacity * offset.opacity * 0.72).toFixed(3);
    }
  });
}

let bridgeTSm = 0;
let bridgeTV = 0;

let bridgeDirection = 1;
let heraldTravelDirection = 1;
let heraldLastT = null;
/* Puente → balanza. La chispa ya no vuela al titular: se posa en la BALANZA
   de la estatua; la pedestal y la balanza giran sobre su eje y la cámara se
   acerca al platillo. Todo cuelga de la misma curva de scroll (bridgeT). */
const STATUE_SPIN_RAD = 0.3; /* ~17°: la estatua queda casi de frente, la balanza se lee completa */
const _balanceBox = new THREE.Box3();
const _balanceCenter = new THREE.Vector3();
const _balanceZoomPos = new THREE.Vector3();
const _balanceZoomOffset = new THREE.Vector3(0, 0.1, 1.9);
const _balanceLook = new THREE.Vector3();
/* En ventanas más estrechas (proporción < 1,5) la estatua ocupa más alto y el
   zoom la cortaba: la cámara se aleja un poco para que quepa completa. */
/* Encuadre: el texto ocupa ~3/4 del ancho y la estatua la cuarta parte de la
   derecha; el platillo queda cerca de ese borde (BALANCE_SHIFT = fracción del ancho). */
const BALANCE_SHIFT = 0.36;
function balanceZoomDistance() {
  /* La altura de la estatua depende de la distancia, no del ancho: una sola
     distancia da el mismo margen superior e inferior en cualquier ventana. */
  return 4.8;
}
/* Subida de la estatua al salir del Método (en unidades 3D; la calcula exitLift). */
let statueLiftWorld = 0;
/* Suelta el acercamiento de cámara solo cuando la estatua ya salió del encuadre
   superior (1,3→1,7 vh tras el final de la sección). Antes se soltaba a 0,7→1,1 vh
   y la cámara se desplazaba de lado mientras la estatua aún se veía arriba. */
function getMethodExitRelease() {
  if (reduceMotion) return 1;
  const el = document.getElementById('methodDemo');
  if (!el) return 1;
  const r = el.getBoundingClientRect();
  const end = (r.top + window.scrollY) + (r.height - window.innerHeight);
  return THREE.MathUtils.smoothstep(window.scrollY - end, window.innerHeight * 1.3, window.innerHeight * 1.7);
}
function getCameraMethodHold() {
  return reduceMotion ? 0
    : THREE.MathUtils.smoothstep(bridgeTSm, 0.84, 0.95) * (1 - getMethodExitRelease());
}
/* La retención de la figura no puede depender solo del muelle: con scroll
   rápido este se atrasa y deja un hueco entre el apagado de roomExitT y el
   encendido del hold de cámara. El progreso real adelanta esa retención; el
   muelle sigue como suelo para no adelantar el apagado al retroceder. */
function getFigureExitHold() {
  if (reduceMotion) return 0;
  const release = getMethodExitRelease();
  const raw = THREE.MathUtils.smoothstep(bridgeT, 0.84, 0.95) * (1 - release);
  const smoothed = THREE.MathUtils.smoothstep(bridgeTSm, 0.84, 0.95) * (1 - release);
  return Math.max(raw, smoothed);
}
function getBalanceCenter(out) {
  const rec = figureSystem?.figures?.get('balanza');
  if (rec?.root) {
    _balanceBox.setFromObject(rec.root);
    if (!_balanceBox.isEmpty()) {
      _balanceBox.getCenter(out);
      /* El centro de la cámara NO sigue la subida de la estatua. */
      out.y -= statueLiftWorld;
      return out;
    }
  }
  return out.set(CONFIG.room?.figure?.x ?? 0, 1.9, CONFIG.room?.figure?.z ?? -4.8);
}
/* La balanza se inclina y se enciende una llama en el platillo de cada señal.
   La malla dorada de la balanza (mesh_0_1) comparte triángulos con la espada:
   se separan por posición en x, y solo la balanza gira alrededor del apoyo.
   La estatua (mesh_0) no se mueve. Estados: 1 hawkish (izquierda baja, llama
   izquierda), 2 dovish (derecha baja, llama derecha), 3 neutral (nivelada, ambas). */
/* Centro de la barra, sobre el poste (medido en la malla: barra y=0,87–0,91,
   poste x≈-0,14, z≈0,125). La balanza gira alrededor de su eje, no del remate. */
const BALANCE_PIVOT = new THREE.Vector3(-0.14, 0.89, 0.125);
const BALANCE_PAN_L = new THREE.Vector3(-0.24, 0.666, 0.07);
const BALANCE_PAN_R = new THREE.Vector3(-0.06, 0.666, 0.07);
const BALANCE_TILT_RAD = 0.14;
const BALANCE_SPLIT_X = 0.12;
/* Por encima de esta altura (remate y varilla que sostiene la mano) la pieza queda fija. */
const BALANCE_TOP_Y = 0.925;
let methodDemoState = 0;
let balanceTilt = null;

/* Llama animada en GPU (técnica de la referencia llama.html): silueta de gota
   con ruido que sube, calor por temperatura (núcleo claro → cuerpo → borde) y
   halo. Todo se desvanece hacia los bordes del plano: no queda ninguna línea
   recta. Se suma con mezcla aditiva, así que el fondo negro no aporta nada.
   H (hawkish) en ámbar; D (dovish) en azul. La forma no se desplaza lateralmente. */
const FLAME_COLORS = {
  H: { a: [1.0, 0.98, 0.86], b: [1.0, 0.84, 0.42], c: [1.0, 0.56, 0.16], base: [0.0, 0.0, 0.0], glow: [1.0, 0.72, 0.32] },
  D: { a: [0.85, 0.95, 1.0], b: [0.4, 0.7, 1.0], c: [0.08, 0.3, 0.95], base: [0.0, 0.0, 0.0], glow: [0.2, 0.5, 1.0] },
};
const FLAME_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const FLAME_FRAG = `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  uniform vec3 uBase;
  uniform vec3 uGlow;
  varying vec2 vUv;
  float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { s += a * n(p); p *= 2.03; a *= 0.5; }
    return s;
  }
  void main() {
    float t = mod(uTime, 600.0);
    vec2 v = vUv;
    float y = v.y - 0.08;
    float ruido = fbm(vec2(v.x * 5.0, v.y * 4.0 - t * 2.6));
    float x = (v.x - 0.5) + (fbm(vec2(v.y * 3.0 - t * 1.7, t * 0.6)) - 0.5) * 0.28 * max(y, 0.0);
    float ancho = 0.23 * sqrt(clamp(y / 0.18, 0.0, 1.0)) * (1.0 - smoothstep(0.15, 0.85, y));
    float d = 1.0 - abs(x) / max(ancho, 0.001);
    float f = clamp(d + (ruido - 0.5) * 1.9 * (y + 0.15), 0.0, 1.0) * smoothstep(-0.01, 0.07, y);
    float calor = f * (1.15 - y);
    vec3 col = uC * smoothstep(0.02, 0.35, calor);
    col = mix(col, uB, smoothstep(0.3, 0.6, calor));
    col = mix(col, uA, smoothstep(0.6, 0.95, calor));
    col += uBase * f * (1.0 - smoothstep(0.0, 0.14, y)) * 0.7;
    float borde = smoothstep(0.0, 0.3, v.x) * smoothstep(0.0, 0.3, 1.0 - v.x) * smoothstep(0.0, 0.2, v.y);
    float plumas = smoothstep(0.0, 0.22, v.x) * smoothstep(0.0, 0.22, 1.0 - v.x) * (1.0 - smoothstep(0.9, 1.0, v.y + (ruido - 0.5) * 0.12));
    f *= plumas;
    col += uGlow * 0.22 * exp(-9.0 * length(vec2(v.x - 0.5, (v.y - 0.28) * 0.8))) * borde;
    gl_FragColor = vec4(col * uOpacity, 1.0);
  }`;
function makeFlame(kind) {
  const c = FLAME_COLORS[kind];
  const mat = new THREE.ShaderMaterial({
    vertexShader: FLAME_VERT,
    fragmentShader: FLAME_FRAG,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uA: { value: new THREE.Vector3(...c.a) },
      uB: { value: new THREE.Vector3(...c.b) },
      uC: { value: new THREE.Vector3(...c.c) },
      uBase: { value: new THREE.Vector3(...c.base) },
      uGlow: { value: new THREE.Vector3(...c.glow) },
    },
    transparent: true,
    depthWrite: false,
    /* Suma solo el color: el alfa del canvas no cambia, así el negro de fuera de
       la llama no tapa el fondo (la mezcla aditiva normal lo oscurecía). */
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneFactor,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.24), mat);
}

/* Parte la geometría no indexada por el centroide de cada triángulo en x. */
function splitGeometryByX(geometry, threshold, topY = Infinity) {
  const src = geometry.index ? geometry.toNonIndexed() : geometry;
  const names = ['position', 'normal', 'color'].filter((n) => src.attributes[n]);
  const out = { scale: {}, sword: {}, top: {} };
  names.forEach((n) => { out.scale[n] = []; out.sword[n] = []; out.top[n] = []; });
  const px = src.attributes.position;
  for (let i = 0; i < px.count; i += 3) {
    const cx = (px.getX(i) + px.getX(i + 1) + px.getX(i + 2)) / 3;
    const cy = (px.getY(i) + px.getY(i + 1) + px.getY(i + 2)) / 3;
    /* El remate de arriba lo sostiene la mano: no gira con la barra. */
    const side = cx >= threshold ? out.sword : (cy > topY ? out.top : out.scale);
    for (let k = 0; k < 3; k++) {
      names.forEach((n) => {
        const a = src.attributes[n];
        for (let c = 0; c < a.itemSize; c++) side[n].push(a.array[(i + k) * a.itemSize + c]);
      });
    }
  }
  const build = (side) => {
    const g = new THREE.BufferGeometry();
    names.forEach((n) => {
      const a = src.attributes[n];
      g.setAttribute(n, new THREE.Float32BufferAttribute(side[n], a.itemSize));
    });
    return g;
  };
  return { scale: build(out.scale), sword: build(out.sword), top: build(out.top) };
}

function setupBalanceTilt(root) {
  const mesh = root.getObjectByName('mesh_0_1');
  if (!mesh?.geometry?.attributes?.position) return null;
  const parent = mesh.parent;
  const { scale, sword, top } = splitGeometryByX(mesh.geometry, BALANCE_SPLIT_X, BALANCE_TOP_Y);
  const scaleMesh = new THREE.Mesh(scale, mesh.material);
  const swordMesh = new THREE.Mesh(sword, mesh.material);
  const topMesh = new THREE.Mesh(top, mesh.material);
  [scaleMesh, swordMesh, topMesh].forEach((m) => {
    m.position.copy(mesh.position);
    m.quaternion.copy(mesh.quaternion);
    m.scale.copy(mesh.scale);
  });
  parent.remove(mesh);
  parent.add(swordMesh);
  parent.add(topMesh);
  parent.add(scaleMesh);
  const pivot = new THREE.Group();
  pivot.position.copy(BALANCE_PIVOT);
  parent.add(pivot);
  pivot.attach(scaleMesh);
  const mkFlame = (pan, kind, dx = 0) => {
    const mesh = makeFlame(kind);
    /* La base de la llama cae en el centro del platillo, no encima de él. `dx`
       la corre hacia el centro de la balanza (el platillo derecho queda junto al brazo). */
    mesh.position.copy(pan).sub(BALANCE_PIVOT).add(new THREE.Vector3(dx, 0.12, 0.05));
    pivot.add(mesh);
    return { mesh, phase: Math.random() * 10 };
  };
  return { pivot, flames: [mkFlame(BALANCE_PAN_L, 'H'), mkFlame(BALANCE_PAN_R, 'D', -0.025)], angle: 0, vel: 0, last: performance.now() / 1000 };
}

function updateBalanceTilt() {
  const rec = figureSystem?.figures?.get('balanza');
  if (!rec?.root) return;
  if (!balanceTilt) {
    balanceTilt = setupBalanceTilt(rec.root);
    if (!balanceTilt) return;
  }
  const now = performance.now() / 1000;
  const dt = Math.min(0.05, Math.max(0, now - balanceTilt.last));
  balanceTilt.last = now;
  const s = methodDemoState;
  const target = reduceMotion ? 0 : (s === 1 ? BALANCE_TILT_RAD : (s === 2 ? -BALANCE_TILT_RAD : 0));
  /* Muelle subamortiguado suave (ζ 0,7): la balanza pasa apenas de su posición
     (~5 % del recorrido, ~0,006 rad) y se asienta. Da peso sin que se vea
     un temblor; el crítico se leía como un freno seco. */
  const k = 24, c = 2 * 0.7 * Math.sqrt(k);
  balanceTilt.vel += (k * (target - balanceTilt.angle) - c * balanceTilt.vel) * dt;
  balanceTilt.angle += balanceTilt.vel * dt;
  balanceTilt.pivot.rotation.z = balanceTilt.angle;
  const lit = [s === 1 || s === 3 ? 1 : 0, s === 2 || s === 3 ? 1 : 0];
  balanceTilt.flames.forEach((f, i) => {
    const t = now + f.phase;
    const flick = 0.92 + 0.06 * Math.sin(t * 11.7) + 0.03 * Math.sin(t * 23.1);
    const u = f.mesh.material.uniforms;
    u.uTime.value = t;
    /* Intensidad moderada: la llama se ve translúcida sobre la piedra y el oro. */
    const level = i === 1 ? 0.9 : 0.8;
    u.uOpacity.value += (lit[i] * level * flick - u.uOpacity.value) * 0.15;
    f.mesh.visible = u.uOpacity.value > 0.003;
  });
}

function getMethodHold() {
  return reduceMotion ? 0
    : THREE.MathUtils.smoothstep(bridgeTSm, 0.84, 0.95) * (1 - THREE.MathUtils.smoothstep(methodT, 0.9, 1));
}
function applyViewShift(shift) {
  if (shift > 0.001) {
    camera.setViewOffset(innerWidth, innerHeight, -shift * innerWidth, 0, innerWidth, innerHeight);
  } else if (camera.view && camera.view.enabled) {
    camera.clearViewOffset();
  }
}
function applyStatueSpin(progress) {
  const spinT = reduceMotion ? 0
    : THREE.MathUtils.smoothstep(progress, 0.08, 0.62);
  const angle = STATUE_SPIN_RAD * spinT;
  ['soporte', 'balanza'].forEach((id) => {
    const rec = figureSystem?.figures?.get(id);
    if (rec?.root) rec.root.rotation.y = angle;
  });
}
function prepareBalancePath() {
  getBalanceCenter(_balanceCenter);
  /* Se posa delante del platillo (hacia la cámara) para que el brillo se vea encima. */
  _heraldDestination.copy(_balanceCenter);
  _heraldDestination.z += 0.18;
  _heraldDestination.y += 0.02;
  _heraldControlWorld.copy(_heraldDepartureEnd).lerp(_heraldDestination, 0.5);
  const arc = Math.min(_heraldDepartureEnd.distanceTo(_heraldDestination) * 0.16, 0.55);
  _heraldControlWorld.addScaledVector(camera.up, arc);
}

function updateHerald({ time }) {
  /* Muelle críticamente amortiguado (sin rebote): la chispa tiene masa. Arranca
     con suavidad, acelera con el scroll y frena poco a poco al parar, sin
     detenerse en seco ni rebotar. No usa duración fija: sigue al scroll. */
  if (reduceMotion || heraldLastT === null) {
    bridgeTSm = bridgeT;
    bridgeTV = 0;
  } else {
    const dt = THREE.MathUtils.clamp(time - heraldLastT, 0, 0.05);
    const w = 7;
    const acc = w * w * (bridgeT - bridgeTSm) - 2 * w * bridgeTV;
    bridgeTV += acc * dt;
    bridgeTSm += bridgeTV * dt;
  }
  if (bridgeTV < -0.001) bridgeDirection = heraldTravelDirection = -1;
  else if (bridgeTV > 0.001) bridgeDirection = heraldTravelDirection = 1;
  heraldLastT = time;
  const raw = bridgeTSm;
  applyStatueSpin(raw);
  if (bridgeDirection < 0) heraldTravelDirection = -1;
  else heraldTravelDirection = 1;
  const reveal = reduceMotion ? { header: 1, evidence: 1, camera: 0, zoom: 0 } : getBridgeReveal(raw);
  if (heraldEmEl) heraldEmEl.style.setProperty('--sig', reveal.header.toFixed(3));
  if (heraldMarkEl) heraldMarkEl.style.setProperty('--herald-lit', reveal.evidence.toFixed(3));
  if (reduceMotion || raw <= 0.0005 || (raw >= 0.9995 && methodT >= 0.999)) {
    heraldPoints.visible = false;
    heraldMat.uniforms.uOpacity.value = 0;
    if (heraldBloomEl) heraldBloomEl.style.opacity = '0';
    heraldHeadReady = false;
    updateHeraldCompanions(0, 0);
    return;
  }
  /* La chispa cruza en el primer 78% del puente; el resto es el aterrizaje
     (la línea del puente y la entrada del Acto IV). */
  const u = THREE.MathUtils.clamp(raw / 0.9, 0, 1);
  /* Suave al salir y suave al llegar: la chispa se despega de la órbita, se
     acelera al cruzar el plano de la estatua y FRENA al aterrizar en el
     Acto IV. Sin esa frenada el último tramo pasa como un latigazo. */
  /* La chispa llega a la balanza en 0,86 (no en 0,60): antes se quedaba quieta
     mucho antes de que se apagara, y la estela parecía cortarse. Ahora sigue
     en movimiento hasta el traspaso con el titular. */
  const ue = getHeraldPathProgress(raw * (0.9 / 0.86));

  /* Source sits behind the statue in world space; depth testing hides it until
     the spark clears the marble at the shoulder. Cache DOM anchors once per frame. */
  const statue = figureSystem ? figureSystem.group.position : null;
  const sx = (CONFIG.room?.figure?.x ?? 0) + (statue ? statue.x : 0);
  const sy = 0.78 + (statue ? statue.y : 0);
  const sz = CONFIG.room?.figure?.z ?? -4.8;
  _heraldA.set(sx + 0.16, sy, sz - 0.42);
  _heraldDepartureControl.set(sx + 0.28, sy + 0.38, sz - 0.24);
  _heraldDepartureEnd.set(sx + 0.82, sy + 0.16, sz + 0.34);
  const titleFallback = { x: innerWidth / 2, y: innerHeight * 0.62 };
  const titleRect = heraldEmEl?.getBoundingClientRect();
  const evidenceRect = heraldMarkEl?.getBoundingClientRect();
  Object.assign(_heraldScreenTargets.title, getViewportTarget(titleRect, titleFallback));
  Object.assign(_heraldScreenTargets.evidence, getViewportTarget(evidenceRect, _heraldScreenTargets.title));

  prepareBalancePath();
  heraldPoint(ue, _heraldWorld);
  heraldProjectedHead.copy(_heraldWorld).project(camera);
  _heraldCameraForward.copy(camera.getWorldDirection(_heraldCameraForward)).normalize();
  _heraldCameraRight.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
  _heraldCameraUp.setFromMatrixColumn(camera.matrixWorld, 1).normalize();
  _heraldFollowDelta.subVectors(_heraldWorld, _heraldA);
  heraldHeadReady = true;
  for (let k = 1; k < HERALD_TRAIL; k++) {
    const trailProgress = getTrailProgress(ue, k * 0.0017, heraldTravelDirection);
    heraldPoint(trailProgress, _heraldTailPos);
    const n = k * 3;
    heraldPos[n] = _heraldTailPos.x;
    heraldPos[n + 1] = _heraldTailPos.y;
    heraldPos[n + 2] = _heraldTailPos.z;
  }
  heraldPos[0] = _heraldWorld.x;
  heraldPos[1] = _heraldWorld.y;
  heraldPos[2] = _heraldWorld.z;
  heraldGeo.attributes.position.needsUpdate = true;
  /* Trails have depth; keep their world points untouched and project only the head. */

  const fadeIn = THREE.MathUtils.smoothstep(u, 0, 0.06);
  /* Se retira con el Acto IV ya entrando (0,93), no al llegar: el fogonazo
     de la llegada ES el plano que revela la sección. */
  /* Las partículas no desaparecen al entrar el Método: se apagan al final de la
     sección, igual que la estatua (exitHide, methodT 0,88→1). */
  const fadeOut = 1 - THREE.MathUtils.smoothstep(methodT, 0.88, 1);
  heraldMat.uniforms.uOpacity.value = fadeIn * fadeOut;
  heraldPoints.visible = fadeIn * fadeOut > 0.01;
  updateHeraldCompanions(getCompanionProgress(raw), fadeIn * fadeOut);
  /* La cabeza se encoge al aterrizar en la marca de evidencia; el acercamiento
     óptico de cámara se ocupa del énfasis durante el vuelo. */
  const sizeEmerge = THREE.MathUtils.lerp(0.6, 1, THREE.MathUtils.smoothstep(u, 0, 0.2));
  const sizeLand = 1 - 0.8 * THREE.MathUtils.smoothstep(ue, 0.55, 1);
  heraldMat.uniforms.uScale.value = orbitMat.uniforms.uScale.value * sizeEmerge * sizeLand;

  /* Halo acompaña el único núcleo de la chispa, con expansión orbital sutil. */
  if (heraldBloomEl) {
    heraldProjectedHead.copy(_heraldWorld).project(camera);
    const px = (heraldProjectedHead.x * 0.5 + 0.5) * innerWidth;
    const py = (0.5 - heraldProjectedHead.y * 0.5) * innerHeight;
    const orbitBloom = getOrbitOffset(raw, _heraldOrbitOffset);
    const bloomS = (1 - 0.88 * THREE.MathUtils.smoothstep(raw, 0.84, 0.92))
      * (1 + Math.hypot(orbitBloom.x, orbitBloom.z) * 0.55);
    heraldBloomEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${bloomS.toFixed(3)})`;
    /* El halo usa la misma envolvente que la chispa (salida del Método). */
    const glow = Math.pow(THREE.MathUtils.smoothstep(u, 0.45, 1), 1.3)
      * (1 - THREE.MathUtils.smoothstep(methodT, 0.88, 1))
      * (1 - 0.85 * THREE.MathUtils.smoothstep(raw, 0.84, 0.92));
    heraldBloomEl.style.opacity = (glow * 0.3).toFixed(3);
  }

  /* El seguimiento de cámara termina cuando la chispa empieza a escribir la palabra. */
}

function syncOrbitPointScale() {
  if (!renderer) return;
  const size = renderer.getSize(new THREE.Vector2());
  orbitMat.uniforms.uScale.value = (size.y * renderer.getPixelRatio()) * 0.5;
}
syncOrbitPointScale();

const _orbV = new THREE.Vector3();
function orbitSample(p, t, out) {
  const th = p.phase + p.speed * t;
  const node = p.node + (ORB.precession ?? 0.028) * t;
  const lx = Math.cos(th) * p.radius;
  const lz = Math.sin(th) * p.radius * p.ecc;
  /* inclinación del plano (giro en X) y luego orientación del plano (giro en Y) */
  const ct = Math.cos(p.tilt), st = Math.sin(p.tilt);
  const y2 = -lz * st;
  const z2 = lz * ct;
  const cn = Math.cos(node), sn = Math.sin(node);
  out.set(
    lx * cn + z2 * sn,
    p.y + y2 + Math.sin(t * 0.5 + p.phase) * p.bob,
    -lx * sn + z2 * cn
  );
  return out;
}

/* mix: 0 = fuera de la sala (apagadas) · 1 = sala revelada */
let orbitMix = 0;
function updateOrbitals(t, mix) {
  orbitMix = mix;
  orbitMat.uniforms.uOpacity.value = mix * (ORB.opacity ?? 0.95);
  /* El mismo umbral que usa `pickPoint` para aceptar hits en las órbitas:
     la lista de teclado aparece exactamente cuando las voces son
     alcanzables con el puntero. */
  setRoomVoiceNavActive(mix > 0.35 && ORB_N > 0);
  if (mix < 0.004 || ORB_N === 0) {
    orbitGroup.visible = false;
    return;
  }
  orbitGroup.visible = true;
  const step = ORB.trailStep ?? 0.07;
  for (let i = 0; i < ORB_N; i++) {
    const p = orbitParams[i];
    for (let k = 0; k < ORB_T; k++) {
      orbitSample(p, t - k * step, _orbV);
      const n = (i * ORB_T + k) * 3;
      orbitPos[n] = _orbV.x;
      orbitPos[n + 1] = _orbV.y;
      orbitPos[n + 2] = _orbV.z;
    }
  }
  orbitGeo.attributes.position.needsUpdate = true;
}

/* ─── Equivalente de teclado de las órbitas ───────────────────
   Las partículas solo se pueden "tocar" con un raycast desde el puntero.
   Esta lista de botones (ver #roomVoiceNav en el HTML) da a cada orbitador
   una representación real en el DOM: enfocable, anunciable y con el mismo
   efecto que el hover. Es el mismo patrón que ya usan las marcas del
   gráfico D3 (`.axes-data-mark` con tabindex="0"). */
const roomVoiceNav = document.getElementById('roomVoiceNav');
const roomVoiceNavList = document.getElementById('roomVoiceNavList');
let roomVoiceNavOn = null;
/* Durante el retorno programado del foco no se debe convertir ese focus en
   un nuevo peek: hacerlo reabriría el panel que acaba de cerrarse. */
let restoringQuoteFocus = false;

function initRoomVoiceNav() {
  if (!roomVoiceNav || !roomVoiceNavList || orbitParams.length === 0) return;
  const frag = document.createDocumentFragment();
  orbitParams.forEach((p, i) => {
    const q = quotes[p.quoteIndex];
    if (!q) return;
    const li = document.createElement('li');
    li.className = 'room-voice-nav-item';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'room-voice-btn';
    btn.dataset.quoteIndex = String(p.quoteIndex);
    btn.dataset.tone = q.label || 'neutral';
    const who = q.participant || tr('Participante anónimo');
    const when = quoteDateLabel(q) || (q.year ? `${tr('Año')} ${q.year}` : tr('fecha no especificada'));
    const tone = q.label || 'neutral';
    btn.appendChild(document.createTextNode(who));
    const meta = document.createElement('span');
    meta.className = 'room-voice-meta';
    meta.textContent = `${when} · ${tone}`;
    btn.appendChild(meta);
    /* Sin aria-label el nombre accesible sale pegado ("Céspedes13 de
       Mayo"): el <span> es de bloque a la vista, pero se concatena sin
       separador en el árbol de accesibilidad. */
    btn.setAttribute('aria-label', `${who}, ${when}, ${tr('tono')} ${tone}. ${tr('Abrir la cita.')}`);
    /* Enfocar = "pasar el cursor": abre la cita sin robar el foco, para que
       se pueda recorrer la lista entera con el tabulador. */
    btn.addEventListener('focus', () => {
      if (restoringQuoteFocus) return;
      peekQuote(p.quoteIndex);
      syncQuotePanel();
    });
    /* Activar = "fijar": abre la cita y lleva el foco al panel para leerla;
       al cerrarlo (✕ o Escape) el foco vuelve a este botón. */
    btn.addEventListener('click', () => {
      pinQuote(p.quoteIndex);
      focusReturn.card = btn;
      openQuote(p.quoteIndex, btn.getBoundingClientRect());
      const closeBtn = document.getElementById('quotePanelClose');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
    li.appendChild(btn);
    frag.appendChild(li);
  });
  roomVoiceNavList.appendChild(frag);
  /* Al salir de la lista con el tabulador, el "peek" se retira igual que
     cuando el cursor abandona la nube. */
  roomVoiceNav.addEventListener('focusout', (e) => {
    if (restoringQuoteFocus) return;
    if (roomVoiceNav.contains(e.relatedTarget)) return;
    if (isPinned()) return;
    clearPeek();
    syncQuotePanel();
  });
}

/* La lista solo debe existir en el orden de tabulación mientras La Sala
   está en pantalla: fuera de ella serían 12 paradas sin contexto. */
function setRoomVoiceNavActive(on) {
  if (!roomVoiceNav || on === roomVoiceNavOn) return;
  roomVoiceNavOn = on;
  if (!on && roomVoiceNav.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  roomVoiceNav.hidden = !on;
}

initRoomVoiceNav();

/* Intercambio de idioma en caliente: las fechas y los aria-labels de la lista
   de voces se repintan con el idioma vigente (mismos datos, otra etiqueta). */
function refreshRoomVoiceNavStrings() {
  if (!roomVoiceNavList) return;
  roomVoiceNavList.querySelectorAll('.room-voice-btn').forEach((btn) => {
    const q = quotes[Number(btn.dataset.quoteIndex)];
    if (!q) return;
    const who = q.participant || tr('Participante anónimo');
    const when = quoteDateLabel(q) || (q.year ? `${tr('Año')} ${q.year}` : tr('fecha no especificada'));
    const tone = q.label || 'neutral';
    if (btn.firstChild) btn.firstChild.textContent = who;
    const meta = btn.querySelector('.room-voice-meta');
    if (meta) meta.textContent = `${when} · ${tone}`;
    btn.setAttribute('aria-label', `${who}, ${when}, ${tr('tono')} ${tone}. ${tr('Abrir la cita.')}`);
  });
}
onLanguageChange(refreshRoomVoiceNavStrings);

/* Devuelve el índice del orbitador cuya cita está activa (hover o fijada),
   para que el shader la resalte. -1 = ninguno. */
function orbitFocusOwner() {
  if (typeof particleFocus.index !== 'number' || particleFocus.index < 0) return -1;
  for (let i = 0; i < orbitParams.length; i++) {
    if (orbitParams[i].quoteIndex === particleFocus.index) return i;
  }
  return -1;
}

const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const _pickProjected = new THREE.Vector3();

/* El threshold de THREE.Points se interpreta en unidades de mundo y no se
   ajusta solo al tamaño de la partícula. Se fija aquí en cada consulta,
   escalado con swarm.scale (igual que el tamaño visual del enjambre).
   Ver https://github.com/mrdoob/three.js/issues/26235 y
   https://discourse.threejs.org/t/hover-functionality-with-three-points-and-raycaster/53978 */
function setPickThreshold(radiusMul = 1) {
  const base = CONFIG.interaction?.hoverRadius ?? 0.075;
  const s = swarm.scale?.x || 1;
  raycaster.params.Points.threshold = base * s * radiusMul;
}

/* `radiusMul` ensancha el área de acierto: un dedo cubre bastante más que
   los ~15 px del cursor, así que el toque usa un radio mayor y la partícula
   más cercana al punto de contacto se lleva el acierto. */
function pickPoint(cx, cy, radiusMul = 1) {
  if (!QUOTES_N) return -1;
  const vp = getViewportSnapshot();
  setPickThreshold(radiusMul);
  ndc.x = (cx / vp.width) * 2 - 1;
  ndc.y = -(cy / vp.height) * 2 + 1;
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObject(points, false);
  /* Los fragmentos en órbita alrededor de la estatua también son citas:
     se pueden pasar con el cursor igual que la nube. Se consultan con el
     mismo threshold y compiten por cercanía en pantalla; solo cuando las
     órbitas están encendidas. */
  const orbitHits = (orbitMix > 0.35 && orbitGroup.visible)
    ? raycaster.intersectObject(orbitPoints, false)
    : [];
  if (hits.length === 0 && orbitHits.length === 0) return -1;
  /* Entre varios aciertos, elegir el más cercano al puntero en pantalla:
     si el threshold es amplio, el primer hit suele ser el más cercano a la
     cámara, no necesariamente el que está bajo el cursor. */
  let best = -1, bestDist = Infinity;
  const consider = (hit, index) => {
    _pickProjected.copy(hit.point).project(camera);
    const sx = (_pickProjected.x * 0.5 + 0.5) * vp.width;
    const sy = (-_pickProjected.y * 0.5 + 0.5) * vp.height;
    const dx = sx - cx, dy = sy - cy;
    const d = dx * dx + dy * dy;
    if (d < bestDist) { bestDist = d; best = index; }
  };
  for (let h = 0; h < hits.length; h++) consider(hits[h], hits[h].index);
  for (let h = 0; h < orbitHits.length; h++) {
    const owner = Math.floor(orbitHits[h].index / ORB_T);
    const qIndex = orbitParams[owner]?.quoteIndex;
    if (qIndex == null) continue;
    consider(orbitHits[h], qIndex);
  }
  return best;
}

/* Posicionamiento del panel: en desktop sigue al punto donde se abrió
   (cursor o tarjeta) en lugar de quedar siempre pegado a la derecha, y se
   corrige para no salirse del viewport. En móvil se usa el layout inferior
   de la media query. */
function fitQuotePanel() {
  const panelEl = document.getElementById('quotePanel');
  if (!panelEl) return;
  const vp = getViewportSize();
  const maxHeight = Math.max(180, vp.height - 24);
  panelEl.style.maxHeight = `${maxHeight}px`;
  panelEl.classList.remove('is-compact', 'is-ultra-compact');
  if (panelEl.scrollHeight > maxHeight) panelEl.classList.add('is-compact');
  if (panelEl.scrollHeight > maxHeight) panelEl.classList.add('is-ultra-compact');
}

function positionQuotePanel(anchor) {
  const panelEl = document.getElementById('quotePanel');
  if (!panelEl) return;
  fitQuotePanel();
  const vp = getViewportSize();
  const w = panelEl.offsetWidth || vp.width * 0.38;
  const h = panelEl.offsetHeight || vp.height * 0.34;
  const margin = Math.max(12, Math.min(vp.width, vp.height) * 0.025);
  const gap = Math.max(10, Math.min(vp.width, vp.height) * 0.018);
  const ax = THREE.MathUtils.clamp(
    anchor && typeof anchor.x === 'number' ? anchor.x : lastPointerX,
    0,
    vp.width
  );
  const ay = THREE.MathUtils.clamp(
    anchor && typeof anchor.y === 'number' ? anchor.y : lastPointerY,
    0,
    vp.height
  );
  const candidates = [
    { name: 'right', left: ax + gap, top: ay - h / 2 },
    { name: 'left', left: ax - w - gap, top: ay - h / 2 },
    { name: 'below', left: ax - w / 2, top: ay + gap },
    { name: 'above', left: ax - w / 2, top: ay - h - gap },
  ];
  const fits = (candidate) =>
    candidate.left >= margin &&
    candidate.top >= margin &&
    candidate.left + w <= vp.width - margin &&
    candidate.top + h <= vp.height - margin;
  const chosen = candidates.find(fits) || candidates
    .map((candidate) => ({
      ...candidate,
      overflow:
        Math.max(0, margin - candidate.left) +
        Math.max(0, margin - candidate.top) +
        Math.max(0, candidate.left + w - vp.width + margin) +
        Math.max(0, candidate.top + h - vp.height + margin),
    }))
    .sort((a, b) => a.overflow - b.overflow)[0];
  const left = THREE.MathUtils.clamp(chosen.left, margin, Math.max(margin, vp.width - w - margin));
  const top = THREE.MathUtils.clamp(chosen.top, margin, Math.max(margin, vp.height - h - margin));
  panelEl.style.left = `${left}px`;
  panelEl.style.top = `${top}px`;
  panelEl.style.right = 'auto';
  panelEl.style.bottom = 'auto';
  panelEl.dataset.placement = chosen.name;
}

/* ═══════════════════════════════════════════════════════════
   AUDIO / MÚSICA: DESACTIVADO POR DECISIÓN DEL AUTOR (por ahora).
   Se quitó el motor de tonos y el botón de sonido. Si más adelante se
   quiere retomar, `docs/PLAN_NIVEL_PREMIUM.md` (§1.D) documenta cómo
   hacerlo sin música clásica.
═══════════════════════════════════════════════════════════ */

function openQuote(i, anchor) {
  const q = quotes[i];
  if (!q) return;
  particleFocus.index = i;
  document.getElementById('qpWho').textContent = q.participant || tr('Participante anónimo');
  const tag = document.getElementById('qpTag');
  tag.textContent = (q.label || 'neutral').charAt(0).toUpperCase() + (q.label || 'neutral').slice(1);
  tag.className = 'tag ' + (q.label || 'neutral');
  document.getElementById('qpWhen').textContent = quoteDateLabel(q) || tr('Fecha no especificada');
  /* La cita va literal en español en ambos idiomas: lang="es" para que el
     lector de pantalla use voz en español (WCAG 3.1.2). */
  document.getElementById('qpText').setAttribute('lang', 'es');
  document.getElementById('qpText').textContent = wrapQuote(q.text || tr('Sin texto disponible'));
  document.getElementById('qpYear').textContent = q.year ? `${tr('Año')} ${q.year}` : tr('Año no especificado');
  /* Puntuación continua del clasificador real, conservada como señal
     orientativa para la lectura del fragmento. */
  const scoreRow = document.getElementById('qpScore');
  if (scoreRow) {
    const sc = (typeof q.score === 'number') ? q.score : null;
    if (sc == null) {
      scoreRow.style.display = 'none';
    } else {
      scoreRow.style.display = 'flex';
      const scoreBar = document.getElementById('qpScoreBar');
      const scoreMagnitude = THREE.MathUtils.clamp(Math.abs(sc), 0, 1) * 50;
      scoreBar.style.width = scoreMagnitude.toFixed(0) + '%';
      scoreBar.parentElement.classList.toggle('negative', sc < 0);
      scoreBar.parentElement.classList.toggle('positive', sc > 0);
      scoreBar.parentElement.classList.toggle('neutral', sc === 0);
      document.getElementById('qpScoreVal').textContent = sc.toFixed(2).replace('.', DEC_SEP);
    }
  }
  /* Trazabilidad: cada cita enlaza al acta publicada por el Banco Central. */
  const sourceLink = document.getElementById('qpSource');
  if (sourceLink) {
    if (q.source) {
      sourceLink.hidden = false;
      sourceLink.href = q.source;
    } else {
      sourceLink.hidden = true;
      sourceLink.removeAttribute('href');
    }
  }
  const quotePanel = document.getElementById('quotePanel');
  const tone = q.label || 'neutral';
  const score = typeof q.score === 'number' ? q.score : 0;
  const borderColor = tone === 'hawkish'
    ? 'var(--color-gold)'
    : tone === 'dovish'
      ? 'var(--color-dovish)'
      : 'rgba(223, 229, 240, 0.96)';
  const borderWidth = 1.9 + Math.min(Math.abs(score), 1) * 1.4;
  quotePanel.dataset.tone = tone;
  quotePanel.style.setProperty('--quote-border-color', borderColor);
  quotePanel.style.setProperty('--quote-border-width', `${borderWidth.toFixed(2)}px`);
  quotePanel.hidden = false;
  quotePanel.setAttribute('aria-hidden', 'false');
  quotePanel.classList.add('visible');
  positionQuotePanel(anchor);
  if (focusReturn.card && document.activeElement === focusReturn.card) {
    document.getElementById('quotePanelClose').focus({ preventScroll: true });
  }
}

let hoveredPoint = false;
let lastHoverAt = 0;
let hoverTimer = null;

function syncQuotePanel() {
  const idx = activeQuoteIndex();
  if (idx >= 0) openQuote(idx);
  else closeQuotePanel();
}

function pointerOverPanel(cx, cy) {
  if (!quotePanelEl.classList.contains('visible')) return false;
  const r = quotePanelEl.getBoundingClientRect();
  return cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom;
}

function updateHover(cx, cy) {
  const now = performance.now();
  if (now - lastHoverAt < 32) return;
  lastHoverAt = now;
  const hitIdx = pickPoint(cx, cy);
  const hasHit = hitIdx >= 0;
  if (hasHit !== hoveredPoint) {
    hoveredPoint = hasHit;
    /* El cursor NO cambia sobre una partícula: la pluma es constante
       (css/30-polish-wow.css). La señal de "esto se puede leer" la da el
       propio hover — la cita se asoma en el panel. */
  }
  if (isPinned()) return;                     // panel fijado: el hover no lo toca
  if (hasHit) {
    if (pointerOverPanel(cx, cy)) return; // leyendo el panel: no lo cerremos
    if (hitIdx === selection.hover && selection.hover >= 0) return;
    if (hoverTimer) clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      peekQuote(hitIdx);
      syncQuotePanel();
    }, CONFIG.interaction?.hoverDelayMs ?? 90);
  } else if (selection.hover >= 0) {
    clearPeek();
    syncQuotePanel();
  } else if (quotePanelEl.classList.contains('visible')) {
    /* Al alejar el cursor sin que haya click fijado, el panel se cierra. */
    closeQuotePanel();
  }
}

const origOnPointerMove = onPointerMove;
onPointerMove = function(cx, cy) {
  origOnPointerMove(cx, cy);
  updateHover(cx, cy);
};

const origOnPointerDown = onPointerDown;
onPointerDown = function(cx, cy, e) {
  const hit = pickPoint(cx, cy, e?.pointerType === 'touch' ? (CONFIG.interaction?.touchRadiusMul ?? 2.2) : 1);
  if (hit >= 0) {
    pinQuote(hit);            // click sobre una partícula fija el panel (✕/Escape lo cierra)
    openQuote(hit);
    return;
  }
  /* click en el fondo cierra el panel fijado (mismo gesto que en tarjetas) */
  if (isPinned()) closeQuotePanel();
  origOnPointerDown(cx, cy);
};

let scatterProgress = 0;
let storyProgress = 0;   // 0→1 a lo largo de todo el documento (para la coreografía)
let coinFade = 1;
let doorFade = HERO_DOOR_LOCKUP ? 1 : 0;
let doorTarget = HERO_DOOR_LOCKUP ? 1 : 0;

/* Máquina de estados visual: ScrollTrigger escribe los objetivos y el loop
   único de GSAP interpola. Así la nube puede volver atrás sin saltos y una
   sola geometría representa memoria, plano, voz, acta y timeline. */
const particleStoryKeys = ['voices', 'timeline'];
const particleStoryTarget = { voices: 0, timeline: 0 };
const particleStoryMix = { voices: 0, timeline: 0 };
let particleTargetsReady = false;

const setParticleStoryTarget = (key, value) => {
  if (!(key in particleStoryTarget)) return;
  particleStoryTarget[key] = THREE.MathUtils.clamp(Number(value) || 0, 0, 1);
};

/* La Sala (b1) — estado del cruce del umbral.
   DOOR_MODE = 'doorway' activa la coreografía nueva; 'classic' restaura
   EXACTAMENTE el comportamiento previo (todo lo nuevo queda inactivo). */
const DOOR_MODE = (CONFIG.door && CONFIG.door.transition === 'doorway') ? 'doorway' : 'classic';
if (DOOR_MODE === 'classic') document.body.classList.add('mode-classic');
let crossT = 0;      // 0 = afuera de la puerta · 1 = dentro de la sala
/* Factor que conserva el tamaño exacto de la puerta en el instante en que
   empieza el cruce. Evita que el tope responsive del plano estable se
   deshaga en el primer frame del dolly. */
let doorCrossScaleHold = 1;
let doorCrossDropHold = 0;
let lastDoorCrossT = 0;
/* Salida de La Sala hacia El Método. Importante: NO invierte `crossT` ni
   reabre la puerta en sentido contrario; solo disuelve sala/puerta y devuelve
   la cámara a la coreografía general para que los overlays posteriores queden
   alineados. */
let exitT = 0;
/* Foco editorial de Las voces: la selección atenúa las intervenciones de
   otras voces sin borrar su huella. Así el directorio conecta la lectura
   nominal con la misma nube que el lector acaba de explorar. */
let voiceFocusMix = 0;
const _roomLook = new THREE.Vector3(0, 0.7, 0);
const _roomLookTarget = new THREE.Vector3(
  CONFIG.door?.roomLook?.x ?? 0,
  CONFIG.door?.roomLook?.y ?? 0.45,
  CONFIG.door?.roomLook?.z ?? -2.0
);

/* ── La Sala: encuadre contra el copy, igual que la portada ────────────
 * El retablo (pedestal + estatua) lo coloca la cámara; el bloque de texto lo
 * maqueta el CSS al fondo del contenedor sticky. Dos sistemas que no se ven
 * entre sí, otra vez. Con la mira fija en `roomLook.y = 0.55` la base del
 * pedestal caía siempre al ~65% del alto, pero el titular "LA SALA" sube al
 * 65% en portátiles bajos: medido, a 1440x764 y 1366x768 quedaban a 2 y 3 px.
 *
 * Aquí NO se estima nada: se proyecta la caja real del grupo de figuras con
 * una cámara de prueba en la pose exacta de la sala, y se resuelve qué mira
 * deja la base del retablo a `gapRatio` del alto por encima del titular.
 * Como la proyección es casi lineal en `lookY`, basta una secante de dos
 * evaluaciones. Si el GLB cambia de tamaño, esto se recalibra solo.
 *
 * Signo: SUBIR la mira BAJA la figura en pantalla.
 */
const roomTitleEl = document.getElementById('roomTitle');
const _roomProbeCam = new THREE.PerspectiveCamera();
const _roomProbeBox = new THREE.Box3();
const _roomProbePoint = new THREE.Vector3();
const ROOM_LOOK_Y_BASE = CONFIG.door?.roomLook?.y ?? 0.45;
let roomAimDirty = true;

/* Y en píxeles de pantalla del punto más bajo del retablo, si la cámara de
   sala mirase a `lookY`. */
function projectRoomFootY(lookY) {
  const { width: w, height: h } = getViewportSnapshot();
  const cam = _roomProbeCam;
  cam.fov = CONFIG.camera.fov;
  cam.aspect = w / h;
  cam.near = 0.1;
  cam.far = 100;
  cam.position.set(
    CONFIG.camera.x,
    CONFIG.door?.roomCamY ?? 0.62,
    CONFIG.door?.roomCamZ ?? -0.5
  );
  cam.up.set(0, 1, 0);
  cam.lookAt(CONFIG.door?.roomLook?.x ?? 0, lookY, CONFIG.door?.roomLook?.z ?? -2.0);
  cam.updateMatrixWorld(true);
  cam.updateProjectionMatrix();
  _roomProbePoint.set(
    CONFIG.room?.figure?.x ?? 0,
    _roomProbeBox.min.y,
    CONFIG.room?.figure?.z ?? -4.8
  ).project(cam);
  return (1 - _roomProbePoint.y) * 0.5 * h;
}

function refreshRoomAim() {
  roomAimDirty = false;
  if (!figureSystem || !roomTitleEl) return;
  /* Solo el PEDESTAL, no `figureSystem.group`: el grupo también contiene los
     placeholders de las figuras aún sin modelar (inflación, brote…), que
     viven a los lados y hundirían el mínimo en Y. */
  const plinthRoot = figureSystem.figures.get('soporte')?.root;
  if (!plinthRoot) return;

  /* El grupo se escala y se desplaza cada frame según `figureReveal`. La caja
     hay que medirla en el estado ASENTADO (escala 1, y 0) o el encuadre
     dependería de por dónde iba el scroll cuando se redimensionó. */
  const g = figureSystem.group;
  const prevScale = g.scale.x;
  const prevY = g.position.y;
  g.scale.setScalar(1);
  g.position.y = 0;
  g.updateMatrixWorld(true);
  _roomProbeBox.setFromObject(plinthRoot);
  g.scale.setScalar(prevScale);
  g.position.y = prevY;
  g.updateMatrixWorld(true);
  if (_roomProbeBox.isEmpty() || !Number.isFinite(_roomProbeBox.min.y)) return;

  const { height: h } = getViewportSnapshot();
  /* offsetTop del titular DENTRO del contenedor sticky = su posición en
     pantalla mientras la sección está fijada, y no depende del scroll. */
  const titleTop = roomTitleEl.offsetTop;
  if (!Number.isFinite(titleTop) || titleTop <= 0) return;
  const target = titleTop - Math.max(24, h * (HERO.gapRatio ?? 0.045));

  const y0 = ROOM_LOOK_Y_BASE;
  const y1 = ROOM_LOOK_Y_BASE + 0.15;
  const s0 = projectRoomFootY(y0);
  const s1 = projectRoomFootY(y1);
  const slope = (s1 - s0) / (y1 - y0);          // px por unidad de mundo
  if (!Number.isFinite(slope) || Math.abs(slope) < 1) return;

  _roomLookTarget.y = THREE.MathUtils.clamp(
    y0 + (target - s0) / slope,
    ROOM_LOOK_Y_BASE - 0.7,
    ROOM_LOOK_Y_BASE + 0.35
  );
}
/* Mira durante el cruce del umbral:
   _lookBase  = mira neutra de "La Reunión" (idéntica a la rama sin cruce,
                así el primer frame del cruce es continuo con el último sin él).
   _doorLook  = centro VISUAL de la figura completa (pórtico + hojas + escalones);
                el dolly mira AHÍ para que la puerta crezca hacia el centro del
                frame en vez de escaparse hacia el borde superior (bug reportado:
                "un segundo antes de entrar", la puerta ya iba cortada arriba
                porque la mira interpolaba directo al interior de la sala — un
                punto bajo y detrás de la puerta). */
const _lookBase = new THREE.Vector3(0, camBaseY, 0);
const _doorLook = new THREE.Vector3();

/* ═══════════════════════════════════════════════════════════
   COREOGRAFÍA DE CÁMARA — plano-secuencia sobre el scroll.
   Después del cruce puerta→sala (que mantiene su dolly propio),
   la cámara ya no se queda clavada en el punto base: viaja con
   deriva suave por cada capítulo. El DOM sigue por encima, así el
   movimiento se siente como "el mundo acompaña", no como un
   desplazamiento brusco.
   Los desplazamientos son deliberadamente pequeños para que el mundo
   acompañe sin competir con el dato.
═══════════════════════════════════════════════════════════ */
/* Los stops ya no usan proporciones arbitrarias del progreso total: se
   anclan a los CENTROS reales de cada sección en el DOM. Así la cámara
   llega al capítulo cuando de verdad está en pantalla, y la coreografía
   se mantiene alineada al cambiar las alturas o el breakpoint. */
const cameraChoreographyStops = [
  { id: 'hero',               pos: [0.00, 0.72, 7.15], look: [0.00, 0.95, -0.25] },  // lockup: moneda en el vano
  { id: 'stageObjective',     pos: [0.00, 0.70, 4.45], look: [0.00, 0.78, -0.55] },  // dolly hacia el umbral
  /* #stageRoom se omite a propósito: el cruce puerta→sala lo gobierna el
     dolly propio (crossEff), así no lo pisamos con una deriva extra. */
  /* ORDEN = ORDEN DEL DOM (docs/NARRATIVA.md, actos I–V). Las posiciones p
     se calculan por la posición real de cada sección, pero el bucle que fuerza
     monotonía recorre este array, así que si el orden no coincide con el del
     documento la cámara retrocede en el punto equivocado. */
  { id: 'stagePipeline',      pos: [1.50, 0.80, 4.90], look: [0.00, 0.66, 0.00] },
  /* stageTimeline vive dentro del panorama anual; la escena no debe hacer
     un segundo stop como si el gráfico fuera un acto separado. */
  { id: 'stageResults',       pos: [0.00, 0.66, 5.55], look: [0.00, 0.70, 0.00] },
  { id: 'stageVoices',        pos: [1.10, 0.74, 5.20], look: [0.00, 0.68, 0.00] },
  { id: 'stageClosing',       pos: [0.00, 0.60, 5.80], look: [0.00, 0.70, 0.00] },   // base
];

let cameraStops = [];
function rebuildCameraChoreography() {
  if (HERO_DOOR_LOCKUP) {
    const y = CONFIG.coin.baseY;
    CONFIG.camera.y = y + 0.38;
    cameraChoreographyStops[0].pos = [0, CONFIG.camera.y, CONFIG.camera.z];
    cameraChoreographyStops[0].look = [0, y, 0];
    const ay = CONFIG.door.approachCamY ?? 0.62;
    const az = CONFIG.door.approachCamZ ?? CONFIG.camera.z;
    cameraChoreographyStops[1].pos = [0, ay, az];
    cameraChoreographyStops[1].look = [0, ay, 0.00];
  }
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const stops = [];
  const n = cameraChoreographyStops.length;
  for (let i = 0; i < n; i++) {
    const def = cameraChoreographyStops[i];
    const el = document.getElementById(def.id);
    let p;
    if (el && docHeight > 0) {
      const r = el.getBoundingClientRect();
      const center = (r.top + window.scrollY) + r.height / 2;
      /* Fracción del documento recorrida cuando la sección queda centrada
         en el viewport (miniaturas/overlays pueden desviar un centro, por
         eso después se fuerza monotonía). */
      p = THREE.MathUtils.clamp((center - window.innerHeight * 0.5) / docHeight, 0, 1);
    } else {
      p = n > 1 ? i / (n - 1) : 0;
    }
    /* Lockup: el encuadre de La Reunión se alcanza al TERMINAR la 1→2
       (scatter=1, bottom del hero = top del viewport), no en el centro
       de #stageObjective — si no, el aterrizaje 1→2 y el primer frame
       del cruce tienen tamaños distintos. */
    if (HERO_DOOR_LOCKUP && def.id === 'stageObjective') {
      const hero = document.getElementById('hero');
      const heroH = hero ? hero.offsetHeight : window.innerHeight;
      p = THREE.MathUtils.clamp(heroH / Math.max(docHeight, 1e-4), 0, 1);
    }
    stops.push({ id: def.id, p, pos: def.pos, look: def.look });
  }
  if (HERO_DOOR_LOCKUP && docHeight > 0) {
    const obj = stops.find((s) => s.id === 'stageObjective');
    const room = document.getElementById('stageRoom');
    if (obj && room) {
      const enterY = (room.getBoundingClientRect().top + window.scrollY) - window.innerHeight * 0.85;
      const pHold = THREE.MathUtils.clamp(enterY / docHeight, 0, 1);
      const idx = stops.indexOf(obj);
      stops.splice(idx + 1, 0, {
        id: 'doorwayHold',
        p: Math.max(pHold, obj.p + 0.001),
        pos: obj.pos,
        look: obj.look,
      });
    }
  }
  for (let i = 1; i < stops.length; i++) {
    if (stops[i].p < stops[i - 1].p) stops[i].p = stops[i - 1].p + 0.001;
  }
  cameraStops = stops;
}

const _camPos = new THREE.Vector3();
const _camLook = new THREE.Vector3();
function cameraChoreography(progress) {
  if (reduceMotion) {
    _camPos.set(CONFIG.camera.x, camBaseY, CONFIG.camera.z);
    _camLook.set(0, camBaseY, 0);
    return { pos: _camPos, look: _camLook };
  }
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  if (!cameraStops.length) {
    _camPos.set(CONFIG.camera.x, camBaseY, CONFIG.camera.z);
    _camLook.set(0, camBaseY, 0);
    return { pos: _camPos, look: _camLook };
  }
  let a = cameraStops[0];
  let b = cameraStops[cameraStops.length - 1];
  for (let i = 0; i < cameraStops.length - 1; i++) {
    if (p >= cameraStops[i].p && p <= cameraStops[i + 1].p) {
      a = cameraStops[i];
      b = cameraStops[i + 1];
      break;
    }
  }
  const span = Math.max(b.p - a.p, 1e-4);
  const t = THREE.MathUtils.smoothstep((p - a.p) / span, 0, 1);
  _camPos.set(
    THREE.MathUtils.lerp(a.pos[0], b.pos[0], t),
    THREE.MathUtils.lerp(a.pos[1], b.pos[1], t),
    THREE.MathUtils.lerp(a.pos[2], b.pos[2], t)
  );
  _camLook.set(
    THREE.MathUtils.lerp(a.look[0], b.look[0], t),
    THREE.MathUtils.lerp(a.look[1], b.look[1], t),
    THREE.MathUtils.lerp(a.look[2], b.look[2], t)
  );
  return { pos: _camPos, look: _camLook };
}
/* Vector reutilizado para apuntar los spotlights de la puerta (antes se
   alocaba uno nuevo en CADA frame → ~60 objetos/seg de basura para el GC). */
const _spotTarget = new THREE.Vector3();
/* Reutilizado por el tope de tamaño del lockup (proyección del centro de la
   puerta a píxeles); evitar allocations por frame. */
const _doorFitV = new THREE.Vector3();

/* "Las voces" vive en js/sections/voice-explorer.js.
   La llamada se queda AQUÍ, en el mismo punto de la ejecución que antes: el
   orden en que se crean los ScrollTrigger es parte del contrato —y la cola de
   deferred-boot es FIFO, así que ese orden no cambia—, pero se corre tras la
   primera pinta. El directorio de voces monta 17 tarjetas y sus gráficos: no
   hace falta para pintar la portada y se paga en el TBT. */
deferBoot(async () => {
  const { initVoiceExplorer } = await import('./sections/voice-explorer.js');
  initVoiceExplorer({ quotes, openQuote, closeQuotePanel });
});


/* DPR adaptable en caliente. `renderer.setSize` con CSS false mantiene el
   tamaño de layout y solo cambia el búfer, evitando un salto visual. */
const frameSamples = [];
let lastFrameNow = 0;
let frameCount = 0;
let hiddenStale = false;
/* El frame que llega DESPUÉS de pasar la pestaña en segundo plano trae un
   delta enorme que no dice nada de la GPU: se descarta con esta bandera
   (no con un tope de ms — una máquina que va a 2 fps tiene deltas de 500 ms
   que SÍ importan, y un tope fijo la dejaría ciega justo cuando más la
   necesita). */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hiddenStale = true;
});
let adaptiveArmed = false;
let armedAt = 0;
let posterStreak = 0;
let lastAvgMs = 0;
/* Solo se mide desde que la cortina de carga se levanta: el arranque y el
   precalentado no son representativos del scroll normal. */
function armAdaptive() {
  if (!adaptiveArmed) {
    adaptiveArmed = true;
    armedAt = performance.now();
    /* Tier lite: candidato real al nivel impostor si el adaptativo colapsa;
       se adelanta la descarga del payload ahora —con la cortina ya levantada
       no compite con el arranque— para que el cambio de nivel no espere red. */
    if (LOW_MEM || weakGpu) loadImpostorModule();
  }
}
function applyAdaptiveDpr(next) {
  if (!renderer || Math.abs(next - adaptiveDpr) < 0.05) return;
  adaptiveDpr = next;
  renderer.setPixelRatio(adaptiveDpr);
  const vp = getViewportSnapshot();
  renderer.setSize(vp.width, vp.height, false);
  if (typeof syncOrbitPointScale === 'function') syncOrbitPointScale();
}
/* ────────────────────────────────────────────────────────────────
   MODO PÓSTER — el 3D se vuelve una imagen fija
────────────────────────────────────────────────────────────────
   Es la degradación de último recurso, y hace en vivo lo que el
   proyecto ya hace en `og-image.jpg`: una captura congelada del
   escenario. Si con DPR 1,0 el equipo no llega ni a ~24 fps de
   forma sostenida, seguir pintando 60 veces por segundo una escena
   que a 15 fps es lo que el lector ve es tirar la batería en
   movimiento que nadie va a apreciar. Con esto:
   - el frame se captura a PNG y el <canvas> se sustituye por un
     <img> con esa imagen (la imagen fija garantizada),
   - el bucle deja de correr (coste JS y GPU a cero),
   - el contexto se pierde a propósito: la VRAM del render vuelve
     al sistema, que es lo que una máquina así necesita.
   Lo que sigue funcionando: scroll, Lenis, las secciones D3, el
   panel de citas, el teclado, el audio. Lo que se congela: la
   moneda, la puerta, la nube y la cámara. La historia no se
   interrumpe; el escenario pasa a ser un fondo fijo, que es
   exactamente lo que se ve en la tarjeta de redes del sitio.

   Por qué se captura a PNG y no basta con "dejar el canvas como
   está": con preserveDrawingBuffer=false el buffer se descarta al
   componer, y perder el contexto ADEMÁS lo deja en blanco en
   varios navegadores (verificado en Chromium 133 headless: el
   canvas quedaba vacío). La captura síncrona justo después del
   último render() —mientras el buffer sigue vivo— es lo que da la
   imagen fija garantizada; solo se pierde el contexto si el swap
   a <img> salió bien. */
function enterPosterMode() {
  if (posterMode || !renderer) return;
  posterMode = true;
  try { renderer.render(scene, camera); } catch { /* queda el frame previo */ }
  let dataUrl = null;
  try { dataUrl = canvas.toDataURL('image/png'); } catch { /* sin captura no se toca el contexto */ }
  let swapped = false;
  if (dataUrl && dataUrl.length > 1000) {
    try {
      const img = document.createElement('img');
      img.id = 'canvasPoster';
      img.src = dataUrl;
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      /* Mismo layout que el canvas (fixed, inset 0, z 2): la imagen
         sigue ocupando exactamente su capa, y sobrevive a los resizes
         sin medidas en px. 'fill' y no el objectFit del canvas (que es
         'none' y recortaría): la caja y el PNG tienen el mismo aspect
         ratio (ambos = viewport), así que 'fill' no distorsiona. */
      img.style.cssText =
        'display:block; position:fixed; inset:0; width:100%; height:100%;' +
        ' z-index:2; object-fit:fill; pointer-events:none;';
      canvas.replaceWith(img);
      swapped = true;
    } catch { /* el canvas se queda puesto, que no quede en blanco */ }
  }
  gsap.ticker.remove(animate);
  if (swapped) {
    try {
      const gl = renderer.getContext();
      const lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
    } catch { /* lo importante es que el bucle ya no corre */ }
  }
  document.body.dataset.perfPoster = '1';
  /* Nivel intermedio (ADR 0020): la captura PNG de arriba queda como
     respaldo DEBAJO; si el motor 2.5D entra, su escenario ocupa la misma
     capa por encima y la imagen fija no se llega a ver. Si el payload o
     sus sprites críticos fallan, el póster queda tal cual, sin coste extra. */
  engageImpostor('poster', canvas).then((bien) => {
    if (bien) document.body.dataset.perfImpostor = '1';
  });
  console.info('[perf] Modo póster: la escena 3D queda como imagen fija (DPR 0,75 no fue suficiente). El relato sigue en el DOM.');
}

/* ────────────────────────────────
   animate() — el bucle de render, en fases ordenadas.

   Antes esto era una función de ~990 líneas que actualizaba seis sistemas
   por frame en un orden que importaba y nadie había escrito. Ahora cada
   sistema vive en su propia función y este bucle SOLO fija el orden. El
   orden NO es alfabético ni de gusto: cada fase lee lo que dejó la anterior.

     0. updateClock          → now, frameDt, time (muestrea el delta real)
     1. updateDoorProgress   → crossT → roomExitT / crossEff / roomPresence
     2. updateInputMixes     → particleStoryMix, smoothMouseX/Y (frameDamp)
     3. updateCoin           → moneda, halo y reflejo (depende de `time`)
     4. updateDoor           → puerta + luces del pórtico → doorVisOpacity
     5. updateSwarm          → grupo de partículas → roomSwarmT/Lead/roomWarm
                               (depende de roomPresence y time)
     6. updateFocus          → voz/acta/cita → mixes (depende de frameDt)
     7. updateParticleColors → color por partícula (depende de roomWarm y mixes)
     8. updateParticlePositions → posiciones (depende de roomSwarmT, mixes, time)
     9. updateLights         → luces de la moneda (depende de doorVisOpacity)
    10. updateCamera         → cámara + z del enjambre (depende de roomSwarmT/Lead,
                               crossEff, roomExitT)
    11. updateRoomLight      → luz interior (depende de roomPresence)
    12. updateFov            → fov (depende de crossEff)
    13. updateVeilAndFog     → niebla + veilShape (depende de crossEff, roomExitT)
    14. updateParticleOpacity→ opacidad de la nube (depende de veilShape y roomSwarmT)
    15. updateFigures        → figuras + órbitas (depende de roomExitT, time)
    16. renderScene          → renderer.render + DPR adaptativo (depende de `now`)
──────────────────────────────── */
function animate() {
  const { now, frameDt, time } = updateClock();
  const { roomExitT, crossEff, roomPresence } = updateDoorProgress(crossT);
  updateInputMixes(frameDt);
  updateCoin(time);
  const doorVisOpacity = updateDoor(frameDt);
  const { roomSwarmT, roomSwarmLead, roomWarm } = updateSwarm({ roomPresence, time });
  const { focusName, activeQuoteIndex, voiceStageMix } = updateFocus(frameDt);
  updateParticleColors({ roomWarm, voiceStageMix, focusName, activeQuoteIndex });
  updateParticlePositions({ roomSwarmT, frameDt, time, voiceStageMix, focusName });
  updateLights(doorVisOpacity);
  updateCamera({ roomSwarmLead, roomSwarmT, crossEff, roomExitT });
  updateRoomLight(roomPresence);
  updateFov(crossEff);
  const veilShape = updateVeilAndFog({ crossEff, roomExitT });
  updateParticleOpacity({ roomSwarmT, veilShape });
  updateFigures({ roomExitT, time });
  updateHerald({ time });
  renderScene(now);
}

function updateClock() {
frameCount++;
const now = performance.now();
/* dt real de ESTE frame (ms), con tope de 100: tras un stall (pestaña en
   segundo plano, GC, otra pestaña) se recupera a ~6 frames por frame en
   vez de teletransportarse. Lo alimentan los frameDamp de abajo: el lerp
   clásico por frame (`x = lerp(x, target, coef)`) converge 2,4× más
   rápido en un monitor de 144 Hz que en uno de 60 Hz —coef es una
   fracción POR FRAME, no por tiempo—; a 30 fps, además, se arrastraba.
   frameDamp re-deriva el coeficiente para el dt real, así la velocidad de
   convergencia es la misma en cualquier refresco (investigación en
   README → "Independiente del refresco"). */
const frameDt = lastFrameNow > 0 ? Math.min(now - lastFrameNow, 100) : (1000 / 60);
if (lastFrameNow > 0 && adaptiveArmed) {
  if (hiddenStale) {
    hiddenStale = false;
  } else {
    const frameDelta = now - lastFrameNow;
    /* Un delta de 2 s+ es navegación, no GPU: no lo dejamos arruinar la
       media. Con 2 s de tope, el parón típico de cambiar de pestaña
       (rAF pausado) ya no llega: visibilitychange lo marca primero. */
    if (frameDelta < 2000) frameSamples.push(frameDelta);
  }
}
lastFrameNow = now;
const time = clock.getElapsedTime();
  return { now, frameDt, time };
}


function updateDoorProgress(crossT) {
/* crossT es SOLO la entrada por la puerta. `exitT` ya no invierte esa
   animación: al pasar de La Sala a El Método la sala se disuelve y la cámara
   vuelve a la coreografía general sin mostrar un regreso por el umbral. */
const roomExitT = THREE.MathUtils.smoothstep(exitT, 0, 1);
const crossEff = crossT;
const roomPresence = crossT * (1 - roomExitT);
/* Apertura física de las hojas (pivotes en las bisagras, como el Blender):
   cerrada en portada, abre al cruzar el umbral y vuelve a cerrar al volver. */
/* La fachada ya no se gobierna aquí: su fundido de entrada (Acto 2) vive
   junto al fade de la puerta, donde ya está calculado doorVisOpacity. */
if (doorInteriorMeshes.length) {
  /* El vestíbulo enmarca el umbral mientras se abre; una vez que la cámara
     lo cruza se retira para no interponerse entre ella y La Sala. */
  const interiorOn = crossT < 0.55;
  for (let i = 0; i < doorInteriorMeshes.length; i++) doorInteriorMeshes[i].visible = interiorOn;
}
if (doorPivotL && doorPivotR) {
  /* Respaldo procedural: queda oculto cuando el GLB BCCH está disponible. */
  const openT = THREE.MathUtils.smoothstep(crossT, 0.14, 0.72);
  const openRad = THREE.MathUtils.degToRad(85) * openT;
  doorPivotL.rotation.z = openRad * (doorPivotL.userData.openSign || 1);
  doorPivotR.rotation.z = openRad * (doorPivotR.userData.openSign || -1);
}
if (bcchPivotL && bcchPivotR) {
  /* El GLB subido por el usuario no traía pivotes, así que lo partimos en
     marco + hoja izquierda + hoja derecha y abrimos SUS propias hojas.
     La apertura arranca ANTES y termina ANTES que el dolly: si abría
     lento (0.10→0.66) la puerta seguía casi cerrada al inicio y tapaba a
     La Sala justo cuando el lector esperaba verla. */
  const openT = THREE.MathUtils.smoothstep(crossT, 0.04, 0.42);
  const openRad = THREE.MathUtils.degToRad(78) * openT;
  bcchPivotL.rotation.y = openRad;
  bcchPivotR.rotation.y = -openRad;
}
if (doorGlowMat) {
  /* Destello breve de umbral, no pared. El plano cálido se enciende apenas
     se abre la puerta y se apaga antes de que la estatua quede encuadrada;
     así no aparece la “figura” color piel que tapaba la entrada. */
  const glowIn = THREE.MathUtils.smoothstep(crossT, 0.02, 0.22);
  const glowOut = 1 - THREE.MathUtils.smoothstep(crossT, 0.32, 0.52);
  const glowT = glowIn * glowOut;
  doorGlowMat.opacity = 0.10 * glowT;
  doorGlowMat.emissiveIntensity = 0.03 + 0.42 * glowT;
}
  return { roomExitT, crossEff, roomPresence };
}


function updateInputMixes(frameDt) {
particleStoryKeys.forEach((key) => {
  particleStoryMix[key] = frameDamp(
    particleStoryMix[key],
    particleStoryTarget[key],
    reduceMotion ? 1 : 0.14,
    frameDt
  );
});
smoothMouseX = frameDamp(smoothMouseX, mouseX, 0.06, frameDt);
smoothMouseY = frameDamp(smoothMouseY, mouseY, 0.06, frameDt);
if (!isDragging) { dragRotY = frameDamp(dragRotY, 0, 0.05, frameDt); dragRotX = frameDamp(dragRotX, 0, 0.05, frameDt); }
}


function updateCoin(time) {
if (coin.children.length > 0) {
  if (coinBirth < 0) coinBirth = time;
  const tElapsed = time - coinBirth;
  const introT = Math.min(tElapsed / (reduceMotion ? 1.2 : 1.8), 1);
  const introEase = 1 - Math.pow(1 - introT, 3);
  const motionScale = reduceMotion ? 0.12 : 1;
  /* Giro sobre su eje Y (como al inicio): la moneda rota completa,
     no un balanceo. swaySpeedY es rad/s (~0.45 → una vuelta cada ~14s).
     window.__coinHold (solo tooling de capturas: og-image, hero-check)
     congela la fase del giro en un valor determinista. */
  const swayT = (typeof window.__coinHold === 'number') ? window.__coinHold : tElapsed;
  coin.rotation.y = swayT * C.swaySpeedY * introEase * motionScale
    + smoothMouseX * (HERO_DOOR_LOCKUP ? 0.08 : 0.22) * motionScale
    + dragRotY;
  coin.rotation.x = (HERO_DOOR_LOCKUP ? -0.11 : C.tiltBase)
    + (HERO_DOOR_LOCKUP ? 0.018 : C.tiltOscillation) * Math.sin(tElapsed * C.tiltSpeed * motionScale)
    + smoothMouseY * -0.12 * motionScale + dragRotX;
  coin.position.y = C.baseY + C.floatAmount * Math.sin(tElapsed * C.floatSpeed * motionScale) * motionScale;
  mouseLight.position.set(smoothMouseX * 2.5, CONFIG.coin.baseY + smoothMouseY * -1.8, 4.0);
  coin.getWorldPosition(projectedPos);
  projectedPos.project(camera);
  /* Snapshot, no lectura viva: leer clientWidth aquí dentro fuerza un
     reflujo cada frame (ver js/core/viewport.js). */
  const vp = getViewportSnapshot();
  const coinScreenX = (projectedPos.x * 0.5 + 0.5) * vp.width;
  const coinScreenY = (-projectedPos.y * 0.5 + 0.5) * vp.height;
  haloWrap.style.transform = `translate3d(${coinScreenX}px, ${coinScreenY}px, 0)`;

  coinFade = THREE.MathUtils.clamp(1 - (scatterProgress / 0.45), 0, 1);
  if (objectReflection) {
    if (HERO_DOOR_LOCKUP) {
      objectReflection.style.opacity = '0';
    } else {
      const reflectionDistance = Math.max(20, coinTargetPx * 0.48);
      objectReflection.style.transform = `translate3d(${coinScreenX}px, ${coinScreenY + reflectionDistance}px, 0) scale(${0.82 + coinFade * 0.18})`;
      objectReflection.style.opacity = (coinFade * 0.46).toFixed(3);
    }
  }
  coin.visible = (currentStage === 1) && (coinFade > 0.01);
  if (HERO_DOOR_LOCKUP) coin.position.z = 0.55;
  if (coin.visible) {
    /* Con opacidad completa la moneda va por el pase OPAQUE: el blending
       alfa paga la lectura y escritura del frame buffer incluso con
       alfa = 1, y en GPUs débiles ese coste es desproporcionado
       (investigación en README → Rendimiento del 3D). A coinFade = 1 —
       casi todo el hero— los píxeles son idénticos; solo se cambia a
       pase de blending durante el fundido hacia La Reunión. */
    const coinTransparent = coinFade < 0.999;
    for (let i = 0; i < coinMats.length; i++) {
      coinMats[i].transparent = coinTransparent;
      coinMats[i].opacity = coinFade;
    }
  }
}
}


/* Aparición de la puerta en este frame: damping del fade y early-out cuando
 * ya está apagada (dentro de La Sala o más adelante). */
function updateDoorFade(frameDt) {
let doorVisOpacity = doorFade;
/* El lockup de portada es un estado válido desde el primer frame. Si un
   ScrollTrigger se refresca antes de que la página termine de medir sus
   alturas, no debe convertir ese estado inicial en una puerta invisible.
   El scroll sigue pudiendo apagarla después, fuera de este umbral. */
if (HERO_DOOR_LOCKUP && scatterProgress < 0.02 && exitT < 0.01) {
  doorTarget = 1;
  doorFade = Math.max(doorFade, 0.98);
}
doorFade = frameDamp(doorFade, doorTarget, 0.12, frameDt);
if (doorTarget === 0 && doorFade < 0.03) doorFade = 0;
/* La Sala (b1): la puerta se DISUELVE en la luz cálida al cruzar el umbral
   (en modo 'classic' dissolve=0 → comportamiento previo intacto). */
/* crossT CRUDO (no crossEff): al salir de la sala hacia El Método
   la puerta NO debe reaparecer. Solo vuelve si el scroll deshace
   el cruce (crossT↓, de vuelta a La Reunión). */
/* La puerta procedural YA no se disuelve al cruzar: las hojas se abren
   (ver apertura por pivotes más abajo) y el interior cálido asoma. */
const dissolve = 0;
/* Al salir hacia El Método, ocultar el pórtico inmediatamente: la cámara
   puede reencuadrar la escena, pero el lector no ve una vuelta por la
   misma puerta que acaba de cruzar. */
const postRoomDoorHide = DOOR_MODE === 'doorway'
  ? THREE.MathUtils.smoothstep(exitT, 0.00, 0.18)
  : 0;
doorVisOpacity = doorFade * (1 - dissolve) * (1 - postRoomDoorHide);
/* doorModel (no solo doorGroup.children) porque el grupo intermedio
   doorModelGroup se añade siempre: si el GLB no cargó, la escena sigue
   "teniendo" la puerta y se encendían niebla y sombra sobre la nada. */
const visible = doorVisOpacity > 0.001 && !!doorModel;
/* Early-out real: cuando la puerta ya está apagada (dentro de La Sala o
   más adelante), no hay que repintar materiales ni reescribir matrices
   cada frame. Antes estos bucles corrían siempre que el modelo estuviera
   cargado, ~60 veces por segundo sin que se viera nada. */
return { doorVisOpacity, dissolve, visible };
}

/* Apaga el rig de la puerta cuando no se ve: luces, suelo, aura y niebla. */
function setDoorRigHidden() {
    if (doorLightGroup) doorLightGroup.visible = false;
    doorFloor.visible = false;
    if (doorAura) doorAura.visible = false;
    if (scene.fog) scene.fog.density = 0;
}

/* Posición, escala y tope responsive del pórtico. Devuelve lo que el rig
 * necesita para apoyar la sombra en el mismo plano. */
function updateDoorPose() {
  const doorEase = doorFade * doorFade * (3 - 2 * doorFade);
  const lockupMix = HERO_DOOR_LOCKUP
    ? 1 - THREE.MathUtils.smoothstep(scatterProgress, 0.18, 0.88)
    : 0;
  /* Stage 1: la puerta no sigue el mouse (solo la moneda). El parallax
     vuelve cuando el lockup se suelta hacia La Reunión. */
  const doorMouse = HERO_DOOR_LOCKUP ? (1 - lockupMix) : 1;
  doorGroup.rotation.y = smoothMouseX * 0.05 * doorEase * doorMouse;
  doorGroup.position.x = CONFIG.door.baseX;
  doorGroup.position.z = HERO_DOOR_LOCKUP
    ? (CONFIG.door.heroBaseZ ?? (CONFIG.door.baseZ ?? 0))
    : (CONFIG.door.baseZ ?? 0);
  const heroMul = HERO_DOOR_LOCKUP
    ? THREE.MathUtils.lerp(
        1.25 / Math.max(CONFIG.door.widthVsCoin, 1e-3),
        1,
        1 - THREE.MathUtils.smoothstep(scatterProgress, 0.18, 0.88)
      )
    : 1;
  /* En La Reunión la puerta debe ser protagonista; el hero conserva su
     escala contenida. `lockupMix` vale 1 en Stage 1 y 0 al entrar en Stage 2,
     por eso esta transición no altera el tamaño de la portada. */
  const meetingMul = HERO_DOOR_LOCKUP
    ? THREE.MathUtils.lerp(1.55, 1, lockupMix)
    : 1;
  const baseDoorScale = (0.94 + 0.06 * doorEase) * heroMul * meetingMul;
  /* Captura la escala ya limitada del plano de La Reunión antes de que
     empiece el dolly. Sin este latch, al pasar crossT=0 el código volvía a
     escribir la escala base y la puerta daba un salto de tamaño.
     El latch se mantiene en los DOS sentidos: antes se soltaba en cuanto
     crossT bajaba (volviendo de La Sala a La Reunión), y la puerta reaparecía
     con la escala base —~30 % más grande y más alta— mientras la cámara
     deshacía el mismo recorrido. Solo se suelta al volver al plano estable
     (crossT < 0,001), donde el tope responsive vuelve a aplicarse. */
  if (crossT < 0.001) {
    doorCrossScaleHold = 1;
  } else if (lastDoorCrossT <= 0.001 && crossT > 0.001) {
    doorCrossScaleHold = doorGroup.scale.x / Math.max(baseDoorScale, 1e-6);
  }
  doorGroup.scale.setScalar(baseDoorScale * doorCrossScaleHold);
  lastDoorCrossT = crossT;
  /* TOPE DE PORTADA: el pórtico completo (≈9,75 m de alto) no cabe en un
     viewport bajo con el factor del lockup, y se recortaba arriba mientras
     la escalinata caía sobre el titular. Se proyecta la figura y se encoge
     SOLO durante el lockup (lockupMix) para que quepa entre el borde
     superior y el tope del titular (band.bottom, en px, cacheado). */
  /* El límite solo protege el plano estable de La Reunión. En cuanto
     comienza el cruce (`crossT`), la cámara debe acercarse libremente a la
     puerta; aplicar aquí el tope responsive encogía la puerta mientras el
     lector atravesaba el umbral y rompía la animación. */
  const vpFit = getViewportSnapshot();
  if (HERO_DOOR_LOCKUP && crossT < 0.01 && doorModel && doorLocalHeight > 0) {
    const worldH = doorLocalHeight * doorModelGroup.scale.y * doorGroup.scale.y;
    const dist = Math.max(camera.position.distanceTo(doorGroup.position), 0.1);
    const screenH = (worldH * vpFit.height) /
      (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)));
    _doorFitV.copy(doorGroup.position).project(camera);
    const cyPx = (-_doorFitV.y * 0.5 + 0.5) * vpFit.height;
    const heroMaxH = 2 * Math.max(80, Math.min(
      cyPx - vpFit.height * 0.02,
      (heroCoinFrame?.band?.bottom ?? vpFit.height * 0.72) - cyPx
    ));
    /* En La Reunión la puerta crece, pero nunca puede ocupar casi todo un
       viewport bajo: el texto necesita conservar su jerarquía y la cornisa
       no debe salir por arriba. Interpolamos el tope durante la transición
       para evitar un salto. OJO: este tope manda sobre la distancia de
       cámara (approachCamZ) — acercar la cámara NO agranda la puerta si el
       tope ya está activo, porque aquí se reescala la puerta para que quepa
       en esos píxeles. El tamaño final en pantalla se ajusta AQUÍ. */
    const effectiveVpWidth = vpFit.width / Math.max(window.devicePixelRatio || 1, 1);
    /* Algunos móviles/tablets entregan un viewport CSS ancho pero muy bajo
       al rotar. En ese caso el ancho por sí solo no detecta el modo compacto. */
    const compactScene = effectiveVpWidth <= 900 || vpFit.height <= 760;
    const meetingMaxH = vpFit.height * (compactScene ? 0.42 : 0.52);
    const maxScreenH = THREE.MathUtils.lerp(meetingMaxH, heroMaxH, lockupMix);
    if (screenH > maxScreenH) {
      doorGroup.scale.multiplyScalar(maxScreenH / screenH);
    }
  }
  /* La puerta se APOYA, no flota: el pivote (centro de las hojas) se pone
     donde haga falta para que la base de los escalones quede en groundY.
     Anclar el pivote (el `baseY` anterior) hacía que al cambiar el tamaño la
     puerta subiera o bajara sola y se despegara de su propia sombra. */
  const doorBottomWorld = doorModel ? doorBottomOffset * doorModelGroup.scale.y * doorGroup.scale.x : 0;
  /* En el plano estable de La Reunión (crossT==0) la puerta se apoya más
     baja: el parche `meetingMaxH` limita su ALTO, no su posición, y en
     viewports bajos la escalinata quedaba pegada al kicker del titular.
     Este drop (≈3,5% del alto; se aplica también a la cámara del cruce) da aire entre los escalones y "ACTO II".
     Solo aplica cuando NO hay cruce activo: durante crossT la puerta debe
     quedar exactamente donde el latch de escala/posición la capturó, si no
     el cruce 2→3 saltaba verticalmente. */
  const dropNow = (vpFit.height * 0.035 * (CONFIG.door.approachCamZ ?? CONFIG.camera.z) * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5))) / vpFit.height;
  if (crossT < 0.001) {
    doorCrossDropHold = dropNow;
  }
  const doorDrop = doorModel ? doorCrossDropHold : 0;
  const plantedY = (CONFIG.door.groundY ?? 0) - doorBottomWorld - doorDrop;
  doorGroup.rotation.x = -0.12 * lockupMix + smoothMouseY * -0.03 * doorEase * doorMouse;
  doorGroup.position.y = THREE.MathUtils.lerp(plantedY, CONFIG.coin.baseY, lockupMix) + smoothMouseY * -0.06 * doorEase * doorMouse;
  return { doorEase, doorBottomWorld };
}

/* Visibilidad de los dos modelos de puerta (GLB v6 / procedural v3). */
function updateDoorVisualFlags(doorVisOpacity) {
  const bcchVisualT = bcchDoorModel ? 1 : 0;
  const proceduralVisualT = bcchDoorModel ? 0 : 1;
  if (bcchDoorModel) bcchDoorModel.visible = doorVisOpacity > 0.001;
  if (proceduralDoorModel) proceduralDoorModel.visible = doorVisOpacity > 0.001 && proceduralVisualT > 0.001;
  /* Las piezas 'aperture' son las JAMBAS del marco (|x|≈0.40–0.48, z 0.0–0.2),
     NO un tapón central: desvanecerlas "deformaba" el marco al abrir la
     puerta (perdía el canto interior). Se mantienen sólidas; La Sala se
     despeja con la apertura + el fundido de las hojas (leafHold, abajo). */
  return { bcchVisualT, proceduralVisualT };
}

/* Un solo bloque de materiales por frame como mucho: el cache de doorMatCache
 * evita repintar si nada cambió (el caso normal: scroll parado). */
function updateDoorMaterials(doorVisOpacity, visual) {
  const bcchColorT = THREE.MathUtils.smoothstep(scatterProgress, 0.18, 0.88);
  const [lf0, lf1] = CONFIG.door?.leafFadeT ?? [0.84, 0.94];
  /* Las piezas 'aperture' son las JAMBAS del marco: se mantienen sólidas. */
  const apertureHold = 1;
  const porticoHold = 1 - THREE.MathUtils.smoothstep(crossT, 0.86, 0.96);
  /* Al terminar el dolly la cámara queda DE PIE sobre el peldaño superior
     (roomCamZ −0.5 está ~0,5 delante del muro, que cae en z≈−1.0): la cara
     alta de ese peldaño, encendida por la luz cálida de la sala, asomaba
     como una franja beige al pie del cuadro durante toda La Sala. Desde
     crossT≈0.86 (cámara en el plano del umbral) jambas, medallas y cornisa
     ya están fuera de cuadro, así que el pórtico entero —marco, escalones,
     medallas y aristas— se disuelve ahí, mientras la cámara todavía avanza
     (el movimiento tapa el fundido). Simétrico al volver atrás. */
  /* Ventana del fundido de las HOJAS (los dos bloques de materiales de
     abajo la usan, por eso se declara aquí y no dentro de un bucle).
     Ver CONFIG.door.leafFadeT: con la cámara terminando en ROOM_Z la
     puerta ya queda detrás al llegar a esta ventana. */
  const matDirty =
    Math.abs(doorVisOpacity - doorMatCache.vis) > 1e-4 ||
    Math.abs(bcchColorT - doorMatCache.colorT) > 1e-4 ||
    Math.abs(crossT - doorMatCache.crossT) > 1e-4 ||
    Math.abs(scatterProgress - doorMatCache.scatter) > 1e-4 ||
    Math.abs(exitT - doorMatCache.exitT) > 1e-4 ||
    Math.abs(doorFade - doorMatCache.fade) > 1e-4;
  doorMatCache.vis = doorVisOpacity;
  doorMatCache.colorT = bcchColorT;
  doorMatCache.crossT = crossT;
  doorMatCache.scatter = scatterProgress;
  doorMatCache.exitT = exitT;
  doorMatCache.fade = doorFade;
  if (matDirty) {
    applyBcchDoorMaterials(doorVisOpacity, {
      bcchVisualT: visual.bcchVisualT, bcchColorT, lf0, lf1, apertureHold, porticoHold,
    });
    applyDoorLineMaterials(doorVisOpacity, {
      bcchVisualT: visual.bcchVisualT, proceduralVisualT: visual.proceduralVisualT,
      bcchColorT, lf0, lf1, apertureHold, porticoHold,
    });
  }
  if (matDirty && HERO_DOOR_LOCKUP && doorLeafMats.length) applyDoorFigureMaterials();
}

/* Materiales GLB de la v6: opacidad, penumbra→color lit y aristas. */
function applyBcchDoorMaterials(doorVisOpacity, ctx) {
  const { bcchVisualT, bcchColorT, lf0, lf1, apertureHold, porticoHold } = ctx;
  for (let i = 0; i < bcchDoorMats.length; i++) {
    const m = bcchDoorMats[i];
    const kind = m.userData?.bcchKind || 'frame';
    const isLeaf = kind === 'leaf';
    /* 'medal' = discos de bronce fijos en la piedra: acabado de hoja
       (bronce), fundido de marco (se quedan en la pared al cruzar). */
    const isBronze = isLeaf || kind === 'medal';
    const isAperture = kind === 'aperture';
    const lightT = THREE.MathUtils.smoothstep(bcchColorT, 0.10, 1.0);
    /* Las hojas abren hacia DENTRO (z→−). Antes se fundían en 0,55→0,75,
       con la cámara todavía a 2,9…0,8 del umbral: el lector las veía
       desvanecerse mientras ocupaban el 11–19 % de la pantalla. Ahora la
       cámara termina DETRÁS de ellas (ROOM_Z), así que salen del encuadre
       por sí solas y el fundido cae donde ya no se ven. */
    const leafHold = isLeaf
      ? 1 - THREE.MathUtils.smoothstep(crossT, lf0, lf1)
      : 1;
    const hold = isLeaf ? leafHold : (isAperture ? apertureHold : 1) * porticoHold;
    const op = doorVisOpacity * bcchVisualT * hold;
    /* Idéntico trato a la moneda: mientras la puerta está a opacidad
       completa (todo el hero y el Acto 2, la zona donde más pantalla
       ocupa) va por el pase OPAQUE y el GPU no paga el blending alfa
       de una superficie que en realidad no es transparente. */
    m.transparent = op < 0.999;
    m.opacity = op;
    /* Las piezas llegan a opacidad 0 antes que el grupo (cada una tiene su
       propio `hold`) y se seguían DIBUJANDO invisibles. Eso cuesta dos
       pasadas por frame —three parte los materiales transparentes a doble
       cara en FrontSide + BackSide, tocando `side` y `needsUpdate` en cada
       una (three.module.js:29319 y 29963)— y, en las piezas que se estrenan
       tarde, un programa compilado a mitad del scroll. Ocultar el material
       corta antes, en la proyección (three.module.js:29771): sin dibujo, sin
       doble pasada y sin compilación. Es lo mismo que se ve, porque a
       opacidad 0 no aporta ni un píxel, y en esta escena nadie proyecta
       sombra (no hay un solo `castShadow`). */
    m.visible = op > 0.001;
    /* Materiales GLB de la v6 con REVELADO: los que guardaron un color LIT
       (hojas y piedra de la fachada) empiezan en penumbra y "se encienden" a
       su color real según bcchColorT (scroll). Faroles/globos NO tienen
       litColor: conservan su brillo intacto siempre (son los puntos de luz). */
    if (m.userData?.bcchIsGlb) {
      const lit = m.userData.litColor;
      if (lit) {
        /* penumbra → color real. lightT suaviza el arranque para que la
           portada quede bien oscura y el encendido sea progresivo. */
        const rt = THREE.MathUtils.smoothstep(bcchColorT, 0.05, 0.95);
        /* Piso de penumbra bajo para que la piedra y el latón queden en sepia
           profundo en portada — como en la referencia— y suban a su color
           real al hacer scroll.
           CONTRASTE (referencia del artista): la FACHADA va más oscura que
           el latón para que el dorado destaque sobre la piedra en penumbra.
           Antes ambos compartían el mismo piso (0.16) y el hero quedaba
           plano/grisáceo. Ahora el latón parte más alto (0.34) y la piedra
           más baja (0.13), así el dorado lee desde la portada. */
        const isLeaf = kind === 'leaf';
        const dimFloor = isLeaf ? 0.55 : 0.10;
        const dim = THREE.MathUtils.lerp(dimFloor, 1.0, rt);
        m.color.setRGB(lit.r * dim, lit.g * dim, lit.b * dim);
        m.envMapIntensity = THREE.MathUtils.lerp(0.20, m.userData.litEnv ?? 1, rt);
        if (m.emissive && m.userData.litEmissive) {
          m.emissive.copy(m.userData.litEmissive);
          m.emissiveIntensity = (m.userData.litEmissiveIntensity ?? 0) * rt;
        }
      }
      continue;
    }
    m.color.copy(bcchHeroTint).lerp(bcchMeetTint, bcchColorT);
    m.envMapIntensity = isBronze
      ? THREE.MathUtils.lerp(0.22, 0.58, lightT)
      : THREE.MathUtils.lerp(0.10, 0.24, lightT);
    if (m.emissive) {
      m.emissive.copy(isBronze ? bcchLeafGlow : bcchFrameGlow);
      m.emissiveIntensity = (isBronze ? 0.006 : 0.0015) * lightT;
    }
  }
}

/* Materiales procedurales (v3) y sus líneas. */
function applyDoorLineMaterials(doorVisOpacity, ctx) {
  const { bcchVisualT, proceduralVisualT, bcchColorT, lf0, lf1, apertureHold, porticoHold } = ctx;
  for (let i = 0; i < bcchEdgeMats.length; i++) {
    const rec = bcchEdgeMats[i];
    const edgeHold = rec.kind === 'leaf'
      ? (1 - THREE.MathUtils.smoothstep(crossT, lf0, lf1))
      : (rec.kind === 'aperture' ? apertureHold : 1) * porticoHold;
    rec.m.opacity = rec.baseOpacity * doorVisOpacity * bcchVisualT * edgeHold * (0.55 + 0.45 * bcchColorT);
  }
  for (let i = 0; i < proceduralDoorMats.length; i++) {
    const pOp = doorVisOpacity * proceduralVisualT;
    proceduralDoorMats[i].transparent = pOp < 0.999;
    proceduralDoorMats[i].opacity = pOp;
    proceduralDoorMats[i].visible = pOp > 0.001;
  }
  for (let i = 0; i < doorLeafLineMats.length; i++) {
    doorLeafLineMats[i].opacity = 0.42 * doorVisOpacity * proceduralVisualT;
  }
  for (let i = 0; i < doorFrameLineMats.length; i++) {
    doorFrameLineMats[i].m.opacity = doorFrameLineMats[i].baseOpacity * doorVisOpacity * proceduralVisualT;
  }
}

/* Hojas y piedra de la figura en portada/Acto 2, con los focos. */
function applyDoorFigureMaterials() {
/* La fachada ya no se funde aparte: es parte de la figura en portada y
   en el Acto 2, y su opacidad la lleva doorMats como el resto. */
  const leafT = THREE.MathUtils.smoothstep(scatterProgress, 0.28, 0.9);
  /* El oro espejado llega con el CRUCE, como en la versión anterior del
     sitio: durante el Acto 2 las hojas son bronce oscuro (el acabado del
     generador / del GLB de referencia), no un dorado plano a full. */
  const crossGold = THREE.MathUtils.smoothstep(crossT, 0.10, 0.60);
  for (let i = 0; i < doorLeafMats.length; i++) {
    const rec = doorLeafMats[i];
    const m = rec.m;
    const LF = CONFIG.door.leaf;
    /* Fondo, ranuras y ornamentos por SEPARADO: si todo comparte dorado,
       los relieves desaparecen. Base = bronce viejo, dark = incisiones,
       orn = oro usado solo en molduras/rosetas/perlas. */
    const isOrn = rec.tone === 'orn';
    const isDark = rec.tone === 'dark';
    const meet = isOrn ? LF.meetOrn : (isDark ? (LF.meetDark || LF.meet) : LF.meet);
    const cross = isOrn ? LF.crossOrn : (isDark ? (LF.crossDark || LF.cross) : LF.cross);
    const meetColor = isOrn ? doorLeafOrnBronze : (isDark ? doorLeafDarkBronze : doorLeafBaseBronze);
    const crossColor = isOrn ? doorLeafOrnGold : (isDark ? doorLeafDarkGold : doorLeafBaseGold);
    m.color.copy(doorLeafColorVoid)
      .lerp(meetColor, leafT)
      .lerp(crossColor, crossGold);
    m.metalness = THREE.MathUtils.lerp(
      THREE.MathUtils.lerp(LF.hero.metalness, meet.metalness, leafT), cross.metalness, crossGold);
    m.roughness = THREE.MathUtils.lerp(
      THREE.MathUtils.lerp(LF.hero.roughness, meet.roughness, leafT), cross.roughness, crossGold);
    m.envMapIntensity = THREE.MathUtils.lerp(
      THREE.MathUtils.lerp(LF.hero.envMapIntensity, meet.envMapIntensity, leafT), cross.envMapIntensity, crossGold);
  }
  /* Las hojas del modelo procedural permanecen visibles (cierran el
     vano en portada); el fundido noche→oro lo da el color, no el visible. */
  /* Piedra del pórtico por tonos: el muro se aclara hacia la referencia,
     pero las juntas, acanaladuras y escalones conservan sombra propia. */
  for (let i = 0; i < doorFrameMats.length; i++) {
    const rec = doorFrameMats[i];
    const m = rec.m;
    /* Los materiales GLB de la v6 conservan su PBR de fábrica: este loop
       repintaría su piedra #C5B397 / latón #B8994C a gris azulado cada
       fotograma. Se saltan — su color ya es el correcto (solo iluminación). */
    if (m.userData?.bcchIsGlb) continue;
    const colors = doorFrameToneColors[rec.tone] || doorFrameToneColors.stone;
    m.color.copy(colors.hero).lerp(colors.meet, leafT);
    const FR = CONFIG.door.frameAnim;
    const darkMul = rec.tone === 'dark' ? 0.72 : (rec.tone === 'granite' ? 0.82 : 1);
    m.metalness = THREE.MathUtils.lerp(FR.hero.metalness, FR.meet.metalness, leafT) * darkMul;
    m.roughness = THREE.MathUtils.lerp(FR.hero.roughness, FR.meet.roughness, leafT);
    m.envMapIntensity = THREE.MathUtils.lerp(FR.hero.envMapIntensity, FR.meet.envMapIntensity, leafT) * darkMul;
    if (m.bumpScale != null) {
      const toneBump = rec.tone === 'dark' ? 0.55 : 1;
      m.bumpScale = THREE.MathUtils.lerp(FR.hero.bumpScale, FR.meet.bumpScale, leafT) * toneBump;
    }
    if (m.emissive) {
      m.emissive.setRGB(0, 0, 0);
      m.emissiveIntensity = 0;
    }
  }
  if (doorSpots[0]) {
    doorSpots[0].color.copy(doorSpotKeyHero).lerp(doorSpotKeyMeet, leafT);
    doorSpots[0].intensity = THREE.MathUtils.lerp(8.5, 13.5, leafT);
  }
  if (doorSpots[1]) {
    doorSpots[1].color.copy(doorSpotRimHero).lerp(doorSpotRimMeet, leafT);
    doorSpots[1].intensity = THREE.MathUtils.lerp(4.8, 7.5, leafT);
  }
  if (doorSpots[2]) {
    doorSpots[2].intensity = THREE.MathUtils.lerp(2.4, 4.2, leafT);
  }
}

/* Rig de luces, sombra de contacto, aura y niebla. */
function updateDoorRig(pose, doorVisOpacity, dissolve) {
  const doorEase = pose.doorEase;
  const doorBottomWorld = pose.doorBottomWorld;
  /* rig de luces + fog solo mientras la puerta está presente */
  const doorActive = doorVisOpacity > 0.01 && !!doorModel;
  if (doorLightGroup) doorLightGroup.visible = doorActive;
  /* La sombra de contacto (plane con MultiplyBlending, que OSCURECE) es de la
     puerta: no puede sobrevivir a su encuadre. Su plano se estira en z
     `shadowDepthMul` (2,2× la profundidad de la puerta ≈ 9 unidades) y su
     huella llega hasta z ≈ −5,4, justo DEBAJO del pedestal de La Sala
     (z ≈ −5,95..−6,65): con `doorActive` todavía true durante el dolly
     (doorVisOpacity > 0.01 mientras la puerta sale del encuadre) el borde
     recto del plano cortaba la base del pedestal en horizontal —reportado:
     "la parte de debajo de la figura se ve un poco cortada" en ciertas
     resoluciones—. Se apaga en cuanto la puerta empieza a disolverse/stare
     (postRoomDoorHide) y también con el dolly ya avanzado, cuando la cámara
     está dentro y la puerta ya no se ve. */
  const shadowGone = DOOR_MODE === 'doorway'
    ? (1 - THREE.MathUtils.smoothstep(exitT, 0.0, 0.18)) * (1 - THREE.MathUtils.smoothstep(crossT, 0.45, 0.62))
    : 1;
  doorFloor.visible = doorActive && shadowGone > 0.02 && !(HERO_DOOR_LOCKUP && scatterProgress < 0.55);
  doorFloor.material.opacity = 0.8 * doorEase * (1 - dissolve) * shadowGone;
  if (scene.fog) scene.fog.density = doorActive ? CONFIG.door.fogDensity * doorEase : 0;
  /* La sombra vive exactamente en la línea de suelo (doorBottomWorld ya se
     usó arriba para apoyar el modelo), y solo existe si la puerta existe. */
  doorFloor.position.set(doorGroup.position.x, doorGroup.position.y + doorBottomWorld, doorGroup.position.z);
  if (doorAura && doorModel && doorFootprint) {
    const localCenterY = (doorBottomOffset + doorTopOffset) * 0.5 * doorModelGroup.scale.y;
    doorAura.position.set(0, localCenterY + 0.08, -0.34);
    doorAura.scale.set(
      doorFootprint.width * doorModelGroup.scale.x * 1.78,
      Math.max(doorLocalHeight * doorModelGroup.scale.y * 1.08, 1),
      1
    );
    const entryAuraOut = 1 - THREE.MathUtils.smoothstep(crossT, 0.12, 0.36);
    const stageAura = THREE.MathUtils.smoothstep(scatterProgress, 0.48, 0.92) * entryAuraOut;
    doorAuraMat.opacity = doorActive ? 0.18 * doorEase * stageAura : 0;
    doorAura.visible = doorAuraMat.opacity > 0.002;
  }
  if (doorActive) {
    _spotTarget.set(doorGroup.position.x, doorGroup.position.y, doorGroup.position.z);
    doorSpots.forEach((sp) => {
      sp.target.position.copy(_spotTarget);
      sp.target.updateMatrixWorld();
    });
  }
}

function updateDoor(frameDt) {
  let doorVisOpacity = doorFade;
  if (doorGroup.children.length > 0) {
    const fade = updateDoorFade(frameDt);
    doorVisOpacity = fade.doorVisOpacity;
    doorGroup.visible = fade.visible;
    if (!fade.visible) {
      setDoorRigHidden();
    } else {
      const pose = updateDoorPose();
      const visual = updateDoorVisualFlags(doorVisOpacity);
      updateDoorMaterials(doorVisOpacity, visual);
      updateDoorRig(pose, doorVisOpacity, fade.dissolve);
    }
  }
  return doorVisOpacity;
}

function updateSwarm({ roomPresence, time }) {
/* El enjambre es un viaje corto junto al lector: recoge la nube de la
   dispersión del hero, avanza con la cámara al atravesar el vano y recupera
   el espacio interior cuando ya pasó el plano de la puerta. Los tres estados
   se derivan del mismo crossT reversible. */
const roomSwarmCfg = CONFIG.door?.roomSwarm ?? { x: 0, y: 0.55, lead: 2.0, leadOut: 1.2, transitLead: 0.8, scale: 0.35 };
const roomSwarmT = (DOOR_MODE === 'doorway' && roomPresence > 0)
  ? THREE.MathUtils.smoothstep((roomPresence - 0.25) / 0.5, 0, 1)
  : 0;
const roomSwarmScale = THREE.MathUtils.lerp(1, roomSwarmCfg.scale ?? 0.35, roomSwarmT);
/* La nube cruza la puerta CONTIGO: su centro viaja con la cámara, con un
   adelanto fijo (lead), en vez de recolocarse de golpe dentro de la sala.
   Antes el grupo se interpolaba a una z fija (−4) mientras la cámara
   todavía estaba en +5, así que la nube se adelantaba SOLA: llegaba al
   umbral en crossT ≈ 0,36, con la cámara a 5,9 de distancia. Con el
   centro atado a la cámara, entran juntas. */
const roomSwarmLead = DOOR_MODE === 'doorway'
  ? getDoorwaySwarmLead(
    crossT,
    roomSwarmT,
    roomSwarmCfg.leadOut ?? 1.2,
    roomSwarmCfg.transitLead ?? 2.8,
    roomSwarmCfg.lead ?? 2.0
  )
  : THREE.MathUtils.lerp(roomSwarmCfg.leadOut ?? 1.2, roomSwarmCfg.lead ?? 2.0, roomSwarmT);
/* La Z se fija DESPUÉS de colocar la cámara (bloque «la z del enjambre»
   más abajo): depende de la cámara de ESTE frame. Calculada aquí, con la
   del frame anterior, la nube se quedaba detrás en cuanto el dolly corría
   (medido a bajo framerate: 0,75 por detrás en crossT 0,70). */
swarm.position.set(
  THREE.MathUtils.lerp(0, roomSwarmCfg.x ?? 0, roomSwarmT),
  THREE.MathUtils.lerp(0, roomSwarmCfg.y ?? 0.55, roomSwarmT),
  swarm.position.z
);
swarm.scale.setScalar(roomSwarmScale);
/* El tamaño del punto NO sigue a la escala del grupo (ver PARTICLE_SIZE).
   Sin esta línea, al comprimir el enjambre a 0,35 dentro de la sala los
   puntos se quedaban en 24–70 px: manchas blandas de las que se ve la
   cola, no el núcleo, y por eso la nube salía gris justo donde más se la
   mira (delante de la estatua). */
pMat.size = PARTICLE_SIZE * roomSwarmScale;
/* Dentro de la sala se frena el giro completo y queda una oscilación
   suave: movimiento sin barrer la nube fuera del encuadre. */
const baseSwirl = time * 0.12 + scatterProgress * 0.8;
const roomSway = roomSwarmT * Math.sin(time * 0.35) * 0.06;
const storyLock = Math.max(
  particleStoryMix.timeline,
  particleStoryMix.voices * voiceFocusMix
);
swarm.rotation.y = baseSwirl * (1 - roomSwarmT) * (1 - storyLock) + roomSway;

/* La Sala (b1): dentro de la sala la nube se tiñe de cálido (la "luz del
   interior"). Las partículas son unlit (PointsMaterial), así que la luz
   cálida se expresa teñiendo color; al salir, vuelve al tono base. */
const roomWarm = (DOOR_MODE === 'doorway')
  ? THREE.MathUtils.smoothstep((roomPresence - 0.3) / 0.5, 0, 1)
  : 0;
  return { roomSwarmT, roomSwarmLead, roomWarm };
}


function updateFocus(frameDt) {
/* Al elegir una voz, el resto no desaparece: baja de intensidad para que
   la selección se pueda leer dentro del enjambre y la huella colectiva
   siga visible. El mismo tratamiento se usa para acta y cita, sin perder
   jamás las filas vecinas. */
const focusName = voiceFocus.participant || voiceFocus.rendered;
voiceFocusMix = frameDamp(voiceFocusMix, voiceFocus.participant ? 1 : 0, reduceMotion ? 1 : 0.08, frameDt);
if (!voiceFocus.participant && voiceFocusMix < 0.005) voiceFocus.rendered = null;
const activeQuoteIndex = particleFocus.index >= 0 ? particleFocus.index : -1;
const voiceStageMix = particleStoryMix.voices * voiceFocusMix;
  return { focusName, activeQuoteIndex, voiceStageMix };
}


function updateParticleColors({ roomWarm, voiceStageMix, focusName, activeQuoteIndex }) {
/* Solo se reescribe el color si algo cambió: con roomWarm, foco y quote
   estables el coste de la nube baja casi a cero (las posiciones sí se
   actualizan siempre porque hay deriva/ondulación). */
const colorDirty =
  Math.abs(roomWarm - particleColorCache.roomWarm) > 1e-4 ||
  Math.abs(voiceFocusMix - particleColorCache.voiceFocusMix) > 1e-3 ||
  focusName !== particleColorCache.focusName ||
  activeQuoteIndex !== particleColorCache.activeQuoteIndex;
particleColorCache.roomWarm = roomWarm;
particleColorCache.voiceFocusMix = voiceFocusMix;
particleColorCache.focusName = focusName;
particleColorCache.activeQuoteIndex = activeQuoteIndex;
/* Desvanecer lo que se pega a la lente: una partícula a 0,07 de la cámara
   proyecta una mancha de 600 px. Con blending aditivo la contribución es
   alfa × color, así que escalar el color la apaga sin tocar el material.
   Solo marca el color como sucio si el factor cambia de verdad. */
const NEARFADE = SW.nearFade ?? null;
let nearFadeDirty = false;
if (NEARFADE) {
  const pp = pGeo.attributes.position.array;
  for (let i = 0; i < PCOUNT; i++) {
    particleTmp.set(pp[i * 3], pp[i * 3 + 1], pp[i * 3 + 2]).applyMatrix4(swarm.matrixWorld);
    const f = THREE.MathUtils.smoothstep(
      particleTmp.distanceTo(camera.position), NEARFADE[0], NEARFADE[1]
    );
    if (Math.abs(f - pNearFade[i]) > 0.01) { pNearFade[i] = f; nearFadeDirty = true; }
  }
}
if (colorDirty || nearFadeDirty) {
  const cols = pGeo.attributes.color.array;
  for (let i = 0; i < PCOUNT; i++) {
    const idx = i * 3;
    const q = quotes[i];
    const isVoiceFocus = !!(focusName && q && q.participant === focusName);
    const isQuoteFocus = i === activeQuoteIndex;
    const voiceVisibility = focusName
      ? THREE.MathUtils.lerp(1, isVoiceFocus ? 1 : 0.10, voiceStageMix)
      : 1;
    /* La cita abierta (panel flotante) se ilumina sobre el resto: 0,55 es
       el peso heredado del antiguo capítulo de citas, que ya no existe. */
    const quoteVisibility = activeQuoteIndex >= 0
      ? THREE.MathUtils.lerp(1, isQuoteFocus ? 1.15 : 0.28, 0.55)
      : 1;
    const visibility = voiceVisibility * quoteVisibility;
    const warm = roomWarm * 0.22;
    const litR = THREE.MathUtils.lerp(pColors[idx], 1.00, warm);
    const litG = THREE.MathUtils.lerp(pColors[idx + 1], 0.80, warm);
    const litB = THREE.MathUtils.lerp(pColors[idx + 2], 0.52, warm);
    /* La atenuación narrativa no debe convertir el contexto en píxeles
       negros. Se conserva un mínimo cromático y se interpola hacia él,
       en vez de multiplicar el color hasta cero. El foco sigue teniendo
       prioridad y puede superar 1 para ganar un poco de luz. */
    const visibleMix = THREE.MathUtils.clamp(Math.max(visibility, 0.22), 0, 1);
    const strength = Math.max(1, visibility);
    const safeR = Math.max(pColors[idx] * 0.34, 0.14);
    const safeG = Math.max(pColors[idx + 1] * 0.34, 0.16);
    const safeB = Math.max(pColors[idx + 2] * 0.34, 0.20);
    const fade = pNearFade[i];
    cols[idx] = THREE.MathUtils.lerp(safeR, litR, visibleMix) * strength * fade;
    cols[idx + 1] = THREE.MathUtils.lerp(safeG, litG, visibleMix) * strength * fade;
    cols[idx + 2] = THREE.MathUtils.lerp(safeB, litB, visibleMix) * strength * fade;
  }
  pGeo.attributes.color.needsUpdate = true;
}
}


function updateParticlePositions({ roomSwarmT, frameDt, time, voiceStageMix, focusName }) {
/* La misma nube cambia de gramática por acto. El plano y el timeline se
   alinean sin jitter; voz y acta solo convergen con la selección activa. */
const positions = pGeo.attributes.position.array;
const swarmScatter = THREE.MathUtils.lerp(scatterProgress, 0.06, roomSwarmT);
const timelineMix = particleTargetsReady ? particleStoryMix.timeline : 0;
/* t del frame para el enjambre: un solo Math.pow por frame en vez de
   297 (99 × 3). Con reduceMotion salta directo al objetivo. */
const particleT = frameDampT(reduceMotion ? 1 : 0.16, frameDt);
const ambientLock = Math.max(timelineMix, voiceStageMix);
/* Embudo del umbral: el mismo estado de acompañamiento que sigue al lector
   abre y cierra los carriles. Así el enjambre se reúne durante la apertura,
   cruza distribuido por el vano y solo recupera su forma interior una vez
   que la cámara dejó atrás el plano de las hojas. */
const doorwayPhase = DOOR_MODE === 'doorway' ? getDoorwaySwarmPhase(crossT) : null;
const funnelMix = FN && doorwayPhase ? getDoorwayFunnelMix(crossT, doorwayPhase.escort) : 0;
if (funnelMix > 0) {
  swarm.updateMatrixWorld(true);
  funnelInv.copy(swarm.matrixWorld).invert();
}
for (let i = 0; i < PCOUNT; i++) {
  const idx = i * 3;
  const ox = pOriginalPos[idx], oy = pOriginalPos[idx+1], oz = pOriginalPos[idx+2];
  const sx = pScatterPos[idx], sy = pScatterPos[idx+1], sz = pScatterPos[idx+2];
  const baseX = THREE.MathUtils.lerp(ox, sx, swarmScatter);
  const baseY = THREE.MathUtils.lerp(oy, sy, swarmScatter);
  const baseZ = THREE.MathUtils.lerp(oz, sz, swarmScatter);
  const wave = Math.sin(time * 0.9 + i * 0.5) * 0.08 * animMul * (1 - ambientLock);
  let targetX = baseX + wave;
  let targetY = baseY + wave;
  let targetZ = baseZ;
  const q = quotes[i];

  if (timelineMix > 0) {
    targetX = THREE.MathUtils.lerp(targetX, pTimelinePos[idx], timelineMix);
    targetY = THREE.MathUtils.lerp(targetY, pTimelinePos[idx + 1], timelineMix);
    targetZ = THREE.MathUtils.lerp(targetZ, pTimelinePos[idx + 2], timelineMix);
  }
  if (voiceStageMix > 0 && focusName && q?.participant === focusName) {
    targetX = THREE.MathUtils.lerp(targetX, pVoiceFocusPos[idx], voiceStageMix);
    targetY = THREE.MathUtils.lerp(targetY, pVoiceFocusPos[idx + 1], voiceStageMix);
    targetZ = THREE.MathUtils.lerp(targetZ, pVoiceFocusPos[idx + 2], voiceStageMix);
  }
  /* Embudo del umbral: cuando esta partícula va a pasar por el plano del
     vano, su lateral se estruja hacia su carril dentro del hueco —entra
     por la puerta contigo— y al salir se abre de nuevo hacia su sitio. */
  if (funnelMix > 0) {
    funnelTmp.set(targetX, targetY, targetZ).applyMatrix4(swarm.matrixWorld);
    const near = 1 - THREE.MathUtils.smoothstep(Math.abs(funnelTmp.z - FN.z) / FN.depth, 0, 1);
    if (near > 0.002) {
      const k = near * (FN.squeeze ?? 0.75) * funnelMix;
      funnelTmp.x += (funnelLane[i * 2] - funnelTmp.x) * k;
      funnelTmp.y += (funnelLane[i * 2 + 1] - funnelTmp.y) * k;
      /* El umbral ATRAE a las rezagadas (las que todavía no han cruzado).
         Sin esto se quedan detrás de la cámara y, al pasarle por al lado,
         se convierten en manchas de cientos de píxeles. */
      if (funnelTmp.z > FN.z) {
        funnelTmp.z += (FN.z - funnelTmp.z) * near * (FN.zSqueeze ?? 0.6) * funnelMix;
      }
      funnelTmp.applyMatrix4(funnelInv);
      targetX = funnelTmp.x; targetY = funnelTmp.y; targetZ = funnelTmp.z;
    }
  }

  positions[idx] += (targetX - positions[idx]) * particleT;
  positions[idx + 1] += (targetY - positions[idx + 1]) * particleT;
  positions[idx + 2] += (targetZ - positions[idx + 2]) * particleT;
}
pGeo.attributes.position.needsUpdate = true;
}


function updateLights(doorVisOpacity) {
/* atenuar las luces genéricas de la moneda cuando la puerta domina.
   En doorway se usa la opacidad REAL de la puerta: cuando se disuelve en
   el umbral, las luces vuelven a su nivel (la sala no queda a oscuras). */
const camBlend = doorGroup.children.length > 0 ? doorVisOpacity : 0;
const dim = 1 - camBlend * 0.85;
key.intensity = L.key.intensity * dim;
fill.intensity = L.fill.intensity * dim;
rim.intensity = L.rim.intensity * dim;
front.intensity = L.front.intensity * dim;
ambient.intensity = L.ambient.intensity * dim;
}


function updateCamera({ roomSwarmLead, roomSwarmT, crossEff, roomExitT }) {
/* Encuadre vivo (lockup → La Reunión a la misma distancia).
   El cruce 2→3 congela ESTE pose: la puerta no cambia de tamaño
   al arrancar el dolly, solo al cruzar el umbral. */
const choreo = cameraChoreography(storyProgress);
const lockupCamMix = HERO_DOOR_LOCKUP
  ? 1 - THREE.MathUtils.smoothstep(scatterProgress, 0.18, 0.88)
  : 0;
if (lockupCamMix > 0) {
  const approachY = CONFIG.door.approachCamY ?? 0.62;
  const approachZ = CONFIG.door.approachCamZ ?? CONFIG.camera.z;
  choreo.pos.set(
    0,
    THREE.MathUtils.lerp(approachY, CONFIG.camera.y, lockupCamMix),
    THREE.MathUtils.lerp(approachZ, CONFIG.camera.z, lockupCamMix)
  );
  /* AQUÍ se decide dónde cae la moneda en la pantalla.
     La mira NO va a su centro: se desplaza para que la moneda aterrice
     exactamente en getHeroCoinFrame().centerY, que es el centro de la
     banda libre medida contra el titular real. Como la cámara proyecta
     lo que mira en el centro del viewport:
         screenY = vpH/2 + (look.y − coin.baseY) · pxPerUnit
     despejando, look.y = coin.baseY + (centerY − vpH/2) / pxPerUnit.
     pxPerUnit usa el fov real y la distancia real a la moneda (z = 0.55). */
  const vpH = getViewportSnapshot().height;
  const coinDist = Math.max(CONFIG.camera.z - 0.55, 1e-3);
  const pxPerUnit = vpH / (2 * Math.tan((CONFIG.camera.fov * Math.PI) / 360) * coinDist);
  const aimY = CONFIG.coin.baseY
    + (heroCoinFrame.centerY - vpH / 2) / Math.max(pxPerUnit, 1e-6);
  choreo.look.set(0, THREE.MathUtils.lerp(approachY, aimY, lockupCamMix), 0);
}

/* La Sala (b1): dolly de entrada por el umbral. La salida hacia El Método
   ya NO invierte este plano: se mezcla hacia la coreografía general con el
   pórtico oculto, para que no parezca que volvemos por la misma puerta. */
if (DOOR_MODE === 'doorway' && crossEff > 0.001) {
  const enterY = (CONFIG.door.approachCamY ?? 0.62) - doorCrossDropHold;
  const enterZ = CONFIG.door.approachCamZ ?? CONFIG.camera.z;
  const crossEase = THREE.MathUtils.smoothstep(crossEff, 0, 1);
  /* Trayectoria de entrada: aproximación frontal y cruce del umbral con un
     único suavizado. El antiguo `stairLift` (lerp(0, 0, …)) era un no-op
     salido de una subida sobre los escalones que se retiró; se eliminó
     junto con `stairT` para no dejar constantes muertas en el frame. */
  camera.position.set(
    THREE.MathUtils.lerp(0, CONFIG.camera.x, crossEase),
    THREE.MathUtils.lerp(enterY, CONFIG.door.roomCamY ?? 0.62, crossEase),
    THREE.MathUtils.lerp(enterZ, CONFIG.door.roomCamZ ?? -0.5, crossEase)
  );
  /* Zoom sostenido sobre la balanza (puente + Método). Mientras esté activo, la
     retirada de salida NO se aplica: si no, la cámara se alejaba al entrar el
     texto y luego volvía a acercarse (medido: z −4,25 → −3,67 → −3,55). */
  const balanceHold = reduceMotion ? 0
    : Math.max(THREE.MathUtils.smoothstep(bridgeTSm, 0.28, 0.6) * (1 - THREE.MathUtils.smoothstep(methodT, 0.9, 1)), getMethodHold());
  if (roomExitT > 0.001) {
    /* Salida hacia El Método: retroceso en línea recta por el mismo eje
       del dolly de entrada (x = 0), con la mira todavía en la sala, y el
       desplazamiento lateral hacia la coreografía (x de #stagePipeline =
       1,50) recién al final, cuando la estatua ya se hundió en la niebla
       (roomExitT ≥ 0,82; la figura se apaga en 0,95). Antes la cámara se
       iba de lado A LA VEZ que retrocedía y el encuadre la dejaba
       deslizarse ~145 px hacia la derecha mientras se desvanecía: la
       sensación era que la apartaban, no que se quedaba atrás. */
    const exitSide = THREE.MathUtils.smoothstep(roomExitT, 0.96, 1.0) * (1 - balanceHold);
    const exitT = roomExitT * (1 - balanceHold);
    camera.position.set(
      THREE.MathUtils.lerp(camera.position.x, choreo.pos.x, exitSide),
      THREE.MathUtils.lerp(camera.position.y, choreo.pos.y, exitT),
      THREE.MathUtils.lerp(camera.position.z, choreo.pos.z, exitT)
    );
  }
  /* La z del enjambre, con la cámara ya colocada en este frame: la nube
     queda `lead` por delante de ella y entra en la sala a la vez que
     el lector (ver el cálculo de roomSwarmLead más arriba). */
  swarm.position.z = THREE.MathUtils.lerp(0, camera.position.z - roomSwarmLead, roomSwarmT);
  /* Encuadre del acercamiento (tres fases encadenadas por crossT):
       1) mira neutra → centro de la puerta  [aimDoor: crossT 0 → 0.45]
       2) mira bloqueada en la puerta mientras ésta se disuelve
       3) puerta ya disuelta → mira al interior de la sala  [aimRoom: 0.55 → 0.95]
     La fase 1 usa el centro de la FIGURA COMPLETA (pivot ± offsets reales
     medidos al cargar el GLB), no el pivote de las hojas. Como la mira y el
     dolly comparten easings suaves, la transición no tiene saltos. */
  const [ad0, ad1] = CONFIG.door.aimDoorT ?? [0, 0.45];
  const [ar0, ar1] = CONFIG.door.aimRoomT ?? [0.55, 0.95];
  const aimDoor = THREE.MathUtils.smoothstep((crossEff - ad0) / Math.max(ad1 - ad0, 1e-3), 0, 1);
  const aimRoom = THREE.MathUtils.smoothstep((crossEff - ar0) / Math.max(ar1 - ar0, 1e-3), 0, 1);
  _lookBase.set(0, CONFIG.door.approachCamY ?? 0.62, 0);
  _doorLook.set(
    doorGroup.position.x,
    doorGroup.position.y + (doorBottomOffset + doorTopOffset) * 0.5 * doorModelGroup.scale.y * doorGroup.scale.x,
    doorGroup.position.z
  );
  _roomLook.copy(_lookBase).lerp(_doorLook, aimDoor).lerp(_roomLookTarget, aimRoom);
  if (roomExitT > 0.001) _roomLook.lerp(choreo.look, roomExitT);
  const cameraWeight = heraldHeadReady ? getBridgeReveal(bridgeTSm).camera : 0;
  if (cameraWeight > 0.001) {
    /* Push in and move with the guide, then make a small half-orbit around it.
       The base aim is the subject; only the camera position takes the arc, so
       parallax sells gravity without spinning or disorienting the whole scene. */
    _heraldCameraOffset.copy(_heraldFollowDelta).multiplyScalar(cameraWeight * 0.28);
    camera.position.add(_heraldCameraOffset);
    _roomLook.lerp(_heraldWorld, cameraWeight * 0.78);
    const orbit = getCameraOrbitOffset(bridgeTSm);
    _heraldCameraForward.subVectors(_roomLook, camera.position).normalize();
    _heraldCameraRight.crossVectors(_heraldCameraForward, camera.up).normalize();
    _heraldCameraUp.crossVectors(_heraldCameraRight, _heraldCameraForward).normalize();
    camera.position.addScaledVector(_heraldCameraRight, orbit.x);
    camera.position.addScaledVector(_heraldCameraUp, orbit.y);
  }
  /* Zoom a la balanza: el acercamiento final va al platillo (no solo a la chispa). */
  const bridgeZoom = reduceMotion ? 0
    /* El acercamiento del puente se mantiene durante el Método y se suelta con
       methodT (no con bridgeT): antes bajaba a ~0,3 entre 0,84 y 0,88 y volvía
       a subir con el zoom del Método, lo que se veía como un doble movimiento. */
    : THREE.MathUtils.smoothstep(bridgeTSm, 0.28, 0.6) * (1 - getMethodExitRelease());
  const holdZoom = getCameraMethodHold();
  const balanceZoom = Math.max(bridgeZoom, holdZoom);
  if (balanceZoom > 0.001) {
    getBalanceCenter(_balanceCenter);
    _balanceZoomPos.copy(_balanceCenter).add(_balanceZoomOffset.setZ(balanceZoomDistance()));
    camera.position.lerp(_balanceZoomPos, balanceZoom * 0.9);
    /* El punto de mira va un poco por encima de la balanza: así queda en el
       centro del encuadre y no cortada por el borde superior. */
    _balanceLook.copy(_balanceCenter);
    _balanceLook.y += -0.14;
    _roomLook.lerp(_balanceLook, balanceZoom);
  }
  /* Encuadre lateral: la estatua se corre a la DERECHA (el texto del Acto IV
     queda a la izquierda). setViewOffset desplaza la ventana de render sin
     mover la cámara ni romper el raycast de la chispa (usa la misma proyección). */
  const viewShift = balanceZoom * BALANCE_SHIFT;
  if (viewShift > 0.001) {
    camera.setViewOffset(innerWidth, innerHeight, -viewShift * innerWidth, 0, innerWidth, innerHeight);
  } else if (camera.view && camera.view.enabled) {
    camera.clearViewOffset();
  }
  camera.lookAt(_roomLook);
} else {
  /* Coreografía: la cámara viaja por los capítulos en vez de quedarse
     clavada. La rama del dolly (crossEff>0) sigue mandando durante el
     cruce; aquí se aplica el plano-secuencia del resto de la pieza. */
  camera.position.copy(choreo.pos);
  const holdZoom = getCameraMethodHold();
  if (holdZoom > 0.001) {
    getBalanceCenter(_balanceCenter);
    _balanceZoomPos.copy(_balanceCenter).add(_balanceZoomOffset.setZ(balanceZoomDistance()));
    camera.position.lerp(_balanceZoomPos, holdZoom * 0.9);
    _balanceLook.copy(_balanceCenter);
    _balanceLook.y += -0.14;
    _roomLook.copy(choreo.look).lerp(_balanceLook, holdZoom);
    camera.lookAt(_roomLook);
  } else {
    camera.lookAt(choreo.look);
  }
  applyViewShift(holdZoom * BALANCE_SHIFT);
}
}


function updateRoomLight(roomPresence) {
/* La Sala (b1): la luz del interior sube AL ABRIR la puerta (0.10→0.45) y
   se apaga al disolver hacia El Método, sin reactivar el pórtico. Antes
   esperaba hasta 0.56 y, con el interior a oscuras, la estatua no se veía
   cuando la puerta se abría: solo asomaba al estar entrando. */
if (roomLight) {
  const lightT = DOOR_MODE === 'doorway'
    ? THREE.MathUtils.smoothstep(roomPresence, 0.10, 0.45)
    : 0;
  roomLight.intensity = lightT * (CONFIG.door?.roomLight?.intensity ?? 10);
}
}


function updateFov(crossEff) {
/* La Sala usa un impulso breve; el puente añade un acercamiento al guía que
   devuelve el FOV base al aterrizar, revelando completo el Acto IV. */
const doorKick = DOOR_MODE === 'doorway'
  ? Math.sin(Math.PI * THREE.MathUtils.clamp(crossEff, 0, 1)) * (CONFIG.door?.fovKick ?? 4)
  : 0;
const bridgeFovZoom = heraldHeadReady
  ? getBridgeReveal(bridgeTSm).zoomIn * (1 - getMethodExitRelease())
  : 0;
const transitionZoom = Math.max(bridgeFovZoom, getCameraMethodHold());
const targetFov = CONFIG.camera.fov + doorKick - CONFIG.camera.fov * 0.28 * transitionZoom;
if (Math.abs(camera.fov - targetFov) > 0.01) {
  camera.fov = targetFov;
  camera.updateProjectionMatrix();
}
}


let fogHoldSm = 0;
function updateVeilAndFog({ crossEff, roomExitT }) {
/* Velo concentrado en el cruce real del plano (crossT ≈ 0.8), no en el
   centro arbitrario del trigger. Termina en 1 para devolver la escena a
   su luminosidad normal una vez dentro. */
const veilShape = DOOR_MODE === 'doorway'
  ? Math.sin(Math.PI * THREE.MathUtils.clamp((crossEff - 0.6) / 0.4, 0, 1))
  : 0;
/* Salida hacia El Método: la sala no se apaga, se hunde. Una campana de
   niebla (0 → pico en mitad del retroceso → 0) hace que la estatua se
   desvanezca en profundidad mientras la cámara se aleja, en vez de
   encogerse hasta desaparecer en 200 px como antes. Termina en 0 para
   entregar El Método con la escena limpia. */
/* Forma asimétrica en dos tramos, medida contra la distancia real de la
   cámara a la estatua (5 m al empezar → 10,7 m al final):
     1) sube a `exitFog` en la primera mitad (a 7,6 m deja ver un 23 %);
     2) `exitSink` la espesa otro `exitFogSink` entre 0,55 y 0,90: a 9,4 m
        la estatua queda al 2 % y a 10 m por debajo del 0,1 %, es decir,
        se hunde del todo ANTES de que `exitHide` la apague (0,85→0,95);
     3) recién con la figura ya oculta (0,95→1,0) la niebla se despeja.
   Antes la niebla empezaba a limpiarse en 0,90 con la estatua aún
   encendida hasta 0,94: en ese hueco (≈65 px de scroll con la salida
   larga) la figura volvía a verse nítida y luego desaparecía de golpe.
   Solo afecta a las mallas: partículas y órbitas tienen fog:false. */
const exitClear = 1 - THREE.MathUtils.smoothstep(roomExitT, 0.95, 1.0);
/* Retención: desde que la estatua aterriza en la balanza (getMethodHold) la
   niebla de salida no la toca. Antes el hundimiento (exitSink, 0,55→0,90 de
   roomExitT) caía justo en el aterrizaje: la figura quedaba quieta, se
   oscurecía casi del todo hacia 0,96 del puente y reaparecía al despejarse
   la niebla en 1,0. */
/* La retención combina el progreso real del puente y su muelle: el primero
   evita que un scroll rápido deje un hueco de niebla; el segundo conserva la
   transición al retroceder. Se suaviza por cuadro para evitar saltos. */
fogHoldSm += (getFigureExitHold() - fogHoldSm) * 0.18;
const exitHold = 1 - fogHoldSm;
const exitFogShape = DOOR_MODE === 'doorway'
  ? THREE.MathUtils.smoothstep(roomExitT, 0.0, 0.5) * exitClear * exitHold
  : 0;
const exitSink = DOOR_MODE === 'doorway'
  ? THREE.MathUtils.smoothstep(roomExitT, 0.55, 0.90) * exitClear * exitHold
  : 0;
if (scene.fog) {
  const veil = veilShape * (CONFIG.door?.veilFog ?? 0);
  const exitVeil = exitFogShape * (CONFIG.door?.exitFog ?? 0.16)
    + exitSink * (CONFIG.door?.exitFogSink ?? 0.14);
  scene.fog.density = Math.max(scene.fog.density, veil, exitVeil);
}
  return veilShape;
}


function updateParticleOpacity({ roomSwarmT, veilShape }) {
/* Opacidad de la nube en tres factores:
   1) scatterProgress: al dispersarse, los 100 sprites se apilan en el
      centro del frame. Bajar la opacidad con la dispersión mantiene el
      polvo sutil y el centro limpio para leer los datos.
   2) veilShape: atenuación puntual al pasar la cámara por el umbral (una
      partícula cercana no debe leerse como un parche).
   3) axesFocusT: cuando la sección de ejes está al frente, la nube cede
      aún más — lo importante es el scatter de intervenciones. */
/* En el plano los puntos dejan de competir con el polvo ambiental: la
   atm&oacute;sfera queda como profundidad, no como ruido sobre el dato. */
const stageDensity = Math.max(
  particleStoryMix.voices * 0.72,
  particleStoryMix.timeline * 0.78
);
/* El dato contextual se atenúa, pero nunca se apaga: la Sala es UN solo
   mundo visual, así que la nube permanece como atmósfera de fondo en
   todos los capítulos (solo cede protagonismo al dato activo). */
const stageAlpha = Math.max(SW.stageFloor ?? 0.62, 1 - (SW.stageFalloff ?? 0.38) * stageDensity);
const ambientMin = Math.max(SW.ambientFloor ?? 0.62, 0.82 - 0.30 * scatterProgress);
/* Cuando la estatua central está al frente (dentro de La Sala), el
   centro se despeja de partículas: la nube queda como polvo de fondo
   (nunca se apaga) pero deja de ocultar a la figura. figureClear es
   1 fuera de la sala, así el resto de la pieza no cambia. */
const figureClear = (DOOR_MODE === 'doorway')
  ? 1 - (1 - (SW.figureFloor ?? 0.60)) * THREE.MathUtils.smoothstep((roomSwarmT - 0.1) / 0.5, 0, 1)
  : 1;
pMat.opacity = ambientMin * (1 - 0.5 * veilShape) * stageAlpha * figureClear;
}


/* Estado de la subida de la estatua: debe vivir FUERA de updateFigures; si
   estuviera dentro, se reiniciaba cada cuadro (la referencia se perdía y la
   estatua subía casi el doble que el texto). */
let exitLiftPrev = 0;
let exitRefPx = null;

function updateFigures({ roomExitT, time }) {
/* Figuras de la sala: se muestran recién al cruzar el umbral, nunca en
   el hero (en la captura anterior los placeholders saturaban la portada).
   Al rampar reveal entran suavemente y el script los sigue animando.

   Ventana atada a `roomPresence` (crossT durante la entrada, y cae con
   exitT al salir): así la estatua se revela EN PARALELO con la apertura de
   las hojas (que abre en crossT 0.04→0.42) en vez de esperar al final del
   dolly — antes recién asomaba ~0.29 y el lector veía el vano vacío. */
/* Entrada: ligada a crossT (la apertura de hojas). Salida: NO se deshace
   el reveal —eso encogía y hundía la estatua mientras la cámara retrocedía,
   dos movimientos contrarios a la vez—; la figura se queda entera, quieta
   y a escala 1, y es la niebla de salida + la distancia lo que la disuelve.
   `exitHide` solo decide cuándo dejar de dibujarla (0,85→0,95), cuando la
   niebla ya la tapó por completo (ver exitSink). Antes este factor se
   multiplicaba dentro de figureReveal y volvía a encoger/levantar la
   estatua en el último tramo: dos movimientos que el lector alcanzaba a
   ver si la niebla no la cubría. */
const figureReveal = DOOR_MODE === 'doorway'
  ? THREE.MathUtils.smoothstep((crossT - 0.04) / 0.30, 0, 1)
  : (currentStage !== 1 ? 1 : 0);
/* La estatua se disuelve al terminar la sección del Método (methodT 0,88→1): sigue
   visible mientras la chispa sale de ella y se apaga antes de que el titular
   y la tarjeta tomen el encuadre. */
/* La estatua ya no se desvanece al salir del Método: sube con el scroll, igual
   que el texto (methodT 0,88→1). Se deja de dibujar solo cuando ya salió del
   encuadre. `exitHide` queda en 0 para que nada más la oculte. */
const exitHide = 0;
/* Sincronía con el texto: el texto del Método se desplaza 1:1 con el scroll
   (methodT = progreso del scroll dentro de la sección). La estatua sube la misma
   cantidad de píxeles, convertida a unidades 3D a la distancia de la cámara. */
const _syncPt = new THREE.Vector3();
const exitLift = (() => {
  const el = document.getElementById('methodDemo');
  const rec = figureSystem?.figures?.get('balanza');
  if (!el || !rec?.root || reduceMotion) { exitLiftPrev = 0; exitRefPx = null; return 0; }
  const r = el.getBoundingClientRect();
  const span = r.height - window.innerHeight;
  /* La subida empieza cuando el texto (.demo-stage, sticky) se suelta: ese es
     el final exacto de la sección. Antes empezaba al 88 %, y la estatua subía
     casi media pantalla mientras las letras seguían fijas. */
  const exitStart = (r.top + window.scrollY) + span;
  const liftPx = Math.max(0, window.scrollY - exitStart);
  rec.root.getWorldPosition(_balanceCenter);
  /* Base de la figura sin la subida de este cuadro, y su altura en pantalla (px). */
  const baseY = _balanceCenter.y - exitLiftPrev;
  /* La cámara se movió en este cuadro: su matriz de vista debe estar al día para proyectar bien. */
  camera.updateMatrixWorld();
  const screenPx = (L) => {
    _syncPt.set(_balanceCenter.x, baseY + L, _balanceCenter.z).project(camera);
    return (1 - _syncPt.y) / 2 * window.innerHeight;
  };
  const naturalPx = screenPx(0);
  if (liftPx <= 0) { exitLiftPrev = 0; exitRefPx = naturalPx; return 0; }
  /* Referencia: dónde estaba la base justo al empezar la subida (sin la deriva de
     cámara posterior). La base debe quedar liftPx arriba de esa referencia. */
  const target = (exitRefPx ?? naturalPx) - liftPx;
  let x0 = exitLiftPrev, f0 = screenPx(x0) - target;
  let x1 = x0 + liftPx * 0.001, f1 = screenPx(x1) - target;
  for (let i = 0; i < 5 && Math.abs(f1) > 0.05 && f1 !== f0; i++) {
    const x2 = x1 - f1 * (x1 - x0) / (f1 - f0);
    x0 = x1; f0 = f1; x1 = x2; f1 = screenPx(x1) - target;
  }
  exitLiftPrev = x1;
  return x1;
})();
statueLiftWorld = exitLift;
/* Luces de museo y órbitas durante la salida: se apagan con la niebla
   (0,25→0,85), no de golpe con el reveal. Las órbitas no reciben niebla,
   así que sin esto seguirían girando alrededor de una estatua ya oculta. */
/* Las luces de la estatua no se apagan mientras esta sube al salir del Método
   (la retención de la figura sigue activa); si no, la figura se oscurece. */
const exitFade = Math.max(1 - THREE.MathUtils.smoothstep(roomExitT, 0.25, 0.85), getFigureExitHold());
if (figureSystem) {
  /* El bbox solo es válido cuando los GLB han cargado; por eso se resuelve
     aquí (una vez por resize) y no en syncViewportAndObjects(). */
  if (roomAimDirty) refreshRoomAim();
  figureSystem.group.visible = figureReveal > 0.01 && exitHide < 0.99;
  if (!figureSystem.group.visible) {
    figureAccent.intensity = 0;
    figureFill.intensity = 0;
    orbitGroup.visible = false;
    figureSystem.group.scale.setScalar(0.86 + 0.14 * figureReveal);
    figureSystem.group.position.y = (1 - figureReveal) * 0.5 + exitLift;
  } else {
  figureSystem.group.scale.setScalar(0.86 + 0.14 * figureReveal);
  figureSystem.group.position.y = (1 - figureReveal) * 0.5 + exitLift;
  /* Sigue la iluminación de las figuras (placeholder no enciende nada):
     la estatua se enciende como pieza de museo al cruzar y el relleno
     frío por la izquierda le da volumen a la piedra. */
  let statueReady = false;
  /* Los placeholders de las figuras aún sin modelar (inflación, brote…)
     viven a ±4,8 de la estatua: fuera del encuadre mientras la cámara
     está DENTRO, pero con la cámara afuera (acercamiento por el umbral) o
     retrocediendo hacia El Método entraban en el FOV y se veían dos
     icosaedros grises flotando a los lados del pórtico, justo en el plano
     más cuidado de la pieza. Solo existen mientras la cámara ha cruzado
     (crossT > 0,6 ≈ z < 1,5) y todavía no ha empezado a salir. */
  const placeholdersOn = crossT > 0.6 && roomExitT < 0.001;
  figureSystem.figures.forEach((record) => {
    if (record.placeholder) {
      record.placeholder.visible = placeholdersOn;
      record.placeholder.rotation.y = time * 0.18 * figureReveal;
      record.placeholder.position.y = Math.sin(time * 0.6 + record.def.x) * 0.04 * figureReveal;
    }
    if (record.model) statueReady = true;
  });
  const statueT = statueReady ? figureReveal * exitFade * (1 - exitHide) : 0;
  /* El foco apunta a la ESTATUA (0, ~0.9, -4.8), no al origen de la
     escena: antes el target se reescribía con la z del grupo (0) y el
     cono iluminaba el aire delante de la cámara. */
  const statueRecord = figureSystem.figures.get('balanza');
  const statueDef = statueRecord?.def;
  const statueX = (statueDef?.x ?? 0) + figureSystem.group.position.x;
  const statueZ = (statueDef?.z ?? (CONFIG.room?.figure?.z ?? -4.8));
  const statueMidY = figureSystem.group.position.y + 0.55 * (statueDef?.scale ?? 1.15) + (statueRecord?.root?.position.y ?? 0);
  figureAccent.intensity = statueT * (CONFIG.room?.accentIntensity ?? 14);
  figureAccent.position.set(statueX + 0.9, 3.1, statueZ + 2.2);
  figureAccentTarget.position.set(statueX, statueMidY, statueZ);
  figureFill.position.set(statueX - 2.2, 1.5, statueZ + 2.1);
  figureFill.intensity = statueT * (CONFIG.room?.fillIntensity ?? 4);

  /* Órbitas: acompañan el mismo reveal que la figura y se apoyan sobre
     el pedestal (por eso heredan la escala y el desplazamiento del
     grupo de figuras). */
  const plinth = figureSystem.figures.get('soporte');
  orbitGroup.position.set(statueX, figureSystem.group.position.y + (plinth?.height ?? 0) * 0.25, statueZ);
  orbitGroup.scale.setScalar(figureSystem.group.scale.x);
  orbitMat.uniforms.uFocus.value = orbitFocusOwner();
  /* Las órbitas siguen a la estatua: aparecen con la sala y se apagan al final
     del Método (exitHide), no al entrar el texto. */
  updateOrbitals(reduceMotion ? 0 : time, figureReveal * (1 - exitHide));
  }
}
}


function renderScene(now) {
if (renderer && curtainUp && !warmUpRenderHold) {
  renderer.render(scene, camera);
  updateBalanceTilt();
  /* Decisión cada ~48 frames, sobre el tiempo de frame REAL (se muestrea
     al inicio de animate, no alrededor del render: ver el comentario de
     ahí). Solo con la cortina ya abajo y no en headless: el harness de
     shots/perf va a DPR 1 por definición y no se le mueve el búfer.
     La ventana era de 90 frames con pasos fijos de 0,25: medido con
     sonda (UA no-headless, GPU emulada), el primer escalón llegaba a los
     90 frames — a 15 fps son 6 s a resolución completa antes de la
     primera corrección, y desde un techo de 1,25 hacían falta dos
     ventanas. Ahora la ventana es ~0,8 s a 60 fps y la bajada es
     proporcional al exceso (ver ADR 0018). */
  if (adaptiveArmed && !reduceMotion && !IS_HEADLESS) {
    if (frameSamples.length >= 48) {
      let sum = 0;
      for (let i = 0; i < frameSamples.length; i++) sum += frameSamples[i];
      const avg = sum / frameSamples.length;
      frameSamples.length = 0;
      perfAvgMs = avg;
      /* El suelo es 0,75, no 1,0: renderizar a resolución más baja que
         la pantalla y dejar que el CSS escale el canvas es la técnica
         que recomienda la propia guía de mejores prácticas de WebGL de
         MDN para cuando el fill rate aprieta. Es el último escalón de
         calidad antes del póster: ~44 % menos píxeles que DPR 1,0, y la
         escena (oro liso, piedra, niebla) tolera el upscale sin romperse. */
      /* Bajada proporcional: se recorta el DPR en la proporción del
         exceso sobre 16,7 ms (60 fps), acotada a [0,62…0,9] por ventana
         para no oscilar. La subida sí es escalón fijo (+0,25) y exige
         dos ventanas buenas (histéresis): subir es barato de revertir
         pero parpadea si se dispara con una ventana afortunada. La
         zona muerta queda en 12–21 ms (~48–83 fps): por debajo de 21
         la escena ya se siente fluida y no se toca. */
      if (avg > 21 && adaptiveDpr > 0.75) {
        const factor = Math.max(0.62, Math.min(0.9, 16.7 / avg));
        applyAdaptiveDpr(Math.max(0.75, adaptiveDpr * factor));
      } else if (avg < 12 && adaptiveDpr < dprCap && lastAvgMs < 16) {
        applyAdaptiveDpr(Math.min(dprCap, adaptiveDpr + 0.25));
      }
      lastAvgMs = avg;
      /* Umbral del modo póster: con el DPR ya en su suelo (0,75) y el
         equipo sosteniendo menos de ~24 fps. Seis ventanas malas
         seguidas (48 frames c/u ≈ 12 s a <24 fps, como las tres de 90
         que había) y a más de 15 s de que se levantó la cortina, para
         no dispararlo sobre un parón puntual (carga de una figura,
         cambio de pestaña…). */
      if (adaptiveDpr <= 0.76 && avg > 42 && now - armedAt > 15000) {
        posterStreak++;
        if (posterStreak >= 6) enterPosterMode();
      } else {
        posterStreak = 0;
      }
    }
  }
}
}

/* Un solo loop rAF: el ticker de GSAP (que ya maneja Lenis) maneja la escena.
   Antes había dos loops rAF independientes desincronizados. */
gsap.ticker.add(animate);

const quotePanelEl = document.getElementById('quotePanel');
let quotePanelHideTimer = null;
/* DECLARACIÓN DE FUNCIÓN, NO `const` CON FLECHA, A PROPÓSITO.
   Se pasa como dependencia a initVoiceExplorer(), que se llama unas 500
   líneas más arriba. Con `const closeQuotePanel = () => {...}` eso es zona
   muerta temporal y revienta al arrancar. Una declaración se iza, y su
   cuerpo no se ejecuta hasta que alguien la llama, que siempre es después
   de que el módulo termine de cargar. */
function closeQuotePanel() {
  quotePanelEl.classList.remove('visible');
  quotePanelEl.setAttribute('aria-hidden', 'true');
  clearTimeout(quotePanelHideTimer);
  quotePanelHideTimer = setTimeout(() => {
    if (!quotePanelEl.classList.contains('visible')) quotePanelEl.hidden = true;
  }, 360);
  clearSelection();
  particleFocus.index = -1;
  const returnCard = focusReturn.card;
  focusReturn.card = null;
  if (returnCard) {
    restoringQuoteFocus = true;
    try {
      returnCard.focus({ preventScroll: true });
    } finally {
      restoringQuoteFocus = false;
    }
  }
}
document.getElementById('quotePanelClose').addEventListener('click', closeQuotePanel);
window.addEventListener('resize', () => {
  if (quotePanelEl.classList.contains('visible')) positionQuotePanel();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && quotePanelEl.classList.contains('visible')) closeQuotePanel();
});

/* Un único handler de tamaño para la cámara, el renderer y los objetos 3D.
   Incluye visualViewport (móvil/orientación) y repite setPixelRatio porque
   al cambiar de display/DPR ese valor puede variar aunque el viewport CSS
   no cambie. */
function syncViewportAndObjects() {
  const { width, height } = getViewportSize();
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  if (renderer && !posterMode) {
    /* En modo póster el contexto ya se perdió: tocarlo aquí además
       BORRARÍA el canvas (setSize reasigna el buffer). La imagen fija
       ocupa el puesto del canvas, así que no hay nada que reponer.
       El DPR es el ADAPTATIVO, no el de la pantalla: antes esto
       repintaba con Math.min(devicePixelRatio, 1,5) fijo en cada
       resize, y deshacía cualquier bajada que el adaptable hubiera
       conseguido (una máquina débil que ya estaba en 1,0 volvía a 1,5
       en el primer cambio de tamaño y el arrastre regresaba hasta la
       siguiente ventana de decisión). */
    renderer.setPixelRatio(adaptiveDpr);
    renderer.setSize(width, height);
  }
  syncOrbitPointScale();
  applyCoinScale();
  roomAimDirty = true;   // el retablo se reencuadra contra el titular de La Sala
  applyDoorScale();
  applyDoorTextStyle();
}
window.addEventListener('resize', syncViewportAndObjects);
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', syncViewportAndObjects);
}

/* ────────────────────────────────
   Destinos narrativos de la nube (voces · actas · línea de tiempo)
──────────────────────────────── */
/* La nube de partículas es la MISMA geometría en toda la pieza: cambia de
   forma según el capítulo. Aquí se calculan los destinos de las tres
   secciones que quedan con relato de partículas. Antes había dos destinos
   más —`axes` (mapa de intervenciones) y `quotes` (epílogo)— que dependían
   de las escalas D3 del mapa; ambas secciones se retiraron y con ellas el
   puente `axesState`, así que el cálculo ya no necesita esperar a ningún
   SVG: es puro dato de quotes.js y corre síncrono en el arranque. */
function buildParticleStoryTargets() {
  if (!quotes.length) return;

  const participantGroups = new Map();
  quotes.forEach((q, index) => {
    const participant = q?.participant || tr('Participante anónimo');
    if (!participantGroups.has(participant)) participantGroups.set(participant, []);
    participantGroups.get(participant).push(index);
  });

  participantGroups.forEach((indices) => {
    indices.forEach((index, rank) => {
      pParticipantRank[index] = rank;
      pParticipantCount[index] = indices.length;
    });
  });

  quotes.forEach((q, index) => {
    const idx = index * 3;
    const sentiment = getQuoteAxisSentiment(q);
    const toneLift = q?.label === 'hawkish' ? 0.22 : q?.label === 'dovish' ? -0.22 : 0;
    const participantCount = Math.max(pParticipantCount[index], 1);
    const participantRank = pParticipantRank[index];
    pVoiceFocusPos[idx] = (participantRank - (participantCount - 1) / 2) * 0.18;
    pVoiceFocusPos[idx + 1] = 0.66 + toneLift + (particleRandom(index, 13) - 0.5) * 0.12;
    pVoiceFocusPos[idx + 2] = -1.35 + (particleRandom(index, 14) - 0.5) * 0.28;

    const yearMatch = String(q?.date || '').match(/^(\d{4})/);
    const year = THREE.MathUtils.clamp(Number(yearMatch ? yearMatch[1] : q?.year) || PERIOD_START, PERIOD_START, PERIOD_END);
    const yearT = (year - PERIOD_START) / PERIOD_SPAN;
    pTimelinePos[idx] = -2.65 + yearT * 5.3 + (particleRandom(index, 17) - 0.5) * 0.11;
    pTimelinePos[idx + 1] = 0.66 + sentiment * 1.05 + (particleRandom(index, 18) - 0.5) * 0.12;
    pTimelinePos[idx + 2] = -0.32 + (particleRandom(index, 19) - 0.5) * 0.18;
  });
  particleTargetsReady = true;
}

buildParticleStoryTargets();
/* Debounce: en mobile el resize dispara varias veces (barra de URL) y
   recalcular los destinos en cada evento era innecesario. */
let d3ResizeT;
function onViewportResizeDebounced() {
  clearTimeout(d3ResizeT);
  d3ResizeT = setTimeout(() => {
    buildParticleStoryTargets();
    rebuildCameraChoreography();
  }, 150);
}
window.addEventListener('resize', onViewportResizeDebounced);
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', onViewportResizeDebounced);
}

/* ────────────────────────────────
   Acto IV — El método: encabezado
──────────────────────────────── */
/* El encabezado (kicker, título, bajada, las dos señales y la nota al pie) se
   revela con un solo ScrollTrigger sobre sí mismo. Antes esto vivía en dos
   piezas distintas —una para el hook y otra para el carrusel— y ahora la
   sección es una sola en flujo normal: el reveal va atado a la altura real
   del encabezado, no al progreso total de la sección. Los tres pasos se
   revelan cada uno por su cuenta en initPipeline(). */
/* El método comparte el mismo tramo de scroll que el vuelo de la chispa.
   Primero se lee el titular; luego entra la cita con la marca que recibe la luz.
   Así texto, partícula y evidencia llegan al puente antes de abandonar La Sala. */
/* Los estados posteriores a los ejes reutilizan la misma nube como una
   capa de profundidad. El texto y los gráficos HTML/SVG siguen encima; la
   escena solo cambia de disposición al entrar en cada acto. */
function initParticleStoryScroll() {
  const stageFor = (selector, key) => {
    if (!document.querySelector(selector)) return;
    ScrollTrigger.create({
      trigger: selector,
      start: 'top 82%',
      end: 'bottom 18%',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        const enter = THREE.MathUtils.smoothstep(progress / 0.18, 0, 1);
        const leave = THREE.MathUtils.smoothstep((progress - 0.82) / 0.18, 0, 1);
        setParticleStoryTarget(key, Math.min(enter, 1 - leave));
      },
      onLeave: () => setParticleStoryTarget(key, 0),
      onLeaveBack: () => setParticleStoryTarget(key, 0),
    });
  };

  stageFor('.voice-profile-phase', 'voices');
  /* La curva de la timeline ya tiene destino calculado por cita (pTimelinePos:
     año + sentimiento) pero nunca se disparaba — el «wow» de la nube
     reordenándose en la curva de orientación anual existía a medias. Este
     trigger lo enciende al entrar en el acto. Medido: la mezcla timeline
     pasa de 0 a su pico dentro de la sección (sonda wow-check). */
  stageFor('#stageTimeline', 'timeline');
}

// Global scroll scrubber
const tsProgress = document.getElementById('tsProgress');
const tsBar = document.getElementById('tsBar');
const tsMarker = document.getElementById('tsMarker');
const tsSection = document.getElementById('tsSection');

/* Posiciones reales medidas sobre el documento tras retirar el explorador
   por reunión (2026-12, total ~20.242 px a 800 vh): el indicador de sección
   iba desfasado desde el recorte anterior — results mostraba 0,42 cuando la
   sección empieza en 0,69 del recorrido. */
const sections = [
  { label: 'hero', start: 0 },
  { label: 'door', start: 0.04 },
  ...(DOOR_MODE === 'doorway' ? [{ label: 'sala', start: 0.12 }] : []),
  { label: 'pipeline', start: 0.41 },
  { label: 'results', start: 0.69 },
  { label: 'timeline', start: 0.72 },
  { label: 'voices', start: 0.84 },
  { label: 'closing', start: 0.93 }
];

const progressBar = document.getElementById('progressBar');
const sectionIndicator = document.getElementById('sectionIndicator');
let indicatorTimeout;

/* El alto del documento NO se lee en cada evento de scroll. Leer
   `scrollHeight` con el estilo sucio fuerza un style+layout completo, y con
   Lenis el scroll dispara esto en cada frame: la medición de la línea base
   contaba 3.668 reflujos forzados por pasada. El alto solo cambia cuando
   cambia el viewport o cuando un `pin` de ScrollTrigger reparte espacio, así
   que se cachea y se invalida en esos dos momentos. */
let docScrollSpan = -1;
function invalidateDocScrollSpan() { docScrollSpan = -1; }
window.addEventListener('resize', invalidateDocScrollSpan);
ScrollTrigger.addEventListener('refresh', invalidateDocScrollSpan);

/* La barra de progreso tiene 2 px de alto y una transición de 0,1 s: moverla
   en pasos de 1 % es indistinguible y se escribe 100 veces por recorrido en
   vez de una por frame (cada escritura invalida estilo). */
let lastProgressPct = -1;

function updateScrubber() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  if (docScrollSpan < 0) docScrollSpan = document.documentElement.scrollHeight - getViewportSnapshot().height;
  const p = docScrollSpan > 0 ? scrollTop / docScrollSpan : 0;
  storyProgress = p;

  const pct = Math.round(p * 100);
  if (pct !== lastProgressPct) {
    lastProgressPct = pct;
    /* scaleX y no width: animar el ancho es animar layout (recálculo por
       paso de scroll, animación no compuesta y CLS). Ver el comentario de
       #progressBar en index.html. */
    progressBar.style.transform = 'scaleX(' + (pct / 100) + ')';
    progressBar.setAttribute('aria-valuenow', String(pct));
  }

  /* El resto es el HUD de desarrollo, que está oculto sin `?debug`: escribir
     en elementos que nadie ve ensuciaba el estilo igual. */
  if (!DEBUG_MODE) return;

  // Debug scrubber
  tsProgress.textContent = pct + '%';
  tsBar.style.height = pct + '%';
  tsMarker.style.top = pct + '%';

  // Section indicator
  let sec = 'hero';
  for (let i = sections.length - 1; i >= 0; i--) {
    if (p >= sections[i].start) { sec = sections[i].label; break; }
  }
  tsSection.textContent = sec;
  sectionIndicator.textContent = sec;
  sectionIndicator.style.opacity = '0.6';
  clearTimeout(indicatorTimeout);
  indicatorTimeout = setTimeout(() => { sectionIndicator.style.opacity = '0'; }, 1500);
}
window.addEventListener('scroll', updateScrubber, { passive: true });
updateScrubber();


/* ────────────────────────────────
   Lenis + GSAP ScrollTrigger
──────────────────────────────── */
/* initParticleStoryScroll() sigue siendo SÍNCRONO: son tres ScrollTrigger
   sobre el relato de partículas, cuestan nada y la escena los consulta desde
   el primer frame. */
initParticleStoryScroll();
/* Gancho de diagnóstico solo con ?debug: deja leer el estado de la escena
   (etapa, dispersión, visibilidad de la moneda, scroll) desde herramientas
   externas sin tocar el render. Sirvió para cazar el bug de "la moneda no
   aparece al volver arriba tras cargar a mitad de página". */
if (DEBUG_MODE) {
  window.__diag = {
    get state() {
      return {
        stage: currentStage,
        scatter: Number(scatterProgress.toFixed(3)),
        coinVisible: coin.visible,
        coinChildren: coin.children.length,
        coinFade: Number(coinFade.toFixed(3)),
        crossT: Number(crossT.toFixed(3)),
        exitT: Number(exitT.toFixed(3)),
        y: Math.round(window.scrollY),

      };
    },
  };
  /* Bisectación visual de artefactos de render: permite ocultar objetos
     concretos desde herramientas externas (solo con ?debug). */
  window.__objs = { doorGroup, doorFloor, swarm, orbitGroup, figureGroup: figureSystem ? figureSystem.group : null, scene, camera, coin };
}

const lenis = new Lenis({
  duration: reduceMotion ? 0 : 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: !reduceMotion,
});
lenis.on('scroll', ScrollTrigger.update);
/* Lenis cachea `scrollHeight` y `limit` al construirse. Las secciones de datos
   se montan DESPUÉS (deferred-boot) y el pin de la timeline suma su altura, así
   que el límite viejo se quedaba corto: en headless el scroll programático se
   topaba en un y fijo y los triggers de abajo quedaban congelados a media
   opacidad (el mapa desaparecía a mitad de tramo). Se resincroniza en cada
   refresh de layout y en cada resize del documento. */
const refreshLenisSize = () => {
  if (typeof lenis.resize === 'function') lenis.resize();
  /* Lenis no expone su `limit`; tras resizear, la primera rueda puede seguir
     topada en el límite viejo si el navegador disparó scroll antes del
     refresh. Se fuerza una lectura de la posición real. */
  if (typeof lenis.scroll === 'number') {
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (lenis.scroll > max) lenis.scroll = max;
  }
};
if (typeof ResizeObserver === 'function') {
  let lenisSizeFrame = 0;
  const bodyObserver = new ResizeObserver(() => {
    if (lenisSizeFrame) return;
    lenisSizeFrame = requestAnimationFrame(() => {
      lenisSizeFrame = 0;
      refreshLenisSize();
    });
  });
  bodyObserver.observe(document.documentElement);
}
/* data-pin: marca declarativa de las escenas con pin GSAP. La franja de
   viñeta (20-breakpoints.css) la lee para señalar visualmente que la escena
   está fijada; el pin real lo monta ScrollTrigger en cada sección. */
document.getElementById('stageTimeline')?.setAttribute('data-pin', '');
document.getElementById('stageVoices')?.setAttribute('data-pin', '');
document.getElementById('stageClosing')?.setAttribute('data-pin', '');

gsap.ticker.add((time) => { lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0);
/* Solo con ?debug o en headless: las sondas de rendimiento
   (scripts/perf/early-scroll.mjs) necesitan poder parar Lenis para aislar su
   coste del resto del scroll. Sin esto, la comparación "con y sin scroll
   suave" no se puede hacer desde fuera y la hipótesis no es falsable.
   No se expone en producción: es una asa de diagnóstico, no una API. */
if (DEBUG_MODE || IS_HEADLESS) window.lenis = lenis;

/* CTA de cierre: volver al hero con scroll suave de Lenis
   (el href="#" nativo daba un salto brusco y sin animación) */
document.querySelector('.closing-cta')?.addEventListener('click', (e) => {
  e.preventDefault();
  lenis.scrollTo(0, { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 3) });
});

/* ────────────────────────────────
   Hero — coin + title move together on scroll
──────────────────────────────── */
const heroGroup = gsap.timeline({
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: '55% top',
    scrub: true,
  },
});
/* Secuencia, no superposición (la regla del montaje: un plano sale antes
   de que el siguiente entre). Antes TODO salía a la vez (posición 0): a
   mitad del tramo el titular semitransparente se cruzaba con la moneda
   dispersándose y la puerta emergiendo — tres planos compitiendo en un
   frame. Ahora la palabra cede el paso en el primer tercio del tramo
   (~18vh de scroll) y la escena hace su cruce DESPUÉS, limpia: la
   moneda vuelve a la puerta sin texto encima.
   Las duraciones son fracciones del tramo del trigger (55vh): título
   0→0,32 · scroll-hint 0→0,22 · halo 0,38→1 (acompaña la dispersión). */
heroGroup.to('.hero-title', { opacity: 0, y: -34, ease: 'cinematicSilk', duration: 0.32 }, 0);
heroGroup.to('.scroll-hint', { opacity: 0, ease: 'cinematicSilk', duration: 0.22 }, 0);
/* #haloWrap no se anima con y aquí: su tranform se fija cada frame desde
   animate() para seguir la proyección de la moneda. Un y de GSAP además
   competía con ese transform y podía descuadrar el halo respecto a la moneda. */
heroGroup.to('#haloWrap', { opacity: 0, ease: 'cinematicSilk', duration: 0.62 }, 0.38);

ScrollTrigger.create({
  trigger: '.hero',
  start: 'top top',
  end: 'bottom top',
  scrub: true,
  onUpdate: (self) => {
    scatterProgress = self.progress;
    /* Solo la zona estrictamente del hero resetea la puerta: desde ~25% de
       este trigger la gobierna el fade anticipado de la puerta (ver abajo).
       Antes el reset corría hasta p<0.98 y pisaba ese fade, dejando un
       "pasillo" de ~1/2 viewport SIN nada en pantalla entre actos. */
    if (!HERO_DOOR_LOCKUP && self.progress < 0.25) {
      doorTarget = 0;
      doorFade = 0;
      if (doorGroup) doorGroup.visible = false;
    }
  },
  onLeaveBack: () => {
    if (HERO_DOOR_LOCKUP) {
      doorTarget = 1;
      return;
    }
    doorTarget = 0;
    doorFade = 0;
    if (doorGroup) doorGroup.visible = false;
  }
});

/* ────────────────────────────────
   Stage 2 (Door) ScrollTrigger — control continuo, suave y sin parpadeos
   La puerta desaparece ANTES de llegar al siguiente título para evitar colisiones
──────────────────────────────── */
/* Fade ANTICIPADO de la puerta (solo doorway): empieza a materializarse
   mientras el hero termina de dispersarse — el "corredor" vacío entre actos
   desaparece y la lectura es continua: moneda → polvo → puerta que emerge
   de ese mismo polvo. Termina antes del pin de #stageObjective, donde el
   trigger clásico toma el mando con el mismo valor (1). */
if (DOOR_MODE === 'doorway') {
  ScrollTrigger.create({
    trigger: '#stageObjective',
    start: 'top 70%',
    end: 'top 15%',
    scrub: true,
    onUpdate: (self) => {
      /* Lockup: la puerta YA está en el hero. Si aquí bajamos doorTarget
         al volver, se desvanece en vez de deshacer 1→2 (leafT / lockupMix). */
      if (HERO_DOOR_LOCKUP) { doorTarget = 1; return; }
      doorTarget = THREE.MathUtils.clamp(self.progress, 0, 1);
    },
  });
}

ScrollTrigger.create({
  trigger: '#stageObjective',
  start: 'top top',
  end: 'bottom top',
  scrub: true,
  onUpdate: (self) => {
    const p = self.progress;
    if (DOOR_MODE === 'doorway') {
      /* La Sala (b1): la puerta se mantiene presente hasta el cruce;
         la disolución la gobierna #stageRoom (crossT) y la entrada el
         trigger anticipado — aquí solo se sostiene el 1 (re-fundir la
         entrada causaba un parpadeo al solaparse ambos triggers). */
      doorTarget = 1;
      return;
    }
    if (p <= 0) {
      doorTarget = 0;
    } else if (p < 0.15) {
      // Fade in rápido en los primeros 15%
      doorTarget = p / 0.15;
    } else if (p <= 0.35) {
      // Visible desde 15% hasta 35%
      doorTarget = 1;
    } else if (p < 0.55) {
      // Fade out entre 35% y 55% (desaparece ANTES de llegar al siguiente título)
      doorTarget = Math.max(0, 1 - (p - 0.35) / 0.20);
    } else {
      doorTarget = 0;
    }
  },
  onLeave: () => { if (DOOR_MODE !== 'doorway') doorTarget = 0; },
  onLeaveBack: () => { if (DOOR_MODE !== 'doorway') doorTarget = 0; }
});

/* ────────────────────────────────
   La Sala (b1) — cruce del umbral + beats de texto
   (solo en modo 'doorway'; en 'classic' no se crea nada)
──────────────────────────────── */
if (DOOR_MODE === 'doorway') {
  /* El cruce: dolly + apertura de hojas + disolución del pórtico + velo.
     PRESUPUESTO DE SCROLL (la sección mide 320vh; el sticky fija 220vh):
       −85vh … +100vh  cruce (185vh). Antes eran 80vh: el viaje entero cabía
                       en ~7 muescas de rueda y la disolución del pórtico
                       (crossT 0,86→0,96) ocurría en 72 px, una sola muesca.
                       Es el plano más importante de la pieza y se lo pasaba
                       de largo. Con 185vh todas las fases se estiran ×2,3 sin
                       cambiar la coreografía (crossT sigue siendo 0→1).
       +100 … +115vh   silencio: la estatua encuadrada, sin texto (que la
                       imagen aterrice antes de leer).
       +115 … +220vh   beats de texto (línea de tiempo de más abajo).
       +220 … +320vh   el sticky se suelta; la estatua sigue sola e
                       interactiva hasta la salida (trigger de #stagePipeline). */
  ScrollTrigger.create({
    trigger: '#stageRoom',
    start: 'top 85%',
    end: '+=250%',
    scrub: true,
    onUpdate: (self) => { crossT = self.progress; },
  });

  /* SALIDA DE LA SALA: transición directa hacia El Método, sin volver por
     la puerta. Se dispara con #stagePipeline, no con #stageRoom: así la estatua
     permanece hasta que el siguiente acto ya está entrando. Dura 50vh (antes
     22vh: la cámara retrocedía 6,6 unidades en 198 px y la estatua se
     apagaba de golpe). El título de El Método entra en 'top 45%', o sea en
     el último tercio de esta salida, igual que antes. La estatua no se
     apaga: se hunde en la niebla (ver exitFog en animate). */
  ScrollTrigger.create({
    trigger: '#stagePipeline',
    start: 'top 80%',
    end: 'top 30%',
    scrub: true,
    onUpdate: (self) => { exitT = self.progress; },
    onLeave: () => { exitT = 1; },
    onLeaveBack: () => { exitT = 0; },
  });
  /* Capítulos posteriores a La Sala: la puerta no debe seguir en escena
     (El Método, ejes, etc.). Al volver atrás, doorTarget=1 y crossT
     gobierna de nuevo la disolución. */
  ScrollTrigger.create({
    trigger: '#stagePipeline',
    start: 'top 85%',
    end: 'top 20%',
    scrub: true,
    onUpdate: (self) => {
      if (!HERO_DOOR_LOCKUP) return;
      doorTarget = 1 - THREE.MathUtils.clamp(self.progress, 0, 1);
    },
    onLeave: () => { if (HERO_DOOR_LOCKUP) doorTarget = 0; },
    onEnterBack: () => { if (HERO_DOOR_LOCKUP) doorTarget = 1; },
  });

  /* Al salir de la sala (en cualquier sentido) se limpia la selección y el panel de cita. */
  ScrollTrigger.create({
    trigger: '#stageRoom',
    start: 'top 100%',
    end: 'bottom 0%',
    onLeave: () => {
      clearSelection();
      syncQuotePanel();
    },
    onLeaveBack: () => {
      clearSelection();
      syncQuotePanel();
    },
  });

  /* Beats de texto: entran al revelarse la sala; título, titular y bajada se
     van antes del dwell final, pero el HINT persiste todo el dwell (es la
     única señal de que los puntos son explorables) y sale justo al final
     para no colisionar con la entrada de "El Método". */
  const roomTitle = document.getElementById('roomTitle');
  const roomLead = document.getElementById('roomLead');
  const roomSub = document.getElementById('roomSub');
  /* La leyenda del mapa se adapta al tacto, aunque La Sala use una sola
     línea de instrucción junto a la descripción de cada partícula. */
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
    const axesTrace = document.querySelector('.axes-reading-trace');
    if (axesTrace) axesTrace.textContent = tr('toca un punto → fecha · voz · fragmento');
  }
  const roomContainer = document.getElementById('stageRoomContainer');
  if (roomTitle && roomLead && roomSub) {
    /* La banda de sombra tras el copy (#stageRoomContainer::before) vive en
       la MISMA línea de tiempo que el texto: aparece con el título y se
       apaga con el hint, que es el último en irse. Así, cuando el sticky se
       suelta al final de la sección y el contenedor sube con el scroll, ya
       no hay sombra que arrastrar por encima de la estatua. Un ::before no
       se puede animar directo desde JS: se anima la variable --room-scrim. */
    const scrim = { v: 0 };
    const applyScrim = () => { if (roomContainer) roomContainer.style.setProperty('--room-scrim', scrim.v.toFixed(3)); };
    /* 1vh de scroll en unidades de la línea de tiempo. Debe coincidir con
       el alto del sticky: sección de 385vh − contenedor de 100vh = 285vh. */
    const V = 1 / 285;
    gsap.timeline({
      scrollTrigger: {
        trigger: '#stageRoom',
        /* OJO CON ESTA VENTANA. Antes era `start: 'top 85%', end: '+=160%'`,
           que arranca 765 px ANTES de que el sticky se fije. El bloque de
           texto vive al final del contenedor (justify-content: flex-end), o
           sea que durante esos 765 px está por debajo del borde inferior de
           la ventana: las cuatro entradas se reproducían enteras fuera de
           pantalla y, cuando La Sala por fin se veía, los cuatro textos ya
           estaban puestos y lo único que quedaba por delante era el fundido
           de salida. La sección no tenía entrada, solo decadencia.
           Medido: en scroll = top del stage, la línea de tiempo ya iba por
           0,53 y las cuatro entradas terminan en 0,51.

           `top top` → `bottom bottom` mapea la línea de tiempo EXACTAMENTE
           sobre el tramo en que el sticky está fijo (220vh), que es justo
           cuando el texto se ve. No confundir con el trigger del cruce del
           umbral, que unas líneas más arriba usa `top 85%` a propósito: el
           dolly arranca antes de fijarse y termina en +100vh, y los beats
           de abajo empiezan después de eso. */
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    })
      /* Posiciones y duraciones en vh DE SCROLL (V = 1vh): el sticky mide
         285vh, así que la línea de tiempo 0→1 son 285vh. La coreografía del
         cruce (documentada en su ScrollTrigger) reserva +100…+115vh de
         silencio tras el dolly — «que la imagen aterrice antes de leer» — y
         recién después entran los beats de texto: la sombra abre en 112, el
         título en 118, la entrada en 130 y la bajada en 144; el bloque está
         completo en 158. ANTES la sombra entraba en 72, en pleno vuelo de
         la puerta y ~40vh antes que el texto: se veía una losa negra vacía
         al fondo, «antes de tiempo». Cada entrada dura 14–16vh (≈130 px):
         el primer borrador tenía 0,06 de un sticky de 100vh (54 px, medio
         golpe de rueda — un pop, no un fundido). El bloque se retira en el
         mismo orden en que entró (255→273) y la sombra se apaga con el
         hint (279→285), justo antes de soltar el sticky. Si se vuelve a
         cambiar `+=250%` o el alto de la sección, hay que mover TODOS estos
         offsets a la vez. */
      .fromTo(scrim, { v: 0 }, { v: 1, duration: 16 * V, ease: 'none', onUpdate: applyScrim }, 112 * V)
      .fromTo(roomTitle, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 14 * V, ease: 'none' }, 118 * V)
      .fromTo(roomLead,  { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 14 * V, ease: 'none' }, 130 * V)
      .fromTo(roomSub,   { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 14 * V, ease: 'none' }, 144 * V)
      .to(roomTitle, { opacity: 0, y: -14, duration: 10 * V, ease: 'none' }, 255 * V)
      .to(roomLead,  { opacity: 0, y: -14, duration: 10 * V, ease: 'none' }, 259 * V)
      .to(roomSub,   { opacity: 0, y: -12, duration: 10 * V, ease: 'none' }, 263 * V)
      .to(scrim, { v: 0.5, duration: 10 * V, ease: 'none', onUpdate: applyScrim }, 263 * V)
      .to(scrim, { v: 0, duration: 6 * V, ease: 'none', onUpdate: applyScrim }, 279 * V);
  }
}

/* ────────────────────────────────
   Stage 5 — Las voces
   La entrada conserva una zona de lectura: primero se presenta el marco
   editorial y después aparece el directorio. El rail queda interactivo
   durante el dwell completo del stage.
──────────────────────────────── */
const voicesIntro = document.querySelector('.voices-intro');
const voiceExplorer = document.getElementById('voiceExplorer');
if (voicesIntro && voiceExplorer) {
  gsap.timeline({
    scrollTrigger: {
      trigger: '.voice-profile-phase',
      start: 'top 85%',
      end: 'bottom bottom',
      scrub: true,
    },
  })
    .fromTo(voicesIntro,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.12, ease: 'none' }, 0.04)
    .fromTo(voiceExplorer,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.14, ease: 'none' }, 0.16)
    .to(voicesIntro,
      { opacity: 0, y: -14, duration: 0.08, ease: 'none' }, 0.90);
}

/* Animación del texto de Stage 2 (La Reunión) */
const objTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: '#stageObjective',
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
  }
});
/* Línea de tiempo = los 100vh del sticky. Antes el texto entraba en
   0,05→0,29 y se iba en 0,60→0,85: quedaba compuesto solo 31vh (≈280 px,
   tres muescas de rueda) y se apagaba con la puerta todavía cerrada y
   quieta, 15vh antes de que empiece el cruce. Ahora entra igual de pronto,
   se sostiene 45vh y sale en los últimos 20vh, o sea mientras el cruce ya
   está arrancando (el trigger de crossT parte en −85vh de #stageRoom =
   0,15 de este sticky): el lector ve el copy irse y la puerta abrirse como
   un mismo gesto, no como dos escenas con un hueco en medio. */
objTimeline
  .fromTo('[data-objective]', 
    { opacity: 0, y: 30 }, 
    { opacity: 1, y: 0, duration: 0.22, ease: 'cinematicOut', stagger: 0.05 }, 
    0.06
  )
  .to('[data-objective]', 
    { opacity: 0, y: -25, duration: 0.20, ease: 'cinematicIn' }, 
    0.80
  );

/* ────────────────────────────────
   Puente de La Sala a El Método
──────────────────────────────── */
/* El tramo entre el último texto de La Sala y el titular del Acto IV era un
   vacío de ~2 pantallas: la estatua sola, la cámara retrocediendo, nada que
   nombrara el paso. La línea del puente entra por abajo, se queda al pie del
   viewport mientras la escena se hunde y se apaga antes de que entre el
   titular. Va `position: fixed` (no sticky) porque el sticky se suelta a
   media sección y la línea subía encima del titular; con autoAlpha el
   ScrollTrigger la deja invisible fuera de su tramo. */
(function initBridge() {
  const section = document.getElementById('stageBridge');
  if (!section) return;

  /* Sin movimiento: el puente es un respiro y el método queda legible. */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    section.classList.add('is-static');
    return;
  }

  ScrollTrigger.create({
    trigger: section,
    start: 'top 80%',
    end: 'bottom 30%',
    onUpdate: (self) => {
      bridgeT = self.progress;
      if (self.getVelocity() < -1) bridgeDirection = -1;
      else if (self.getVelocity() > 1) bridgeDirection = 1;
    },
    onLeave: () => { bridgeT = 1; bridgeDirection = 1; },
    onLeaveBack: () => { bridgeT = 0; bridgeDirection = 1; },
  });

  /* Título y marco del acta entran JUNTOS, cuando la estatua ya llegó a su
     sitio (el puente termina con el encabezado hacia el 57 % del viewport).
     Antes se fundían contra la sección del puente: el texto ya estaba opaco
     cuando aparecía en pantalla y la estatua parecía llegar sola. Un solo
     timeline con el mismo progreso garantiza que ambos avancen a la par. */
  const pipeHead = document.querySelector('#stagePipeline .pipe-header');
  const pipeFrame = document.getElementById('demoFrame');
  if (pipeHead && pipeFrame) {
    const entrance = gsap.timeline({
      /* Las letras y el marco aparecen antes: el texto ya se ve cuando entra al
         encuadre y está completo al llegar al 85 % del viewport (antes 100→60 %). */
      scrollTrigger: { trigger: pipeHead, start: 'top 125%', end: 'top 85%', scrub: 0.55 },
    });
    entrance
      .fromTo(pipeHead, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, ease: 'none' }, 0)
      .fromTo(pipeFrame, { autoAlpha: 0, y: 18, scale: 0.985 }, { autoAlpha: 1, y: 0, scale: 1, ease: 'none' }, 0);
  }
})();

(function initMethodComposition() {
  const el = document.getElementById('methodDemo');
  if (!el || typeof ScrollTrigger === 'undefined') return;
  ScrollTrigger.create({
    trigger: el,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => { methodT = self.progress; },
    onLeave: () => { methodT = 1; },
    onLeaveBack: () => { methodT = 0; },
  });
})();

/* ────────────────────────────────
   Acto IV · demostración «de la frase a la señal»
──────────────────────────────── */
/* Cuatro estados sobre un fragmento REAL del corpus —RPM-2015-11-12:7132:1,
   Alberto Naudon Dell'Oro, score_hd_continuo = −0,0019, etiqueta neutral—,
   el único caso limpio del corpus en que las dos señales conviven en una
   misma intervención:

     0  el fragmento tal cual,
     1  se enciende la marca hawkish («las holguras se han estrechado»),
     2  se enciende la marca dovish («no es lo suficientemente grande para
        generar futuras presiones inflacionarias»),
     3  las dos a la vez: el modelo las pondera y devuelve neutral.

   Los estados viven como clases `s0…s3` en el marco (igual que la maqueta de
   referencia): el CSS decide qué se enciende, este código solo mueve el
   estado, el caption y el botón activo. El escenario es `sticky`, sin pin:
   no altera la altura del documento ni entra en la re-medición de los pins
   vecinos. Con prefers-reduced-motion el contenedor pierde el recorrido por
   CSS y aquí se pintan los cuatro estados resueltos. */
(function initMethodDemo() {
  const wrap = document.getElementById('methodDemo');
  if (!wrap) return;
  const stage = wrap.querySelector('.demo-stage');
  const frame = document.getElementById('demoFrame');
  const caption = document.getElementById('demoCaption');
  const steps = [...document.querySelectorAll('#demoSteps button')];

  let captions = [
    tr('El mismo fragmento puede contener señales que empujan la decisión en direcciones distintas.'),
    tr('«Las holguras se han estrechado»: menos capacidad ociosa empuja al lado restrictivo. Una señal hawkish.'),
    tr('El riesgo inflacionario queda contenido: la lectura se inclina al lado expansivo. Una señal dovish.'),
    tr('Las dos señales conviven en una misma intervención. Aquí se compensan: el modelo devuelve neutral, con un score de {score}.', { score: `−0${DEC_SEP}002` }),
  ];

  let current = -1;

  /* Intercambio de idioma en caliente: los captions se recrean con el idioma
     vigente y se repinta el estado actual del demo. */
  onLanguageChange(() => {
    captions = [
      tr('El mismo fragmento puede contener señales que empujan la decisión en direcciones distintas.'),
      tr('«Las holguras se han estrechado»: menos capacidad ociosa empuja al lado restrictivo. Una señal hawkish.'),
      tr('El riesgo inflacionario queda contenido: la lectura se inclina al lado expansivo. Una señal dovish.'),
      tr('Las dos señales conviven en una misma intervención. Aquí se compensan: el modelo devuelve neutral, con un score de {score}.', { score: `−0${DEC_SEP}002` }),
    ];
    caption.textContent = captions[Math.max(0, current)];
  });

  function render(state) {
    if (state === current) return;
    current = state;
    frame.classList.remove('s0', 's1', 's2', 's3');
    frame.classList.add(`s${state}`);
    methodDemoState = state;
    if (wrap) wrap.dataset.state = String(state);
    caption.textContent = captions[state];
    steps.forEach((btn, i) => {
      if (i === state) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
    });
  }

  /* ── Continuidad dentro de cada meseta ──────────────────────────────
     Los cuatro estados son discretos y el render() de arriba hace early-
     return mientras no cambie el estado: cada tramo de ~80vh era una
     pantalla fija sin respuesta al scroll (medición de ritmo: las mesetas
     más largas de la pieza). Esta capa NO cambia el estado: solo da
     respuesta continua — el relleno dorado de los botones de etapa se
     ensancha con el progress y el caption se funde al acercarse al borde
     del tramo (opacity 0 en el cruce disimula el corte de texto). */
  const stepFills = steps.map((btn) => btn.querySelector('.demo-step-fill'));
  function renderContinuo(progress) {
    const seg = Math.min(3.9999, Math.max(0, progress * 4));
    const stateF = Math.floor(seg);
    const frac = seg - stateF;
    /* Fundido solo alrededor de los CUCES: sin fade de entrada en el tramo
       inicial (el caption ya venía visible) ni de salida en el final (no hay
       cruce después de s3). */
    const fadeIn = stateF === 0 ? Infinity : frac / 0.1;
    const fadeOut = stateF < 3 ? (1 - frac) / 0.1 : Infinity;
    caption.style.opacity = Math.min(1, fadeIn, fadeOut).toFixed(3);
    stepFills.forEach((fill, i) => {
      if (!fill) return;
      fill.style.width = `${Math.round(Math.min(1, Math.max(0, seg - i)) * 100)}%`;
    });
  }

  /* Las etapas también se alcanzan con clic/teclado: cada botón lleva el
     scroll al punto medio de su estado. El desplazamiento va por Lenis (el
     mismo que usa el CTA de cierre): un `window.scrollTo({behavior:'smooth'})`
     nativo lo pisa el bucle de Lenis en el frame siguiente y el botón parecía
     no hacer nada. */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  steps.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      /* La posición se mide EN EL CLIC. `wrap.offsetTop` es relativo al
         `offsetParent`, no al documento: con el puente y los pins vecinos
         devolvía ~1.800 px y el botón mandaba la página a media narración
         (botón pulsado, estado intacto = botón muerto). */
      const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
      const range = Math.max(1, wrap.offsetHeight - stage.offsetHeight);
      const top = wrapTop + range * ((i + 0.5) / 4);
      if (reduced.matches) {
        lenis.scrollTo(top, { immediate: true });
      } else {
        lenis.scrollTo(top, { duration: 0.9, easing: (t) => 1 - Math.pow(1 - t, 3) });
      }
    });
  });

  render(0);
  if (reduced.matches) {
    render(3);
    renderContinuo(1);
    return;
  }

  ScrollTrigger.create({
    trigger: wrap,
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate: (self) => {
      const state = Math.min(3, Math.max(0, Math.floor(self.progress * 4)));
      render(state);
      renderContinuo(self.progress);
    },
    onLeaveBack: () => { render(0); renderContinuo(0); },
    onLeave: () => { render(3); renderContinuo(1); },
  });
})();


/* OJO CON EL ORDEN. initTimeline() crea un ScrollTrigger con `pin`, y los
   pins alteran la altura del documento: si se instancian en otro punto de la
   ejecución, las posiciones de arranque del resto se calculan contra un
   documento distinto. Esta llamada va EXACTAMENTE donde vivía el bloque antes
   de extraerlo a js/sections/timeline.js. Moverla arriba dejó la sección sin
   fijar y el gráfico sin dibujar (comprobado con npm run shots).

   Lo que CAMBIA es CUÁNDO corre, no en qué orden: la cola de
   deferred-boot.js es FIFO, así que sigue construyéndose después de las voces,
   los ejes, el lenguaje y las actas, y antes que nada de lo que venga abajo.
   Y como añadir un pin cambia la altura del documento, al vaciarse la cola se
   llama una vez a refreshLayout() (al final de este archivo), que recalcula
   todos los trigger contra el documento ya definitivo. */
deferBoot(async () => {
  /* Sin Promise.all con loadD3: la sección se monta igual (pivote, pin,
     ScrollTriggers) y es ELLA la que pide d3 cuando el lector se acerca a
     `#stageResults`. Ver js/core/d3-loader.js. */
  const { initTimeline } = await import('./sections/timeline.js');
  initTimeline();
});

/* Fase 3 — validación de los resultados. Va DESPUÉS de la línea de tiempo
   en la cola diferida y no crea pins ni ScrollTriggers (se carga por
   IntersectionObserver al acercarse a #stageValidation), así que el orden
   de creación de triggers documentado arriba no se altera. */
deferBoot(async () => {
  const { initValidation } = await import('./sections/validation.js');
  initValidation();
});

/* ────────────────────────────────
   Fragmentos de cierre — hydration desde el corpus
──────────────────────────────── */
/* Las dos tarjetas de #stageClosing son citas REALES del corpus, localizadas
   por `id` (intervencion_id). La hidratación toma texto, etiqueta y autoría
   de quotes.js; el marcado del HTML queda como respaldo sin JS. */
const quoteEls = document.querySelectorAll('[data-quote]');
function renderQuoteCardTexts() {
quoteEls.forEach((el) => {
  const id = el.dataset.quoteId;
  const q = id ? quotes.find((item) => item.id === id) : null;
  if (!q) return;
  const textEl = el.querySelector('.quote-text');
  const authorEl = el.querySelector('.quote-author');
  const tagEl = el.querySelector('.quote-tag');
  /* El comunicado oficial de 2009 ya viene entrecomillado en el corpus. */
  const comunicado = isComunicado(q);
  if (textEl) {
    textEl.setAttribute('lang', 'es');
    textEl.textContent = comunicado ? q.text : wrapQuote(q.text);
  }
  if (authorEl) {
    authorEl.textContent = `\u2014 ${q.participant}, ${quoteDateLabel(q)}${comunicado ? tr(' (comunicado oficial)') : ''}`;
  }
  if (tagEl) tagEl.textContent = (q.label || 'neutral').charAt(0).toUpperCase() + (q.label || 'neutral').slice(1);
  el.setAttribute('aria-label', tr('Abrir cita {label} de {who}, {when}', {
    label: q.label, who: q.participant, when: quoteDateLabel(q),
  }));
});
}
renderQuoteCardTexts();
onLanguageChange(renderQuoteCardTexts);

quoteEls.forEach((el) => {
  gsap.fromTo(el,
    { opacity: 0, y: 24 },
    {
      opacity: 1, y: 0,
      duration: 0.8,
      ease: 'cinematicOut',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' }
    }
  );
  el.addEventListener('click', () => {
    const id = el.dataset.quoteId;
    const name = el.dataset.quoteParticipant;
    const year = parseInt(el.dataset.quoteYear, 10);
    let idx = id ? quotes.findIndex((q) => q.id === id) : -1;
    if (idx < 0 && name) idx = quotes.findIndex((q) => q.participant === name && q.year === year);
    if (idx < 0 && name) idx = quotes.findIndex((q) => q.participant === name);
    if (idx >= 0) {
      focusReturn.card = el;
      pinQuote(idx);
      const r = el.getBoundingClientRect();
      openQuote(idx, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
    }
  });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      el.click();
    }
  });
});

/* ────────────────────────────────
   Stage 7 — Closing
──────────────────────────────── */
/* Reveal del cierre, versión sobria. La primera versión animaba CARACTERES
   con rotationX (letras que giran en 3D): gesto de plantilla que en un archivo
   se siente barato. Ahora el texto asienta por PALABRAS — fade + 12 px de
   subida, sin rotación — como tinta que se posa; y el CTA entra como pieza
   entera (un botón cuyas letras llegan por separado no es premium, es ruido).

   Accesibilidad a mano: SplitText (aria:'auto') resume el texto en un
   aria-label sobre el propio elemento; en un <p> ese atributo está prohibido
   (Lighthouse: aria-prohibited-attr) y los lectores de pantalla lo ignoran.
   Los fragmentos animados quedan aria-hidden y una copia íntegra, solo para
   tecnología asistiva, conserva la lectura corrida.

   El montaje vive en funciones porque el intercambio de idioma en caliente
   las necesita: revierte los splits (sin esto, el texto traducido quedaría
   con los spans de palabra y la copia sr-only duplicada), cambia el HTML y
   vuelve a partir. Los tweens de enlaces/botones se crean una sola vez. */
const closingWordSplits = [];
let closingLinksBound = false;

function buildClosingSplits() {
  document.querySelectorAll('[data-closing]').forEach((el) => {
    if (el.matches('a, button')) {
      if (closingLinksBound) return;
      gsap.fromTo(el,
        { opacity: 0, y: 16 },
        {
          opacity: 1, y: 0,
          duration: 0.9,
          ease: 'cinematicOut',
          scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none reverse' }
        }
      );
      return;
    }
    const plainText = el.textContent.replace(/\s+/g, ' ').trim();
    const split = new SplitText(el, { type: 'words', wordsClass: 'word-reveal', aria: 'none' });
    split.words.forEach((w) => w.setAttribute('aria-hidden', 'true'));
    const srOnly = document.createElement('span');
    srOnly.className = 'sr-only';
    srOnly.textContent = plainText;
    el.appendChild(srOnly);
    const tween = gsap.fromTo(split.words,
      { opacity: 0, y: 12 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        stagger: 0.028,
        ease: 'cinematicOut',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' }
      }
    );
    closingWordSplits.push({ split, tween, srOnly });
  });
  closingLinksBound = true;
}

function revertClosingSplits() {
  while (closingWordSplits.length) {
    const { split, tween, srOnly } = closingWordSplits.pop();
    if (tween) {
      tween.scrollTrigger?.kill();
      tween.kill();
    }
    srOnly?.remove();
    split.revert();
  }
}

buildClosingSplits();


/* ══════════════════════════════════════════════════════════════════════════
   TÉCNICAS PREMIUM — Background Color Transitions + Parallax + Velocity
══════════════════════════════════════════════════════════════════════════ */

/* 1. BACKGROUND COLOR TRANSITIONS — El fondo cambia suavemente entre secciones */
const bgSections = [
  { trigger: '#stageObjective', color: '#0c1020' },
  { trigger: '#stageRoom', color: '#0b0f1c' },
  { trigger: '#stagePipeline', color: '#0c1020' },
  { trigger: '#stageResults', color: '#0b0f1c' },
  { trigger: '#stageVoices', color: '#0b101c' },
  { trigger: '#stageClosing', color: '#0a0e1a' },
];

bgSections.forEach(({ trigger, color }) => {
  ScrollTrigger.create({
    /* El id permite a scripts/perf/early-scroll.mjs apagar SOLO este grupo y
       medir cuánto cuesta, sin tocar el resto del recorrido. */
    id: `bg${trigger}`,
    trigger,
    start: 'top center',
    end: 'bottom center',
    onToggle: (self) => {
      if (self.isActive) {
        gsap.to('html', { backgroundColor: color, duration: 1.2, ease: 'power2.inOut' });
        gsap.to('body', { backgroundColor: color, duration: 1.2, ease: 'power2.inOut' });
      }
    }
  });
});

/* 1b. LUZ AMBIENTAL — jerarquía narrativa
   El halo fuerte pertenece al hero y al umbral. Una luz fija durante todo
   el documento hacía que los gráficos, las actas y las citas parecieran
   vivir en el mismo plano. Se conserva un resplandor muy tenue en los
   momentos editoriales y se limpia el fondo cuando el dato debe ser el
   protagonista. */
/* La capa del halo, NO documentElement. Animar `--ambient-alpha` sobre la
   raíz invalidaba el estilo del documento entero en cada frame del scroll:
   medido con scripts/perf/early-scroll.mjs, era el 80 % del coste de
   ScrollTrigger en las primeras secciones (recálculo de estilo de 9,0 a
   1,5 ms/s al apagarlo). Ahora se anima la OPACIDAD de un elemento propio,
   que el compositor resuelve sin tocar a nadie más.
   Reserva: si el div no existiera (HTML viejo en caché), se vuelve a la raíz
   y a la variable — peor rendimiento, pero nunca una página sin luz. */
const ambientGlow = document.getElementById('ambientGlow');
const ambientLayer = ambientGlow || document.documentElement;
const ambientStates = [
  { trigger: '#hero',          alpha: 0.16 },
  { trigger: '#stageObjective', alpha: 0.14 },
  { trigger: '#stageRoom',     alpha: 0.07 },
  { trigger: '#stagePipeline', alpha: 0.018 },
  { trigger: '#stageResults',  alpha: 0.035 },
  { trigger: '#stageVoices',   alpha: 0.035 },
  { trigger: '#stageClosing',  alpha: 0.08 },
];

function setAmbientAlpha(alpha, immediate = false) {
  if (immediate) {
    if (ambientGlow) ambientGlow.style.opacity = String(alpha);
    else ambientLayer.style.setProperty('--ambient-alpha', String(alpha));
    return;
  }
  /* `will-change` solo mientras dura la transición (ver el comentario en
     css/00-tokens-base.css): una capa promovida a perpetuidad sobre un
     elemento del tamaño del viewport cuesta memoria de GPU toda la sesión, y
     la medición no encontró ninguna ganancia que lo justifique.
     `onComplete` no basta por sí solo: si llega otra sección antes de que
     termine, GSAP mata este tween y `onComplete` no corre — por eso también
     se limpia en `onInterrupt`. Sin eso, la clase se quedaría pegada. */
  const doneFading = () => ambientGlow && ambientGlow.classList.remove('is-fading');
  if (ambientGlow) ambientGlow.classList.add('is-fading');
  gsap.to(ambientLayer, {
    /* `opacity` sobre la capa propia; la variable solo en el camino de
       reserva. La duración y la curva son las mismas: el cambio es de
       mecanismo, no de dirección de arte. */
    ...(ambientGlow ? { opacity: alpha } : { '--ambient-alpha': alpha }),
    duration: 1.25,
    ease: 'power2.inOut',
    overwrite: 'auto',
    onComplete: doneFading,
    onInterrupt: doneFading,
  });
}

/* Estado inicial: el primer frame debe conservar la luz del hero incluso
   antes de que ScrollTrigger termine de medir todos los pin-spacers. */
setAmbientAlpha(0.16, true);
ambientStates.forEach(({ trigger, alpha }) => {
  ScrollTrigger.create({
    id: `ambient${trigger}`,
    trigger,
    start: 'top center',
    end: 'bottom center',
    onEnter: () => setAmbientAlpha(alpha),
    onEnterBack: () => setAmbientAlpha(alpha),
  });
});

/* 2. PARALLAX DEPTH — ELIMINADO: duplicaba las propiedades y/opacity que
   heroGroup ya anima sobre #haloWrap (dos tweens scrubbed peleándose por
   los mismos valores = doble entrada visible). El heroGroup original es
   el único driver ahora. */

/* 3. STAGGERED SECTION REVEAL — ELIMINADO: montaba un segundo fade sobre
   secciones cuyos hijos ya tienen reveals propios (doble entrada = "los
   elementos tardan en aparecer"). Peor aún: el y:40 en .stage-pipeline
   ponía un transform en el ancestro del elemento pineado, lo que rompe
   position:fixed del pin (pin inestable). Cada elemento ya revela solo. */

/* 5. SMOOTH COUNTER SCALE — ELIMINADO: era un segundo fromTo sobre los
   mismos [data-counter] que ya tienen fade+rise + contador numérico.
   Dos entradas sobre un mismo elemento = parpadeo/tiempo doble. */


/* 7. TIMELINE PATH DRAWING — ELIMINADO: código muerto. timelinePath es
   undefined al evaluarse (el timeline se construye lazy) y el dibujo real
   ya lo hace el onUpdate del pin de #stageTimeline. */

/* ────────────────────────────────
   Refresh de ScrollTrigger tras carga completa
   (fuentes web + GLBs + pin-spacers pueden cambiar la altura
   real del documento después de que los triggers ya se
   calcularon en píxeles — sin este refresh, start/end quedan
   desincronizados del layout final, causando activaciones
   prematuras o tardías como la superposición en el hero).
──────────────────────────────── */
/* Un solo refresh no basta cuando hay pins: la primera pasada inserta el
   pin-spacer del `.timeline-pin-wrapper` (que suma su altura al documento)
   DESPUÉS de que los triggers que vienen detrás ya midieron su posición. Esa
   segunda pasada, ya con los spacers puestos, es la que deja los start/end
   correctos (comprobado: un capítulo arrancaba 1.080 px antes de su top real y
   su SVG se desvanecía a media sección). */
let secondRefreshTimer = 0;
const refreshST = () => {
  /* `sort()` ANTES de refrescar: ScrollTrigger ordena sus triggers por
     `start` para calcularse en una pasada, pero el array conserva el orden de
     creación. Con las secciones reordenadas en el DOM (docs/NARRATIVA.md), el
     pin de la timeline se crea DESPUÉS de los triggers de las secciones que
     ahora quedan más abajo, así que al refrescar se medían antes de que el
     pin-spacer sumara su altura: sus start/end quedaban 1.080 px cortos y la
     curva se desvanecía a media sección. Con sort() la pasada mide en orden. */
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  clearTimeout(secondRefreshTimer);
  secondRefreshTimer = setTimeout(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, 120);
};
const refreshLayout = () => {
  refreshLenisSize();
  syncViewportAndObjects();
  rebuildCameraChoreography();
  refreshST();
};

/* Tres avisos (fuentes listas, `load` y el último GLB) disparaban hasta TRES
   `ScrollTrigger.refresh()` completos, cada uno recorriendo los ~40 triggers
   y forzando layout. Además las secciones de datos ahora se construyen
   después, y cada una añade triggers y cambia la altura del documento.
   Se coalescean: un solo refresh, cuando ya no llega ningún aviso más.
   150 ms es lo que tarda en silenciarse la ráfaga del arranque; pasado ese
   plazo se ejecuta igual, así que un aviso aislado no se queda sin refresco. */
let refreshLayoutTimer = 0;
const REFRESH_DEBOUNCE_MS = 150;
function scheduleRefreshLayout() {
  clearTimeout(refreshLayoutTimer);
  refreshLayoutTimer = setTimeout(refreshLayout, REFRESH_DEBOUNCE_MS);
}

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(scheduleRefreshLayout);
}
window.addEventListener('load', scheduleRefreshLayout);
manager.onLoad = (() => {
  const original = manager.onLoad;
  return () => {
    original();
    scheduleRefreshLayout();
  };
})();
/* Lo último que hace el arranque diferido: con las tres secciones ya en el
   DOM —y con el pin de la línea de tiempo sumando su altura— las posiciones
   de todos los triggers se recalculan UNA vez, contra el documento final. */
onDeferredBootDone(scheduleRefreshLayout);

/* ── Intercambio de idioma en caliente ───────────────────────────────────
   El toggle ya no recarga: la escena WebGL queda intacta y solo se repinta
   el texto. El orden importa: primero se revierten los SplitText del cierre
   (si no, la foto en español guardaría los spans de palabra), se ancla el
   scroll por sección, se aplica/restaura el HTML estático, se reconstruyen
   los splits y corren los refreshers de las secciones (timeline, validación,
   voces, tarjetas, demo…), y al final el layout se refresca entero y el
   scroll se restaura en la misma sección. Dentro de un pin la restauración
   es por desplazamiento absoluto: misma escena, no el mismo píxel del tramo.
────────────────────────────────────────────────────────────────────────── */
function captureScrollAnchor() {
  /** @type {{ el: Element, offset: number } | null} */
  let best = null;
  document.querySelectorAll('section[id], [id^="stage"]').forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= 1 && rect.bottom > 1 && (!best || rect.top > best.top)) {
      best = { el, offset: -rect.top };
    }
  });
  return best || { el: null, y: window.scrollY };
}

/**
 * @param {{ el: Element | null, y?: number, offset?: number }} anchor
 * @returns {void}
 */
function restoreScrollAnchor(anchor) {
  if (anchor.el) {
    const top = anchor.el.getBoundingClientRect().top + window.scrollY;
    lenis.scrollTo(top + (anchor.offset || 0), { immediate: true });
  } else {
    lenis.scrollTo(anchor.y || 0, { immediate: true });
  }
}

async function switchLanguageHot() {
  if (languageSwitching) return;
  if (!pageReady) {
    queuedLanguageToggle = !queuedLanguageToggle;
    return;
  }
  languageSwitching = true;
  setLangToggleBusy(true);
  try {
    const next = isEN ? 'es' : 'en';
    /* Ojo con el orden: awaitLangDict solo baja el payload cuando el idioma
       vigente ya es inglés, así que setLang va primero. La primera vez hacia
       el inglés el diccionario baja ahora (~12 KB gzip); después ya está en
       memoria y el intercambio es instantáneo. */
    setLang(next);
    if (next === 'en') await awaitLangDict();
    revertClosingSplits();
    const anchor = captureScrollAnchor();
    if (quotePanelEl.classList.contains('visible')) closeQuotePanel();
    try {
      localStorage.setItem('rpm-lang', next);
    } catch { /* sin almacenamiento: la elección dura lo que dure la sesión */ }
    updateLangToggle();
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState(null, '', url.href);
    if (next === 'en') {
      snapshotStatic();
      applyStaticTranslations();
    } else {
      restoreStatic();
    }
    buildClosingSplits();
    runLanguageRefreshers();
    refreshLayout();
    restoreScrollAnchor(anchor);
  } finally {
    languageSwitching = false;
    setLangToggleBusy(false);
  }
}

/* Sonda de diagnóstico (solo con ?probe=1 en la URL): muestra en pantalla la
   posición de la tarjeta respecto al escenario fijado, cuadro a cuadro. El
   desfase `offset` debería ser constante; si oscila, la tarjeta se desplaza
   respecto al escenario mientras se mueve. Sin el parámetro no hace nada. */
(function initProbe() {
  if (!new URLSearchParams(location.search).has('probe')) return;
  const box = document.createElement('pre');
  box.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99999;background:rgba(0,0,0,.85);color:#7CFC7C;font:12px/1.35 monospace;padding:8px;margin:0;pointer-events:none;border-radius:6px;max-width:92vw;white-space:pre-wrap';
  document.body.appendChild(box);
  window.__probe = [];
  const tick = () => {
    const fr = document.querySelector('#methodDemo .demo-frame');
    const st = document.querySelector('#methodDemo .demo-stage');
    if (fr && st) {
      const f = fr.getBoundingClientRect();
      const s = st.getBoundingClientRect();
      const row = {
        scrollY: Math.round(window.scrollY),
        stageTop: Math.round(s.top * 10) / 10,
        frameTop: Math.round(f.top * 10) / 10,
        offset: Math.round((f.top - s.top) * 10) / 10,
      };
      window.__probe.push(row);
      if (window.__probe.length > 3000) window.__probe.shift();
      box.textContent = `scrollY ${row.scrollY}\nstageTop ${row.stageTop}\nframeTop ${row.frameTop}\noffset ${row.offset}  (debe ser constante)`;
    }
    requestAnimationFrame(tick);
  };
  tick();
})();


/* ────────────────────────────────────────────────────────────────────────
   Capa de acabado "wow" — grain, viñeta, cursor de estudio y firma en
   consola. Todo es overlay o reacción al puntero: nada toca el layout ni
   el relato. Las reglas visuales viven en css/30-polish-wow.css.

   Decisiones:
   - El cursor solo existe con puntero fino y sin reduced-motion; en touch
     o con movimiento reducido ni se crea el DOM.
   - Hubo un cursor decorativo (aro dorado + pastilla IR/EXPLORAR) y se
     retiró tras tres rondas de problemas en la máquina del lector: un
     adorno del puntero no puede costar orientación. La señal de
     "aquí se puede arrastrar/leer" volvió al nativo (grab / pointer),
     que nunca falla. Quedan grain, viñeta, anclas Lenis, tilt y
     magnéticos.
──────────────────────────────────────────────────────────────────────── */
(function initPolishLayer() {
  /* Firma en consola: el primer sitio que un dev inspecciona es este. */
  try {
    const gold = 'color:#ffd76a;background:#0a0e1a;padding:2px 8px;border-radius:3px;';
    const dim = 'color:#8a93a6;background:#0a0e1a;padding:2px 0;';
    console.log('%cRPM · La sala donde ocurre la política monetaria', gold + 'font-weight:bold;font-size:13px;');
    console.log('%cThree.js + scroll cuadro a cuadro. Once años de actas del Consejo del Banco Central de Chile, 2005–2015.', dim);
    console.log('%cSi estás leyendo esto, eres de los nuestros: view-source bienvenido.', dim);
  } catch { /* consola no disponible: no pasa nada */ }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Título dinámico: al cambiar de pestaña el documento saluda desde la
     barra de pestañas ("Vuelve a la sala…"). Un detalle mínimo que delata
     el cuidado; se restaura al volver. */
  const docTitle = document.title;
  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? tr('Vuelve a la sala · RPM 2005–2015') : docTitle;
  });

  /* Grain + viñeta: overlays fijos, sin eventos. El grain se congela con
     reduced-motion (la regla CSS apaga su animación) pero se conserva como
     textura estática. */
  const grain = document.createElement('div');
  grain.className = 'wow-grain';
  grain.setAttribute('aria-hidden', 'true');
  const vignette = document.createElement('div');
  vignette.className = 'wow-vignette';
  vignette.setAttribute('aria-hidden', 'true');
  document.body.appendChild(vignette);
  document.body.appendChild(grain);

  /* Anclas por Lenis: los enlaces a secciones (#hero del CTA de cierre,
     etc.) viajan con la inercia del sitio en vez del salto nativo seco.
     El skip-link queda fuera: es una herramienta de accesibilidad y debe
     mover el foco YA, sin paseo. Con reduced-motion el viaje es instantáneo
     (duration 0), que es lo que Lenis hace con la rueda en ese modo. */
  document.addEventListener('click', (e) => {
    const a = e.target?.closest?.('a[href^="#"]:not(.skip-link)');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.length < 2) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, {
      duration: reduceMotion ? 0 : 1.7,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    /* Accesibilidad: el foco sigue al destino para que Tab continúe desde
       allí (sin él, el lector de pantalla se queda en el enlace origen). */
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  /* Botones magnéticos: los CTA atraen apenas el puntero al acercarse
     (tirón máximo 9 px, retorno con muelle). Son pocos y estáticos en el
     HTML, así que se resuelven una vez; el cálculo es un hypot por botón
     por evento de puntero — nada en el rAF ni lecturas en caliente. */
  const magnets = [...document.querySelectorAll(
    '.closing-cta, .voice-detail-actions button, .voice-detail-actions a'
  )];
  const MAGNET_MAX = 9;
  const magnetize = (mx, my) => {
    for (let i = 0; i < magnets.length; i++) {
      const el = magnets[i];
      const r = el.getBoundingClientRect();
      if (r.width === 0) { if (el.style.transform) el.style.transform = ''; continue; }
      const dx = mx - (r.left + r.width / 2);
      const dy = my - (r.top + r.height / 2);
      const rad = Math.max(r.width, r.height) * 0.75 + 46;
      const d = Math.hypot(dx, dy);
      if (d < rad) {
        const pull = (1 - d / rad) * 0.32;
        const px = THREE.MathUtils.clamp(dx * pull, -MAGNET_MAX, MAGNET_MAX);
        const py = THREE.MathUtils.clamp(dy * pull, -MAGNET_MAX, MAGNET_MAX);
        el.style.transition = 'transform .18s ease-out';
        el.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
      } else if (el.style.transform) {
        /* muelle: un overshoot suave al soltar */
        el.style.transition = 'transform .55s cubic-bezier(0.22, 1.4, 0.36, 1)';
        el.style.transform = '';
      }
    }
  };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    magnetize(e.clientX, e.clientY);
  }, { passive: true });
  /* Tilt 3D de las tarjetas de cita del cierre: giran apenas siguiendo el
     puntero (máx ~5°) conservando el lift del hover. El inline pisa el
     transform del :hover, así que el lift va incluido; al salir, el retorno
     con muelle devuelve el control al CSS. Son estáticas en el HTML. */
  const TILT_EASE = 'border-color .35s cubic-bezier(0.16,1,0.3,1), box-shadow .35s cubic-bezier(0.16,1,0.3,1)';
  document.querySelectorAll('.quote-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transition = `transform .12s ease-out, ${TILT_EASE}`;
      card.style.transform =
        `perspective(800px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transition = `transform .6s cubic-bezier(0.22, 1.2, 0.36, 1), ${TILT_EASE}`;
      card.style.transform = '';
    });
  });

})();

/* ────────────────────────────────────────────────────────────────────────
   Count-up de las métricas de evaluación (Acto IV). Los números llegan
   como texto final en el HTML (sin JS o con reduced-motion se leen
   igual); con JS y movimiento completo cuentan desde 0 al entrar en
   viewport, escalonados 120 ms, con easeOutQuart — el dígito se "asienta"
   en vez de frenar de golpe. Formato es-CL: coma decimal y espacio duro
   antes del %. Se dispara una sola vez.
──────────────────────────────────────────────────────────────────────── */
(function initCountUp() {
  const els = [...document.querySelectorAll('#methodEvaluation strong[data-count]')];
  if (!els.length || reduceMotion || !('IntersectionObserver' in window)) return;
  const fmt = (v, decimals, suffix) =>
    v.toFixed(decimals).replace('.', DEC_SEP) + suffix.replace(/&nbsp;/g, ' ');
  /* Intercambio de idioma en caliente: el número final se reescribe con el
     separador decimal vigente. Si la animación aún no corrió, correrá igual
     y terminará en el mismo texto (fmt lee DEC_SEP en vivo). */
  onLanguageChange(() => {
    els.forEach((el) => {
      el.textContent = fmt(
        parseFloat(el.dataset.count),
        parseInt(el.dataset.decimals || '0', 10),
        el.dataset.suffix || '',
      );
    });
  });

  const run = (el, delay) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const D = 1500;
    const t0 = performance.now() + delay;
    const tick = (now) => {
      const t = Math.min(Math.max((now - t0) / D, 0), 1);
      const e = 1 - Math.pow(1 - t, 4);
      el.textContent = fmt(target * e, decimals, suffix);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  /* La observación se arma recién cuando termina el boot diferido: antes de
     eso las secciones no tienen su altura final y el grid podría quedar
     "en viewport" con el documento comprimido — el conteo correría detrás
     de la cortina y el lector nunca lo vería. */
  onDeferredBootDone(() => {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((en) => en.isIntersecting)) return;
      io.disconnect();
      els.forEach((el, i) => run(el, i * 120));
    }, { threshold: 0.4 });
    io.observe(els[0].closest('.method-eval-grid') || els[0]);
  });
})();

/* ── Barra de herramientas: GitHub (preparado) + Compartir ───────────────
   Vive junto al toggle de idioma, con el mismo lenguaje visual. Compartir
   usa la hoja nativa (navigator.share) cuando existe y si no copia la URL
   del idioma vigente al portapapeles — sin terceros ni píxeles de redes.
   El botón de GitHub queda PREPARADO pero inerte: todavía no hay URL
   pública que mostrar, así que nace desactivado (aria-disabled, sin
   navegación). Activarlo más adelante es fijar GITHUB_URL y nada más;
   el texto «próximamente» del aria-label se ajusta en ese mismo cambio. */
function initShareTools() {
  const toggle = document.getElementById('langToggle');
  if (!toggle || document.getElementById('shareTools')) return;
  const bar = document.createElement('div');
  bar.id = 'shareTools';
  bar.className = 'share-tools';

  const github = document.createElement('a');
  github.className = 'tool-btn' + (GITHUB_URL ? '' : ' is-disabled');
  github.href = GITHUB_URL || '#';
  github.textContent = 'GitHub';
  if (!GITHUB_URL) {
    github.setAttribute('aria-disabled', 'true');
    github.addEventListener('click', (event) => event.preventDefault());
  }

  const share = document.createElement('button');
  share.type = 'button';
  share.className = 'tool-btn';
  share.innerHTML = SHARE_ICON + '<span class="tool-label"></span>';
  const shareLabel = share.querySelector('.tool-label');

  let copied = false;
  let copiedTimer = 0;
  const paintShare = () => {
    share.setAttribute('aria-label', tr('Compartir esta página'));
    if (shareLabel) shareLabel.textContent = copied ? tr('Enlace copiado') : tr('Compartir');
  };
  const setShareIcon = (/** @type {string} */ icon) => {
    const svg = share.querySelector('svg');
    if (svg) svg.outerHTML = icon;
  };
  const markCopied = () => {
    copied = true;
    share.classList.add('is-copied');
    setShareIcon(CHECK_ICON);
    paintShare();
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => {
      copied = false;
      share.classList.remove('is-copied');
      setShareIcon(SHARE_ICON);
      paintShare();
    }, 1800);
  };

  share.addEventListener('click', async () => {
    const url = new URL(location.href);
    url.searchParams.set('lang', isEN ? 'en' : 'es');
    const target = url.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url: target });
      } catch { /* el usuario canceló la hoja nativa */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(target);
      markCopied();
    } catch {
      /* Portapapeles no disponible (p. ej. contexto no seguro): respaldo
         clásico con selección de un textarea efímero. */
      const ta = document.createElement('textarea');
      ta.value = target;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        if (document.execCommand('copy')) markCopied();
      } catch { /* sin portapapeles: no hay nada más que hacer */ }
      ta.remove();
    }
  });

  const paintGithub = () => {
    const label = tr('Código en GitHub (próximamente)');
    github.setAttribute('aria-label', label);
    github.title = label;
  };

  bar.append(github, share, toggle);
  document.body.appendChild(bar);
  paintShare();
  paintGithub();
  onLanguageChange(() => { paintShare(); paintGithub(); });
}

/* El módulo terminó de construirse: la página acepta el intercambio en
   caliente (un clic en el toggle durante el arranque se aplica una vez). */
pageReady = true;
window.__rpmReady = true;
if (queuedLanguageToggle) {
  queuedLanguageToggle = false;
  void switchLanguageHot();
}
