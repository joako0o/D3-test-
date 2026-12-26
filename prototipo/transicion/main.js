/* Prototipo aislado de la transición entre actos (NO integrado en la experiencia).
   Reutiliza la estatua real (figures/balanza.glb sobre figures/soporte.glb).
   El progreso lo da un control de prueba (slider o rueda), sin ScrollTrigger.
   Todo el movimiento es función pura de `progress`: avanza y retrocede igual. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0e1a);
scene.fog = new THREE.FogExp2(0x0a0e1a, 0.045);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.05, 60);
scene.add(new THREE.HemisphereLight(0x8fa6d6, 0x0a0e1a, 0.35));
const key = new THREE.DirectionalLight(0xfff1d6, 1.1);
key.position.set(1.5, 3, 3);
scene.add(key);

/* ── Estatua real ─────────────────────────────────────────── */
const draco = new DRACOLoader().setDecoderPath('draco/');
const gltf = new GLTFLoader().setDRACOLoader(draco);
const statue = new THREE.Group();   // balanza apoyada sobre el pedestal
scene.add(statue);
const C = new THREE.Vector3();      // centro de la estatua (se mide tras cargar)
let statueBox = new THREE.Box3();

function fitTo(obj, maxDim) {
  const box = new THREE.Box3().setFromObject(obj);
  const size = box.getSize(new THREE.Vector3());
  const s = maxDim / Math.max(size.x, size.y, size.z);
  obj.scale.multiplyScalar(s);
  obj.updateMatrixWorld(true);
  return new THREE.Box3().setFromObject(obj);
}

Promise.all([
  gltf.loadAsync('../../figures/soporte.glb'),
  gltf.loadAsync('../../figures/balanza.glb'),
]).then(([sop, bal]) => {
  const pedestal = sop.scene;
  const b = fitTo(pedestal, 0.7);
  pedestal.position.y = -b.min.y;     // apoyado en y=0
  statue.add(pedestal);
  const top = new THREE.Box3().setFromObject(pedestal).max.y;
  const figure = bal.scene;
  const fb = fitTo(figure, 0.9);
  figure.position.y = top - fb.min.y;
  statue.add(figure);
  statueBox = new THREE.Box3().setFromObject(statue);
  statueBox.getCenter(C);
  C.y = (statueBox.min.y + statueBox.max.y) / 2;
  statue.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  ready = true;
}).catch((e) => { console.error('Error cargando la estatua', e); });
let ready = false;

/* ── Partícula que se desprende de la estatua ─────────────── */
const glowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,230,160,1)');
  grd.addColorStop(0.25, 'rgba(255,200,110,0.55)');
  grd.addColorStop(1, 'rgba(255,190,90,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const particle = new THREE.Mesh(
  new THREE.SphereGeometry(0.022, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xffd38a, toneMapped: false })
);
const glow = new THREE.Sprite(new THREE.SpriteMaterial({
  map: glowTex, color: 0xffc779, transparent: true, depthWrite: false,
  blending: THREE.AdditiveBlending, toneMapped: false,
}));
glow.scale.setScalar(0.32);
particle.add(glow);
scene.add(particle);

/* ── Espacio del siguiente acto (placeholder sin contenido) ── */
const nextSpace = new THREE.Mesh(
  new THREE.PlaneGeometry(2.6, 1.5),
  new THREE.MeshBasicMaterial({ color: 0x18203a, transparent: true, opacity: 0, depthWrite: false })
);
const nextRing = new THREE.Mesh(
  new THREE.RingGeometry(0.42, 0.44, 96),
  new THREE.MeshBasicMaterial({ color: 0xffd76a, transparent: true, opacity: 0, depthWrite: false })
);
scene.add(nextSpace, nextRing);

/* ── Trayectorias (coordenadas relativas al centro C medido) ─ */
const P = (dx, dy, dz) => new THREE.Vector3(dx, dy, dz);
let particlePath, cameraPath, lookPath;
function buildPaths() {
  const at = (v) => v.clone().add(C);
  /* El tramo central cruza la silueta de la estatua POR DETRÁS (x≈0, z<0),
     así la estatua tapa la partícula en pantalla durante ese paso. */
  particlePath = new THREE.CatmullRomCurve3([
    at(P(-0.12, 0.12, 0.20)),   // desprendimiento desde la estatua
    at(P(-0.45, 0.35, 0.35)),   // se aleja hacia la izquierda y adelante
    at(P(0.00, 0.40, -0.50)),   // pasa DETRÁS del cuerpo (oclusión)
    at(P(0.25, 0.35, -1.20)),   // emerge por la derecha
    at(P(0.30, 0.25, -3.40)),   // se adentra en el fondo
    at(P(0.00, 0.10, -6.00)),   // llega al espacio del siguiente acto
  ], false, 'centripetal');
  /* Cámara: lateral corto y se acerca poco; siempre a distancia de encuadre. */
  cameraPath = new THREE.CatmullRomCurve3([
    at(P(0.00, 0.20, 3.00)),
    at(P(0.30, 0.25, 2.80)),
    at(P(0.35, 0.28, 2.60)),
    at(P(0.25, 0.25, 2.40)),
  ], false, 'centripetal');
  /* La mirada se queda en la estatua y solo se desliza hacia el fondo al final,
     para que la estatua no salga del encuadre. */
  lookPath = new THREE.CatmullRomCurve3([
    at(P(0, 0.0, 0)),
    at(P(0.00, 0.02, 0)),
    at(P(0.02, 0.05, -0.8)),
    at(P(0.05, 0.10, -2.4)),
  ], false, 'centripetal');
  nextSpace.position.copy(at(P(0.0, 0.1, -6.2)));
  nextRing.position.copy(nextSpace.position).add(P(0, 0, 0.02));
}

/* ── Progreso y estado ─────────────────────────────────────── */
let progress = 0;
const smooth = (t, a, b) => THREE.MathUtils.smoothstep(t, a, b);
const slider = document.getElementById('p');
const readout = document.getElementById('v');
const tmp = new THREE.Vector3();

function apply(p) {
  if (!ready) return;
  if (!particlePath) buildPaths();
  const q = THREE.MathUtils.clamp(p, 0, 1);
  // Desprendimiento: la partícula nace visible y crece un poco al alejarse.
  particle.position.copy(particlePath.getPointAt(q));
  particle.scale.setScalar(THREE.MathUtils.lerp(0.8, 1.25, smooth(q, 0.1, 0.5)));
  // Cámara: desplazamiento lateral + aproximación; mira a la estatua y luego al fondo.
  camera.position.copy(cameraPath.getPointAt(q));
  camera.lookAt(lookPath.getPointAt(q));
  // Revelación del espacio siguiente (sin contenido).
  const r = smooth(q, 0.48, 0.82);
  nextSpace.material.opacity = 0.55 * r;
  nextRing.material.opacity = 0.7 * r;
  nextRing.rotation.z = q * 0.4;
  readout.textContent = q.toFixed(3);
  slider.value = q;
}

slider.addEventListener('input', () => { progress = +slider.value; apply(progress); });
addEventListener('wheel', (e) => {
  progress = THREE.MathUtils.clamp(progress + e.deltaY * 0.00035, 0, 1);
  apply(progress);
}, { passive: true });
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
renderer.setAnimationLoop(() => { apply(progress); renderer.render(scene, camera); });
