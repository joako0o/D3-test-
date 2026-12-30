/* Compara dos huellas JSON y dice, campo por campo, qué cambió. Sale con
   código 1 si hay diferencias: así puede usarse como gate en un refactor.
   Uso: node scripts/fingerprints/compare.mjs antes.json despues.json
        [--ignore=regex]  (por defecto se ignora "draws")

   `draws` se ignora por defecto y no es pereza: cuenta draw calls por ventana
   de tiempo, y bajo rasterizado por software el número de frames de esa
   ventana cambia entre corridas idénticas (18 vs 108 en el hero). Todo lo
   demás —elementos, secciones, triggers, geometría, materiales— es
   determinista y sí se compara. */
import fs from 'node:fs';

const args = process.argv.slice(2);
const optIgnore = args.find((a) => a.startsWith('--ignore='));
const ignore = new RegExp(optIgnore ? optIgnore.slice('--ignore='.length) : 'draws');
const [aPath, bPath] = args.filter((a) => !a.startsWith('--'));
if (!aPath || !bPath) {
  console.error('Uso: node scripts/fingerprints/compare.mjs antes.json despues.json');
  process.exit(2);
}
const a = JSON.parse(fs.readFileSync(aPath, 'utf8'));
const b = JSON.parse(fs.readFileSync(bPath, 'utf8'));

const diffs = [];
let ignored = 0;
const walk = (x, y, path) => {
  if (JSON.stringify(x) === JSON.stringify(y)) return;
  const isObj = x && y && typeof x === 'object' && typeof y === 'object';
  if (Array.isArray(x) && Array.isArray(y) && x.length === y.length) {
    for (let i = 0; i < x.length; i += 1) walk(x[i], y[i], `${path}[${i}]`);
    return;
  }
  if (isObj && !Array.isArray(x) && !Array.isArray(y)) {
    for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) walk(x[k], y[k], `${path}.${k}`);
    return;
  }
  const brief = (v) => {
    const t = JSON.stringify(v);
    return t && t.length > 90 ? `${t.slice(0, 90)}…` : t;
  };
  if (ignore.test(path)) {
    ignored += 1;
    return;
  }
  diffs.push(`${path || '(raíz)'}: ${brief(x)} → ${brief(y)}`);
};

walk(a, b, '');
if (!diffs.length) {
  console.log(
    `Huellas idénticas: ${aPath} = ${bPath}` +
      (ignored ? ` (${ignored} campo(s) ruidoso(s) ignorado(s): ${ignore})` : '')
  );
  process.exit(0);
}
console.log(`Huellas DISTINTAS (${diffs.length} campo(s)):`);
for (const d of diffs.slice(0, 40)) console.log(`  ${d}`);
if (diffs.length > 40) console.log(`  … y ${diffs.length - 40} más`);
process.exit(1);
