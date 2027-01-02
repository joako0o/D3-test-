# Cómo trabajar en este repo

Recetas cortas para las tareas que se repiten. Cada una dice qué tocar, qué
comprobar y qué NO romper. El detalle largo está en el README raíz y en
[`decisiones/`](decisiones/); aquí solo el camino.

---

## 1. Añadir o cambiar una sección del scrollytelling

**Dónde:** `js/sections/`. Una sección nueva es un módulo con `init…()` que
recibe por firma lo que necesita (`quotes`, `openQuote`, `closeQuotePanel`) y
**no importa `main.js`** (lo verifica `npm run deps`).

**Cómo se engancha:** desde `js/main.js`, dentro de `deferBoot(() => { … })`.
El orden de registro **es** el contrato del relato: un `pin` cambia la altura
del documento y con ella las posiciones de las demás secciones.

**Qué comprobar:**

```bash
npm run check    # arranca el sitio en jsdom: imports rotos, IDs que ya no existen
npm run deps     # la sección no importa main.js ni three
npm run shots    # capturas reales de cada sección (necesita npm start)
```

**Qué NO hacer:** construir la sección al cargar el módulo (paga TBT antes de
la primera pinta; ver [ADR 0003](decisiones/0003-arranque-diferido.md)).

---

## 2. Cambiar un número de la escena 3D

**Dónde:** `js/core/config.js`. Es configuración pura, sin lógica. Si el número
depende de una medida del DOM o de un estado, no va ahí.

**Qué comprobar:**

```bash
npm run hero:check    # la portada compone en 12 viewports (la moneda no pisa el título)
npm run perf          # coste del hilo principal mientras se hace scroll
```

**Qué NO hacer:** tocar `js/lib/three/` ni `js/vendor/` (son dependencias
copiadas), ni reformatear `js/` o `css/` (ver [ADR 0004](decisiones/0004-no-reformatear-js-ni-css.md)).

---

## 3. Medir un cambio (antes / después)

El repo no acepta "va más fluido". El orden que funciona:

```bash
npm start                                          # en otra terminal
npm run perf -- --json=.shots/perf-antes.json      # hilo principal, draws, reflujos
npm run lh -- --both --json=.shots/lh-antes.json   # Lighthouse real
node scripts/check-size.mjs --json=.shots/size-antes.json
```

Se cambia **una** cosa, se repiten los tres, y se comparan los JSON. Qué
significa cada número y qué no se puede afirmar con ellos está en
[`rendimiento/metodo.md`](rendimiento/metodo.md); los valores de referencia, en
[`rendimiento/linea-base.md`](rendimiento/linea-base.md).

**Qué NO hacer:** citar FPS absolutos medidos en este sandbox (pinta con
SwiftShader). Lo que se compara es el coste del hilo principal y el diagnóstico,
no el puntaje.

---

## 4. Publicar

```bash
npm ci
npm run verify     # lint, tipos, arquitectura, duplicación, muerto, salud, tamaño, docs
npm run check      # derivados al día + humo en jsdom
npm test           # datos + unidad
npm start          # mirar la página de verdad: la red no ve lo que ve el ojo
```

Si tocaste `js/`, `build-js.mjs` sube el `?v=` de `app.js`; si tocaste `css/`,
sube el de `bundle.css`. Se publica lo que hay en el repo (HTML, GLB, fuentes)
más los derivados regenerados.
Los sprites de `assets/impostor/` son derivados de los GLB del hero: si
tocaste uno de esos GLB, regenerarlos con `npm run impostors` y publicar el
resultado (ADR 0020).

### Tocar una función grande o el estado del 3D

No se mide con píxeles: las capturas no son deterministas (dos corridas del
mismo código difieren hasta un 9 %, ver
[ADR 0007](decisiones/0007-huellas-deterministas.md)). El procedimiento es:

```bash
npm run fp:dom        # → .shots/fp-dom.json        (DOM, secciones, triggers)
npm run fp:timeline   # → .shots/fp-timeline.json   (svg, path, etiquetas, layout)
npm run fp:door       # → .shots/fp-door-geometry.json (mallas y hashes, en Node)
npm run fp:door-state # → .shots/fp-door-state.json (7 scrolls × materiales y luces)
npm run fp:door-glb   # → .shots/fp-bcch.json       (puerta GLB v6)

# … refactor …

npm run fp:dom   # y el resto, a archivos nuevos
npm run fp:compare .shots/fp-dom.json .shots/fp-dom-despues.json
```

`fp:compare` sale con 1 y dice el campo exacto que cambió. El servidor tiene que
estar arriba (`npm start`) para las huellas de navegador. `draws` se ignora
siempre: cuenta por ventana de tiempo y depende del rasterizador.

**Qué NO hacer:** subir con `verify` en rojo, ni "solo este warning" — el
warning de hoy es la función de 400 líneas de dentro de tres meses.

---

## 5. Añadir una verificación nueva

1. Escribe el script en `scripts/` con su cabecera (qué mide, qué NO mide, uso).
2. Añádelo a `package.json` y a `verify` si es rápido y no necesita navegador.
3. Si mide algo con umbral, el umbral vive en un archivo (`budgets.json`,
   `code-health-baseline.json`), no dentro del código.
4. Si cambia la lista de scripts, corre `npm run docs` (la referencia se genera).
5. Añade el paso a `docs/ci-github-actions.yml` para que corra en cada PR.

**Qué NO hacer:** añadir una herramienta que duplique lo que ya mide `perf`,
`lh`, `check` o `health`. Cada verificación nueva tiene que ver algo que las
otras no ven.
