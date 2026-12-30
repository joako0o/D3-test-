/* check-code-health.mjs — el tamaño de las funciones, con trinquete.
 *
 * POR QUÉ EXISTE
 *   "Las funciones deben ser cortas" es una regla que nadie discute y que se
 *   rompe sin darse cuenta: una función de 40 líneas crece 20 en un PR, luego
 *   30 en otro, y un día tiene 385. Medir una vez no sirve; lo que sirve es un
 *   número que no pueda empeorar.
 *
 *   Este script mide las funciones del código propio y las compara con
 *   `code-health-baseline.json`. Tres casos fallan:
 *     1. Una función que NO está en la línea base pasa de MAX_LINES.
 *     2. Una función que SÍ está crece por encima de lo registrado.
 *     3. La línea base menciona una función que ya no existe (entrada podrida:
 *        hay que actualizarla, no dejarla ahí para siempre).
 *
 *   Las excepciones son deuda declarada, con nombre y número: se ven en el
 *   archivo, no se esconden en un umbral global alto. Cuando una se parte, se
 *   borra su entrada y el techo efectivo baja.
 *
 * QUÉ MIDE (y qué no)
 *   Líneas por función (declaraciones `function`, métodos de objeto y
 *   `const x = (...) => {}`). NO mide complejidad ciclomática ni anidamiento:
 *   eso lo dirá ESLint el día que se activen esas reglas, y mezclarlo aquí
 *   daría un número que no se sabe interpretar.
 *
 * USO
 *   npm run health
 *   npm run health -- --update     # reescribe la línea base (revisar el diff)
 *   npm run health -- --max=80     # prueba un techo más estricto sin tocar nada
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASELINE = path.join(ROOT, 'code-health-baseline.json');
const args = process.argv.slice(2);
const update = args.includes('--update');
const maxArg = args.find((a) => a.startsWith('--max='));
const MAX_LINES = maxArg ? Number(maxArg.split('=')[1]) : 120;

/* Código propio: fuera three.js, vendor, derivados y lo aparcado. */
const DIRS = ['js', 'scripts', 'tools'];
const EXCLUDE = [/^js\/lib\//, /^js\/vendor\//, /^js\/app\.js$/, /^js\/legacy\//, /\.min\.js$/];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) walk(rel, out);
    else if (/\.(mjs|js)$/.test(entry.name) && !EXCLUDE.some((re) => re.test(rel))) out.push(rel);
  }
  return out;
}

/* Reemplaza comentarios y strings por espacios conservando los saltos de línea,
   para que el conteo de llaves no se confunda con un `{` dentro de un texto. */
function mask(source) {
  let out = '';
  let i = 0;
  const keepNewlines = (text) => text.replace(/[^\n]/g, ' ');
  while (i < source.length) {
    const two = source.slice(i, i + 2);
    if (two === '//') {
      const end = source.indexOf('\n', i);
      const stop = end === -1 ? source.length : end;
      out += keepNewlines(source.slice(i, stop));
      i = stop;
    } else if (two === '/*') {
      const end = source.indexOf('*/', i + 2);
      const stop = end === -1 ? source.length : end + 2;
      out += keepNewlines(source.slice(i, stop));
      i = stop;
    } else if (source[i] === '"' || source[i] === "'" || source[i] === '`') {
      const quote = source[i];
      let j = i + 1;
      while (j < source.length) {
        if (source[j] === '\\') j += 2;
        else if (source[j] === quote) break;
        else j += 1;
      }
      out += keepNewlines(source.slice(i, j + 1));
      i = j + 1;
    } else {
      out += source[i];
      i += 1;
    }
  }
  return out;
}

const FUNCTION_RE = new RegExp(
  [
    String.raw`(?:^|\n)[ \t]*(?:export\s+)?(?:async\s+)?function\s+([A-Za-z0-9_$]+)\s*\(`,
    String.raw`(?:^|\n)[ \t]*(?:export\s+)?(?:const|let)\s+([A-Za-z0-9_$]+)\s*=\s*(?:async\s*)?\([^)]*\)\s*=>`,
    String.raw`(?:^|\n)[ \t]*(?:export\s+)?(?:const|let)\s+([A-Za-z0-9_$]+)\s*=\s*(?:async\s+)?function`,
  ].join('|'),
  'g'
);

function measure(rel) {
  const source = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const masked = mask(source);
  const found = [];
  let match;
  while ((match = FUNCTION_RE.exec(masked))) {
    const name = match[1] || match[2] || match[3];
    const startLine = masked.slice(0, match.index).split('\n').length;
    let j = masked.indexOf('{', match.index);
    if (j === -1) continue;
    /* Salta los parámetros por defecto que puedan contener llaves. */
    let depth = 0;
    for (; j < masked.length; j += 1) {
      if (masked[j] === '{') depth += 1;
      else if (masked[j] === '}') {
        depth -= 1;
        if (depth === 0) break;
      }
    }
    const endLine = masked.slice(0, j).split('\n').length;
    found.push({ file: rel, name, lines: endLine - startLine + 1, startLine });
  }
  return found;
}

const functions = DIRS.flatMap((dir) => walk(dir)).flatMap(measure);
const baseline = fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, 'utf8')) : { exceptions: [] };
const known = new Map(baseline.exceptions.map((e) => [`${e.file}::${e.name}`, e]));

const offenders = functions.filter((fn) => fn.lines > MAX_LINES).sort((a, b) => b.lines - a.lines);
const grown = offenders.filter((fn) => {
  const previous = known.get(`${fn.file}::${fn.name}`);
  return !previous || fn.lines > previous.lines;
});
const stale = baseline.exceptions.filter(
  (entry) => !functions.some((fn) => fn.file === entry.file && fn.name === entry.name)
);

const lines = functions.map((fn) => fn.lines).sort((a, b) => a - b);
const median = lines.length ? lines[Math.floor(lines.length / 2)] : 0;

console.log(`\nSalud del código: ${functions.length} funciones en ${DIRS.join('/, ')}/ · techo ${MAX_LINES} líneas\n`);
console.log(`  mediana por función: ${median} líneas`);
console.log(`  funciones por encima del techo: ${offenders.length}\n`);

if (offenders.length) {
  console.log(`${'Función'.padEnd(32)} ${'archivo'.padEnd(28)} ${'líneas'.padStart(7)}  estado`);
  console.log('─'.repeat(82));
  for (const fn of offenders) {
    const key = `${fn.file}::${fn.name}`;
    const previous = known.get(key);
    const status = !previous
      ? 'NUEVA: no está en la línea base'
      : fn.lines > previous.lines
        ? `CRECIÓ: ${previous.lines} → ${fn.lines}`
        : `excepción declarada (${previous.lines})`;
    console.log(`${fn.name.padEnd(32)} ${fn.file.padEnd(28)} ${String(fn.lines).padStart(7)}  ${status}`);
  }
  console.log('─'.repeat(82));
}

if (stale.length) {
  console.log('\nLínea base con entradas que ya no existen (¿función renombrada o partida?):');
  for (const entry of stale) console.log(`  · ${entry.file}::${entry.name} (${entry.lines})`);
}

if (update) {
  const exceptions = offenders.map((fn) => ({ file: fn.file, name: fn.name, lines: fn.lines }));
  fs.writeFileSync(
    BASELINE,
    JSON.stringify({ updated: new Date().toISOString().slice(0, 10), exceptions }, null, 2) + '\n'
  );
  console.log(`\nLínea base reescrita: ${path.relative(ROOT, BASELINE)} (revisar el diff antes de subir).\n`);
  process.exit(0);
}

if (grown.length) {
  console.log(`\n${grown.length} función(es) fuera de presupuesto. Parte la función o, si la excepción es legítima,`);
  console.log('añádela a code-health-baseline.json en el mismo PR (se ve en el diff y se puede discutir).\n');
  process.exit(1);
}

if (stale.length) {
  console.log('\nActualiza la línea base con `npm run health -- --update` para no arrastrar entradas muertas.\n');
  process.exit(1);
}

console.log('\nSin regresiones de tamaño: nada nuevo por encima del techo.\n');
