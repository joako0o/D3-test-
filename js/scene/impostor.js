/* js/scene/impostor.js — motor impostor 2.5D (nivel intermedio, ADR 0020)
 *
 * QUÉ ES
 *   El escenario portada→sala (moneda, puerta BCCH, pedestal con la estatua
 *   y el enjambre de partículas) compuesto con sprites WebP pre-renderizados
 *   (assets/impostor, ver scripts/build-impostors.mjs) y transforms 2D. Sin
 *   WebGL: cada frame es muestrear imágenes y mezclar capas, trabajo que
 *   hasta un CPU sin GPU sostiene a 60 fps (medido en el lab, ADR 0019).
 *
 * CUÁNDO ENTRA (lo decide main.js, no este archivo)
 *   Esto es el payload diferido js/impostor.min.js. main.js lo inyecta como
 *   <script> solo si (a) no hay WebGL, o (b) el adaptativo colapsa al modo
 *   póster: ahí el impostor se intenta antes de quedarse con la imagen fija,
 *   y si sus sprites críticos no cargan, este módulo se retira sin dejar
 *   rastro y el póster PNG queda tal cual. ?impostor=1 lo fuerza en revisión.
 *
 * MAPEO DE SCROLL (paridad con la coreografía WebGL)
 *   - crossT: el mismo tramo que el ScrollTrigger de main.js sobre
 *     #stageRoom ('top 85%' → '+=250%'), calculado desde scrollY crudo.
 *   - Hojas: 78° · smoothstep(crossT, 0.04, 0.42), como bcchPivotL/R,
 *     aproximado por crossfade entre posiciones cada 6°.
 *   - Dolly: la cámara real avanza; aquí el portal escala (1→2.15) y el
 *     pedestal crece menos (parallax falso). La moneda gira por frames a
 *     0.45 rad/s, como su rotación continua en la pieza.
 *   - Salida: el escenario se funde con el tramo de exitT sobre
 *     #stagePipeline, para no dejar una estatua pegada detrás de los actos
 *     siguientes (que en WebGL tienen escenas propias; en este nivel se
 *     apagan y se ve el fondo del DOM).
 */
const W = /** @type {any} */ (window);
const BASE = 'assets/impostor/';
const COIN_FRAMES = 24;
const COIN_RAD_S = 0.45;
const LEAF_ANGLES = [];
for (let i = 0; i < 14; i++) LEAF_ANGLES.push(i * 6); // 0..78 cada 6°
/* Anillos de partículas: rf = fracción del radio orbital mayor; dur =
   segundos por vuelta (sentido único, como el enjambre real). */
const RINGS = [
  { rf: 0.18, dur: 150 },
  { rf: 0.34, dur: 118 },
  { rf: 0.52, dur: 92 },
  { rf: 0.7, dur: 70 },
  { rf: 0.86, dur: 54 },
  { rf: 1, dur: 42 },
];
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let refs = null;
let engagePromise = null;
let offsets = null;
let shownCross = 0;
let lastAngle = -1;
let lastExit = -1;
let coinIdx = -1;
let lastNow = 0;

function clamp01(x) {
  return Math.min(1, Math.max(0, x));
}
function smoothstep(x, a, b) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

/* CSS del escenario (prefijo imp-): mismo lenguaje visual que el lab
   (lab/impostor.html). z-index 2 = la capa del canvas/póster: los
   textos del DOM siguen scrolleando por encima, como en WebGL. */
const STAGE_CSS = `
#impostorStage {
  position: fixed; inset: 0; overflow: hidden; z-index: 2; pointer-events: none;
  background: radial-gradient(120% 90% at 50% 38%, #16203c 0%, #0c1226 45%, #070a14 100%);
  will-change: opacity;
}
#impostorStage .imp-layer { position: absolute; inset: 0; display: grid; place-items: center; }
#impostorStage .imp-layer img { display: block; }
#impostorStage .imp-pedestal img { height: 66vmin; margin-top: 16vmin; }
#impostorStage .imp-room { position: absolute; inset: 0; opacity: 0; will-change: opacity; }
#impostorStage .imp-rings { position: absolute; inset: 0; transform-origin: 50% 44%; will-change: transform; }
#impostorStage .imp-ring { position: absolute; left: 50%; top: 44%; transform: translate(-50%, -50%); }
#impostorStage .imp-spin {
  width: 100%; height: 100%;
  animation-name: impostor-spin; animation-timing-function: linear;
  animation-iteration-count: infinite; will-change: transform;
}
#impostorStage .imp-spin img { display: block; width: 100%; height: 100%; }
@keyframes impostor-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { #impostorStage .imp-spin { animation: none; } }
#impostorStage .imp-portal { position: absolute; inset: 0; }
#impostorStage .imp-portal-box {
  /* Centrado por translate y no por grid: con la caja más ancha que el
     viewport (portrait), el centrado de grid desborda hacia un lado. */
  position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
  width: min(94vw, 92vh); aspect-ratio: 1200 / 1050;
  will-change: transform;
}
#impostorStage .imp-portal-box img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
#impostorStage .imp-coin {
  position: absolute; inset: 0; display: grid; place-items: center;
  will-change: transform, opacity;
}
#impostorStage .imp-coin img {
  position: absolute; width: 38vmin; height: 38vmin;
  opacity: 0; visibility: hidden;
}
#impostorStage .imp-coin img.imp-on { opacity: 1; visibility: visible; }
/* Portrait (móvil): manda la altura — la puerta llena el alto y las
   columnas se recortan a los lados, como encuadra la cámara real. */
@media (orientation: portrait) {
  #impostorStage .imp-portal-box { width: min(150vw, 88vh); }
  #impostorStage .imp-pedestal img { height: 105vmin; }
}
#impostorStage .imp-vignette {
  position: absolute; inset: 0;
  background: radial-gradient(90% 75% at 50% 45%, transparent 55%, rgba(3, 5, 10, 0.55) 100%);
}
`;

function el(tag, cls) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  return n;
}
function spriteImg(src) {
  const img = el('img');
  img.src = src;
  img.alt = '';
  return img;
}

function buildStage() {
  if (!document.body) return null;
  if (!document.getElementById('impostorStyle')) {
    const style = el('style');
    style.id = 'impostorStyle';
    style.textContent = STAGE_CSS;
    document.head.appendChild(style);
  }
  const root = el('div');
  root.id = 'impostorStage';
  root.setAttribute('aria-hidden', 'true');
  /* Oculto hasta que los sprites críticos confirmen: nada de flash de
     fondo vacío sobre el canvas ya congelado. */
  root.style.visibility = 'hidden';

  const pedestal = el('div', 'imp-layer imp-pedestal');
  const pedestalImg = spriteImg(BASE + 'pedestal.webp');
  pedestal.appendChild(pedestalImg);
  root.appendChild(pedestal);

  const room = el('div', 'imp-room');
  const rings = el('div', 'imp-rings');
  RINGS.forEach((ring, k) => {
    const wrap = el('div', 'imp-ring');
    const size = 120 * ring.rf;
    wrap.style.width = wrap.style.height = size + 'vmin';
    const spin = el('div', 'imp-spin');
    spin.style.animationDuration = ring.dur + 's';
    spin.appendChild(spriteImg(BASE + 'ring-' + k + '.webp'));
    wrap.appendChild(spin);
    rings.appendChild(wrap);
  });
  room.appendChild(rings);
  root.appendChild(room);

  const portal = el('div', 'imp-portal');
  const portalBox = el('div', 'imp-portal-box');
  const frameImg = spriteImg(BASE + 'door-frame.webp');
  portalBox.appendChild(frameImg);
  portal.appendChild(portalBox);
  root.appendChild(portal);

  const leaves = [];
  for (const side of ['L', 'R']) {
    for (const a of LEAF_ANGLES) {
      const img = spriteImg(BASE + 'door-' + side + a + '.webp');
      img.style.opacity = a === 0 ? '1' : '0';
      portalBox.appendChild(img);
      leaves.push({ a, img });
    }
  }

  const coin = el('div', 'imp-coin');
  const coinImgs = [];
  for (let i = 0; i < COIN_FRAMES; i++) {
    const img = spriteImg(BASE + 'coin-' + String(i).padStart(2, '0') + '.webp');
    if (i === 0) img.classList.add('imp-on');
    coin.appendChild(img);
    coinImgs.push(img);
  }
  root.appendChild(coin);

  root.appendChild(el('div', 'imp-vignette'));
  document.body.appendChild(root);

  return {
    root,
    pedestal,
    pedestalImg,
    room,
    rings,
    portalBox,
    frameImg,
    leaves,
    coin,
    coinImgs,
    allImgs: Array.from(root.querySelectorAll('img')),
  };
}

function imgReady(img) {
  return new Promise((resolve) => {
    if (img.complete) {
      resolve(img.naturalWidth > 0 || img.naturalHeight > 0);
      return;
    }
    img.addEventListener('load', () => resolve(true), { once: true });
    img.addEventListener('error', () => resolve(false), { once: true });
  });
}
function withTimeout(p, ms) {
  return Promise.race([
    p,
    new Promise((resolve) => setTimeout(() => resolve(false), ms)),
  ]);
}

/* Tramos de scroll espejo de los ScrollTrigger de main.js. Se recalcula
   al entrar, al cargar la página y en cada resize: las alturas de sección
   se mueven con fuentes e imágenes, y el coste es de una lectura por evento. */
function measureOffsets() {
  const vh = window.innerHeight || 1;
  const docH = Math.max(1, document.documentElement.scrollHeight - vh);
  const room = document.getElementById('stageRoom');
  if (!room) {
    return {
      startY: docH * 0.3,
      endY: docH * 0.75,
      exitStartY: docH * 0.8,
      exitEndY: docH * 0.9,
    };
  }
  const roomTop = room.getBoundingClientRect().top + window.scrollY;
  const startY = roomTop - 0.85 * vh; /* 'top 85%' */
  const pipe = document.getElementById('stagePipeline');
  const pipeTop = pipe ? pipe.getBoundingClientRect().top + window.scrollY : roomTop + 3 * vh;
  const exitStartY = pipeTop - 0.85 * vh;
  return {
    startY,
    endY: startY + 2.5 * vh, /* '+=250%' */
    exitStartY,
    exitEndY: exitStartY + 0.5 * vh, /* la salida dura 50vh */
  };
}

function tick(now) {
  requestAnimationFrame(tick);
  const dt = Math.min(100, Math.max(0, now - lastNow));
  lastNow = now;
  if (!refs || !offsets) return;
  const sy = window.scrollY;
  const span = Math.max(1, offsets.endY - offsets.startY);
  const target = clamp01((sy - offsets.startY) / span);
  shownCross = REDUCED ? target : shownCross + (target - shownCross) * (1 - Math.exp(-dt / 120));
  if (Math.abs(shownCross - target) < 0.0001) shownCross = target;

  /* Hojas: crossfade entre las posiciones pre-renderizadas cada 6°. */
  const angle = smoothstep(shownCross, 0.04, 0.42) * 78;
  if (Math.abs(angle - lastAngle) > 0.02) {
    lastAngle = angle;
    for (const leaf of refs.leaves) {
      leaf.img.style.opacity = String(Math.max(0, 1 - Math.abs(angle - leaf.a) / 6));
    }
  }

  /* Dolly falso: escala de capas con parallax entre portal y pedestal. */
  const dolly = smoothstep(shownCross, 0.2, 1);
  refs.portalBox.style.transform = `translate(-50%, -50%) scale(${1 + dolly * 1.15})`;
  refs.pedestal.style.transform = `scale(${1 + dolly * 0.3}) translateY(${-dolly * 3}vmin)`;

  /* Moneda: turntable por frames; se apaga al entrar a la sala. */
  const coinOp = 1 - smoothstep(shownCross, 0.1, 0.45);
  refs.coin.style.opacity = String(coinOp);
  refs.coin.style.transform = `translateX(${-dolly * 26}vmin) scale(${1 - dolly * 0.45})`;
  if (coinOp > 0.01) {
    const t = now / 1000;
    const idx = REDUCED
      ? 0
      : Math.floor((((t * COIN_RAD_S) % (Math.PI * 2)) / (Math.PI * 2)) * COIN_FRAMES);
    if (idx !== coinIdx && refs.coinImgs[idx]) {
      if (refs.coinImgs[coinIdx]) refs.coinImgs[coinIdx].classList.remove('imp-on');
      refs.coinImgs[idx].classList.add('imp-on');
      coinIdx = idx;
    }
  }

  /* Enjambre: fundido de entrada + morph de los anillos con el dolly. */
  refs.room.style.opacity = String(smoothstep(shownCross, 0.45, 0.75));
  const morphS = (1.7 - dolly * 0.7) / 1.7;
  refs.rings.style.transform = `scale(${morphS}, ${morphS * 0.62})`;

  /* Salida hacia El Método: el escenario se funde y deja de componer. */
  const exitSpan = Math.max(1, offsets.exitEndY - offsets.exitStartY);
  const exitT = smoothstep(clamp01((sy - offsets.exitStartY) / exitSpan), 0, 1);
  if (Math.abs(exitT - lastExit) > 0.001) {
    lastExit = exitT;
    refs.root.style.opacity = String(1 - exitT);
    refs.root.style.visibility = exitT >= 0.999 ? 'hidden' : 'visible';
  }
}

/**
 * Engancha el escenario 2.5D. Devuelve true si quedó visible; false si los
 * sprites críticos (marco y pedestal) no cargaron — en ese caso el DOM
 * queda como estaba y main.js sigue con su póster/Aviso habitual.
 * @param {string} reason - 'nogl' | 'poster' | 'forced'
 * @param {HTMLCanvasElement | null} canvasEl - canvas WebGL a ocultar si sigue en el DOM
 * @returns {Promise<boolean>}
 */
function engage(reason, canvasEl) {
  const api = W.__rpmImpostor;
  if (api && api.engaged) return Promise.resolve(true);
  if (engagePromise) return engagePromise;
  engagePromise = (async () => {
    try {
      const built = buildStage();
      if (!built) {
        engagePromise = null;
        return false;
      }
      refs = built;
      const [okFrame, okPed] = await Promise.all([
        withTimeout(imgReady(refs.frameImg), 3000),
        withTimeout(imgReady(refs.pedestalImg), 3000),
      ]);
      if (!okFrame || !okPed) {
        refs.root.remove();
        const st = document.getElementById('impostorStyle');
        if (st) st.remove();
        refs = null;
        engagePromise = null;
        return false;
      }
      if (!(await withTimeout(imgReady(refs.coinImgs[0]), 3000))) {
        refs.coin.style.display = 'none';
      }
      /* Sprites secundarios rotos: que no pinten nada (el resto se tolera). */
      for (const img of refs.allImgs) {
        if (img.complete && img.naturalWidth === 0 && img.naturalHeight === 0) {
          img.style.display = 'none';
        }
      }
      if (canvasEl && canvasEl.isConnected) canvasEl.style.display = 'none';
      if (reason === 'poster') {
        /* La captura PNG quedó de respaldo debajo durante la carga; ya no
           hace falta: se retira para no mantener dos escenas en memoria. */
        const posterImg = document.getElementById('canvasPoster');
        if (posterImg) posterImg.remove();
      }
      if (reason === 'nogl') {
        /* El aviso "versión simplificada" se retiró solo: ya hay escenario
           animado, y setLoadPhase no escribe con el fallback activo. */
        const lp = document.getElementById('loadPhase');
        if (lp) lp.textContent = '';
      }
      document.body.dataset.perfImpostor = '1';
      offsets = measureOffsets();
      shownCross = clamp01(
        (window.scrollY - offsets.startY) / Math.max(1, offsets.endY - offsets.startY),
      );
      if (api) api.engaged = true;
      refs.root.style.visibility = 'visible';
      lastNow = performance.now();
      requestAnimationFrame(tick);
      const remeasure = () => {
        offsets = measureOffsets();
      };
      window.addEventListener('resize', remeasure);
      window.addEventListener('load', remeasure);
      setTimeout(remeasure, 1500);
      return true;
    } catch {
      engagePromise = null;
      return false;
    }
  })();
  return engagePromise;
}

W.__rpmImpostor = {
  libReady: true,
  engaged: false,
  engage,
};
