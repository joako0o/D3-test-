/* Huella del ESTADO de la puerta (no de los píxeles): en 7 posiciones de
   scroll fijas, vuelca transformaciones, visibilidad, materiales y luces tal
   como los deja updateDoor(). Sirve para refactorizar la función sin cambiar
   ni un número. Uso: node scripts/fingerprints/door-state.mjs [salida.json] */
import fs from 'node:fs';
import { launchChromium, openSite, sleep } from '../lib/chromium.mjs';

const OUT = process.argv[2] || '.shots/fp-door-state.json';
const FRACTIONS = [0, 0.02, 0.05, 0.08, 0.12, 0.18, 0.25];
const { browser, page, errors } = await launchChromium({ width: 1440, height: 900 });
await openSite(page, 'http://127.0.0.1:8000/?debug', { settleMs: 9000 });

const snap = () => {
  const r = (v) => (typeof v === 'number' && isFinite(v) ? Number(v.toFixed(3)) : v);
  const { doorGroup, doorFloor, scene, camera } = window.__objs;
  const mats = [];
  const walk = (root) =>
    root.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      const list = Array.isArray(o.material) ? o.material : [o.material];
      list.forEach((m, i) =>
        mats.push([
          o.name || o.type,
          i,
          m.name || '',
          m.color ? m.color.getHexString() : '',
          r(m.opacity),
          !!m.transparent,
          r(m.envMapIntensity ?? 1),
          r(m.metalness ?? 0),
          r(m.roughness ?? 1),
          m.emissive ? m.emissive.getHexString() : '',
          r(m.emissiveIntensity ?? 0),
          r(m.bumpScale ?? 0),
        ])
      );
    });
  if (doorGroup) walk(doorGroup);
  if (doorFloor) walk(doorFloor);
  const lights = [];
  scene.traverse((o) => {
    if (!o.isLight) return;
    lights.push([o.type, r(o.intensity), o.color ? o.color.getHexString() : '', !!o.visible]);
  });
  const pivots = [];
  if (doorGroup)
    doorGroup.traverse((o) => {
      if (!/Pivot/i.test(o.name)) return;
      pivots.push([o.name, r(o.rotation.x), r(o.rotation.y), r(o.rotation.z)]);
    });
  const g = doorGroup;
  return {
    y: Math.round(window.scrollY),
    doorVisible: g ? !!g.visible : null,
    door: g
      ? {
          px: r(g.position.x),
          py: r(g.position.y),
          pz: r(g.position.z),
          rx: r(g.rotation.x),
          ry: r(g.rotation.y),
          s: r(g.scale.x),
          children: g.children.length,
        }
      : null,
    floor: doorFloor
      ? { visible: !!doorFloor.visible, opacity: r(doorFloor.material.opacity), py: r(doorFloor.position.y) }
      : null,
    fog: scene.fog ? r(scene.fog.density) : null,
    cam: [r(camera.position.x), r(camera.position.y), r(camera.position.z)],
    pivots,
    lights,
    mats,
  };
};

const frames = [];
for (const f of FRACTIONS) {
  await page.evaluate((frac) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, Math.round(max * frac));
  }, f);
  await sleep(2200);
  frames.push(await page.evaluate(snap));
}
fs.writeFileSync(OUT, JSON.stringify({ frames, errores: errors }, null, 1));
const m = frames[0].mats.length;
console.log(
  `posiciones ${frames.length} · materiales ${m} · luces ${frames[0].lights.length} · errores ${errors.length}`
);
await browser.close();
