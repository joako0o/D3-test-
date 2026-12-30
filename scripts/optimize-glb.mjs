/* optimize-glb.mjs — adelgaza las TEXTURAS de un GLB sin tocar su geometría.
 *
 * POR QUÉ EXISTE
 *   `puerta-v7b-fix.glb` pesa 1.745 KB y es el recurso más grande del sitio.
 *   Desglosado: 1.178 KB son cinco WebP (tres de 2048×2048) y ~559 KB la
 *   geometría, que ya viene comprimida con Draco. O sea: lo que engorda el
 *   archivo son las texturas, no los 217.558 triángulos.
 *
 * QUÉ HACE Y QUÉ NO
 *   · Solo reescribe los bytes de las imágenes: decodifica el WebP, lo reduce a
 *     `--max` píxeles de lado y lo vuelve a codificar con `--quality`.
 *   · NO toca geometría, materiales, nodos, extensiones ni nombres. Los
 *     bufferViews de malla se copian byte a byte y se recalculan los offsets.
 *   · Si una imagen ya cabe en `--max`, se deja intacta (no se re-comprime:
 *     cada reencode pierde detalle y gana muy poco).
 *
 * USO
 *   node scripts/optimize-glb.mjs puerta-v7b-fix.glb /tmp/puerta.glb --max=1024 --quality=82
 *   node scripts/optimize-glb.mjs puerta-v7b-fix.glb /tmp/puerta.glb --max=1024 --dry
 *
 * Depende de ImageMagick (`convert`) con soporte WebP, ya usado por los
 * scripts de capturas.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const flag = (name, fallback) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};
const [input, output] = positional;
if (!input || !output) {
  console.error('Uso: node scripts/optimize-glb.mjs <entrada.glb> <salida.glb> [--max=1024] [--quality=82] [--dry]');
  process.exit(2);
}
const MAX = Number(flag('max', 1024));
const QUALITY = Number(flag('quality', 82));
const DRY = args.includes('--dry');

/* ── lectura del contenedor ─────────────────────────────────────────────── */
const buf = fs.readFileSync(input);
if (buf.readUInt32LE(0) !== 0x46546c67) throw new Error(`${input} no es un GLB`);
let cursor = 12;
let gltf = null;
let bin = null;
while (cursor < buf.length) {
  const length = buf.readUInt32LE(cursor);
  const type = buf.readUInt32LE(cursor + 4);
  const data = buf.subarray(cursor + 8, cursor + 8 + length);
  if (type === 0x4e4f534a) gltf = JSON.parse(data.toString('utf8'));
  else if (type === 0x004e4942) bin = data;
  cursor += 8 + length + ((4 - (length % 4)) % 4);
}
if (!gltf || !bin) throw new Error('GLB sin chunk JSON o BIN');

/* ── tamaño de un WebP sin decodificarlo ────────────────────────────────── */
function webpSize(bytes) {
  if (bytes.toString('ascii', 0, 4) !== 'RIFF') return null;
  const chunk = bytes.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return [1 + bytes.readUIntLE(24, 3), 1 + bytes.readUIntLE(27, 3)];
  if (chunk === 'VP8 ') return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
  if (chunk === 'VP8L') {
    const bits = bytes.readUInt32LE(21);
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
  }
  return null;
}

/* ── reencode de una imagen ─────────────────────────────────────────────── */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'glb-tex-'));
function reencode(bytes, name, index) {
  const size = webpSize(bytes);
  if (!size) return { bytes, note: 'no es WebP: intacta' };
  const [w, h] = size;
  if (w <= MAX && h <= MAX) return { bytes, note: `${w}×${h}: ya cabe` };
  const src = path.join(tmp, `in-${index}.webp`);
  const dst = path.join(tmp, `out-${index}.webp`);
  fs.writeFileSync(src, bytes);
  execFileSync('convert', [src, '-resize', `${MAX}x${MAX}`, '-quality', String(QUALITY), dst]);
  return { bytes: fs.readFileSync(dst), note: `${w}×${h} → ${MAX}×${MAX} q${QUALITY}`, name };
}

/* ── nuevas imágenes + BIN reconstruido ─────────────────────────────────── */
const images = gltf.images || [];
const newImageBytes = new Map();
const report = [];
images.forEach((image, index) => {
  const view = gltf.bufferViews[image.bufferView];
  const start = view.byteOffset || 0;
  const bytes = bin.subarray(start, start + view.byteLength);
  const result = reencode(bytes, image.name || `imagen ${index}`, index);
  if (result.bytes !== bytes) newImageBytes.set(image.bufferView, result.bytes);
  report.push({
    name: image.name || `imagen ${index}`,
    mime: image.mimeType,
    before: bytes.length,
    after: result.bytes.length,
    note: result.note,
  });
});

const chunks = [];
let offset = 0;
gltf.bufferViews.forEach((view, index) => {
  const start = view.byteOffset || 0;
  const bytes = newImageBytes.get(index) || bin.subarray(start, start + view.byteLength);
  /* Alineación de 4 bytes entre views: lo exige el contenedor. */
  const pad = (4 - (offset % 4)) % 4;
  if (pad) chunks.push(Buffer.alloc(pad));
  offset += pad;
  view.byteOffset = offset;
  view.byteLength = bytes.length;
  chunks.push(Buffer.from(bytes));
  offset += bytes.length;
});
const newBin = Buffer.concat(chunks);
if (gltf.buffers && gltf.buffers[0]) gltf.buffers[0].byteLength = newBin.length;

/* ── escritura del GLB ──────────────────────────────────────────────────── */
function pad4(buffer, filler) {
  const rem = (4 - (buffer.length % 4)) % 4;
  return rem ? Buffer.concat([buffer, Buffer.alloc(rem, filler)]) : buffer;
}
const jsonChunk = pad4(Buffer.from(JSON.stringify(gltf), 'utf8'), 0x20);
const binChunk = pad4(newBin, 0);
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + jsonChunk.length + 8 + binChunk.length, 8);
const jsonHeader = Buffer.alloc(8);
jsonHeader.writeUInt32LE(jsonChunk.length, 0);
jsonHeader.writeUInt32LE(0x4e4f534a, 4);
const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(binChunk.length, 0);
binHeader.writeUInt32LE(0x004e4942, 4);
const out = Buffer.concat([header, jsonHeader, jsonChunk, binHeader, binChunk]);

console.log(
  `\n${path.basename(input)} → ${path.basename(output)}  (max ${MAX}px, q${QUALITY}${DRY ? ', SIMULACRO' : ''})`
);
let beforeTotal = 0;
let afterTotal = 0;
for (const row of report) {
  beforeTotal += row.before;
  afterTotal += row.after;
  const sign = row.before ? Math.round((1 - row.after / row.before) * 100) : 0;
  console.log(
    `  ${row.name.padEnd(18)} ${String(Math.round(row.before / 1024)).padStart(5)} KB → ${String(Math.round(row.after / 1024)).padStart(5)} KB` +
      `  ${String(sign >= 0 ? `−${sign}` : `+${-sign}`).padStart(4)} %  ${row.note}`
  );
}
const projected = buf.length - (beforeTotal - afterTotal);
console.log(
  `  texturas ${Math.round(beforeTotal / 1024)} KB → ${Math.round(afterTotal / 1024)} KB · archivo ${Math.round(buf.length / 1024)} KB → ${Math.round(projected / 1024)} KB`
);

if (DRY) {
  console.log('  (sin escribir: --dry)');
} else {
  fs.writeFileSync(output, out);
  console.log(`  escrito ${output} (${Math.round(out.length / 1024)} KB)`);
}
fs.rmSync(tmp, { recursive: true, force: true });
