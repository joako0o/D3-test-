# JS — estructura del proyecto

El JavaScript de esta pieza está separado por responsabilidad. `main.js`
sigue siendo la entrada: lo único que hace es construir la escena y conectar
los módulos. **No crees un archivo nuevo en la raíz de `js/` sin antes leer
esta tabla.**

| Carpeta / archivo | Qué contiene |
|---|---|
| `main.js` | Punto de entrada: escena, cámara, coreografía, bucle `animate()` e inicialización de los módulos de sección. |
| `core/` | Lógica pura y de control sin Three.js visual: `config.js` (números), `viewport.js` (tamaño del lienzo), `interaction-state.js` (estado compartido), `utils.js` (helpers puros), `i18n.js` (idioma es/en de la página; las citas quedan en español). |
| `scene/` | Objetos 3D propios: `figures.js` (figuras/dioramas de La Sala), `build-door.js` (puerta BCCh procedural) e `impostor.js` (escenario 2.5D pre-renderizado sin WebGL; viaja como payload diferido `js/impostor.min.js`, fuera del bundle). |
| `data/` | Datos: `quotes.js` (script clásico, publica `window.QUOTES`; 99 citas curadas), `corpus.js` (script clásico, `window.CORPUS`; resumen y agregados H/D/N analizables generados por `scripts/build-web-corpus.py`), `topics.js` (taxonomía temática, módulo ES) e `i18n-en.js` (diccionario inglés de la página; script clásico que solo se pide en modo(en)). |
| `lib/three/` | Three.js y sus addons (glTF, Draco, RoomEnvironment). **No se edita.** |
| `vendor/` | GSAP, ScrollTrigger, SplitText, CustomEase, Lenis y d3. **No se edita.** |
| `sections/` | Un módulo por gráfico/sección (voces, actas, timeline). |
| `legacy/` | Código que por ahora no se importa desde `main.js` (p. ej. `dissolve.js`). Se conserva para retomar, no entra al bundle. `npm run deps` falla si algo lo importa; `npm run knip` no lo revisa (es una decisión, no un olvido). |
| `types/` | `globals.d.ts`: lo que `tsc` necesita saber y no está en un módulo (vendor clásico, `window.QUOTES`/`CORPUS`). |

## Convenciones

- **Los imports dentro de `js/` son relativos al archivo.** Si mueves un
  módulo, actualiza las rutas de quien lo importa.
- **Los `js/*.js` son la única verdad que se edita; `js/app.js` es DERIVADO.**
  `npm run build:js` (esbuild) bundlea `main.js` + su grafo estático
  (core/, scene/) + three.js tree-shakeado + los addons + las tres secciones
  en **un solo `js/app.js`** minificado, y minifica `quotes.js` en
  `js/data/quotes.min.js`. No edites `app.js` ni `quotes.min.js` a mano: se
  pisan. En el bundle no hay `importmap` ni `modulepreload` de three/addons:
  el especificador desnudo `'three'` lo resuelve esbuild desde
  `node_modules/three@0.160.0` (fuente modular, para poder podar). Si cambias
  un módulo, sube el `?v=` de `js/app.js` en `index.html` y corre
  `npm run build:js`; `npm run check` avisa si el bundle quedó viejo.
- **`three` se importa SIEMPRE como `import * as THREE from 'three'`** (o
  `'three/addons/...'`). Nada de rutas relativas a `js/lib/three/`: es el
  mismo archivo que antes, pero el build lo resuelve por specifier para que el
  tree-shaking funcione.
- **Datos**: `quotes.js` se carga como `<script defer>` (script clásico) porque
  las secciones D3 y la escena leen `window.QUOTES`. Todo lo demás es un módulo.
- **No muevas `vmo` de `vendor/` ni de `lib/three/`**: son dependencias.
- **No agregues lógica 3D pesada a `core/config.js`**: es configuración, no render.
- **Código sin usar**: va a `legacy/`, no a la basura sin aviso; puede servir
  para retomar una feature.

## Verificaciones que tocan este código

| Comando | Qué revisa de `js/` |
|---|---|
| `npm run types` | contratos (firmas, propiedades del DOM) en `core/`, `sections/`, `scene/` |
| `npm run deps` | ciclos, capas, `legacy/`, `vendor/` |
| `npm run health` | tamaño de funciones contra `code-health-baseline.json` |
| `npm run knip` | exports y archivos que nadie usa |
| `npm run lint` | errores reales, no estilo |

`js/main.js` queda fuera de `types` por ahora (estado global y `THREE`): se
puede incluir cuando el archivo baje de tamaño; ver §2 de
`docs/rendimiento/linea-base.md`.

## Ruta de carga principal

```
index.html
  ├─ js/app.js (bundle GENERADO por scripts/build-js.mjs)
  │    └─ js/main.js ─┬─ js/core/{config,viewport,utils,interaction-state,deferred-boot}.js
  │                   ├─ js/scene/{build-door,figures}.js ─ three + addons
  │                   ├─ js/sections/*.js (inlinados)
  │                   └─ three@0.160.0 (tree-shaken)
  ├─ js/data/quotes.min.js (derivado de quotes.js, <script defer>)
  └─ js/vendor/*.js (GSAP, ScrollTrigger, SplitText, CustomEase, Lenis · <script defer>)
```
