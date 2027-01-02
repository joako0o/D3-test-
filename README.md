# In the Room Where Monetary Policy Happens

Exploración interactiva de once años de reuniones de política monetaria en Chile (2005-2015). Un scrollytelling que combina datos textuales con indicadores macroeconómicos tradicionales.

## Stack

- **Three.js** — Renderizado 3D de moneda y puerta del Banco Central
- **GSAP ScrollTrigger** — Animaciones vinculadas al scroll
- **D3.js** — Visualización de datos (timeline, ejes)
- **Lenis** — Scroll suave
- **SplitText** — Animación de texto carácter por carácter

## Cómo ejecutar

```bash
npm start            # servidor estático en http://localhost:8000 (regenera CSS y JS)
npm run build:css    # rehace css/bundle.css a partir de css/*.css (lo corre npm start)
npm run build:js     # bundlea js/main.js + three.js en js/app.js (lo corre npm start)
npm run data:fase3   # regenera js/data/fase3.js + fase3-citas.js desde data/fase-2/ y los minifica
npm run impostors    # regenera assets/impostor/*.webp desde los GLB del hero (solo si cambió uno; ADR 0020)
npm run check        # arranca el sitio fuera del navegador y avisa si algo revienta
npm run shots        # capturas reales de cada sección (necesita npm start)
npm run hero:check   # mide la portada en 12 viewports y falla si la moneda pisa el título
npm run perf         # mide la fluidez del hilo principal haciendo scroll (ver § Fluidez)
npm run startup      # qué bloquea el hilo principal mientras la página ARRANCA
npm run perf:mint    # ¿gira la acuñación de la cortina de carga o se congela a la vista?
npm run perf:early   # aísla el coste del TRAMO INICIAL apagando un sospechoso cada vez
npm run perf:ambient # comprueba que el halo dorado se pinta igual que antes
npm run perf:willchange # comprueba que el halo no deja una capa de GPU retenida
npm run lh           # Lighthouse real contra el sitio: puntaje y auditorías que restan
npm test             # tests unitarios (node:test): período, taxonomía, eje de citas

# Verificaciones que no necesitan navegador (segundos):
npm run verify       # todas las de abajo, en orden; es la que tiene que estar en verde
npm run lint         # ESLint: variables sin definir, imports sin usar, código inalcanzable…
npm run format:check # Prettier sobre scripts/, tools/ y los JSON (format → los reescribe)
npm run types        # TypeScript en modo checkJs sobre core/, sections/ y scene/
npm run deps         # arquitectura: ciclos, core→sections, nada importa legacy/ ni vendor/
npm run cpd          # duplicación con techo (jscpd)
npm run knip         # archivos, exports y dependencias sin usar
npm run health       # tamaño de funciones contra code-health-baseline.json
npm run size         # peso de lo publicado contra budgets.json
npm run docs         # regenera docs/referencia/scripts.md y verifica enlaces relativos
```

La referencia de cada script, con qué hace y qué no, está generada en
[`docs/referencia/scripts.md`](docs/referencia/scripts.md). El índice de la
documentación (qué leer y en qué orden) está en [`docs/README.md`](docs/README.md).

La integración continua está lista para activar: `docs/ci-github-actions.yml`
es el workflow completo (corre `npm ci`, lint, formato, tests, build y
`npm run check` en cada push a `main` y en cada PR); para encenderlo basta
copiarlo a `.github/workflows/ci.yml` desde la web de GitHub.

`npm run check` necesita las dependencias de desarrollo una sola vez
(`npm install`).

**Hay dos pasos de build, y son de una línea cada uno**: `npm run build:css`
junta los archivos de `css/` en `css/bundle.css`, y `npm run build:js`
bundlea `js/main.js` + three.js (tree-shaken) + addons + secciones en
**`js/app.js`** y minifica `quotes.js` (ver § Rendimiento de carga). Los dos
los corre `npm start` automáticamente y `npm run check` falla si te olvidas de
correrlos. La regla es la misma en los dos casos: **los fuentes (`css/*.css` y
`js/*.js`) son la única verdad que se edita; los derivados (`css/bundle.css`,
`js/app.js`, `js/data/quotes.min.js` y `js/impostor.min.js`) se regeneran y se
publican**. Los sprites de `assets/impostor/` también son derivados —de los
GLB del hero— y solo se regeneran con `npm run impostors` cuando cambia uno
de esos GLB. HTML, GLB y fuentes son lo que hay en el repo: se publica tal cual.

### Calidad de código y SEO

- **ESLint** (`eslint.config.mjs`): solo reglas que cazan errores reales; las
  bibliotecas copiadas (three.js, loaders, `js/vendor/`) quedan fuera. Debe
  terminar en `0 problems` antes de subir.
- **Prettier** (`.prettierrc.json`, `.prettierignore`): formatea `scripts/`,
  `tools/` y los JSON. Los fuentes de `js/` y `css/` están excluidos a
  propósito: tienen comentarios alineados a mano y un reformateo masivo solo
  ensuciaría el historial. `.editorconfig` fija sangría/EOL para cualquier editor.
- **Tipos** (`npm run types`, `tsconfig.json`): `tsc` en modo `allowJs` +
  `checkJs` sobre `js/core/`, `js/sections/` y `js/scene/`. No hay archivos
  `.ts`: los tipos se escriben en JSDoc donde importan y el código sigue
  ejecutándose igual. Los globales de vendor y de `window` se declaran en
  `js/types/globals.d.ts`. Ver [ADR 0006](docs/decisiones/0006-jsdoc-y-checkjs.md).
- **Arquitectura** (`npm run deps`, `.dependency-cruiser.cjs`): las reglas que
  el README cuenta en prosa, ejecutables — sin ciclos, `core/` no importa
  `sections/` ni `scene/`, una sección no importa `main.js` ni `three`, nada
  importa `legacy/`, y `vendor/` no se importa como módulo.
- **Código muerto y duplicación** (`npm run knip`, `npm run cpd`): knip busca
  archivos, exports y dependencias que nadie usa; jscpd mide duplicación con un
  techo. `legacy/` queda fuera de knip a propósito (es un aparcamiento
  declarado, no un olvido).
- **Presupuestos** (`npm run size`, `npm run health`): `budgets.json` pone techo
  al peso de lo publicado (gzip para texto, crudo para glifos/GLB) y
  `code-health-baseline.json` al tamaño de las funciones (120 líneas; las seis
  excepciones actuales están listadas con su número). Los dos fallan el build
  cuando empeoran. Regla: **si un cambio necesita más presupuesto, se discute
  qué se saca, no cuánto se sube el número.** Ver
  [ADR 0005](docs/decisiones/0005-presupuestos-medidos.md).
- **Documentación** (`npm run docs`, `docs/`): `docs/README.md` es el índice;
  `docs/referencia/scripts.md` se genera desde `package.json` (no se escribe a
  mano); `docs/decisiones/` guarda los ADR —contexto, decisión, alternativas y
  consecuencias—; `docs/rendimiento/` guarda el método y la línea base con
  fecha. `npm run docs -- --check` falla si la referencia quedó vieja o si un
  enlace relativo apunta a un archivo que no existe.
- **Lighthouse** (`npm run lh`, o Chrome → F12 → pestaña *Lighthouse*): la
  referencia es accesibilidad 100 · buenas prácticas 100 · SEO 100.
  `npm run lh` corre el Lighthouse de verdad e imprime las cinco métricas que
  deciden el puntaje (LCP 25 % · TBT 30 % · CLS 25 % · FCP 10 % · SI 10 %) y
  las auditorías que restan, ordenadas por ahorro estimado. Contra la URL
  definitiva: `npm run lh -- --origin=<origen>` (la pieza es todavía un
  laboratorio sin dominio; se añadirá cuando se publique).
  **Ojo con el número del sandbox:** ese Chromium pinta con SwiftShader, así
  que el raster cuesta mucho más que en una GPU real y el puntaje que sale
  aquí es un SUELO, no el de producción. Lo que sí se transfiere tal cual es
  el diagnóstico —qué archivo pesa de más, qué bloquea el render, qué fuente
  es el LCP—, porque eso es propiedad del código y no de la GPU.
- **Investigación previa** (`docs/INVESTIGACION_CALIDAD_Y_RENDIMIENTO.md`):
  qué se sabe hoy de código limpio, funciones, documentación y rendimiento web,
  qué herramientas existen, cuáles le sirven a este repo y en qué orden, con el
  diagnóstico medido (tamaño de funciones, peso real servido, código muerto) y
  una tabla de presupuestos propuesta. Se lee antes de abrir un frente nuevo.
- **SEO**: `robots.txt`, Open Graph + Twitter Card y datos estructurados
  JSON-LD (`WebPage` + `Dataset`) en `index.html`. La pieza es un laboratorio
  sin URL pública todavía: no lleva `<link rel=canonical>`, `og:url`, `og:image`
  ni `sitemap.xml` con dominio; se añaden al publicar en el destino oficial
  (junto con `og-image.jpg`, que queda en el árbol para entonces).

### Móvil

- Las reglas de teléfono viven en `css/20-breakpoints.css` (`≤768`, `≤600`,
  `≤430`, y `≤430 × alto ≤620`). Contrato que hay que conservar:
  - Los contenedores fijados con `overflow-y:auto` (`.timeline-pin-wrapper`,
    `.voices-pin-wrapper`, `.acts-pin-wrapper`) llevan `overscroll-behavior:
    auto` en móvil. Con `contain` el dedo desplaza el interior hasta el tope
    y la página deja de avanzar (trampa de scroll); en escritorio la rueda
    encadena igual, por eso no se notaba.
  - Pipeline horizontal: cada panel mide `84vw` y el relleno lateral es
    `8vw`, así que a 0, ⅓, ⅔ y 1 del recorrido hay exactamente un panel
    centrado; `.pipe-viewport` reserva bandas para la cabecera y el riel.
  - Objetivos táctiles ≥ 32 px (chips, selector de año, filas de evidencia)
    y texto de contenido ≥ 11 px; los kickers decorativos no cuentan.
  - Táctil en el lienzo: el toque se decide en `pointerup` (un deslizamiento
    que arranca sobre la nube no abre el panel) y el radio de acierto es
    `CONFIG.interaction.touchRadiusMul` veces el del ratón. Los puntos del
    enjambre llevan un círculo de toque invisible de 28 px.
- Para comprobarlo sin teléfono: Chrome → F12 → icono de dispositivo
  (Ctrl+Shift+M), elegir *iPhone 12/13* o *Pixel 7* y recorrer la pieza con
  el ratón como si fuera un dedo. Los puntajes reales de PageSpeed Insights
  solo valen sobre la URL publicada.

## Estructura del proyecto

Cinco capas. La regla es que cada una solo puede depender de las de arriba.

| Capa | Dónde | Qué es |
|---|---|---|
| **Datos** | `js/data/quotes.js`, `js/data/corpus.js` | Las 99 citas (`window.QUOTES`) y el resumen y agregados del corpus analizable (`window.CORPUS`). Scripts clásicos generados; no se editan a mano. |
| **Configuración** | `js/core/config.js` | Todos los números de la escena. Ni una línea de lógica. |
| **Funciones puras** | `js/data/topics.js`, `js/core/utils.js` | Sin DOM, sin Three.js. Testables tal cual. |
| **Entorno** | `js/core/viewport.js` | El tamaño del lienzo. Lee el DOM, nada más. |
| **Estado compartido** | `js/core/interaction-state.js` | Lo único que las secciones y la escena 3D se dicen entre sí. |
| **Sistemas** | `js/scene/figures.js`, `js/scene/build-door.js`, `js/scene/impostor.js` | Figuras 3D (carga, apilado, placeholders), la puerta BCCh procedural con pivotes y el impostor 2.5D (escenario pre-renderizado sin WebGL; payload diferido). |
| **Secciones** | `js/sections/*.js` | Una sección de scrollytelling cada uno. Reciben sus datos por parámetro. |
| **Aplicación** | `js/main.js` | La escena, el bucle de render y el scrollytelling. |

**Las dos reglas que hacen que esto se sostenga:**

1. **Una sección no importa `main.js`.** Nunca. Lo que necesita de la
   aplicación —`quotes`, `openQuote`, `closeQuotePanel`— lo recibe en la firma
   de su `init`. Si mañana hay que probar una sección aislada, se le pasan
   datos falsos y funciona.
2. **El único puente con el 3D es `js/core/interaction-state.js`.** Nada más.
   Una sección puede querer saber qué cita está señalada; no puede tocar la
   cámara, ni las partículas, ni el renderer.

```
├── index.html              723 líneas · SOLO marcado: ni un <style>, ni un <script> con cuerpo
├── css/                    22 hojas · 4.149 líneas · el prefijo numérico ES el orden de cascada
│   └── README.md           qué hace cada hoja y por qué está en ese número
├── js/
│   ├── main.js               · escena 3D + bucle de render + scrollytelling (entrada)
│   ├── core/
│   │   ├── config.js         · cámara, luces, moneda, puerta, órbitas, La Sala, HERO
│   │   ├── interaction-state.js · el ÚNICO puente entre las secciones DOM y la escena 3D
│   │   ├── viewport.js       · getViewportSize() / isCompactWidth(), el tamaño del lienzo
│   │   ├── period.js         · período del corpus (2005–2015): constantes y helpers
│   │   └── utils.js          · particleRandom, clamp, getQuoteAxisSentiment (puros)
│   ├── scene/
│   │   ├── figures.js        · sistema de figuras (carga GLB, apila sobre pedestal, placeholders)
│   │   ├── build-door.js     · puerta BCCh procedural: respaldo si el GLB no carga (port del .py de Blender)
│   │   └── impostor.js       · degradación 2.5D: sprites pre-renderizados sin WebGL (payload js/impostor.min.js)
│   ├── data/
│   │   ├── quotes.js         · las 99 citas (dato, no código; <script> clásico)
│   │   ├── corpus.js         · resumen y agregados analizables (window.CORPUS; lo genera scripts/build-web-corpus.py)
│   │   └── topics.js         · taxonomía temática + normalización de texto (puro)
│   ├── sections/             · una sección de scrollytelling por archivo
│   │   ├── act-browser.js      · "Navegador de actas"
│   │   ├── voice-explorer.js   · "Las voces" — directorio editorial
│   │   ├── timeline.js         · "Orientación por año" (D3, serie del corpus)
│   │   └── timeline-formation.js · partículas que forman el gráfico anual (puro; payload js/timeline-formation.min.js)
│   ├── types/globals.d.ts    · declaraciones para `npm run types` (vendor clásico, window.QUOTES/CORPUS)
│   ├── lib/three/            · Three.js r160 + addons (GLTF+Draco, BufferGeometryUtils, RoomEnvironment)
│   ├── vendor/               · GSAP, ScrollTrigger, SplitText, CustomEase, D3, Lenis, Draco
│   └── legacy/               · código no importado hoy (p. ej. dissolve.js), se conserva para retomar
└── js/README.md              · mapa y convenciones del código
├── tests/                    · tests unitarios con node:test (`npm test`)
│   ├── period.test.mjs          período, corpus CSV, copy sin cifras viejas, epílogo
│   ├── topics.test.mjs          matcher por palabra (meta≠metal, peso≠pesado)
│   ├── quote-axis.test.mjs      eje hawkish/dovish, magnitud, trazabilidad id/source
│   └── timeline-formation.test.mjs formación por partículas: proporciones, determinismo, ventanas
├── LICENSE                  ISC (ver § Licencia)
├── tools/
│   ├── smoke-test.mjs     204 · `npm run check`
│   └── build_door.py         generador paramétrico de la puerta BCCh (Blender, Cycles/EEVEE)
├── scripts/
│   ├── lib/chromium.mjs    el Chromium con SwiftShader, compartido por las herramientas de abajo
│   ├── perf/measure.mjs    `npm run perf` — mide el coste del hilo principal en scroll y reposo
│   ├── perf/startup.mjs    `npm run startup` — tareas largas del arranque, con la pila que las causó
│   ├── perf/mint-curtain.mjs `npm run perf:mint` — píxeles en movimiento de la cortina de carga, captura a captura
│   ├── perf/lighthouse.mjs `npm run lh` — Lighthouse real: las 5 métricas y las auditorías que restan
│   ├── perf/early-scroll.mjs  aísla el coste del TRAMO INICIAL apagando un sospechoso cada vez
│   ├── perf/ambient-parity.mjs  comprueba que el halo se pinta igual tras el cambio de mecanismo
│   ├── perf/ambient-willchange.mjs  comprueba que el halo no retiene capa de GPU en reposo
│   ├── perf/ambient-shot.mjs    foto del hero para mirar el halo con los ojos
│   └── screenshots/
│       ├── capture.mjs     `npm run shots`
│       └── hero-check.mjs  `npm run hero:check`
├── figures/                balanza_v2.glb (149 KB) · soporte_v2.glb (17 KB) · README.md
├── monedav7-draco.glb      696 KB · la moneda (canto estriado realista; se carga en el hero)
├── Puerta_bcch_v3.glb      282 KB · la puerta BCCh que se carga hoy: hojas separadas
│                           (Puerta_Izquierda/Derecha). OJO: main.js NO usa el GLB tal
│                           cual — buildOpenableBcchDoor() descarta el muro (una losa
│                           maciza sin vano), lo reconstruye con vano y jambas, centra
│                           el pórtico, pone las bisagras en el canto de cada hoja
│                           (las del GLB están en la esquina de la caja) y separa las
│                           medallas de bronce de las hojas para fijarlas en la pared,
│                           como en el edificio real. El porqué, medido, está en el
│                           comentario BCCH_V3 de main.js.
├── tools/door-diag.html      visor de diagnóstico de la puerta BCCh: silueta con luz
│                           plana, apertura por URL, corte en planta (ver cabecera)
├── og-image.jpg             imagen para las tarjetas de redes (se usará al publicar)
├── servidor.bat             doble clic para `python -m http.server` en Windows
├── tsconfig.json            `npm run types`: checkJs sobre core/, sections/ y scene/
├── budgets.json             techos de peso (`npm run size`)
├── code-health-baseline.json  excepciones de tamaño de función (`npm run health`)
├── knip.config.js           qué es entrada y qué se ignora (`npm run knip`)
├── .dependency-cruiser.cjs  reglas de arquitectura ejecutables (`npm run deps`)
├── .jscpd.json              duplicación: alcance y techo (`npm run cpd`)
└── docs/
    ├── README.md            ÍNDICE: qué documento responde qué pregunta
    ├── como-trabajar.md     how-to: añadir sección, medir, publicar, verificar
    ├── NARRATIVA.md         el arco narrativo: qué cuenta hoy y qué debería contar
    ├── PLAN_NIVEL_PREMIUM.md hoja de ruta "nivel pagado" (fases hechas y pendientes)
    ├── ci-github-actions.yml workflow de CI listo para copiar a .github/workflows/
    ├── decisiones/          ADR 0001–0006: el porqué de cada decisión estructural
    ├── rendimiento/
    │   ├── metodo.md        qué se mide, con qué, y qué NO se puede afirmar
    │   └── linea-base.md    los números, con fecha, comando y commit
    ├── referencia/scripts.md  GENERADO desde package.json (`npm run docs`)
    └── INVESTIGACION_CALIDAD_Y_RENDIMIENTO.md
                              informe previo: herramientas, criterios medibles y plan
```

> **Lo que ya no está (limpieza 2026-09-05).** Se retiraron del árbol las
> puertas que no se cargaban —`Puerta_bcch (1).glb` (1,1 MB, export anterior),
> `puerta-draco.glb` (76 KB, su versión Draco) y `puerta-nueva-draco.glb`
> (650 KB, prueba de Meshy)—, su visor `preview-puerta.html` y los addons
> que solo ese visor usaba (`OrbitControls.js`, `Reflector.js`). Todo sigue en
> el historial de git si algún día hace falta (`git log --all -- puerta-draco.glb`).

### Mapa de `js/main.js`

Es el archivo que hay que saber recorrer. Va en este orden:

| Líneas | Región |
|---|---|
| 1–137 | imports (incl. `PERIOD_*` de `js/core/period.js`), constantes del DOM, escena, cámara, luces, estado de módulo |
| 138–267 | **tier de calidad 3D**: `deviceMemory`, GPU débil, techo de DPR, `window.__D3_PERF` |
| 268–429 | tier de calidad (cont.) + modo póster e intento impostor: qué GPU paga el 3D completo |
| 430–621 | precalentado de la escena (`warmUpScene`, texturas, introspección) |
| 622–698 | figuras de La Sala + rig de luces de la puerta (`doorLightGroup`) |
| 699–989 | rig de luces de la puerta (spotlights dedicados) |
| 990–1690 | la puerta (Acto 2): respaldo procedural, GLB `Puerta_bcch_v3`, `BCCH_V3` |
| 1690–2032 | `buildOpenableBcchDoor()`: vano, jambas, bisagras, medallas |
| 2033–2263 | enjambre de partículas (memoria trazable) |
| 2264–2979 | órbitas de La Sala + `openQuote()` + navegación por teclado |
| 2980–3072 | coreografía de cámara (`cameraChoreography`, `cameraChoreographyStops`) |
| 3157–3222 | **modo póster** (`enterPosterMode`) + intento impostor previo |
| **3223–3269** | **`animate()`** — orquestador de 19 líneas con el orden documentado |
| 3271–4318 | las 17 fases del bucle: `updateClock` … `updateFigures`, `renderScene` |
| 4319–4528 | panel de cita, layout/resize, objetivos de partículas, `get3DPosFromData` |
| 4529–4696 | `initTextToParticlePOC`, `initParticleStoryScroll`, `updateScrubber` |
| 4697–5714 | todos los `ScrollTrigger`, sección por sección, y el refresh final |

Los números envejecen a cada commit. Para regenerar el mapa:

```bash
grep -n "^   [A-ZÁÉÍÓÚÑa-z].*—\|^function animate" js/main.js
```

### Dónde va cada cosa nueva

- **Un número que cambia cómo se ve algo** → `js/core/config.js`. Si estás escribiendo
  un literal numérico en `main.js`, casi seguro es un error.
- **Una hoja de estilo nueva** → `css/NN-nombre.css` con el número que le toque
  por cascada, y anótala en `css/README.md`. El prefijo no es decorativo.
- **Marcado** → `index.html`, y nada más que marcado.
- **Una figura 3D** → `figures/` + una entrada en `FIGURE_DEFS` de `js/scene/figures.js`.
  El sistema dibuja un placeholder si el GLB aún no existe.

### Rutas: la trampa que cuesta una tarde

Se resuelven contra dos bases distintas y no hay forma de saberlo mirando:

- Los `import` de `js/main.js` se resuelven contra **`js/`**, y dentro de cada
  carpeta contra el archivo (`./core/config.js`, `./scene/figures.js`, …).
- El `importmap` apunta las dependencias de `three` en el visor de diagnóstico
  (`tools/door-diag.html`); en el sitio, los GLB, el decodificador Draco y
  las figuras se resuelven contra **`index.html`** (raíz: `figures/soporte.glb`),
  y `three` lo resuelve el bundle desde `node_modules/`.
- El CSS se resuelve contra **la hoja**, por eso `fonts.css` dice `../fonts/`.

### Deuda estructural (medida, no impresiones)

Dónde estaba el proyecto y dónde está ahora:

| Síntoma | Al empezar | Ahora |
|---|---|---|
| `main.js` acapara el código | 4.742 líneas = **88 %** del JS propio | 4.285 = **55 %** (de 7.803 líneas propias, sin three.js ni vendor) |
| Estado global suelto | **52 `let` de módulo** | **51**, y el estado compartido agrupado en objetos de `js/core/interaction-state.js` |
| Una función hace demasiado | `animate()` = 485 líneas | `animate()` = **19 líneas** (orquestador); 17 funciones `update*`/`renderScene` con el orden documentado |
| Secciones que no pertenecen ahí | 5 secciones dentro de `main.js` = **1.392 líneas** | **0** |
| El archivo base del CSS es el que más pisa | `00-tokens-base.css`: **42 `!important`** de los 68 | igual, sin tocar |
| Funciones que hacen demasiado | `animate()` = 485 líneas | **6 por encima de 120**, declaradas una por una en `code-health-baseline.json` (la mayor, `updateDoor`, 383) |

> Desde el paso 2, `main.js` volvió a crecer (3.395 → 4.285) con la puerta BCCh
> (`Puerta_bcch_v3.glb`, con hojas y bisagras propias, + la hoja procedural de
> `js/scene/build-door.js`), su rig de luces y el precalentado de shaders. Las
> secciones siguen fuera: el crecimiento es de la escena, no del scrollytelling.

`animate()` ya no es una función de ~640 líneas: es un orquestador de 19
líneas que fija el orden y delega en 17 funciones (`updateClock`,
`updateDoorProgress`, `updateInputMixes`, `updateCoin`, `updateDoor`,
`updateSwarm`, `updateFocus`, `updateParticleColors`,
`updateParticlePositions`, `updateLights`, `updateCamera`, `updateRoomLight`,
`updateFov`, `updateVeilAndFog`, `updateParticleOpacity`, `updateFigures`,
`renderScene`). Ese orden —cada fase lee lo que dejó la anterior— está escrito
en la cabecera de `animate()` y era invisible antes. La extracción fue
literal: el AST de las 92 sentencias del bucle es idéntico antes y después
(mismo orden y contenido; solo cambian los `return` que alimentan al
orquestador). **El plan de salida** está en "Lo que aún está pendiente de
ordenar".

## Cómo se trabaja en este repo

Esto está escrito porque el proyecto llegó a tener **9.077 líneas en un solo
`index.html`** (3.769 de CSS + 4.713 de JS + 588 de HTML), con 62 `!important`
y sin ninguna comprobación automática. Funcionaba, pero cada cambio era una
apuesta. Las reglas de abajo existen para que no vuelva a pasar.

El JS estaba igual de concentrado y ya no lo está: las tres secciones de
scrollytelling viven en `js/sections/`, y `main.js` bajó de 4.742 a 3.395
líneas (hoy ha vuelto a 4.285 con la puerta BCCh y su rig de luces, pero solo
código de escena, no de secciones). Lo medido está en "Deuda estructural"; lo
que queda por hacer, en el punto 5.

### 1. Cada cosa en su archivo

| Si vas a tocar… | El archivo es… |
|---|---|
| Un número de la escena 3D (cámara, luz, velocidad, tamaño) | `js/core/config.js` |
| Cómo se ve algo | el `css/*.css` de esa sección |
| El marcado de una sección | `index.html` |
| Una figura 3D, su pedestal o su escala | `js/scene/figures.js` |
| Una sección de scrollytelling (DOM, D3, listas, filtros) | `js/sections/<sección>.js` |
| Qué cita está señalada o fijada | `js/core/interaction-state.js` |
| Una función pura sin DOM ni Three.js | `js/core/utils.js` o `js/data/topics.js` |
| La escena 3D, el bucle de render o los `ScrollTrigger` | `js/main.js` |
| Una comprobación automática | `tools/` o `scripts/screenshots/` |

**`index.html` es solo marcado.** Nada de `<style>`, nada de `<script>` con
código dentro, nada de `style="..."` nuevo. Si te descubres añadiendo CSS o JS
ahí, es la señal de que estás repitiendo el problema.

**`js/core/config.js` antes que un número mágico.** Un valor que ajusta cómo se ve
la escena va con nombre en CONFIG, no incrustado a 3.000 líneas de distancia.

**Una sección nueva se escribe así**, y en este orden:

```js
// js/sections/mi-seccion.js
import { pinQuote } from '../core/interaction-state.js';   // si necesita la selección
export function initMiSeccion({ quotes, openQuote }) { // TODO lo demás, por parámetro
  const root = document.getElementById('mi-seccion');
  if (!root) return;                                   // sin su DOM, no hace nada
  …
}
```

Y en `main.js`, **la llamada va exactamente donde estaba el código**. No unas
líneas más arriba porque quede más ordenado: los `ScrollTrigger` con `pin`
cambian la altura del documento y el orden de ejecución es parte del contrato.
Esto ya rompió una sección una vez (ver el Paso 1 del punto 5).

### 2. Ejecuta `npm run check` antes de dar algo por bueno

Levanta el sitio entero en jsdom, importa `js/main.js` y falla si hay un error
de sintaxis, un import roto, una variable que no existe, un `id` del DOM que
desapareció o una excepción al arrancar. Tarda unos 15 segundos.

Lo que **no** cubre: no hay WebGL (no valida shaders ni cómo se ve nada) ni
`Worker` (los GLB con Draco no llegan a decodificarse — los dos mensajes
`Worker is not defined` son esperados y no cuentan como error). No sustituye
abrir la página; sustituye descubrir en producción que un `const` mal escrito
dejó la pantalla en negro.

### 3. La portada se compone contra el título, no con números mágicos

La moneda la dibuja WebGL sobre un `<canvas>` a pantalla completa; el titular
lo maqueta el CSS. Son dos sistemas que no se ven el uno al otro, así que nada
impide que se solapen — y durante un tiempo se solapaban en móvil apaisado.

La regla, implementada en `getHeroBand()` / `getHeroCoinFrame()` de
`js/main.js` y documentada con diagrama en `js/core/config.js` → `HERO`:

> La moneda vive dentro de la **banda libre**: el hueco entre la barra de
> marca y el borde real del titular, medido del DOM (`offsetTop`) en cada
> resize. Su diámetro es una fracción de esa banda, no del viewport.

Dos trampas que cuestan tiempo si no se saben:

1. **`CONFIG.coin.baseY` no mueve la moneda en pantalla.** La cámara del hero
   apunta a `coin.baseY`, así que subirlo sube la cámara con él y la moneda se
   queda donde estaba. Lo que sí mueve la moneda es la **mira** de la cámara,
   en el bloque `lockupCamMix` de `animate()`. `coin.baseY` solo decide a qué
   altura queda la puerta detrás.
2. **`getHeroCoinFrame()` lee `offsetTop`, o sea que fuerza un reflow.** No se
   puede llamar por frame: `applyCoinScale()` la cachea en `heroCoinFrame` y
   `animate()` lee la copia.

Al tocar cualquier número del hero, o el CSS del titular, pasa
`npm run hero:check`. Prueba valores en caliente sin editar nada:
`localhost:8000/?coinFill=0.78&coinAnchor=0.44&coinGap=0.05`.

### 4. Accesibilidad: lo que hay que mantener

No es un extra, y ya está construido. Al añadir cosas:

- **Todo lo interactivo tiene que funcionar con teclado.** Si algo solo
  responde al ratón —sobre todo dentro del `<canvas>`— necesita un equivalente
  real en el DOM. Hay dos patrones ya hechos para copiar: `#roomVoiceNav`
  (botones para las voces en órbita) y `.axes-data-mark` con `tabindex="0"`
  en el gráfico D3.
- **Contraste mínimo 4,5:1** sobre `--color-bg`. Cuidado con apilar `opacity`
  sobre un color ya tenue: `opacity: 0.62` es el suelo con
  `--color-text-primary`.
- **Si nace oculto para animarse, tiene que estar cubierto por
  `css/noscript.css`.** El relato empieza en `opacity: 0` y lo enciende GSAP;
  sin ese fallback, quien tenga el JS bloqueado ve una pantalla negra.
- **Respeta `prefers-reduced-motion`**, en CSS y en JS (la constante
  `reduceMotion` de `js/main.js`).
- **Un panel que se oculta se oculta de verdad**: `hidden` o `display: none`,
  no solo `opacity: 0`, o sus botones siguen siendo alcanzables con Tab.

### 5. Lo que aún está pendiente de ordenar

El plan de salida de la deuda medida más arriba, **en este orden**, porque cada
paso hace más seguro el siguiente:

**Paso 1 — sacar las secciones que no tocan la escena 3D. ✅ HECHO.**
`initVoiceExplorer()` y `buildTimeline()` no referenciaban ni una sola
variable del 3D: eran DOM + D3 + `quotes`. Viven en
`js/sections/voice-explorer.js` y `js/sections/timeline.js`, reciben `quotes`
por parámetro y no hacen nada por el mero hecho de importarse. `getViewportSize()`
e `isCompactWidth()` salieron con ellas a `js/core/viewport.js`.
**main.js: 4.742 → 4.241 líneas.**

> **La lección del Paso 1, que vale para los demás.** Al mover la llamada a
> `initTimeline()` unas líneas más arriba, la sección dejó de fijarse y el
> gráfico no se dibujaba. Los `ScrollTrigger` con `pin` cambian la altura del
> documento, así que el ORDEN DE EJECUCIÓN es parte del contrato. Extraer
> código a un módulo es seguro; cambiar cuándo se ejecuta, no. Lo cazó
> `npm run shots` comparando píxeles, no la lectura del diff.

**Pasos 2 y 4 — las tres secciones que tocaban el 3D, y el estado global. ✅ HECHO.**
Se hicieron juntos porque son el mismo problema. `initActBrowser()`,
`initVoiceExplorer()` y `buildTimeline()` no dependían de la escena: dependían de
saber *qué cita está señalada*. Eso es una selección, no un renderer.

Primero salió `js/core/interaction-state.js`, que agrupa los ocho `let` sueltos que
cruzaban la frontera —`hoverIndex`, `pinnedIndex`, `voiceFocusParticipant`,
`d3Scales`, `focusReturnCard`…— en cuatro objetos con nombre (`selection`,
`voiceFocus`, `particleFocus`) más los verbos que se hacían con
ellos: `pinQuote()`, `peekQuote()`, `clearSelection()`, `isPinned()`. Leer
`pinQuote(i)` dice qué pasa; `pinnedIndex = i` no decía nada.

Con la frontera hecha explícita, las tres secciones se fueron detrás sin
resistencia. **main.js: 4.241 → 3.395 líneas.**

> **Las dos lecciones del Paso 2.**
> **(a) Analizar dependencias buscando solo `let`/`const` no sirve.** Las
> declaraciones `function` de nivel de módulo no aparecen en esa búsqueda, así
> que un módulo se extrae "limpio" y revienta en tiempo de ejecución llamando a
> algo que se quedó atrás (`normalizeTopicText`, `getQuoteAxisSentiment`).
> Lo cazó `npm run check`, no la lectura.
> **(b) Pasar una función como argumento fuerza a evaluarla ya.**
> `closeQuotePanel` era un `const` con flecha declarado 500 líneas después de
> donde ahora se inyecta: funcionaba solo porque hasta entonces únicamente se
> leía dentro de manejadores de evento. Pasó a ser una declaración `function`,
> que sí se iza. La TDZ estaba ahí desde siempre; la inyección la destapó.

Efecto lateral que merece la pena: `getQuoteAxisSentiment()` —dónde cae una
cita en el eje hawkish/dovish— la usaban el mapa SVG y la nube de partículas
por separado. Ahora vive una sola vez en `js/core/utils.js`. Antes podían
desincronizarse y nadie se habría enterado.

**Paso 3 — partir `animate()`. ✅ HECHO.**
Era una función de ~640 líneas que actualizaba seis sistemas por frame en un
orden que importaba y que nadie había escrito. Ahora es un orquestador de 19
líneas con el orden documentado en su cabecera, que llama a 17 funciones
`update<Fase>()` (más `renderScene()`). El refactor no cambia ni un píxel: el
AST de las 92 sentencias del bucle es idéntico antes y después.

> **Cómo se validó.** El diff de píxeles por sí solo no bastaba: las
> capturas del hero y de La Sala tienen animación continua y el propio ruido
> de dos pasadas del mismo build llega al 8 %. La prueba que sí decide es la
> equivalencia estructural (92 sentencias, mismo orden, mismo contenido) más
> `npm run check` y `npm test` en verde. Las cifras de `npm run shots` quedan
> como red adicional para las once secciones deterministas.

Ya no queda deuda del plan.

**Cómo se valida un paso de estos.** Antes no había forma de verificar un
refactor de este tamaño; ahora hay tres redes:

```bash
npm run check                       # arranca sin navegador: imports, ids, excepciones
npm run shots -- --w=1440 --h=900   # las 13 secciones con WebGL real, sale 1 si hay errores
npm run hero:check                  # la portada en 12 viewports
npm run perf                        # coste del hilo principal en scroll y reposo (ver § Fluidez)
```

El criterio es **equivalencia de píxeles**: capturar antes, refactorizar,
capturar después y comparar. Menos del 0,5 % de píxeles distintos = no ha
cambiado nada; ese es el ruido de las partículas animadas del fondo 3D.

Con una excepción que hay que saber leer: **el hero y La Sala tienen animación
continua** (la moneda gira, las partículas orbitan). Ahí el diff numérico sale
alto —10 % en el hero— sin que haya cambiado nada, porque las dos capturas
pillan la moneda en distinta fase de giro. En esas dos secciones el diff no
decide: hay que mirar las dos imágenes.

Mejor todavía: **mide primero tu propio ruido**. Dos pasadas del MISMO build ya
difieren entre 0,08 % y 1,8 % en las secciones sin hero (las partículas
oscilan igual entre dos fotos) y hasta 8 % en el hero, así que un umbral fijo
del 0,5 % puede dar falsos positivos. Para el Paso 3 la red que sí decidió fue
`npm run check` + `npm test` y la **equivalencia estructural** de las 92
sentencias del bucle (mismo orden y contenido antes y después).

**Lo que NO conviene tocar todavía:** los `style="..."` inline que quedan en
`index.html` son de la maqueta original y varios los pisa GSAP en caliente;
moverlos a CSS sin comprobarlo uno a uno rompe animaciones.

## Fluidez (medida, no impresiones)

"Va más suave" sin número era justo la clase de afirmación que este proyecto
dejó de aceptar, así que la fluidez tiene su propia red: `npm run perf`.
Abre Chromium con WebGL por software, hace scroll de verdad (rueda, no
`scrollTo`) de ida y vuelta por todo el documento, y mide el coste del hilo
principal con una traza de Chrome y un perfil de CPU por muestreo. Los FPS
absolutos NO son comparables con una GPU real (rasteriza SwiftShader); lo
comparable es el trabajo del hilo principal —scripting, style, layout,
reflujos, compilación de shaders, draw calls— y por eso los presupuestos van
sobre eso.

Medido en 1440×900, recorrido completo, antes y después del trabajo del
2026-09-02:

| Métrica durante el scroll | Antes | Después | |
|---|---|---|---|
| Hilo principal ocupado | 19.540 ms | 5.300 ms | −73 % |
| scripting (por segundo) | 356 ms/s | 63 ms/s | −82 % |
| bucle rAF (Lenis+GSAP+animate) | 175 ms/s | 29 ms/s | −83 % |
| peor tarea larga | 11.047 ms | 156 ms | −98,6 % |
| programas compilados en pleno scroll | 5 | 0 | |
| cortina de carga | — | ≈7,3 s | el coste se paga aquí |

Lo que se hizo (todo en `js/main.js` y `js/core/viewport.js`):

1. **Precalentado de la escena tras la cortina** (`warmUpScene()`). La primera
   pinta de un material compila su programa y sube sus texturas de forma
   síncrona, y eso caía en mitad del scroll (el congelamiento de 11 s). Ahora
   se compilan los dos estados de luces y se provoca la introspección de
   uniforms sin pintar nada, antes de levantar la cortina.
2. **`renderer.debug.checkShaderErrors = DEBUG_MODE`.** En producción
   preguntar al driver por el log de cada shader es trabajo tirado (llegó a
   ser el 69 % del hilo principal); con `?debug` se conserva el aviso.
3. **Snapshot de viewport en el bucle de render.** `getViewportSize()` lee
   `clientWidth/clientHeight` y con el estilo sucio fuerza un reflujo; se
   llamaba dos veces por frame en `animate()` (1.900 ms y 4.410 reflujos).
   `getViewportSnapshot()` lo cachea e invalida con resize/orientación/
   visualViewport.
4. **`updateScrubber()` sin lecturas por evento.** El alto del documento se
   cachea y se invalida en `resize` y `ScrollTrigger.refresh`, y sin `?debug`
   no se escribe en el HUD oculto.
5. **Entrar siempre por la portada.** El navegador restauraba el scroll de la
   visita anterior y la página "nacía" a mitad de documento: `scatterProgress`
   arrancaba en 1 (moneda invisible) y Lenis quedaba desincronizado, así que al
   subir rápido al inicio la moneda podía no reconverger hasta pasar por otra
   etapa. Ahora `main.js` fija `history.scrollRestoration = 'manual'` y
   devuelve el scroll a 0 en el arranque, en `load` y en `pageshow` (bfcache),
   antes de que se creen observadores, ScrollTriggers y Lenis.
6. **Nada se renderiza detrás de la cortina, y el precalentado cede programa a
   programa** (2026-09-14). Síntoma reportado: en GitHub Pages la cortina de
   carga se veía _congelada_ —el aro y las dos señales de la órbita quietos—
   mientras que en local pasaba desapercibido. El diagnóstico llegó con una
   sonda nueva, `scripts/perf/mint-curtain.mjs` (`npm run perf:mint`): captura
   la pantalla varias veces por segundo —las capturas salen del COMPOSITOR, no
   del hilo principal— y compara los píxeles de la banda central: 0 píxeles
   distintos entre dos capturas es exactamente "congelado a la vista". Lo que
   apareció: con la cortina aún arriba, los primeros renders reales de
   `animate()` estrenaban programas de shaders DENTRO del frame
   (`WebGLUniforms` vía `renderBufferDirect`: tareas de 2,4-3,1 s), y la
   introspección del precalentado cedía cada 6 programas (tareas de 1,4-2,5 s);
   con el rasterizador por software —o una GPU ahogada— el compositor no
   llegaba a producir fotogramas de la cortina entre tarea y tarea: medido,
   8,4 % de píxeles en movimiento en los primeros 6 s de cortina. Tres cambios
   en `js/main.js`: (a) `animate()` no llama a `renderer.render()` hasta
   `liftCurtain()` —el canvas vive detrás del fondo opaco de `#load` y no
   aportaba ningún píxel visible, solo coste—; (b) la introspección de uniforms
   cede entre programa y programa en vez de cada seis; (c) los tres sitios que
   levantaban la cortina pasan por `liftCurtain()`, que además arma el flag del
   render. El primer fotograma visible no estrena nada: `warmUpScene()` compila
   e introspecta los programas de TODA la escena (dos estados de luces) y ya no
   hay renders que compitan antes que él. Medido en el arnés (SwiftShader,
   CPU×4, 4G, el perfil de "Pages en un portátil medio"): cortina 16,0 s →
   10,3 s; peor tarea larga 2.569 ms → 1.453 ms; introspección dentro de un
   frame 2,4-3,1 s → 137 ms; píxeles en movimiento en la primera ventana de la
   cortina 8,4 % → 52,5 %.

### Tres trampas que costaron mediciones enteras

- **Los métodos del prototipo WebGL se instalan perezosos**: en
  `document-start` el prototipo viene vacío y sus métodos no son escribibles;
  hay que `Object.defineProperty` y reintentar por frame. Sin esto, los
  contadores del arnés fallan en silencio.
- **Pintar en un render target calienta otros programas**: three.js cambia el
  `outputColorSpace` según el destino (`js/lib/three/three.module.js:20753`), así que
  una pinta de calentamiento calentaba variantes que nadie usaba (57 programas
  creados, 16 sin usar y 9 fríos). Hay que provocar `program.getUniforms()`
  sobre el programa que `compile()` deja en el material.
- **`compile()` no adquiere la variante DoubleSide de los materiales
  transparentes** (`prepareMaterial` los parte en dos pasadas y deja
  `needsUpdate`): con `forceSinglePass = true` temporal se adquiere la
  variante que de verdad se dibuja.

### Lo que queda (medido, no adivinado)

- **~2.584 reflujos forzados por pasada**: no son de este código (el perfil no
  encuentra ni una lectura de layout propia); vienen del `window.scrollTo` de
  Lenis por frame y del style+layout que Blink fuerza al componer. Es el
  suelo de una página que anima el DOM; bajar de ahí es trabajo futuro, no un
  presupuesto que se pueda exigir hoy.
- **Los frames >50 ms** en este entorno los domina el raster por software; se
  informan pero no suspenden la ejecución.

## Rendimiento de carga (Lighthouse, 2026-09-12)

El informe que ordenó este trabajo, medido en producción y en escritorio
(Lighthouse 13.4.1): **56 de performance** — FCP 1,8 s · LCP 1,9 s ·
TBT 440 ms · CLS 0,042 · Speed Index 5,6 s, con una sola hoja de estilo bloqueando
el render (58,6 KiB · 850 ms de ahorro estimado) y una cadena crítica de
3.656 ms en la que **las fuentes de la portada entraban a 3,1–3,6 s**.

Las cinco métricas pesan distinto (LCP 25 % · TBT 30 % · CLS 25 % · FCP 10 % ·
SI 10 %), así que el orden del trabajo salió de ahí: primero lo que bloquea la
pintura (FCP/LCP/SI) y después lo que ocupa el hilo principal antes de que el
lector pueda tocar nada (TBT).

### Lo que se hizo

1. **Una sola hoja de CSS.** Los 21 `<link>` de `index.html` son 21 peticiones
   de bloqueo de render que sobre HTTP/1.1 se encolan de a seis por origen.
   `scripts/build-css.mjs` (Node puro, sin dependencias) los une y los minifica
   en `css/bundle.css`, en el mismo orden de la cascada: **21 peticiones → 1** y
   **147 KiB → 103 KiB (−28 %)**. Los fuentes siguen siendo los de `css/`: el
   bundle es un derivado (ver `css/README.md`). Verificado comparando el AST con
   PostCSS: 1.027 reglas, 3.424 declaraciones y 61 `@`-rules idénticas.
2. **Pintar antes de construir la escena.** Todo el arranque del 3D (contexto
   WebGL, PMREM, puerta, búferes de partículas, ScrollTriggers) ocurre de forma
   síncrona al evaluar `main.js`. Si el JS ya está en caché, el módulo arranca
   antes de la primera pinta y la retrasa todo lo que dure ese trabajo. Ahora
   `main.js` cede el hilo con un doble `requestAnimationFrame` antes de crear el
   renderer. **Medirlo aquí no sirve**: con el servidor local respondiendo al
   instante, el navegador pinta a los ~0,7 s en las dos versiones (caché fría),
   y con caché llena manda el raster por software, no este cambio (8 s en las
   dos, con una dispersión enorme entre corridas). El `await` está acotado a
   100 ms, así que el peor caso es ese: la pinta anticipada se gana o no, pero
   nunca se paga más.
3. **Las secciones de datos se construyen después de la primera pinta**
   (`js/core/deferred-boot.js`): voces y línea de tiempo (hasta 2026-12 también
   el explorador por reunión, retirado entonces del recorrido). Son nodos que
   nadie ve en la portada. La cola es FIFO —el orden en que se crean los
   ScrollTrigger es parte del contrato—, corre una tarea por hueco y la cortina
   de carga **no se levanta hasta que están listas**.
4. **D3 a pedido.** `d3.min.js` (91 KiB) solo lo usa la línea de tiempo;
   iba como `<script defer>` y competía con el CSS y las fuentes sin pintar
   nada en la portada. Ahora lo pide la primera sección que lo necesita.
5. **Un solo `ScrollTrigger.refresh()`.** Fuentes listas, `load` y el último GLB
   disparaban hasta tres refrescos completos; se coalescen en uno.
6. **Animaciones no compuestas.** `#progressBar` y la barra del panel de debug
   animaban `width`, o sea layout, en cada paso de scroll: pasan a
   `transform: scaleX()`.
7. **JS propio minificado y three.js con tree-shaking.** `js/main.js`
   (249 KB sin comprimir, el archivo propio más grande) y el resto de módulos
   de primera parte se servían tal cual; three.js viajaba como monolítico
   (`three.module.min.js`, 654 KB) más 4 addons sin minificar. `scripts/build-js.mjs`
   (esbuild, dependencia de desarrollo) los bundlea en **un solo `js/app.js`**:
   main.js + su grafo estático + three.js tree-shakeado desde el fuente modular
   (`three@0.160.0`) + addons + las tres secciones, todo minificado. Se
   eliminan el `<script type=importmap>` y ~14 peticiones de módulos que se
   encolaban sobre HTTP/1.1; queda fuera el código de three que no se usa
   (WebGPU, loaders de audio/SVG/TDS, OrbitControls…). **`js/app.js`: 707 KiB →
   200 KiB gzip.** Los `import()` dinámicos de las secciones se inlinan: se
   pierde la carga perezosa por red (~12 KiB), pero se conserva el diferido de
   hilo principal (`deferred-boot.js`), que es lo que cuida el TBT. `quotes.js`
   se minifica aparte (script clásico). Los fuentes `js/*.js` siguen siendo la
   única verdad que se edita (ver `scripts/build-js.mjs` y `js/README.md`).

### Medido aquí, antes → después

| | antes | después | |
|---|---|---|---|
| Hilo principal ocupado en el arranque (`npm run startup`) | 11,4 s | 7,8 s | −31 % |
| TBT del arranque | 10,4 s | 6,6 s | −36 % |
| Lecturas de geometría (reflujos forzados) | 745 | 574–702 | hasta −23 % |
| FCP (`npm run lh`, escritorio, este entorno) | 10,1 s | 9,2 s | |
| LCP (ídem) | 18,6 s | 16,5 s | |
| Peticiones de la página | 68 | 49 | −19 |
| Hojas de estilo bloqueando el render | 21 | 1 | −20 |
| CSS transferido (sin comprimir, en local) | 147 KiB | 103 KiB | −28 % |

Medianas de tres corridas de cada lado: en este entorno una sola corrida no
dice nada (la de la izquierda osciló entre 9,1 s y 14,4 s). Todas las capturas
de `npm run shots` quedan entre 0,00 % y 0,53 % de píxeles distintos salvo el
hero, que es la moneda girando; `npm run hero:check` sigue dando 12/12.

**Ojo con el número del sandbox**: el Chromium de aquí pinta con SwiftShader y
no emite capturas, así que `npm run lh` da las métricas y las auditorías pero
**no el puntaje**. El 56 de partida y el de llegada se confirman en un navegador
real (o con `npm run lh -- --origin=<origen>`).

### Dos cosas que aparecieron al medir

- **El CLS no era de las fuentes.** Instrumentando `layout-shift` con sus
  `sources` salió un salto de 0,029 a los 7,8 s protagonizado por `.acts-shell`
  del entonces navegador de actas (sección retirada en 2026-12): su
  `scrollIntoView` movía el DOCUMENTO, no solo la lista, y al construirse
  después nadie lo devolvía a la portada. La lección sigue vigente para las
  secciones diferidas que quedan: el scroll interno de un panel no debe
  mover el documento. CLS local: 0,029 → 0,0001.
- **Una sección no puede construirse con la cortina ya levantada.** La cola
  espera huecos para no competir con el arranque del 3D, pero cuando los GLB
  terminan pasa a modo apuro (`flushDeferredBoot()`) y la cortina espera a
  `Promise.all([warmUpScene(), deferredBootDone()])`.

### Lo que queda

- **D3 (~91 KB, 70 KB sin usar según Lighthouse).** Lo piden a pedido tres
  secciones vía `loadD3()`. Bundlearlo con esbuild (resolviendo el `window.d3`
  como módulo) permitiría tree-shakearlo y quitarlo de la lista de `d3.min.js`;
  es un cambio aislado y sin riesgo de regresión visual.
- **Las 9 fuentes (165 KiB)** se descargan todas en la carga inicial; bajar a
  tres o cuatro pesos es una decisión de diseño, no de rendimiento.
- **HTTP/1.1 y `Cache-Control: max-age=600`** los pone GitHub Pages; desde el
  repo no se pueden cambiar (GitHub Pages sirve HTTP/2 en producción y fija el
  TTL en 10 min; un service worker podría alargar la caché del cliente, pero
  solo ayuda en visitas repetidas y añade complejidad y riesgo de actualización).

## Rendimiento del 3D en máquinas modestas (2026-09-11)

El síntoma era en GitHub Pages: **la portada y la puerta se arrastraban en
ciertos portátiles, mientras las secciones D3 volaban**. El diagnóstico: el
hilo principal de la página es barato (ver § Fluidez); lo que se nota en una
GPU integrada (Intel HD/UHD, iGPU de portátil) es el **relleno de píxeles** —
DPR 1,5 × antialias (MSAA) × materiales PBR × hasta 9 luces por fragmento.
La geometría no es el problema (la puerta trae ~3,3k triángulos, la moneda
~18k).

El sistema viejo ya tenía un "DPR adaptable", pero medía mal y se
autobloqueaba:

1. **Medía el coste de CPU de `renderer.render()`**, no el tiempo real del
   frame. En una iGPU el CPU despacha los draws en ~10 ms y la GPU se queda
   atrás pintando: el medidor decía "todo bien" a 25 fps y el DPR nunca
   bajaba. Ahora se mide el delta entre rAF (`animate()` cabecera), que es
   lo que ve el ojo. El parón por pestaña en segundo plano se descarta con
   `visibilitychange`, **no** con un tope de ms: a 2 fps los deltas son de
   500 ms y cuentan; con un tope fijo el sistema quedaba ciego justo en la
   máquina más lenta.
2. **El handler de resize repintaba con `Math.min(devicePixelRatio, 1,5)`
   fijo**: cada resize deshacía la bajada que el adaptable había conseguido.
   Ahora respeta `adaptiveDpr`.
3. Solo se mide con la cortina ya abajo (`armAdaptive()`), no los primeros
   segundos, que no son representativos.

Sobre eso, las capas de degradación —en orden— (todo sale de `js/main.js`;
el impostor vive en su payload diferido; todo reversible hasta el póster):

- **Tier por memoria declarada** (`deviceMemory ≤ 4`): sin MSAA y techo de
  DPR 1,0 desde la creación del contexto. Es lo único que se puede decidir
  antes de crearlo; el resto se decide después con los datos reales.
- **Tier por GPU conocida débil**: el nombre se lee del contexto principal
  con `WEBGL_debug_renderer_info` (cero coste; **no** se crea contexto de
  sonda — medido: ~1,6 s de arranque, y es la razón por la que el proyecto
  no sondea WebGL aparte). Lista conservadora: Intel HD/UHD y TODOS los
  Iris (incluido el Xe, ver la corrección de 2026-09-13 abajo), Adreno de
  entrada, Mali antiguos, SwiftShader/llvmpipe. Un Adreno 650+ no entra:
  para él ya está el paso adaptable. Si aplica, el techo baja a DPR 1,0
  con la cortina aún arriba (no se ve como tirón).
- **DPR adaptable con la métrica corregida**: a media ventana de 90 frames,
  >26 ms de media baja el DPR de a 0,25 (suelo 0,75 — render por debajo de
  la resolución de pantalla y upscale por CSS, la técnica que recomienda la
  guía de mejores prácticas de WebGL de MDN) y <12 ms lo recupera.

**Nivel impostor 2.5D (entre el adaptativo y el póster, ADR 0020).** Si no
hay WebGL, o el adaptativo colapsa, antes de congelar la imagen se intenta
el motor impostor: los GLB del hero→sala pre-renderizados a sprites
(`assets/impostor/`, los regenera `npm run impostors`) compuestos con
transforms 2D por `js/scene/impostor.js`. Sostiene 60 fps incluso en raster
por software, donde el WebGL rinde ~3 fps (medido en el lab del ADR 0019).
Si el payload o sus sprites críticos fallan, el módulo se retira y queda el
póster de abajo tal cual. `?impostor=1` lo fuerza para revisión y
`__D3_PERF.impostor` lo expone. El precalentado también va en dos fases (ADR 0021): antes de la cortina solo lo visible en el hero (moneda y puerta); el pase completo corre tras levantarla, cediendo el hilo (medido: −17% del tiempo hasta la cortina en raster por software; en GPU real lo confirma el `startup`).

**Modo póster — el "truco del PNG" hecho a fondo.** Si con el DPR ya en su
suelo el equipo sostiene menos de ~24 fps (3 ventanas malas seguidas, a más
de 15 s de la cortina), la escena 3D pasa a ser **una imagen fija** (o el
escenario impostor encima, si entró):

1. último `render()`,
2. `canvas.toDataURL('image/png')` **síncrono, en el mismo task** (con
   `preserveDrawingBuffer=false` el buffer se descarta al componer; leerlo
   después da una imagen en blanco — verificado en Chromium 133),
3. el `<canvas>` se sustituye por un `<img id="canvasPoster">` con ese PNG
   (mismo layout: `fixed; inset:0; z-index:2`),
4. el bucle se retira del ticker (coste JS y GPU a cero) y el contexto se
   **pierde a propósito** (libera la VRAM) — solo si el swap salió bien;
   si la captura falla, el canvas se queda pintando congelado antes que
   quedar en blanco.

Qué sigue vivo en modo póster: scroll, Lenis, las secciones D3, el panel de
citas (DOM), el teclado, todo el relato. Qué se congela: moneda, puerta,
nube, cámara. El síntoma "las tarjetas vuelan pero la moneda se arrastra"
deja de existir: la moneda deja de arrastrarse porque deja de moverse.
`body[data-perf-poster="1"]` lo marca.

Diagnóstico en caliente: con `?debug`, `window.__D3_PERF` expone
`{ tier, gpu, cpuTier, lowMem, headless, armed, frames, samples, dpr, cap,
poster, impostor, avgMs }` — para depurar un portátil concreto sin abrir consola.

En headless (`npm run shots/perf/hero:check`) el sistema queda **desactivado
a propósito**: el arnés va a DPR 1 por definición y el SwiftShader va a
~1,5 fps por software; si el póster disparara ahí, las capturas saldrían
congeladas a mitad de recorrido.

Además, dos técnicas de la investigación (ver abajo) aplican a TODAS las
máquinas sin cambiar un solo píxel:

- **Pase opaco con opacidad 1** (moneda, hojas y marco de la puerta): el
  blending alfa paga la lectura + escritura del frame buffer **incluso con
  alfa = 1**, y en GPUs débiles ese coste es desproporcionado ("most mobile
  devices are catastrophically slow at drawing alpha-blended pixels" —
  r/gamedev; "additive is much cheaper than alpha" — thegamedev.guru). La
  puerta cubre una fracción grande de la pantalla en el hero y el Acto 2,
  justo las secciones que se arrastraban. Con opacidad completa el material
  va al pase opaco (sin blending, con depth write igual); solo cruza al
  pase de blending durante los fundidos reales. Píxel a píxel idéntico.
- **Suelo de DPR 0,75**: cuando 1,0 no basta, en vez de saltar al póster se
  renderiza a 0,75× la resolución de pantalla y el CSS escala el canvas
  (la técnica explícita de la guía de mejores prácticas de WebGL de MDN:
  "rendering to a low resolution WebGL context and using CSS to upscale").
  ~44 % menos píxeles que DPR 1,0; la escena (oro liso, piedra, niebla)
  tolera el upscale; el texto del hero es DOM y sigue nítido.

### Lo demás que se investigó (y por qué sí/no entró)

Investigación 2026-09-11 sobre foros (gamedev, Stack Overflow, r/gamedev),
docs (MDN, three.js) y guías de optimización (RapidMade "WebGL/Three.js CAD
Rendering Optimization", Utsubo "100 Three.js Tips", comparativas de
antialiasing 2026):

| Técnica | Hallazgo | Decisión |
|---|---|---|
| **MSAA → FXAA/SMAA post** | MSAA 4× cuesta 10–40 % del FPS; FXAA <3 %, SMAA 3–8 %; "MSAA is dead" en el consenso. | Parcial: `antialias:false` ya entra en el tier LOW_MEM. No en el tier de GPU débil: el nombre de la GPU solo se conoce DESPUÉS de crear el contexto (y el proyecto ya decidió —medido: 1,6 s— no crear contexto de sonda). FXAA completo requeriría añadir la cadena de post-processing (EffectComposer + shaders) al vendor; queda como siguiente paso si el tier de iGPU sigue justo. |
| **Materiales PBR baratos** | `MeshStandardMaterial` es el material más caro; en Intel UHD puede saturar los fragment processors (RapidMade). | Descartado: la escena tiene ~21k triángulos (no el caso CAD de 1M+); el brillo PBR de la moneda ES la pieza. El coste de fragmento se ataca con DPR/opaco/póster, que es donde se medía el arrastre. |
| **Recortar luces** | Cada luz × cada fragmento (forward): coste lineal con el nº de luces. | Descartado por ahora: cambiar el set de luces recompila shaders (el warmup ya calienta dos estados; un tercero "lite" es viable si el tier sigue justo). En las secciones tardías ya se vive con 3–5 luces, no 11. |
| **`mediump` en shaders** | Hasta 2× más rápido en Adreno/Mali (Qualcomm/Arm); "desktop GPUs ignore mediump entirely" (Utsubo). | Descartado: sin ganancia en el hardware objetivo (iGPU de escritorio) y `MeshStandardMaterial` tiene artefactos de precisión conocidos en mediump (three.js #14570). |
| **Render-on-demand** | "Three.js renders 60×/s regardless of whether the scene changed" (RapidMade). | No aplica: la escena NUNCA está quieta (la moneda gira y la nube deriva siempre). Primera candidata si algún día el hero se congela en reposo. |
| **`EXT_disjoint_timer_query_webgl2`** (tiempo GPU real en página) | Mediría el GPU en vez del rAF… pero está **desactivado en Chrome estable** y ausente en Firefox por mitigaciones de timing-attack (SitePoint, 2026). | No usable: el delta de rAF sigue siendo la métrica práctica (y la que ve el ojo). |
| **Foveated / Variable Rate Shading** | Menor resolución en el periférico. | No aplica: no hay eye-tracking y `EXT_fragment_density_map` no está disponible por defecto; la escena es pequeña y centrada. |
| **WebGPU** | Ganas grandes en draw calls/compute; aquí los draw calls son ~18. | Migración de tamaño distinto a este problema; se reevalúa si se toca el techo de WebGL. |

**Cómo diagnosticar la máquina que falla (lo que falta en el arnés):** el
SwiftShader de `npm run perf` no reproduce una iGPU real. En el portátil
problema: 1) `tu-sitio/?debug` → `window.__D3_PERF` (tier, gpu, dpr, avgMs,
poster, en vivo); 2) Chrome → F12 → Performance → grabar: la línea **GPU**
muestra el tiempo real por frame; 3) extensión **Spector.js** (captura un
frame WebGL: draw calls, buffers, stats); 4) para el caso grueso,
**RenderDoc** se engancha a Chrome (soporte oficial para WebGL/ANGLE, ver
`chromium.googlesource.com/docs/gpu/`) y desmenuza el frame por pipeline;
5) en Intel, **Intel GPA** mide fill rate y uso de GPU directo.

### Adaptación a dispositivos, resoluciones y refresco (2026-09-11)

Investigación sobre tipografía fluida (WCAG 1.4.4), unidades de viewport
(`vh`/`svh`/`dvh`/`lvh`), safe areas, responsive en three.js y
independencia del refresco (gamedev.net, web.dev, MDN, discursos de three.js).
Primero, lo que el repo **ya hacía bien** (auditado contra la práctica
recomendada, no se tocó):

- **Tipografía fluida correcta**: los tokens `--fs-*` de
  `css/00-tokens-base.css` son `clamp(min, rem + vw, max)` con **min y max en
  rem** (respeta el tamaño de letra que el usuario elija en el navegador —
  WCAG 1.4.4—) y el centro en vw. Nunca puro `vw` en el preferido: con zoom
  150–200 % un `vw` solo ignoraría la escala del usuario.
- **Alturas de sección estables**: los contenedores fijados usan `100svh`
  (el viewport **con** barra de direcciones: el valor no cambia al
  desplazarse) y `22-quote-panel.css` los corrige a `100dvh` con `@supports`
  en los navegadores móviles. La regla general de la investigación: `vh` ≡
  `lvh` (viewport grande, "el 100vh miente" en móvil), `svh` = estable para
  longitudes y pins, `dvh` = sigue el colapso de la barra → **reflows y
  saltos de scroll si se usa como longitud**.
- **Safe areas**: `env(safe-area-inset-*)` ya está en 4 hojas +
  `viewport-fit=cover` en el meta (sin el meta los insets salen 0: añadirlos
  no arriesga nada).
- **El lienzo**: `getViewportSize()` se apoya en `clientWidth/Height` con
  `visualViewport` solo como **disparador** de resize (base medida), y
  `getViewportSnapshot()` evita el reflujo por frame.
- **Las figuras 3D se componen contra el DOM real**, no contra fórmulas: el
  FOV de `PerspectiveCamera` es **vertical** (three.js), así que un objeto
  sigue su tamaño de pantalla con el **alto** del viewport; en pantallas
  ultraanchas el texto CSS se encoge y la figura no. La adaptación correcta —
  y la que ya usa el repo— es medir la banda libre del titular
  (`getHeroCoinFrame()`) y la base del retablo (`refreshRoomAim()`) en píxeles
  reales y escalar la figura a esos píxeles. Cambiar el FOV por aspect
  rompería la coreografía de cámara.

Lo que **se añadió** en esta ronda:

1. **Movimiento independiente del refresco** (`frameDamp`/`frameDampT` en
   `js/core/utils.js`, aplicado a los 9 sitios de convergencia de
   `animate()`). El lerp clásico por frame —`x = lerp(x, target, coef)`—
   converge **2,4× más rápido en un monitor de 144 Hz** que en uno de 60 Hz:
   `coef` es una fracción por frame, no por tiempo. La fórmula re-deriva el
   coeficiente para el dt real —`t = 1 − (1 − coef)^(dt/16,67)`—, así la
   misma animación corre al mismo ritmo en 60/120/144 Hz y, al revés, una
   máquina a 30 fps da pasos más grandes para **alcanzar** el objetivo en
   vez de arrastrarse. Afecta: mezcla de partículas por acto, mouse suave,
   rotación de arrastre, fade de la puerta, foco de voces/actas y las 99×3
   posiciones del enjambre (un solo `Math.pow` por frame).
2. **Tier de CPU** (`navigator.cpuPerformance`, Chrome 152, estable
   agosto 2026): nivel 0–4 clasificado por el navegador (0 = desconocido →
   la spec manda tratarlo como capaz; planificar niveles 5+, no hardcodear
   4). Es la única señal disponible **antes de crear el contexto** —el
   antialias se fija en la creación y el nombre de la GPU solo se conoce
   después—, así que resuelve el huevo y la gallina del MSAA en Chrome:
   nivel 1 ("básicamente usable", según el ejemplo de la spec) entra al tier
   lite (sin MSAA + techo de DPR 1,0) junto a `deviceMemory`.
3. **Batería (techo blando)**: batería ≤ 20 % y sin cargador (la API sigue
   disponible en Chrome/Edge, HTTPS) → el techo de DPR baja a 1,0: un
   portátil con batería baja también limita por calor, y el lector está
   pagando la energía. Si se enchufa más tarde se queda el modo conservador
   hasta recargar (estado seguro).

| Técnica | Hallazgo | Decisión |
|---|---|---|
| FOV diagonal por aspect (ultra-wide) | El FOV vertical de three.js hace que las figuras sigan el alto; ajustar fov/zoom por aspect reencuadra TODO el recorrido. | Descartado: el repo compone contra el DOM real (banda libre + mira del retablo), que es la adaptación correcta y ya cubre ultra-wide. |
| `content-visibility: auto` | Salta layout+paint de secciones fuera de pantalla; caso web.dev: 232 → 30 ms (≈7×). | Descartado: secciones **fijadas** con ScrollTrigger — la medición de pins y los tramos de scroll atados a posiciones se romperían con secciones sin maquetar; el hilo principal ya está en ~28 ms/s (ver § Fluidez), así que la ganancia no compensa el riesgo. |
| `dvh` para longitudes de scroll | `dvh` sigue el colapso de la barra de direcciones → cada reflow mueve la barra de scroll y desfasa los pins. | No: `svh` (estable) para longitudes; `dvh` solo como corrección puntual del contenedor fijado en móvil (ya está). |
| `safe-area-max-inset-*` | Variante 2026 que se mantiene estable aunque la barra se oculte al scrollear. | No: con `svh` + los insets actuales el layout no depende de la barra; no hay síntoma que corregir. |

## Rendimiento del 3D — Iris Xe y techo de DPR general (2026-09-13)

Diagnóstico en un portátil publicado (Iris Xe, `devicePixelRatio` 1,5):
`window.__D3_PERF` marcaba `tier: high` y `dpr: 1.5` — el código
clasificaba al Iris Xe como GPU potente, pero es una iGPU. A DPR 1,5 se
pintan 2,25× los píxeles de DPR 1,0, que es justo el relleno que se
arrastraba. (El `avgMs: 0` del mismo diagnóstico no significa render
rápido: el medidor adaptativo aún no llevaba 90 frames de muestra.)
Dos cambios, ambos en `js/main.js`:

1. **Iris Xe pasa al tier conservador**: `WEAK_GPU_RE` ahora incluye
   TODOS los Iris, no solo los pre-Xe. La alternativa es `iris.{0,6}xe`
   y no un espacio fijo: el string real del dispositivo trae el símbolo
   entre nombre y generación —"Intel(R) Iris(R) Xe Graphics" (Windows/
   ANGLE, Linux) o "Intel Iris Xe" (macOS)— y `iris xe` literal no
   casaba con el primero. Ese portátil ahora arranca con `dpr: 1` y
   `tier: lite`, sin esperar a que el paso adaptable lo descubra a los
   90 frames.
2. **Techo general de DPR 1,5 → 1,25**: `dprCap` en el tier alto (sin
   LOW_MEM ni GPU en la lista) baja de 1,5 a 1,25 — 1,56× los píxeles
   de DPR 1,0 en vez de 2,25×. El adaptable sigue subiendo y bajando
   dentro del techo, así que una dGPU que rinde recupera hasta 1,25 y
   no más.

`js/app.js` (el bundle que sirve la página publicada) se regeneró con
`npm run build:js` y el `?v=` de index.html pasó de 1 a 2.

## Las primeras fases iban lentas, y no era el 3D (2026-09-12)

Reporte: en algunos equipos **las primeras fases** —portada, acercamiento a
la puerta y cruce del umbral— se arrastran. La sospecha razonable era la
puerta 3D o la compilación de shaders, y ya se habían hecho dos rondas de
trabajo sobre eso (las dos secciones anteriores). Esta vez la causa era otra
y estaba en el CSS.

### La medición (y por qué la primera versión no servía)

Se añadió `scripts/perf/early-scroll.mjs`: recorre SOLO el tramo inicial y
corre la misma pasada con variantes que apagan un sospechoso cada vez
(`--only=base,notriggers,no3d,nolenis,nocss,…`). Lo importante es que la
hipótesis se pueda **falsar**: si apagar algo no mejora, ese algo no es el
cuello de botella.

La primera versión comparaba por **separación entre frames** y llegó a
conclusiones contradictorias entre ejecuciones idénticas: dos pasadas `base`
seguidas dieron p50 de 96 ms y 164 ms, y una misma variante pasó de "−70 %" a
"+4 %". Aquí se pinta con SwiftShader (por software, sin GPU) y ese ruido se
come cualquier diferencia real. La sonda se reescribió sobre los **contadores
de CPU de Chrome** (`Performance.getMetrics`), con 3 repeticiones
intercaladas y la mediana, y además imprime el **rango** de cada variante:
si se solapa con el de `base`, se declara "NO concluyente" en vez de inventar
un hallazgo.

Con esa sonda (900×600, mediana de 3, coste del hilo principal por segundo de
scroll):

| Variante | tarea | estilo | veredicto |
|---|---:|---:|---|
| `base` | 33,5 ms/s | 9,0 ms/s | — |
| `notriggers` (sin ScrollTrigger) | 23,1 | 1,3 | −31 %, consistente |
| `nobgtween` (sin el color de fondo por sección) | 32,1 | 7,1 | **solapado: no concluyente** |
| `noambienttween` (sin la luz ambiental) | 25,1 | 1,5 | **−25 %, consistente** |
| `norootwrites` (los dos) | 23,1 | 1,5 | −31 %, consistente |

Apagar `no3d` (el render WebGL entero) **no mejoraba nada** (+9 %): el 3D no
era el problema. Y dentro de ScrollTrigger, un solo grupo de triggers
explicaba el 80 % de su coste.

### La causa

La luz ambiental se animaba con `gsap.to(documentElement, {'--ambient-alpha': …})`.
Una **propiedad personalizada en la raíz invalida el estilo del documento
entero** —no solo el del elemento que la usa—, así que el navegador
recalculaba todo el árbol ~60 veces por segundo mientras se hacía scroll. El
halo vivía en `body::before`, que obliga a esa indirección porque un
pseudo-elemento no se puede animar desde JS.

### El arreglo

El degradado pasa a una capa propia, `#ambientGlow` (`index.html` +
`css/00-tokens-base.css`), y lo que se anima es su **`opacity`**, que el
compositor resuelve sin tocar el estilo de nadie. La viñeta se queda en
`body::before` porque es constante. `setAmbientAlpha()` conserva el camino
viejo como reserva por si el div no existiera.

| | antes | después |
|---|---:|---:|
| coste del hilo principal (tramo inicial) | 33,5 ms/s | **23,9 ms/s** (−29 %) |
| recálculo de estilo (tramo inicial) | 9,0 ms/s | **1,4 ms/s** (−84 %) |
| `npm run perf`: scripting/s | **176 ms ✗ (fuera de presupuesto)** | **92,1 ms ✓** |
| `npm run perf`: estilo/s | 45,5 ms | **10,8 ms** |
| `npm run perf`: peor tarea larga | 744 ms | **163 ms** |

La prueba de que el cuello de botella desapareció y no se movió: apagar
ScrollTrigger **ya no ahorra nada medible** (−12 %, solapado con `base`),
cuando antes ahorraba un 31 % consistente.

### Dos cosas que aparecieron al revisar el propio arreglo

**El `will-change` sobraba.** La primera versión del arreglo dejaba
`will-change: opacity` permanente sobre `#ambientGlow`, que cubre el viewport
entero — exactamente lo que este repo ya se había prohibido por escrito en
`css/19-stage-closing.css`. La variante `nowillchange` de la sonda dice que
quitarlo **no empeora nada demostrable** (rango solapado con `base`): era un
coste de memoria de GPU permanente a cambio de una ganancia no probada. Ahora
la promoción dura solo el fundido (`.is-fading`, que pone y quita
`setAmbientAlpha()`), y se limpia también en `onInterrupt` porque cuando una
sección llega antes de que termine la anterior GSAP mata el tween y
`onComplete` nunca corre. `npm run perf:willchange` lo verifica navegando a
saltos más rápidos que el fundido.

**`--room-scrim` no es el mismo problema.** También se escribe en cada frame,
pero sobre un contenedor y no sobre la raíz. La variante `noscrim` sale
solapada con `base`: no hay nada que arreglar ahí. Es la confirmación de que
lo caro no era "escribir una variable por frame", sino hacerlo **en la raíz**.

### Que la imagen no cambió

Una optimización que cambia lo que se ve es un cambio de diseño encubierto.
`scripts/perf/ambient-parity.mjs` lo comprueba en los 8 valores de alpha del
relato (0,16 en el hero … 0,015 en los ejes): por composición alfa, una capa
con opacidad `a` sobre un gradiente opaco da el mismo color que el gradiente
con alfa `a`. Pasa los 8. (Ese test también tuvo que aprender a **pausar
`gsap.globalTimeline`**: la página seguía viva y animaba el halo mientras la
sonda lo medía, así que leía los valores del relato en curso y no los suyos.)

## Secciones del scrollytelling

El orden sigue el arco de `docs/NARRATIVA.md` (actos I–V):

1. **Acto I — Hero**: título con la moneda 3D flotante.
2. **Acto II — La Reunión** (`stageObjective`): qué es una RPM, de ahí sale un acta.
3. **Acto III — La Sala** (`stageRoom`): el acta contiene más de lo que creemos.
4. **Acto IV — El Método** (`stagePipeline`): la idea y las dos señales (hawkish / dovish) en el encabezado y tres pasos verticales (fuente, criterio y ejemplos, clasificación guiada). En flujo normal, sin pin.
5. **Acto V — Resultados** (`stageResults`): portada con las cifras del corpus (11 años, 132 reuniones, 9.725 filas brutas y 9.724 analizables, 55 actores) y el alcance de lo que se mide; **orientación por año** (`stageTimeline`, una sola serie: tono anual del corpus analizable); **las voces** (`stageVoices`, con el retrato del consejero en el corpus y el perfil temático) y **evidencia compacta de actas** (`stageActs`).
6. **Cierre** (`stageClosing`): cifras, dos citas reales del corpus, fuente y vuelta al comienzo.

El orden del DOM no es estético: `cameraChoreographyStops` (`js/main.js`), la
lista de secciones del HUD, los triggers de color/luz y la cola FIFO de
`deferred-boot.js` lo leen.

## Datos

El corpus son las actas de las reuniones de política monetaria (RPM) del Banco
Central de Chile entre **2005 y 2015**: **132 reuniones**, **9.725
intervenciones**, **55 actores**. Son registros institucionales, no
transcripciones estenográficas: las actas resumen lo que se dijo, y la pieza no
reconstruye ni transcribe el resto. Las series H/D/N y los perfiles NMF se
calculan sobre las **9.724 filas analizables**; las 9.725 filas brutas conservan
la fila no decidible como registro de procedencia. Las etiquetas y la
relevancia canónica siguen `tabla_maestra.csv`; la predicción cruda se publica
por separado. `js/data/quotes.js` es una **capa visual de fragmentos citados**
(33 hawkish, 33 dovish, 33 neutral) con `id`, `meeting_id` y `source` (enlace a
la RPM original). Ese número no se anuncia como el tamaño de la muestra: es lo
que se cita para ilustrar cada señal.

- Corpus bruto: `data/fase-2/corpus_bcch_2005_2015.csv` (con celdas entrecomilladas con saltos de línea: son 16.237 líneas físicas para 9.725 filas reales). Copia vendorizada del repositorio de análisis (commit `9848cc7`); ver `data/fase-2/README.md`. La interfaz enlaza a archivos de ese commit; esto no equivale a validar externamente cada enlace BCCh.
- Citas de la pieza: `js/data/quotes.js`, **generado** por `python3 scripts/build-particle-quotes.py` (no se edita a mano).
- Capa de corpus y agregaciones: `js/data/corpus.js` (`window.CORPUS`: 11 años, 132 reuniones y 55 perfiles con radar y temas), **generado** por `python3 scripts/build-web-corpus.py` desde los CSV de `data/fase-2/`. Distingue las 9.725 filas brutas de las 9.724 analizables y conserva por separado la predicción cruda. Es la fuente de la portada de Resultados, de la serie anual de la línea de tiempo, del retrato del consejero en «Las voces» y de la muestra de referencia de El método.
- El período vive en un solo sitio: `js/core/period.js` (`PERIOD_START`, `PERIOD_END`, `PERIOD_YEARS`, `PERIOD_LABEL`).
- Advertencias que el copy repite (vienen de `window.CORPUS.advertencias`): el `score` del modelo **no está calibrado**; H/D/N describen evidencia textual, no identidad política; el radar mide énfasis relativo, no habilidad; asociación no implica causalidad.

## Licencia

ISC — ver el archivo [`LICENSE`](LICENSE).

Los datos del corpus pertenecen al Banco Central de Chile y se citan con
enlace a la reunión original; el código y la pieza son de este repositorio.

## Nivel premium (en progreso)

Con el plan de `docs/PLAN_NIVEL_PREMIUM.md`, el proyecto avanza hacia una pieza
"de oficio" en un solo mundo visual. Estado real verificado en la revisión
2026-08-30:

- **Gabinete de figuras** (`#figureCabinet`): lista las figuras 3D y su estado. ✅ en el sitio.
- **Sistema de figuras** (`js/scene/figures.js`): intenta cargar cada `figures/*.glb`; si no existe aún, dibuja un placeholder. ✅ en el sitio.
- **Balanza** (`figures/balanza.glb`): La Justicia ciega (Lady Justice), símbolo del equilibrio hawkish/dovish. ✅ lista (177 KB, Draco, acabado piedra mate). Ver `figures/README.md`.
- **Retablo de La Sala (2026-08-31)**: la estatua dejó de flotar. Ahora hay
  **pedestal** (`figures/soporte.glb`, 28 KB) + **estatua encima**
  (`standsOn: 'soporte'`, el alto se mide solo) como pieza principal de la
  sección, con el **copy movido a la franja inferior** y un scrim que sube
  desde el borde de abajo (antes el scrim oscurecía el centro y el texto caía
  sobre la estatua). Encuadre: `CONFIG.door.roomLook.y = 0.55`.
  Ajuste 3: se quitó la leyenda inferior (`35 hawkish · 35 dovish · 29 neutral ·
  cada punto ↗ fragmento atribuido`) por pedido del autor: la sección respira
  más y el hint de interacción basta como pie. El reparto por tono se sigue
  calculando (lo usan las órbitas y otras lecturas).
  Ajuste 2 (tras ver la captura real): el pedestal se estiró en Y (`stretchY:
  1.6`) y se afinó de diámetro (0.70) porque plano y ancho se leía como una
  chapa oscura detrás del texto; la estatua bajó a 1.15 para que los pies
  queden por encima del bloque de copy.
- **Órbitas con estela** (`CONFIG.room.orbit`): 12 fragmentos REALES del corpus
  (4 por tono: oro hawkish, azul dovish, plata neutral) giran sobre el eje de
  la figura en planos inclinados y dejan una cola de ~4 s que se apaga hacia
  atrás. Un solo `THREE.Points` con shader propio (tamaño y opacidad por
  vértice, blending aditivo) y posición **analítica** —la estela se calcula
  muestreando el pasado, no guardando historial, así mide siempre el mismo
  arco a cualquier FPS—. Con `depthTest`, cuando un fragmento pasa por detrás
  de la estatua desaparece: eso es lo que vende el giro. Se pueden pasar con el
  cursor igual que la nube (abren su cita) y la activa se resalta.
  `prefers-reduced-motion` congela el sistema (las estelas quedan como arcos).
- **Nube de partículas continua**: ya no se apaga entre capítulos. ✅ en el sitio.
- **Coreografía de cámara** (`cameraChoreography` + `cameraStops`): deriva suave entre etapas después del cruce puerta → sala. ✅ en el sitio.
- **Compresión de GLBs (2026-08-31):** moneda 4.38 MB → **434 KB** con el mismo
  criterio que la balanza: re-encode Draco + texturas re-optimizadas (WebP 4:4:4;
  el mapa normal en near-lossless). Fidelidad verificada por métricas (p95 del
  error angular 0°, PSNR ≥ 40 dB en píxeles visibles) y estructura intacta
  (mismos triángulos/bbox). El alfa no usado del color se aplanó con *bleed*:
  además mejora los mipmaps del borde de la moneda.
  La puerta que se carga hoy es `Puerta_bcch_v3.glb` (282 KB, ya con Draco);
  las puertas anteriores y la prueba de Meshy se retiraron del repo el
  2026-09-05 (ver la nota bajo el árbol de archivos). Receta usada para la
  Meshy, por si se repite: `@gltf-transform/cli` `weld` + `simplify` (341k →
  44k triángulos, error p95 ≈ 1% del bbox) + texturas 1024 WebP + Draco
  (posición 14, normal 10, uv 12).
- **Fuentes self-hosted** (`fonts/*.woff2` + `@font-face`): ✅ completado el 2026-08-30 (ver `fonts/README.md`).
- **HUD "La Sala de Deliberaciones"** (`#chapterHud`): pendiente (no implementado).
- **Descubrimiento** (`Evidencia n/100` en localStorage): pendiente (no implementado).
- **Recorrido guiado** (`#guidedTour`): pendiente (no implementado).
- **Audio**: desactivado por decisión del autor (no se pondrá música por ahora). El mecanismo queda documentado en `docs/PLAN_NIVEL_PREMIUM.md` por si se retoma.

### Tu lista de tareas (las que dependen de ti)

1. **Modelar figuras Blender** → `figures/README.md`. ✅ Balanza lista; quedan
   `inflacion.glb`, `brote.glb`, `acta.glb`, `corpus.glb`, `campana.glb`.
2. **Ajustar `js/scene/figures.js`** si cambian posiciones/escalas de las figuras.
3. **Definir moodboard** (el audio quedó desactivado; ver `docs/PLAN_NIVEL_PREMIUM.md`).
