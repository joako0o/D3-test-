/* .dependency-cruiser.cjs — las reglas de arquitectura, ejecutables.
 *
 * POR QUÉ EXISTE
 *   js/README.md y el README raíz describen la arquitectura en prosa:
 *   "una sección no importa main.js", "el único puente con el 3D es
 *   interaction-state.js", "lo que no se usa va a legacy/". Prosa que nadie
 *   ejecuta se rompe sin que nadie lo note. Estas reglas convierten esas
 *   frases en un test: si un import las viola, `npm run deps` falla.
 *
 * QUÉ REVISA
 *   · Ciclos: dos módulos que se importan entre sí (funcionan hasta que no).
 *   · Capas: core/ (puro) no puede depender de sections/ ni de scene/.
 *   · Secciones: ninguna importa main.js; reciben lo que necesitan por firma.
 *   · 3D: solo main.js y scene/ tocan three; las secciones leen
 *     interaction-state.js y nada más.
 *   · legacy/: nada lo importa (es un aparcamiento, no una dependencia).
 *   · vendor/: código clásico; no se importa como módulo, se carga con
 *     <script> y se lee de window.
 *
 * CÓMO SE CORRE
 *   npm run deps                 (informe + código de salida)
 *   npm run deps -- --output-type dot | dot -Tsvg > deps.svg   (grafo)
 *
 * SOBRE `severity`
 *   error: rompe el build (son las reglas que el equipo ya decidió).
 *   warn:  se informa, no bloquea (transiciones que todavía se están pagando).
 */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      comment: 'Un ciclo entre módulos: se puede escribir, no se puede razonar.',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'core-no-sections-ni-scene',
      comment: 'js/core/ es lógica pura y de control: no puede depender de una sección ni de la escena 3D.',
      severity: 'error',
      from: { path: '^js/core/' },
      to: { path: '^(js/sections|js/scene|js/main\\.js)' },
    },
    {
      name: 'secciones-no-importan-main',
      comment:
        'Una sección recibe quotes/openQuote/closeQuotePanel por firma. Importar main.js la hace intestable y crea un ciclo.',
      severity: 'error',
      from: { path: '^js/sections/' },
      to: { path: '^js/main\\.js$' },
    },
    {
      name: 'secciones-no-tocan-three',
      comment: 'El único puente entre las secciones y el 3D es js/core/interaction-state.js.',
      severity: 'error',
      from: { path: '^js/sections/' },
      to: { path: '^(three|js/scene)' },
    },
    {
      name: 'nada-importa-legacy',
      comment: 'js/legacy/ es un aparcamiento: si algo lo importa, deja de estar aparcado y hay que moverlo a su capa.',
      severity: 'error',
      from: { pathNot: '^js/legacy/' },
      to: { path: '^js/legacy/' },
    },
    {
      name: 'vendor-no-se-importa',
      comment: 'js/vendor/ son scripts clásicos (gsap, d3, Lenis): se cargan con <script> y se leen de window.',
      severity: 'error',
      from: { pathNot: '^js/vendor/' },
      to: { path: '^js/vendor/' },
    },
    {
      name: 'scripts-no-importan-la-app',
      comment:
        'Los scripts de build/medición miden el sitio desde fuera; si importan main.js dejan de ser una caja negra.',
      severity: 'warn',
      /* Excepción: las huellas de scripts/fingerprints/ IMPORTAN el módulo a
         propósito. Una huella no mide el sitio desde fuera: monta la pieza y
         compara su salida con la de antes del refactor (ADR 0007). */
      from: { path: '^(scripts|tools|tests)/', pathNot: '^scripts/fingerprints/' },
      to: { path: '^js/' },
    },
  ],
  options: {
    /* Fuera del grafo: dependencias copiadas y derivados del build. */
    exclude: {
      path: '^(node_modules|js/lib/|js/vendor/|js/app\\.js|js/data/.*\\.min\\.js|css/bundle\\.css)',
    },
    doNotFollow: { path: '^node_modules' },
    tsConfig: { fileName: 'tsconfig.json' },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default'],
    },
    reporterOptions: {
      dot: { collapsePattern: 'node_modules/(?:@[^/]+/[^/]+|[^/]+)' },
    },
  },
};
