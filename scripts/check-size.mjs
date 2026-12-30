/* check-size.mjs — el peso de lo que se publica, con techo y código de salida.
 *
 * POR QUÉ EXISTE
 *   Lighthouse dice cuánto pesa la página hoy; nada impide que mañana pese
 *   100 KiB más. `npm run lh` es un diagnóstico (y en este sandbox pinta con
 *   SwiftShader, así que su puntaje es un suelo), no una puerta. Este script
 *   sí es una puerta: compara cada recurso con `budgets.json` y sale con
 *   código 1 si alguno lo pasa.
 *
 * QUÉ MIDE
 *   · mode "gzip": comprime el archivo al vuelo, que es lo que viaja.
 *   · mode "raw":  tamaño en disco (woff2, glb y jpg ya vienen comprimidos).
 *   Los globs (`fonts/*.woff2`) suman todos los archivos que coinciden.
 *
 * QUÉ NO MIDE
 *   · Lo que el servidor sirva con brotli en vez de gzip (GitHub Pages usa
 *     brotli para texto): ahí el número real es MENOR que este. El presupuesto
 *     es un techo conservador, no una promesa.
 *   · El coste de CPU de parsear el JS, que no depende del peso.
 *
 * USO
 *   npm run size
 *   npm run size -- --json=.shots/size.json
 *   npm run size -- --budget=false        # solo informa
 *
 * MANTENIMIENTO
 *   Si un recurso cambia de nombre o se añade uno nuevo que la página carga en
 *   la portada, se añade a budgets.json. Un archivo que no existe cuenta como
 *   0 y avisa: el presupuesto no se "pasa solo" porque alguien renombró algo.
 */

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const jsonArg = args.find((a) => a.startsWith('--json='));
const enforce = !args.includes('--budget=false');

const budgets = JSON.parse(fs.readFileSync(path.join(ROOT, 'budgets.json'), 'utf8'));

/** Expande un glob simple (`dir/*.ext`) o devuelve la ruta si existe. */
function expand(pattern) {
  if (!pattern.includes('*')) {
    const abs = path.join(ROOT, pattern);
    return fs.existsSync(abs) ? [abs] : [];
  }
  const dir = path.dirname(pattern);
  const filePattern = path.basename(pattern);
  const absDir = path.join(ROOT, dir);
  if (!fs.existsSync(absDir)) return [];
  const re = new RegExp('^' + filePattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
  return fs
    .readdirSync(absDir)
    .filter((name) => re.test(name))
    .map((name) => path.join(absDir, name));
}

function sizeOf(file, mode) {
  const buffer = fs.readFileSync(file);
  return mode === 'gzip' ? zlib.gzipSync(buffer, { level: 9 }).length : buffer.length;
}

const rows = [];
let failed = 0;

for (const entry of budgets.entries) {
  const files = entry.files.flatMap(expand);
  const missing = files.length === 0;
  const bytes = files.reduce((total, file) => total + sizeOf(file, entry.mode), 0);
  const kib = bytes / 1024;
  const over = kib > entry.budgetKiB;
  if (over) failed += 1;
  rows.push({
    name: entry.name,
    mode: entry.mode,
    files: files.length,
    kib: Number(kib.toFixed(1)),
    budget: entry.budgetKiB,
    over,
    missing,
  });
}

const pad = (value, width) => String(value).padStart(width);
console.log(`\nPresupuesto de peso (${enforce ? 'con techo' : 'solo informe'})\n`);
console.log(`${'Recurso'.padEnd(22)} ${'modo'.padEnd(5)} ${pad('peso', 9)} ${pad('techo', 9)}  estado`);
console.log('─'.repeat(62));
for (const row of rows) {
  const status = row.missing ? 'SIN ARCHIVOS (¿renombrado?)' : row.over ? 'PASA EL TECHO' : 'ok';
  console.log(
    `${row.name.padEnd(22)} ${row.mode.padEnd(5)} ${pad(`${row.kib} KiB`, 9)} ${pad(`${row.budget} KiB`, 9)}  ${status}`
  );
}
console.log('─'.repeat(62));

const detail = rows.filter((row) => row.over || row.missing);
if (detail.length) {
  console.log('');
  for (const row of detail) {
    if (row.over) {
      console.log(
        `  · ${row.name}: ${row.kib} KiB > ${row.budget} KiB (${(row.kib - row.budget).toFixed(1)} KiB de más)`
      );
    }
    if (row.missing) console.log(`  · ${row.name}: ningún archivo coincide con el glob de budgets.json`);
  }
}

if (jsonArg) {
  const out = path.resolve(ROOT, jsonArg.split('=')[1]);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ date: new Date().toISOString(), rows }, null, 2));
  console.log(`\nJSON: ${path.relative(ROOT, out)}`);
}

if (failed && enforce) {
  console.log(`\n${failed} recurso(s) por encima del presupuesto. Qué se saca, no cuánto se sube.\n`);
  process.exit(1);
}
console.log('\nTodo dentro del presupuesto.\n');
