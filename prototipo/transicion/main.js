/* ============================================================
   PROTOTIPO · TRANSICIÓN ENTRE ACTOS
   Segunda iteración: coreografía espacial 3D.

   - Reutiliza los modelos reales de la estatua.
   - Partícula con trayectoria 3D y oclusión por profundidad.
   - Cámara con recorrido propio y cambio progresivo de atención.
   - Progreso reversible mediante slider y rueda.
   - No utiliza ScrollTrigger ni modifica la experiencia principal.
   ============================================================ */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* ── Configuración ───────────────────────────────────────── */

const CONFIG = {
  background: 0x0a0e1a,
  particleColor: 0xffd38a,
  destinationColor: 0x182746,

  statueMaxHeight: 0.9,
  pedestalMaxSize: 0.7,

  cameraFov: 35,
  cameraNear: 0.05,
  cameraFar: 60,

  wheelSensitivity: 0.00035,
  maxPixelRatio: 1.75,

  destinationDistance: 5.6,
};

const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const canvas = document.getElementById('c');
const slider = document.getElementById('p');
const readout = document.getElementById('v');
const status = document.getElementById('status');

if (!canvas || !slider || !readout) {
  throw new Error('Faltan elementos necesarios del prototipo.');
}

/* ── Renderer ────────────────────────────────────────────── */

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
});

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio || 1, CONFIG.maxPixelRatio)
);

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;

/* ── Escena ──────────────────────────────────────────────── */

const scene = new THREE.Scene();

scene.background = new THREE.Color(CONFIG.background);
scene.fog = new THREE.FogExp2(CONFIG.background, 0.035);

const pmrem = new THREE.PMREMGenerator(renderer);
const environment = pmrem.fromScene(
  new RoomEnvironment(),
  0.04
);

scene.environment = environment.texture;

const camera = new THREE.PerspectiveCamera(
  CONFIG.cameraFov,
  window.innerWidth / window.innerHeight,
  CONFIG.cameraNear,
  CONFIG.cameraFar
);

scene.add(
  new THREE.HemisphereLight(
    0x9aadd8,
    0x0a0e1a,
    0.42
  )
);

const keyLight = new THREE.DirectionalLight(
  0xffe6bd,
  1.25
);

keyLight.position.set(1.5, 3.0, 3.0);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(
  0x718fc7,
  0.35
);

fillLight.position.set(-3, 1, -2);
scene.add(fillLight);

/* ── Estatua real ────────────────────────────────────────── */

const draco = new DRACOLoader();
draco.setDecoderPath('draco/');

const loader = new GLTFLoader();
loader.setDRACOLoader(draco);

const statue = new THREE.Group();
scene.add(statue);

let statueBox = new THREE.Box3();
let statueCenter = new THREE.Vector3();
let statueSize = new THREE.Vector3();

let ready = false;
let particlePath = null;
let cameraPath = null;
let lookPath = null;

function fitTo(object, maxDimension) {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());

  const largest = Math.max(size.x, size.y, size.z);

  if (!largest || !Number.isFinite(largest)) {
    throw new Error('No se pudieron calcular las dimensiones del modelo.');
  }

  const scale = maxDimension / largest;

  object.scale.multiplyScalar(scale);
  object.updateMatrixWorld(true);

  return new THREE.Box3().setFromObject(object);
}

async function loadStatue() {
  const [pedestalGLTF, figureGLTF] = await Promise.all([
    loader.loadAsync('../../figures/soporte.glb'),
    loader.loadAsync('../../figures/balanza.glb'),
  ]);

  const pedestal = pedestalGLTF.scene;
  const pedestalBox = fitTo(
    pedestal,
    CONFIG.pedestalMaxSize
  );

  pedestal.position.y = -pedestalBox.min.y;
  statue.add(pedestal);

  statue.updateMatrixWorld(true);

  const pedestalTop = new THREE.Box3()
    .setFromObject(pedestal)
    .max.y;

  const figure = figureGLTF.scene;
  const figureBox = fitTo(
    figure,
    CONFIG.statueMaxHeight
  );

  figure.position.y = pedestalTop - figureBox.min.y;
  statue.add(figure);

  statue.updateMatrixWorld(true);

  statueBox = new THREE.Box3().setFromObject(statue);
  statueBox.getCenter(statueCenter);
  statueBox.getSize(statueSize);

  statue.traverse((object) => {
    if (!object.isMesh) return;

    object.castShadow = false;
    object.receiveShadow = false;

    object.frustumCulled = true;
  });

  buildPaths();

  ready = true;

  if (status) {
    status.textContent = 'Estatua cargada · listo para explorar';
  }

  applyProgress(progress);
}

/* ── Partícula ───────────────────────────────────────────── */

const particle = new THREE.Mesh(
  new THREE.SphereGeometry(0.022, 20, 20),
  new THREE.MeshBasicMaterial({
    color: CONFIG.particleColor,
    toneMapped: false,
    depthTest: true,
    depthWrite: true,
  })
);

const glowTexture = (() => {
  const textureCanvas = document.createElement('canvas');

  textureCanvas.width = 128;
  textureCanvas.height = 128;

  const context = textureCanvas.getContext('2d');

  const gradient = context.createRadialGradient(
    64, 64, 0,
    64, 64, 64
  );

  gradient.addColorStop(0, 'rgba(255,238,190,1)');
  gradient.addColorStop(0.18, 'rgba(255,207,130,0.75)');
  gradient.addColorStop(0.45, 'rgba(255,180,90,0.2)');
  gradient.addColorStop(1, 'rgba(255,160,70,0)');

  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  return texture;
})();

const glow = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: glowTexture,
    color: CONFIG.particleColor,
    transparent: true,
    opacity: 0.85,
    depthTest: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  })
);

glow.scale.set(0.34, 0.34, 1);

particle.add(glow);
scene.add(particle);

/* ── Destino visual ──────────────────────────────────────── */

/*
   No representa todavía el contenido real del siguiente acto.
   Su función es permitir evaluar la dirección de la mirada,
   la profundidad y el momento en que aparece el destino.
*/

const destination = new THREE.Group();
scene.add(destination);

const destinationPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(3.2, 1.95),
  new THREE.MeshBasicMaterial({
    color: CONFIG.destinationColor,
    transparent: true,
    opacity: 0,
    depthTest: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
);

const destinationRing = new THREE.Mesh(
  new THREE.RingGeometry(0.57, 0.59, 96),
  new THREE.MeshBasicMaterial({
    color: 0xffd76a,
    transparent: true,
    opacity: 0,
    depthTest: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  })
);

const destinationCore = new THREE.Mesh(
  new THREE.CircleGeometry(0.035, 32),
  new THREE.MeshBasicMaterial({
    color: 0xffe2a0,
    transparent: true,
    opacity: 0,
    toneMapped: false,
    depthTest: true,
    depthWrite: false,
  })
);

destination.add(
  destinationPlane,
  destinationRing,
  destinationCore
);

/* Separación para evitar z-fighting entre superficies coplanares. */
destinationRing.position.z = 0.025;
destinationCore.position.z = 0.035;

/* ── Utilidades geométricas ───────────────────────────────── */

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const relativeToCenter = (x, y, z) => (
  statueCenter.clone().add(V(x, y, z))
);

const clamp01 = (value) => (
  THREE.MathUtils.clamp(value, 0, 1)
);

const smooth = (value, start, end) => (
  THREE.MathUtils.smoothstep(value, start, end)
);

/* ── Coreografía ─────────────────────────────────────────── */

function buildPaths() {
  const width = statueSize.x;
  const height = statueSize.y;

  const front = statueBox.max.z;
  const back = statueBox.min.z;

  /*
    El origen se calcula en relación con el volumen real
    de la estatua. La partícula comienza cerca de su zona
    superior y frontal.
  */

  const start = V(
    statueCenter.x - width * 0.16,
    statueBox.min.y + height * 0.79,
    front + 0.045
  );

  /*
    Primer arco: se separa de la estatua y gana profundidad
    visual acercándose ligeramente al espectador.
  */

  const frontArc = V(
    statueCenter.x - width * 0.65,
    statueCenter.y + height * 0.45,
    front + 0.58
  );

  /*
    Cruce posterior: pasa por detrás del volumen central
    de la estatua. La profundidad real determina la oclusión.
  */

  const behind = V(
    statueCenter.x,
    statueCenter.y + height * 0.12,
    back - 0.12
  );

  /*
    Reaparición: sale por el lado opuesto.
  */

  const emerge = V(
    statueCenter.x + width * 0.62,
    statueCenter.y + height * 0.18,
    back - 0.18
  );

  /*
    Alejamiento: abandona la zona inmediata de la estatua
    y se dirige al espacio de destino.
  */

  const departure = relativeToCenter(
    width * 0.36,
    height * 0.24,
    -3.0
  );

  const arrival = relativeToCenter(
    0,
    height * 0.12,
    -CONFIG.destinationDistance
  );

  particlePath = new THREE.CatmullRomCurve3(
    [
      start,
      frontArc,
      behind,
      emerge,
      departure,
      arrival,
    ],
    false,
    'centripetal'
  );

  /*
    La cámara acompaña el recorrido sin perseguir literalmente
    la partícula. Mantiene la estatua en el encuadre al principio
    y abre gradualmente la mirada hacia el destino.
  */

  cameraPath = new THREE.CatmullRomCurve3(
    [
      relativeToCenter(0, height * 0.23, 3.45),
      relativeToCenter(-0.08, height * 0.24, 3.30),
      relativeToCenter(0.18, height * 0.20, 3.05),
      relativeToCenter(0.36, height * 0.17, 2.85),
      relativeToCenter(0.42, height * 0.14, 2.72),
    ],
    false,
    'centripetal'
  );

  /*
    El punto de atención comienza en la estatua.
    Después se desplaza hacia el espacio posterior.
  */

  lookPath = new THREE.CatmullRomCurve3(
    [
      statueCenter.clone(),
      relativeToCenter(0, height * 0.03, -0.15),
      relativeToCenter(0.04, height * 0.08, -1.1),
      relativeToCenter(0.02, height * 0.10, -2.6),
      relativeToCenter(0, height * 0.10, -4.6),
    ],
    false,
    'centripetal'
  );

  const destinationPosition = relativeToCenter(
    0,
    height * 0.12,
    -CONFIG.destinationDistance - 0.2
  );

  destination.position.copy(destinationPosition);

  buildWarpTable();
}

/* ── Ritmo: reparametrización por velocidad aparente ──────── */

/*
   getPointAt() reparte el progreso por longitud 3D, pero en pantalla un mismo
   tramo se ve más rápido cuando está cerca de la cámara. Aquí cada tramo se
   pesa por 1/profundidad, así el progreso del slider avanza a ritmo visual
   constante. Se calcula una vez tras cargar la estatua.
*/
const WARP_SAMPLES = 400;
let warpU = null;   // warpU[i]: parámetro de la curva para el progreso i/N
let warpTable = null;

function buildWarpTable() {
  const cumulative = new Float64Array(WARP_SAMPLES + 1);
  const probe = new THREE.PerspectiveCamera(
    CONFIG.cameraFov,
    window.innerWidth / window.innerHeight,
    CONFIG.cameraNear,
    CONFIG.cameraFar
  );
  const lookOffset = statueSize.y * 0.14;
  let prevScreen = null;

  for (let i = 0; i <= WARP_SAMPLES; i++) {
    const t = i / WARP_SAMPLES;
    const q = smooth(t, 0.02, 0.98);

    /* Misma pose de cámara que en apply(): así la proyección coincide con la real. */
    probe.position.copy(cameraPath.getPointAt(smooth(t, 0.02, 0.98)));
    const target = lookPath.getPointAt(smooth(t, 0.02, 0.96)).clone();
    target.y -= lookOffset;
    probe.lookAt(target);
    probe.updateMatrixWorld(true);

    /* Proyección a coordenadas de pantalla (en píxeles de referencia). */
    const ndc = particlePath.getPointAt(t).clone().project(probe);
    const screen = { x: ndc.x * probe.aspect, y: ndc.y };

    if (prevScreen) {
      cumulative[i] = cumulative[i - 1] + Math.hypot(
        screen.x - prevScreen.x,
        screen.y - prevScreen.y
      );
    }
    prevScreen = screen;
  }

  const total = cumulative[WARP_SAMPLES] || 1;
  warpTable = Float64Array.from(cumulative, (value) => value / total);
}

/* Progreso visual q (0..1) → parámetro de la curva u (0..1). */
function warpProgress(q) {
  if (!warpTable) return q;

  let lo = 0;
  let hi = WARP_SAMPLES;

  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (warpTable[mid] < q) lo = mid;
    else hi = mid;
  }

  const span = warpTable[hi] - warpTable[lo] || 1;
  const local = (q - warpTable[lo]) / span;

  return (lo + local) / WARP_SAMPLES;
}

/* ── Aplicación del progreso ─────────────────────────────── */

let progress = 0;
let lastDisplayedProgress = -1;

function applyProgress(value) {
  progress = clamp01(value);

  if (!ready) {
    if (status) {
      status.textContent = 'Cargando modelos de la estatua…';
    }
    return;
  }

  /*
    En movimiento reducido se conserva la composición inicial.
    El slider y la rueda quedan deshabilitados más abajo.
  */

  const q = reducedMotion ? 0 : progress;

  // 1. Trayectoria de la partícula.

  const particlePosition = particlePath.getPointAt(warpProgress(q));

  particle.position.copy(particlePosition);

  const particleScale = THREE.MathUtils.lerp(
    0.82,
    1.18,
    smooth(q, 0.12, 0.58)
  );

  particle.scale.setScalar(particleScale);

  // 2. Coreografía de cámara.

  const cameraT = smooth(q, 0.02, 0.98);
  const lookT = smooth(q, 0.02, 0.96);

  camera.position.copy(
    cameraPath.getPointAt(cameraT)
  );

  const lookTarget = lookPath.getPointAt(lookT);
  /* Encuadre: mirar un poco más abajo sube la estatua en pantalla y deja libre
     el pedestal bajo la barra de control. */
  lookTarget.y -= statueSize.y * 0.14;

  camera.lookAt(lookTarget);

  // 3. Revelación del destino.

  const reveal = smooth(q, 0.62, 0.94);

  destinationPlane.material.opacity = 0.68 * reveal;
  destinationRing.material.opacity = 0.85 * reveal;
  destinationCore.material.opacity = reveal;

  destinationRing.rotation.z = q * 0.25;

  // 4. Interfaz: solo cuando cambia el progreso.

  if (Math.abs(q - lastDisplayedProgress) > 0.0005) {
    readout.textContent = q.toFixed(3);
    slider.value = String(q);
    lastDisplayedProgress = q;
  }

  // 5. Render bajo demanda: solo cuando cambia algo.
  requestRender();
}

/* ── Controles ───────────────────────────────────────────── */

slider.addEventListener('input', () => {
  if (reducedMotion) return;

  applyProgress(Number(slider.value));
});

window.addEventListener(
  'wheel',
  (event) => {
    if (reducedMotion || !ready) return;

    progress = clamp01(
      progress + event.deltaY * CONFIG.wheelSensitivity
    );

    applyProgress(progress);
  },
  { passive: true }
);

if (reducedMotion) {
  slider.disabled = true;

  if (status) {
    status.textContent =
      'Movimiento reducido activo · vista estática';
  }
}

/* ── Responsive ──────────────────────────────────────────── */

function resize() {
  const width = window.innerWidth;
  const height = window.innerHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, CONFIG.maxPixelRatio)
  );

  renderer.setSize(width, height);
}

window.addEventListener('resize', () => {
  resize();
  requestRender();
});

/* ── Render ──────────────────────────────────────────────── */

/* Sin bucle continuo: el prototipo solo redibuja cuando cambia el progreso o el
   tamaño de ventana. Evita gastar GPU con el slider detenido. */
let renderQueued = false;
function requestRender() {
  if (renderQueued || !ready) return;
  renderQueued = true;
  requestAnimationFrame(() => {
    renderQueued = false;
    renderer.render(scene, camera);
  });
}

/* ── Inicio ──────────────────────────────────────────────── */

applyProgress(0);

loadStatue().catch((error) => {
  console.error('Error cargando la estatua:', error);

  if (status) {
    status.textContent = 'Error cargando los modelos. Revisa las rutas.';
  }
});
