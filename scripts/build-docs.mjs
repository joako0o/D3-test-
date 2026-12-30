/* build-docs.mjs — la referencia que no se escribe a mano.
 *
 * POR QUÉ EXISTE
 *   Dos cosas de la documentación se desincronizan solas:
 *     1. La lista de `npm run …`. Vive en package.json y se copia a mano en el
 *        README; cada script nuevo deja la copia vieja.
 *     2. Los enlaces relativos entre documentos. Al mover un archivo, el enlace
 *        queda apuntando al vacío y nadie lo nota hasta que alguien lo pulsa.
 *   Este script genera la primera y verifica los segundos. Con `--check` no
 *   escribe nada: sale con código 1 si el archivo generado quedó viejo o si un
 *   enlace relativo no existe, así que CI lo puede exigir.
 *
 * QUÉ GENERA
 *   docs/referencia/scripts.md — una tabla con cada script, su comando y una
 *   descripción de una línea. La descripción sale del propio script: si el
 *   comando es `npm run x`, se busca la cabecera del archivo que ejecuta; si no
 *   se encuentra, se deja el comando tal cual (mejor vacío que inventado).
 *
 * QUÉ VERIFICA
 *   · Enlaces relativos en README.md, docs/**, js/README.md, css/README.md,
 *     fonts/README.md, figures/README.md y data/fase-2/docs/*.md.
 *   · Se ignoran: http(s), mailto, anclas puras (#…), y los enlaces dentro de
 *     bloques de código (``` … ```).
 *
 * USO
 *   npm run docs             # regenera docs/referencia/scripts.md
 *   npm run docs -- --check  # falla si está viejo o hay un enlace roto
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const OUT = path.join(ROOT, 'docs/referencia/scripts.md');

/* ── 1. Referencia de scripts ─────────────────────────────────────────── */

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

/* Descripción de un archivo propio, leída de su cabecera:
     · `/* nombre — descripción`  (JS de este repo)
     · `# nombre — descripción`   (Python con shebang)
     · primera línea del docstring ("""…""")
   Un comando puede encadenar varios (`check`): se juntan sus descripciones. */
function describeFile(file) {
  const abs = path.join(ROOT, file);
  if (!fs.existsSync(abs)) return null;
  const head = fs.readFileSync(abs, 'utf8').slice(0, 800);
  const block = head.match(/(?:\/\*+|#)\s*[\w.-]+\.(?:mjs|js|py)\s*—\s*([^\n]+)/);
  if (block) return block[1].replace(/\s*\*\/\s*$/, '').trim();
  const docstring = head.match(/"""([^\n]+)/);
  if (docstring) return docstring[1].trim();
  return null;
}

function describeTarget(command) {
  const files = [...command.matchAll(/(?:node|python3?)\s+([\w./-]+\.(?:mjs|js|py))/g)].map((m) => m[1]);
  const descriptions = [...new Set(files.map(describeFile).filter(Boolean))];
  return descriptions.length ? descriptions.join(' · ') : null;
}

/* Comandos que no apuntan a un archivo propio (encadenan otros scripts o son
   una herramienta externa). La descripción es de una línea a propósito. */
const NOTES = {
  lint: 'ESLint sobre el código propio (errores reales, no estilo).',
  'format:check': 'Prettier sobre scripts/, tools/ y JSON (no toca js/ ni css/).',
  format: 'reescribe con Prettier lo que revisa format:check.',
  types: 'TypeScript en modo checkJs sobre js/core, js/sections y js/scene.',
  deps: 'reglas de arquitectura: ciclos, capas, legacy, vendor.',
  cpd: 'duplicación con techo (jscpd).',
  verify: 'todo lo automático que no necesita navegador, en orden.',
  docs: 'regenera docs/referencia/scripts.md y verifica enlaces relativos.',
  prestart: 'regenera CSS y JS antes de arrancar.',
  predev: 'regenera CSS y JS antes de arrancar.',
  test: 'datos (unittest) + unidad (node:test).',
  'test:browser': 'pruebas que necesitan navegador real (Puppeteer).',
};

const rows = Object.entries(pkg.scripts).map(([name, command]) => ({
  name,
  command,
  description: describeTarget(command) || NOTES[name] || '—',
}));

const table = [
  '# Referencia de scripts',
  '',
  '<!-- GENERADO por scripts/build-docs.mjs. No editar a mano: `npm run docs`. -->',
  '',
  `Hay ${rows.length} scripts en \`package.json\`. La columna "qué hace" sale de la`,
  'cabecera del archivo que ejecuta cada uno; si aparece "—" es que el comando no',
  'apunta a un archivo propio (una herramienta externa) y conviene documentarlo aquí.',
  '',
  '| Script | Comando | Qué hace |',
  '| --- | --- | --- |',
  ...rows.map(
    (row) => `| \`${row.name}\` | \`${row.command.replace(/\|/g, '\\|')}\` | ${row.description.replace(/\|/g, '\\|')} |`
  ),
  '',
  '## Orden recomendado antes de subir',
  '',
  '```bash',
  'npm run verify     # lint + tipos + arquitectura + duplicación + muerto + tamaño + presupuesto',
  'npm run check      # build de CSS/JS al día + humo en jsdom',
  'npm test           # datos + unidad + navegador (este último, aparte: npm run test:browser)',
  '```',
  '',
  'Los tres tienen que pasar. `verify` es rápido (segundos) y no necesita navegador;',
  '`check` y `test` son la red que sí ejecuta el sitio.',
  '',
].join('\n');

/* ── 2. Enlaces relativos ─────────────────────────────────────────────── */

const DOC_FILES = [
  'README.md',
  'js/README.md',
  'css/README.md',
  'fonts/README.md',
  'figures/README.md',
  'data/fase-2/README.md',
  'data/fase-2/docs/CODEBOOK.md',
  'data/fase-2/docs/METODOLOGIA_Y_BENCHMARK.md',
  'data/fase-2/docs/RESULTADOS_LIMITACIONES.md',
];
for (const entry of fs.readdirSync(path.join(ROOT, 'docs'), { withFileTypes: true })) {
  if (entry.isDirectory()) {
    for (const inner of fs.readdirSync(path.join(ROOT, 'docs', entry.name))) {
      if (inner.endsWith('.md')) DOC_FILES.push(`docs/${entry.name}/${inner}`);
    }
  } else if (entry.name.endsWith('.md')) {
    DOC_FILES.push(`docs/${entry.name}`);
  }
}

const broken = [];
for (const rel of DOC_FILES) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) continue;
  const text = fs.readFileSync(abs, 'utf8');
  /* Quita bloques de código para no validar ejemplos. */
  const withoutCode = text.replace(/```[\s\S]*?```/g, '');
  const linkRe = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let match;
  while ((match = linkRe.exec(withoutCode))) {
    const target = match[1];
    if (/^(https?:|mailto:|#|\/\/)/.test(target)) continue;
    const clean = decodeURIComponent(target.split('#')[0]);
    if (!clean) continue;
    const resolved = path.resolve(path.dirname(abs), clean);
    if (!fs.existsSync(resolved)) broken.push({ from: rel, target });
  }
}

/* ── 3. Salida ────────────────────────────────────────────────────────── */

const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';

if (check) {
  let failed = false;
  if (current !== table) {
    console.error('docs/referencia/scripts.md está desactualizado: corre `npm run docs`.');
    failed = true;
  }
  if (broken.length) {
    console.error(`\n${broken.length} enlace(s) relativo(s) roto(s):`);
    for (const item of broken) console.error(`  · ${item.from} → ${item.target}`);
    failed = true;
  }
  if (failed) process.exit(1);
  console.log(
    `docs al día: ${rows.length} scripts documentados, ${DOC_FILES.length} archivos revisados, 0 enlaces rotos.`
  );
} else {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, table);
  console.log(`Escrito ${path.relative(ROOT, OUT)} (${rows.length} scripts).`);
  if (broken.length) {
    console.log(`\nAviso: ${broken.length} enlace(s) relativo(s) roto(s) en docs:`);
    for (const item of broken) console.log(`  · ${item.from} → ${item.target}`);
  }
}
