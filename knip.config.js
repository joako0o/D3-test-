/* knip.config.js — qué está de más: archivos, exports y dependencias sin usar.
 *
 * POR QUÉ EXISTE
 *   El repo tiene una carpeta `legacy/` para lo que se aparca a propósito, y
 *   una regla escrita ("lo que no se usa va a legacy/"), pero ninguna
 *   herramienta que diga si algo quedó huérfano fuera de ahí. knip recorre el
 *   grafo real de imports y responde: qué archivo no importa nadie, qué export
 *   nadie consume, qué dependencia de package.json no se usa.
 *
 * QUÉ CUENTA COMO "ENTRADA" (lo que sí se usa por definición)
 *   - js/main.js: el punto de entrada del sitio (lo carga index.html).
 *   - js/scene/impostor.js: payload diferido que main.js inyecta como <script> al degradar (ADR 0020).
 *   - js/sections/timeline-formation.js y dispersion-particulas.js: motores diferidos que se inyectan como <script> al acercarse a Resultados (ADR 0022, 0030 y 0031).
 *   - scripts/**, tools/**, tests/**: se ejecutan desde npm scripts o desde
 *     node --test; no los importa nadie, y eso no es un error.
 *
 * QUÉ SE IGNORA (y por qué)
 *   - js/lib/**, js/vendor/**: dependencias copiadas, no se editan.
 *   - js/data/**: scripts clásicos generados (window.QUOTES / CORPUS) que se
 *     cargan con <script>, no con import.
 *   - js/app.js, js/**\/*.min.js: derivados del build.
 *   - js/legacy/**: decisión documentada (js/README.md). No es un olvido, así
 *     que no se reporta; si algún día se retoma, se importa y sale del ignore.
 *
 * CÓMO SE CORRE
 *   npm run knip          (informe)
 *   npm run knip -- --fix (quita exports sin usar; revisar el diff)
 */
/* El parser de knip (oxc) intenta reservar un ArrayBuffer de varios GiB para
   "raw transfer" y en contenedores con memoria limitada aborta con
   "RangeError: Array buffer allocation failed". Se desactiva esa vía: parsea
   igual, solo un poco más lento. Se pone aquí y no en el script npm porque
   así funciona igual en Linux, macOS y Windows (sin `VAR=1 cmd`). */
process.env.KNIP_DISABLE_RAW_TRANSFER ||= '1';

export default {
  entry: [
    'js/main.js',
    'js/scene/impostor.js',
    'js/sections/timeline-formation.js',
    'js/sections/tpm-particulas.js',
    'js/sections/dispersion-particulas.js',
    'scripts/**/*.mjs',
    'tools/**/*.mjs',
    'tests/**/*.mjs',
  ],
  project: ['js/**/*.js', 'scripts/**/*.mjs', 'tools/**/*.mjs', 'tests/**/*.mjs'],
  ignore: ['js/lib/**', 'js/vendor/**', 'js/data/**', 'js/app.js', 'js/**/*.min.js', 'js/legacy/**'],
  /* three lo resuelve esbuild desde node_modules; lighthouse, puppeteer-core,
     jsdom y esbuild se usan como API o como binario desde scripts/. knip los
     ve, pero `globals` entra por eslint.config.mjs y a veces no lo detecta. */
  ignoreDependencies: [],
  /* `convert` es el binario de ImageMagick que usa scripts/optimize-glb.mjs
     para reescalar las texturas de un GLB. No es una dependencia de npm: se
     invoca con execFileSync y knip lo marca como binario no declarado. */
  ignoreBinaries: ['convert'],
};
