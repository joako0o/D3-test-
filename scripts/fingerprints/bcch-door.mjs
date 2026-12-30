/* Huella de la puerta GLB (Puerta_bcch_Openable) tal como queda en la escena:
   mallas, orden, vértices, índices y hash de posiciones. Compara antes/después
   de partir makeBcchMesh / buildOpenableBcchDoor sin mirar píxeles.
   Uso: node scripts/fingerprints/bcch-door.mjs [salida.json] */
import fs from 'node:fs';
import { launchChromium, openSite, sleep } from '../lib/chromium.mjs';

const OUT = process.argv[2] || '.shots/fp-bcch.json';
const { browser, page, errors } = await launchChromium({ width: 1440, height: 900 });
await openSite(page, 'http://127.0.0.1:8000/?debug', { settleMs: 9000 });

await page.evaluate(() => {
  const el = document.getElementById('stageRoom');
  if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + 400);
});
await sleep(4000);

const fp = await page.evaluate(() => {
  const hash = (arr, scale) => {
    let h = 2166136261;
    for (let i = 0; i < arr.length; i += 1) {
      const v = Math.round(arr[i] * scale);
      h ^= v & 0xff;
      h = Math.imul(h, 16777619);
      h ^= (v >>> 8) & 0xff;
      h = Math.imul(h, 16777619);
      h ^= (v >>> 16) & 0xff;
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };
  const scene = window.__objs && window.__objs.scene;
  const root = scene && scene.getObjectByName('Puerta_bcch_Openable');
  if (!root) return { found: false, sceneObjects: scene ? scene.children.map((c) => c.name) : [] };
  const rows = [];
  let tris = 0;
  root.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry;
    const pos = g.attributes.position;
    const idx = g.index ? g.index.array : null;
    const nTri = (idx ? idx.length : pos.count) / 3;
    tris += nTri;
    rows.push([
      o.name,
      o.parent ? o.parent.name : '',
      pos.count,
      idx ? idx.length : 0,
      hash(pos.array, 1e5),
      idx ? hash(idx, 1) : 0,
      o.material ? o.material.name : '',
      g.groups ? g.groups.length : 0,
    ]);
  });
  const ud = root.userData.bcchDoor || {};
  const matRows = [];
  root.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    const m = o.material;
    matRows.push([
      o.name,
      m.name,
      m.color ? m.color.getHexString() : '',
      Number((m.envMapIntensity ?? 1).toFixed(3)),
      Number((m.metalness ?? 0).toFixed(3)),
      Number((m.roughness ?? 1).toFixed(3)),
      m.emissive ? m.emissive.getHexString() : '',
      Number((m.emissiveIntensity ?? 0).toFixed(3)),
    ]);
  });
  const r = (v) => (typeof v === 'number' ? Number(v.toFixed(4)) : v);
  return {
    found: true,
    meshCount: rows.filter((x) => true).length,
    tris,
    rows,
    mats: matRows,
    userData: Object.fromEntries(
      Object.entries(ud).map(([k, v]) => [
        k,
        v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([kk, vv]) => [kk, r(vv)])) : r(v),
      ])
    ),
  };
});
fs.writeFileSync(OUT, JSON.stringify({ ...fp, errores: errors }, null, 2));
console.log(
  fp.found
    ? `mallas ${fp.meshCount} · triángulos ${fp.tris} · errores ${errors.length}`
    : `NO encontrada · hijos escena: ${JSON.stringify(fp.sceneObjects)}`
);
await browser.close();
