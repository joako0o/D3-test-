/* build-impostors.mjs — genera los sprites "impostor" del prototipo 2.5D
 * (lab/impostor.html, ADR 0019): renderiza los GLB reales una sola vez en
 * Chromium y exporta WebP con alfa que la página compone con transforms 2D
 * en vez de renderizar WebGL por frame.
 *
 * Uso: npm run impostors (o node scripts/build-impostors.mjs).
 * Salida: assets/impostor/*.webp — coin-00…23, door-frame, door-L/R-<ang>
 * (cada 6° de 0 a 78, nivel 2 del ADR 0020), pedestal y ring-0…5 (anillos
 * de partículas pre-renderizados para La Sala). El script sirve el repo en
 * puerto efímero y carga una página
 * laboratorio interna que importa three desde js/lib (mismo vendor que la
 * página), así que no necesita red. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChromium } from './lib/chromium.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets', 'impostor');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.wasm': 'application/wasm',
  '.json': 'application/json',
  '.png': 'image/png',
};

const labHtml = `<!doctype html><html><head><meta charset="utf-8"></head><body>
<script type="importmap">{"imports":{"three":"/js/lib/three/three.module.js","three/addons/":"/js/lib/three/addons/"}}</script>
<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const out = [];
const q = (s) => document.querySelector(s);
function makeRenderer(w, h) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setPixelRatio(1);
  r.setSize(w, h);
  r.setClearColor(0x000000, 0);
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.15;
  const pmrem = new THREE.PMREMGenerator(r);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  return { r, env };
}
function rigLights(scene, env) {
  scene.environment = env;
  const key = new THREE.DirectionalLight(0xffe2b8, 2.4);
  key.position.set(3.5, 4.5, 5);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x8fb4ff, 0.55);
  fill.position.set(-4, 1.2, 3.5);
  scene.add(fill);
  scene.add(new THREE.HemisphereLight(0xbfcdf5, 0x1a1410, 0.35));
}
async function loadGLB(url) {
  const draco = new DRACOLoader();
  draco.setDecoderPath('/js/vendor/draco/');
  const loader = new GLTFLoader();
  loader.setDRACOLoader(draco);
  const gltf = await loader.loadAsync(url);
  return gltf.scene;
}
function frameFit(camera, box, aspect, margin = 1.05) {
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const vfov = THREE.MathUtils.degToRad(camera.fov);
  const distH = (size.y / 2) / Math.tan(vfov / 2);
  const distW = (size.x / 2) / (Math.tan(vfov / 2) * aspect);
  const dist = Math.max(distH, distW) * margin + size.z / 2;
  return { center, dist };
}
async function snap(renderer, scene, camera, name) {
  renderer.render(scene, camera);
  const blob = await new Promise((res) => renderer.domElement.toBlob(res, 'image/webp', 0.87));
  const bytes = await blob.arrayBuffer();
  const u8 = new Uint8Array(bytes);
  let bin = '';
  for (let i = 0; i < u8.length; i += 0x8000) bin += String.fromCharCode(...u8.subarray(i, i + 0x8000));
  out.push({ name, b64: btoa(bin), bytes: bytes.byteLength });
  console.log('sprite', name, Math.round(bytes.byteLength / 1024) + ' KiB');
}

window.__run = async () => {
  /* ── Moneda: turntable 24 frames (gira sobre Y, como en la pieza) ── */
  {
    const W = 720;
    const { r, env } = makeRenderer(W, W);
    const scene = new THREE.Scene();
    rigLights(scene, env);
    const coin = await loadGLB('/monedav7-draco.glb');
    scene.add(coin);
    const box = new THREE.Box3().setFromObject(coin);
    const center = box.getCenter(new THREE.Vector3());
    const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    const { dist } = frameFit(cam, box, 1, 1.12);
    cam.position.set(center.x + dist, center.y, center.z);
    cam.lookAt(center);
    const pivot = new THREE.Group();
    pivot.position.copy(center);
    coin.position.sub(center);
    pivot.add(coin);
    scene.add(pivot);
    for (let i = 0; i < 24; i++) {
      pivot.rotation.set(-0.1, i * (Math.PI * 2 / 24), 0);
      await snap(r, scene, cam, 'coin-' + String(i).padStart(2, '0'));
    }
    r.dispose();
  }
  /* ── Puerta: marco solo + hojas en 4 ángulos de apertura ── */
  {
    const W = 1200, H = 1050;
    const { r, env } = makeRenderer(W, H);
    const scene = new THREE.Scene();
    rigLights(scene, env);
    const door = await loadGLB('/puerta-v7b-fix.glb');
    door.traverse((o) => { if (o.name === 'Faroles' || o.name === 'Globos') o.visible = false; });
    scene.add(door);
    const hingeL = door.getObjectByName('Bisagra_Izquierda');
    const hingeR = door.getObjectByName('Bisagra_Derecha');
    const leafL = door.getObjectByName('Puerta_Izquierda');
    const leafR = door.getObjectByName('Puerta_Derecha');
    const frameMesh = door.getObjectByName('Cubo015');
    /* Encuadre solo sobre el marco (las hojas viven dentro de su hueco):
       incluir otras piezas desplaza el centro y achica el portal. */
    door.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(frameMesh);
    const cam = new THREE.PerspectiveCamera(36, W / H, 0.1, 100);
    const { center, dist } = frameFit(cam, box, W / H, 1.04);
    cam.position.set(center.x, center.y, center.z + dist);
    cam.lookAt(center);
    const angles = Array.from({ length: 14 }, (_, i) => i * 6); // 0..78 cada 6°
    const setVis = (l, rr, f) => {
      if (leafL) leafL.visible = l;
      if (leafR) leafR.visible = rr;
      if (frameMesh) frameMesh.visible = f;
    };
    setVis(false, false, true);
    await snap(r, scene, cam, 'door-frame');
    for (const a of angles) {
      const rad = THREE.MathUtils.degToRad(a);
      if (hingeL) hingeL.rotation.y = rad;
      if (hingeR) hingeR.rotation.y = -rad;
      setVis(true, false, false);
      await snap(r, scene, cam, 'door-L' + a);
      setVis(false, true, false);
      await snap(r, scene, cam, 'door-R' + a);
    }
    r.dispose();
  }
  /* ── Pedestal + balanza (centro de la Sala) ── */
  {
    const W = 800, H = 1200;
    const { r, env } = makeRenderer(W, H);
    const scene = new THREE.Scene();
    rigLights(scene, env);
    const soporte = await loadGLB('/figures/soporte_v2.glb');
    const balanza = await loadGLB('/figures/balanza_v2.glb');
    const sBox = new THREE.Box3().setFromObject(soporte);
    balanza.position.y = sBox.max.y - sBox.min.y;
    scene.add(soporte, balanza);
    const box = new THREE.Box3().setFromObject(soporte).union(new THREE.Box3().setFromObject(balanza));
    const cam = new THREE.PerspectiveCamera(36, W / H, 0.1, 100);
    const { center, dist } = frameFit(cam, box, W / H, 1.08);
    cam.position.set(center.x, center.y, center.z + dist);
    cam.lookAt(center);
    await snap(r, scene, cam, 'pedestal');
    r.dispose();
  }
  /* ── Nivel 2: anillos de partículas pre-renderizados (La Sala) ──
     Las 99 partículas del lab se reparten en 6 anillos por radio; cada
     anillo es un WebP donde los puntos ya vienen dibujados (degradado
     radial por tono). En la página cada anillo rota con un transform CSS
     — compositor puro, sin canvas por frame (ADR 0020). */
  {
    const TONES = ['224,186,110', '140,175,230', '205,210,220'];
    const RFS = [0.18, 0.34, 0.52, 0.7, 0.86, 1.0];
    const buckets = RFS.map(() => []);
    for (let i = 0; i < 99; i++) {
      const r = 0.1 + ((i * 37) % 10) / 10;
      let bi = 0;
      let bd = 1e9;
      for (let k = 0; k < RFS.length; k++) {
        const d = Math.abs(RFS[k] - r);
        if (d < bd) { bd = d; bi = k; }
      }
      buckets[bi].push({ r, ph: (i * 2.399963) % (Math.PI * 2), tone: i % 3 });
    }
    const S = 900;
    for (let k = 0; k < RFS.length; k++) {
      const c = document.createElement('canvas');
      c.width = c.height = S;
      const g = c.getContext('2d');
      const orbit = RFS[k] * S * 0.46;
      for (const d of buckets[k]) {
        const x = S / 2 + Math.cos(d.ph) * orbit;
        const y = S / 2 + Math.sin(d.ph) * orbit;
        const gradR = 4 + d.r * 8;
        const gr = g.createRadialGradient(x, y, 0, x, y, gradR);
        const tone = TONES[d.tone];
        gr.addColorStop(0, 'rgba(' + tone + ',0.95)');
        gr.addColorStop(0.35, 'rgba(' + tone + ',0.5)');
        gr.addColorStop(1, 'rgba(' + tone + ',0)');
        g.fillStyle = gr;
        g.beginPath();
        g.arc(x, y, gradR, 0, Math.PI * 2);
        g.fill();
      }
      const blob = await new Promise((res) => c.toBlob(res, 'image/webp', 0.87));
      const bytes = await blob.arrayBuffer();
      const u8 = new Uint8Array(bytes);
      let bin = '';
      for (let i = 0; i < u8.length; i += 0x8000) bin += String.fromCharCode(...u8.subarray(i, i + 0x8000));
      out.push({ name: 'ring-' + k, b64: btoa(bin), bytes: bytes.byteLength });
      console.log('sprite ring-' + k, Math.round(bytes.byteLength / 1024) + ' KiB');
    }
  }
  return out;
};
window.__ready = true;
</script></body></html>`;

function serve() {
  const server = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://localhost');
    if (u.pathname === '/__lab.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(labHtml);
      return;
    }
    let rel;
    try {
      rel = decodeURIComponent(u.pathname).replace(/^\/+/, '') || 'index.html';
    } catch {
      res.writeHead(400).end('bad request');
      return;
    }
    const file = path.resolve(ROOT, rel);
    if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404).end('not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve({ server, origin: `http://127.0.0.1:${server.address().port}` }));
  });
}

await fs.promises.mkdir(OUT, { recursive: true });
const { server, origin } = await serve();
const { browser, page } = await launchChromium({ width: 900, height: 700, headless: 'shell' });
page.on('console', (m) => {
  if (m.text().startsWith('sprite')) console.log(m.text());
});
page.on('pageerror', (e) => console.log('PAGEERROR', String(e).slice(0, 400)));
await page.goto(`${origin}/__lab.html`, { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForFunction(() => window.__ready === true, { timeout: 60000 });
/* Limpia salidas de corridas anteriores (p. ej. ángulos viejos 26/52). */
for (const f of await fs.promises.readdir(OUT).catch(() => [])) {
  if (/^(coin-|door-|pedestal\.|ring-)/.test(f)) await fs.promises.unlink(path.join(OUT, f)).catch(() => {});
}
const sprites = await page.evaluate(() => window.__run(), { timeout: 600000 });
let total = 0;
for (const s of sprites) {
  await fs.promises.writeFile(path.join(OUT, `${s.name}.webp`), Buffer.from(s.b64, 'base64'));
  total += s.bytes;
}
console.log(`\n${sprites.length} sprites · ${(total / 1024).toFixed(0)} KiB total → assets/impostor/`);
await browser.close().catch(() => {});
server.close();
