/* Huella de la puerta PROCEDURAL (js/scene/build-door.js) sin navegador:
   monta el grupo con three en Node y registra mallas, vértices, índices, hash
   de posiciones y caja de cada una. Uso: node scripts/fingerprints/door-geometry.mjs [salida.json] */
import fs from 'node:fs';
import { buildCentralBankDoor } from '../../js/scene/build-door.js';

const { group, pivotL, pivotR, glowMat } = buildCentralBankDoor();
const rows = [];
let totalVerts = 0,
  totalIndex = 0,
  meshes = 0,
  instanced = 0,
  instancedCount = 0;
group.traverse((obj) => {
  if (!obj.isMesh) return;
  meshes += 1;
  const g = obj.geometry;
  const verts = g.attributes.position ? g.attributes.position.count : 0;
  totalVerts += verts;
  totalIndex += g.index ? g.index.count : 0;
  if (obj.isInstancedMesh) {
    instanced += 1;
    instancedCount += obj.count;
  }
  g.computeBoundingBox();
  const bb = g.boundingBox;
  rows.push({
    name: obj.name || '(sin nombre)',
    parent: obj.parent?.name || '',
    role: obj.userData.role || '',
    mat: obj.userData.matName || obj.material?.name || '',
    color: obj.material?.color ? obj.material.color.getHexString() : '',
    verts,
    idx: g.index ? g.index.count : 0,
    count: obj.count || 0,
    groups: g.groups.map((x) => [x.start, x.count, x.materialIndex]),
    bbox: bb ? [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z].map((n) => Number(n.toFixed(4))) : null,
    posHash: (() => {
      const a = g.attributes.position.array;
      let h = 2166136261;
      for (let i = 0; i < a.length; i += 1) {
        const v = Math.round(a[i] * 1e6);
        h ^= v & 0xff;
        h = Math.imul(h, 16777619);
        h ^= (v >>> 8) & 0xff;
        h = Math.imul(h, 16777619);
        h ^= (v >>> 16) & 0xff;
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    })(),
    idxHash: (() => {
      if (!g.index) return 0;
      const a = g.index.array;
      let h = 2166136261;
      for (let i = 0; i < a.length; i += 1) {
        h ^= a[i] & 0xffffffff;
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    })(),
    pos: obj.position.toArray().map((n) => Number(n.toFixed(4))),
  });
});
const fp = {
  meshes,
  instanced,
  instancedCount,
  totalVerts,
  totalIndex,
  groupChildren: group.children.map((c) => [c.name, c.type]),
  pivotL: { name: pivotL.name, pos: pivotL.position.toArray(), children: pivotL.children.map((c) => c.name) },
  pivotR: { name: pivotR.name, pos: pivotR.position.toArray(), children: pivotR.children.map((c) => c.name) },
  glow: {
    color: glowMat.color.getHexString(),
    emissive: glowMat.emissive.getHexString(),
    intensity: glowMat.emissiveIntensity,
  },
  materials: [...new Set(rows.map((r) => `${r.mat}:${r.color}`))].sort(),
  rows: rows.sort((a, b) => a.name.localeCompare(b.name)),
};
fs.writeFileSync(process.argv[2] || '.shots/fp-door-geometry.json', JSON.stringify(fp, null, 2));
console.log('mallas', meshes, '· instanciadas', instanced, '· vértices', totalVerts, '· índices', totalIndex);
console.log('materiales', fp.materials);
