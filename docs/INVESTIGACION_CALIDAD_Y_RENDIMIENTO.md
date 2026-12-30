# Investigación: código limpio, funciones, documentación y rendimiento web

> Documento de trabajo previo. **No cambia nada del sitio**: reúne qué se sabe
> hoy (2026) sobre las cinco cosas que pediste —optimizar código, optimizar
> funciones, código limpio, documentación correcta y rendimiento de páginas
> web—, qué herramientas existen para cada una, y qué de todo eso le sirve a
> **este** repo, con números medidos aquí el 2026-12-30.
>
> Al final hay un plan por fases con criterios de aceptación medibles. La regla
> del proyecto se mantiene: ninguna afirmación de "mejoró" sin un número antes
> y después.

---

## 0. Resumen ejecutivo

1. **El repo ya está por encima de la media** en higiene: ESLint con flat config,
   Prettier, `node:test`, smoke test en jsdom, capturas por sección, medición de
   fluidez, Lighthouse propio y un README que documenta el *por qué* de cada
   decisión. La mayoría de lo que sigue **no es "instalar todo"**, es cerrar
   cuatro huecos concretos.
2. **Los cuatro huecos, por orden de retorno:**

   | Hueco | Por qué importa | Herramienta que lo cierra | Estado |
   |---|---|---|---|
   | No hay verificación de tipos | El 90 % de los bugs de JS "de una línea" (undefined, mala propiedad, argumento cambiado) los caza un chequeo estático | `tsc --checkJs --noEmit` sobre JSDoc | ✅ hecho: 14 contratos corregidos |
   | No hay control de código aparcado ni de duplicación | `js/legacy/dissolve.js` (410 líneas) **no se importa desde ninguna parte** y no hay fecha ni dueño que diga si sigue haciendo falta | `knip` + `jscpd` | ✅ hecho: 8 exports muertos fuera |
   | No hay presupuesto de peso en CI | El bundle puede engordar 100 KiB en un PR y pasa verde | `size-limit` o script propio de presupuesto gzip | ✅ hecho: `budgets.json` + `npm run size` |
   | El README es el único documento (72 KB) | Ya cuesta encontrar algo; la documentación de referencia se escribe a mano y se desincroniza | `docs/` con Diátaxis + ADR + JSDoc generado | ✅ hecho: índice, 6 ADR, referencia generada |

3. **En rendimiento, el orden correcto es el que ya usa el README**: primero
   medir (campo si existe, laboratorio si no), después atacar LCP/FCP, después
   el hilo principal (TBT/INP), y por último el 3D. Cambiar ese orden es cómo se
   acaba con un Lighthouse 100 y una página que se siente lenta.
4. **Lo que NO hay que hacer** (está desarrollado en §8): micro-optimizar sin
   perfil, migrar a TypeScript de golpe, reformatear `js/` y `css/` (están
   excluidos a propósito), o perseguir el 100 de Lighthouse como objetivo.

---

## 1. Diagnóstico medido de este repo (2026-12-30)

### 1.1 Peso real servido

| Archivo | Crudo | gzip | Nota |
|---|---:|---:|---|
| `index.html` | 52,2 KiB | **16,6 KiB** | incluye CSS crítico en línea y el `importmap` |
| `css/bundle.css` | 96,6 KiB | **18,8 KiB** | 21 fuentes → 1 derivado |
| `js/app.js` | 712,8 KiB | **202,6 KiB** | main.js + three.js + addons + secciones |
| `js/main.js` (fuente) | 325,4 KiB | 107,0 KiB | 6.808 líneas |
| `js/data/quotes.min.js` | 60,5 KiB | 14,1 KiB | |
| `js/data/corpus.min.js` | 201,0 KiB | **20,2 KiB** | se descarga con `defer` aunque la portada no lo use |
| `fonts/` (3 woff2) | 236 KiB | — | ya comprimido |
| `monedav7-draco.glb` | 696 KiB | — | moneda del hero, precargada |
| `puerta-v7b-fix.glb` | **1,8 MB** | — | puerta, **también precargada** |
| `Puerta_bcch_v3.glb` | 284 KiB | — | |
| `js/vendor/d3.min.js` | 91 KiB | ~30 KiB | se pide a demanda (bien) |

**Lectura:** el JS propio + three.js gzip (202,6 KiB) es el bloque caro, no el
CSS ni las fuentes. Y hay **2,5 MB de GLB precargados en el `<head>`**, de los
cuales 1,8 MB es la puerta: es el primer sitio donde mirar si el LCP móvil no
cierra, porque compite por ancho de banda con la fuente del `<h1>`.

### 1.2 Tamaño de funciones (medido con un script propio sobre el AST textual)

> Cifras de la **primera** pasada, antes de la limpieza de §10. Después de
> quitar código muerto, `js/main.js` quedó en 6.782 líneas; el resto no cambió.

| Archivo | Líneas | Funciones | >50 líneas | >100 líneas | Mediana |
|---|---:|---:|---:|---:|---:|
| `js/main.js` | 6.808 | 146 | 9 | **4** | 14 |
| `js/sections/timeline.js` | 512 | 13 | 3 | **2** | 17 |
| `js/sections/voice-explorer.js` | 465 | 15 | 1 | 0 | 15 |
| `js/scene/figures.js` | 386 | 9 | 1 | 0 | 10 |
| `js/scene/build-door.js` | 364 | 14 | 2 | **1** | 7 |
| `js/core/config.js` | 401 | 1 | 0 | 0 | 5 |
| `js/legacy/dissolve.js` | 411 | 12 | 0 | 0 | 11 |

Las cinco funciones que rompen cualquier presupuesto razonable:

| Función | Archivo | Líneas |
|---|---|---:|
| `updateDoor` | `js/main.js:4372` | **385** |
| `initTimeline` | `js/sections/timeline.js:156` | **356** |
| `buildCentralBankDoor` | `js/scene/build-door.js:59` | **305** |
| `buildOpenableBcchDoor` | `js/main.js:1988` | **283** |
| `buildTimeline` | `js/sections/timeline.js:225` | **256** |

La mediana (14 líneas) es buena: el problema **no es el archivo, son cinco
funciones**. Eso cambia el plan: no hace falta una refactorización global, hace
falta partir cinco monstruos con tests de comportamiento delante.

### 1.3 Código aparcado y duplicación (sin medir aún con herramienta)

- `js/legacy/dissolve.js` (410 líneas): **ningún import lo referencia**. La regla
  del repo dice que lo no usado va a `legacy/` a propósito, así que no es un
  bug: es una decisión. Lo que falta es que **una herramienta distinga "aparcado
  con dueño" de "olvidado"**; hoy nadie sabe si eso sigue haciendo falta.
- `js/data/corpus.js` (3 líneas) y `quotes.js` (1.192) son fuentes; sus `.min.js`
  son derivados. Correcto, pero solo el `.min.js` debería viajar.
- `js/lib/three/` pesa **2,1 MB**. No es código muerto: `js/scene/build-door.js`
  importa `addons/utils/BufferGeometryUtils.js` desde ahí, y
  `tools/door-diag.html` usa el `three.module.js` monolítico (53.044 líneas).
  Pero es una copia de una dependencia que ya está en `node_modules`, y el
  visor de diagnóstico es lo único que necesita el monolítico.
- `js/vendor/` pesa **1,2 MB** (GSAP, SplitText, d3, Lenis). Se sirve solo lo que
  el HTML referencia; el resto es peso de repositorio, no de página.
- No hay medición de duplicación. En un proyecto con 18 bloques de CSS por
  sección y tres `update*` que iteran partículas, el 3–8 % de clones es lo
  normal; lo que importa es **fijar un techo y que no suba**.

### 1.4 Lo que ya está bien (y no hay que tocar)

- ESLint 9 con flat config, reglas elegidas por "cazan errores reales", vendor
  excluido. Correcto.
- Prettier limitado a `scripts/`, `tools/` y JSON, con `js/` y `css/` fuera
  **a propósito** (comentarios alineados a mano). Es la decisión correcta.
- `npm run check` (build + smoke en jsdom), `npm test` (datos + unidad),
  `npm run lh`, `npm run perf` con presupuestos, `npm run shots`,
  `npm run hero:check`. Es más red de la que tiene la mayoría de los proyectos.
- El README documenta el *por qué* (mediciones, trampas, alternativas
  descartadas). Eso es exactamente lo que un ADR hace, pero en un solo archivo.

### 1.5 Deriva documental: un ejemplo real, encontrado hoy

El README, §"Rutas: la trampa que cuesta una tarde", dice:

> El `importmap` apunta a **`js/lib/three/`**…

Pero **el `importmap` ya no existe**: `index.html:96` explica que se eliminó al
introducir el bundle, `js/README.md` dice "nada de rutas relativas a
`js/lib/three/`" y `scripts/build-js.mjs` resuelve `three` desde
`node_modules/`. La frase quedó de una versión anterior y hoy manda a la trampa
contraria a la que intenta evitar.

No es un desastre: es la demostración de por qué la documentación **escrita a
mano sobre detalles de implementación** se pudre. Las tres defensas que propone
la industria son las de §4: el detalle se genera desde el código, el *por qué*
va a un ADR fechado, y CI verifica lo verificable (enlaces, ejemplos, firmas).
(Este párrafo se corrigió en el README al escribir este informe; se deja
registrado como método, no como reproche: el repo tiene 1.100 líneas de README y
una sola frase desactualizada es un buen ratio.)

---

## 2. Código limpio: qué se sabe y qué se aplica aquí

### 2.1 Los principios que siguen vigentes (y su versión comprobable)

| Principio | Versión comprobable | Cómo se comprueba |
|---|---|---|
| Nombres que dicen qué y por qué | Un nombre no necesita comentario para entenderse | Revisión |
| Una responsabilidad por unidad | Si la descripción lleva "y", son dos cosas | Revisión + tamaño |
| Funciones cortas | ≤ 40–50 líneas, ≤ 3–4 parámetros | `max-lines-per-function`, `max-params` |
| Poca profundidad | ≤ 3 niveles de anidamiento, salidas tempranas | `max-depth`, `no-else-return` |
| Sin estado global suelto | Estado compartido agrupado y con nombre | `no-restricted-globals` + revisión |
| Errores explícitos | Nada de `catch {}` vacío sin motivo escrito | `no-empty` con `allowEmptyCatch` (ya está) |
| Inmutabilidad por defecto | `const`, `Object.freeze`, spreads | `prefer-const` (ya está) |
| Comentarios que explican *por qué* | Un comentario que repite el código sobra | Revisión |

Sobre los comentarios, el repo ya tiene el criterio bien: casi todos sus
comentarios responden "por qué así y no de la otra forma". Eso es lo que hay
que preservar; lo que hay que evitar es el comentario que narra el `for`.

### 2.2 La regla de las tres preguntas (antes de tocar nada)

Antes de refactorizar una función, contestar por escrito:

1. **¿Qué contrato tiene?** Entradas, salidas y efectos (¿toca DOM? ¿muta
   estado compartido? ¿crea ScrollTriggers?).
2. **¿Cómo sé que no la rompí?** Un test, una captura o una medición. Sin red,
   no se toca (el README ya aplica esto: el AST de `animate()` se comparó
   antes/después).
3. **¿Cuánto baja?** Si la función queda de 385 → 340 líneas, no valió la pena.

### 2.3 Anti-patrones concretos de este repo

- **Función-dios de escena**: `updateDoor` (385 líneas) mezcla matemática de
  progreso, transformaciones de mallas, materiales, luces y cámara. Se parte por
  *fase* (progreso → pose → materiales → luces), no por "líneas bonitas".
- **Función-dios de construcción D3**: `initTimeline` (356) crea contenedores,
  escala, ejes, interacciones y estado del panel. Separar *construir* de
  *conectar eventos* es lo que permite testear la escala sin DOM.
- **Números mágicos tolerados**: quedan algunos `+=250%` y offsets dentro de
  `main.js` (el propio código avisa: "hay que mover TODOS estos"). Cada uno que
  se pueda mover a `js/core/config.js` es una línea menos de deuda.
- **`innerHTML` con datos**: `voice-explorer.js` lo usa para vaciar, no para
  inyectar texto de usuario; el texto entra por `textContent`. Está bien, pero
  conviene que la regla quede escrita (es lo que `no-unsanitized` verifica).

---

## 3. Optimizar funciones: el conocimiento que de verdad mueve la aguja

### 3.1 Primero: qué significa "optimizar" en una página

En una web con animación hay tres presupuestos distintos y **se miden por
separado**:

| Presupuesto | Objetivo | Dónde se mide aquí |
|---|---|---|
| Trabajo por frame (hilo principal) | ≤ 8–10 ms de JS por frame a 60 Hz | `npm run perf` (scripting/style/layout por sección) |
| Tarea larga (bloqueo) | ≤ 50 ms; idealmente ≤ 200 ms de TBT en laboratorio | `npm run perf`, `npm run lh` |
| Trabajo de GPU | ≤ 100–150 draw calls, sin fugas de memoria | `renderer.info`, conteo de `drawArrays` en `measure.mjs` |

Optimizar una función que corre 200 veces por frame en 2 µs no cambia nada.
Optimizar la que asigna un `new Vector3()` por partícula y por frame, sí.

### 3.2 Lo que el motor hace con tu función (V8, 2026)

| Mecanismo | Regla práctica |
|---|---|
| **Hidden classes / shapes** | Crear los objetos de un tipo siempre por el mismo sitio, asignando las mismas propiedades en el mismo orden. No `delete` en objetos calientes. |
| **Inline caches** | Un sitio de acceso que ve 1 forma es *monocórfico* (rápido); 2–4, polimórfico; 5+, **megamórfico** (lento y ya no se recupera). Si un `getX(obj)` recibe 10 formas distintas, se normaliza en la frontera. |
| **Inlining** | TurboFan inlinea funciones pequeñas y monocórficas. Una función de 385 líneas con 40 ramas no se inlinea ni se especializa. |
| **Desoptimización** | Cambiar el tipo de un argumento caliente, pasar `null` donde se esperaba objeto, o usar `arguments` de forma rara tira el código optimizado. |
| **Asignación** | La basura por frame produce pausas de GC. Lo caro no es crear objetos: es crear objetos **en el bucle de render**. |
| **Microbenchmarks** | Sin calentamiento, sin usar el resultado y sin perfil, miden ruido. El motor puede eliminar el bucle por código muerto. |

**Consecuencia para este repo:** el bucle de `animate()` debe ser
monomórfico, sin asignaciones nuevas y con las 17 funciones `update*`
pequeñas. Es la razón por la que `frameDampT` y `particleRandom` son funciones
puras de una línea: se llaman miles de veces por frame y son triviales de
inline.

### 3.3 El checklist de función, en orden de impacto

1. **¿Se llama por frame?** Entonces: cero asignaciones, cero `querySelector`,
   cero lectura de layout (`offsetWidth`, `getBoundingClientRect`), cero
   `JSON.parse`. Medir con el perfil de CPU, no a ojo.
2. **¿Trabaja de más?** Salir temprano cuando el valor no cambió (`if (v ===
   last) return;`) es la optimización más rentable en un scrollytelling: el
   90 % de los frames no cambian nada.
3. **¿Hace trabajo que puede esperar?** Mover a `requestIdleCallback` (el repo
   ya tiene `deferred-boot.js`) o a un `Worker`.
4. **¿Se puede cachear?** Memoizar geometrías, `Intl.NumberFormat`, regex
   (el repo ya cachea regex en `js/core/utils.js`), resultados de normalización
   de texto.
5. **¿Se puede bajar de complejidad?** Pasar de O(n²) a O(n) con un `Map`, o
   de recorrer 500 nodos a recorrer solo los visibles.
6. **Solo entonces**: micro-optimizar sintaxis. Casi nunca es el paso 1.

### 3.4 Medición de funciones, no impresiones

- **Perfil de CPU por muestreo** (Chrome DevTools › Performance, o
  `node --cpu-prof`): dice qué función consume tiempo **propio**. Es lo que ya
  hace `npm run perf`.
- **`performance.mark/measure`** alrededor de un bloque concreto, con nombre
  legible en la traza.
- **`PerformanceObserver('longtask')`**: cada tarea > 50 ms con su atribución.
- **Contadores de trabajo**: draw calls, `renderer.info.memory`, número de
  ScrollTriggers, nodos del DOM. Un número que sube sin parar es una fuga.

---

## 4. Documentación correcta

### 4.1 El marco: Diátaxis (cuatro tipos, no uno)

| Tipo | Responde | Dónde va aquí | Estado |
|---|---|---|---|
| **Tutorial** | "llévame de la mano la primera vez" | `README.md` § Cómo ejecutar (ya existe) | ✅ |
| **How-to** | "cómo hago X" | `docs/como-*.md`: añadir una sección, medir, publicar | ⚠️ repartido en el README |
| **Referencia** | "¿qué parámetros tiene?" | JSDoc en `js/core/*`, `docs/referencia/` generado | ❌ |
| **Explicación** | "¿por qué está hecho así?" | ADRs + las secciones "por qué" del README | ⚠️ todo en un archivo |

El error clásico es mezclar los cuatro: el README actual lo hace (tiene
tutorial, how-to, referencia de scripts, explicaciones de rendimiento y bitácora
de decisiones). Funciona porque está bien escrito, pero a 72 KB ya es un archivo
que nadie lee entero dos veces.

### 4.2 Reglas prácticas

1. **Docs-as-code**: la documentación vive en el repo, se revisa en el mismo PR
   y se versiona con el código. Ya es el caso.
2. **Referencia generada, no escrita a mano**: si un dato se puede extraer del
   código (firma, parámetros, valores por defecto, tabla de scripts de
   `package.json`), se extrae. Lo escrito a mano se desincroniza.
3. **ADR para el *por qué***: un archivo corto e inmutable por decisión
   importante: contexto, decisión, alternativas descartadas, consecuencias,
   estado. Numerados en `docs/decisiones/`. Si se cambia de opinión, se escribe
   otro que reemplaza al anterior; no se reescribe el viejo.
   En este repo hay material para 8–10 ADRs ya escritos dentro del README:
   "D3 a pedido", "deferred boot", "una sola hoja de CSS", "no reformatear js/",
   "DPR adaptativo", "SwiftShader como suelo y no como número".
4. **JSDoc donde hay contrato**: funciones exportadas de `js/core/`, módulos de
   `js/scene/`, y cualquier función con efectos (DOM, ScrollTrigger, WebGL).
   No hace falta documentar cada `const`.
5. **El "por qué" no se genera con IA sin revisión**: una herramienta puede
   describir *qué* hace una función; no sabe qué comportamiento es intencional y
   cuál es un bug. Las secciones Contexto y Consecuencias de un ADR las escribe
   una persona.
6. **Un doc equivocado es peor que ninguno**: si algo quedó obsoleto y nadie lo
   va a arreglar esta semana, se borra (git lo recuerda).
7. **Fecha de última revisión** en las páginas largas: dice cuánto confiar en
   ellas y da la lista de qué revisar cada trimestre.
8. **Ejemplos que corren**: un comando en la documentación que no funciona es
   deuda. `npm run check` y CI deberían ejecutar los que se puedan.

### 4.3 Estructura propuesta para `docs/`

```
docs/
├── README.md                 # índice: qué hay y cuándo leer cada cosa
├── como-trabajar.md          # how-to: añadir sección, medir, publicar
├── referencia/
│   ├── scripts.md            # generado desde package.json
│   └── api-core.md           # generado desde JSDoc
├── decisiones/
│   ├── 0001-una-hoja-de-css.md
│   ├── 0002-d3-a-pedido.md
│   ├── 0003-deferred-boot.md
│   ├── 0004-no-reformatear-js.md
│   └── 0005-presupuestos-de-rendimiento.md
├── rendimiento/
│   ├── metodo.md             # qué se mide, con qué, y qué NO se puede afirmar
│   └── linea-base.md         # la tabla de números, con fecha y commit
└── INVESTIGACION_CALIDAD_Y_RENDIMIENTO.md   # este documento
```

El `README.md` de la raíz se queda como **tutorial + índice** (≤ 300 líneas) y
enlaza el resto. No se pierde nada: se mueve.

---

## 5. Rendimiento de páginas web: el estado del arte (2026)

### 5.1 Las métricas que puntúan, y sus umbrales

Google evalúa al **percentil 75** de las cargas reales, en móvil y escritorio por
separado, y con **datos de campo** (CrUX), no con Lighthouse:

| Métrica | Qué mide | "Bien" | "Mal" |
|---|---|---:|---:|
| **LCP** (Largest Contentful Paint) | cuándo termina de pintarse el bloque más grande | ≤ 2,5 s | > 4,0 s |
| **INP** (Interaction to Next Paint) | latencia de la interacción hasta el siguiente frame pintado | ≤ 200 ms | > 500 ms |
| **CLS** (Cumulative Layout Shift) | cuánto salta el contenido visible | ≤ 0,1 | > 0,25 |

INP reemplazó a FID en marzo de 2024: FID solo medía el retraso *antes* de
empezar a procesar; INP mide **todo** el ciclo, incluido el pintado. Un
scrollytelling con drag, hover y teclado vive o muere por INP.

Datos de referencia de la industria (Web Almanac 2025): LCP es la métrica que
peor se cumple en móvil (~62 % de sitios en verde), INP ~77 %, CLS ~81 %.

### 5.2 LCP: las cuatro partes y su arreglo

| Parte | Qué la causa | Arreglo |
|---|---|---|
| TTFB | servidor lento, redirecciones, sin CDN | CDN, caché, menos redirecciones |
| Retraso de descubrimiento | la imagen/fuente no está en el HTML inicial o va con `lazy` | `preload`, `fetchpriority="high"`, **no** `loading="lazy"` en el LCP |
| Duración de la descarga | archivo grande, formato viejo | AVIF/WebP, `srcset`, compresión, mismo origen |
| Retraso de render | CSS bloqueante, JS que construye el LCP, fuentes | CSS crítico en línea, `defer`, prerender, `font-display` |

Reparto orientativo de web.dev: ~40 % TTFB, ~40 % descarga, < 10 % cada uno de
los otros dos.

**En este repo el LCP es el `<h1>` con `var(--font-display)`.** Ya está
atacado: fuentes precargadas con `crossorigin`, `font-display` y CSS en un solo
archivo. Lo que queda por verificar es que la competición por ancho de banda con
los **2,5 MB de GLB precargados** no le robe el turno a la fuente en 4G.

### 5.3 INP: es un problema de tareas largas

Causas típicas, en orden de frecuencia real:

1. **Terceros** (analytics, chat, mapas): cargar después de la interacción y
   auditar cada trimestre.
2. **Handlers caros**: hacer lo mínimo para responder ya, y ceder el hilo
   (`scheduler.yield()`, `requestIdleCallback`) para el resto.
3. **Re-render masivo**: listas largas, virtualización, `content-visibility`.
4. **Hidratación / bundles grandes**: menos JS, `defer`, code splitting.

En un scrollytelling, el enemigo nº 1 es el **handler de scroll**: si cada
evento hace trabajo pesado, el frame se pierde. El repo ya lo resolvió con
`requestAnimationFrame` + estado compartido + `frameDampT`; ese patrón es el
correcto y está documentado.

### 5.4 CLS: reservar espacio

- `width`/`height` o `aspect-ratio` en toda imagen y vídeo.
- Contenedores de tamaño fijo para banners, cookies, "nueva versión".
- Fuentes con métricas compatibles (`size-adjust`, `ascent-override`) o
  `font-display: optional`.
- Animar `transform` y `opacity`, nunca `height`/`top`.

### 5.5 La entrega: lo que casi siempre falta

| Técnica | Efecto | Nota para este repo |
|---|---|---|
| gzip/brotli en el servidor | −70 % de texto | GitHub Pages ya comprime |
| HTTP/2 o /3 | multiplexado | GitHub Pages sirve /2 en producción |
| CDN | menos RTT | GitHub Pages ya es CDN |
| `Cache-Control` largo con hash en el nombre | visitas repetidas gratis | hoy `max-age=600`; el `?v=` ya existe |
| AVIF/WebP + `srcset` | −25 a −50 % de imagen | `og-image.jpg` (91 KB) es lo único grande |
| Subset de fuentes | −40 a −80 % | 3 woff2 de 236 KiB; hay margen |
| Precargar solo lo de los primeros 3 s | evita competencia | revisar los 4 `preload as=fetch` |
| `modulepreload` del bundle | arranca el grafo antes | ya está |
| Service worker | repetir visita instantánea | descartado a propósito (riesgo de actualización) |

### 5.6 Presupuestos: lo único que impide la regresión

Un presupuesto es un número que **falla el build** cuando se pasa. Sin él,
"optimizamos" es una anécdota que se pierde en el siguiente PR. Propuesta para
este repo, partiendo de lo medido hoy (con un 5–10 % de margen y la idea de
bajarlos con el tiempo):

| Recurso | Hoy (texto en gzip; binarios en crudo) | Presupuesto propuesto |
|---|---:|---:|
| `js/app.js` | 202,6 KiB | **210 KiB** |
| `css/bundle.css` | 18,8 KiB | **21 KiB** |
| `index.html` | 16,6 KiB | **18 KiB** |
| `quotes.min.js` | 14,1 KiB | **15 KiB** |
| `corpus.min.js` | 20,2 KiB | **21 KiB** |
| fuentes (total) | 236 KiB | **240 KiB** |
| GLB crítico (moneda) | 696 KiB | **700 KiB** |
| GLB total | 2,8 MB | **2,0 MB** (objetivo: gltf-transform) |

Y para el código: `main.js` ≤ 6.000 líneas, ninguna función > 120 líneas sin una
excepción escrita, duplicación ≤ 2 %, y 0 archivos huérfanos **fuera de
`legacy/`** (lo aparcado ahí se revisa con fecha, no se borra por sorpresa).

---

## 6. Rendimiento 3D (Three.js): lo que aplica a este proyecto

El diagnóstico correcto no es "bajar triángulos", es **bajar draw calls**, no
dibujar lo que no se ve y no asignar memoria por frame.

| Técnica | Cuándo | Efecto |
|---|---|---|
| **InstancedMesh** | misma geometría, muchos objetos (partículas, figuras) | N draw calls → 1 |
| **BatchedMesh** | geometrías distintas, mismo material | N → 1 (multidraw) |
| **`mergeGeometries`** | estático, mismo material, no se mueve por partes | N → 1, pero pierdes culling por objeto |
| **Frustum culling** | por defecto; no lo apagues globalmente | evita draws fuera de cámara |
| **LOD** | objetos lejanos con malla cara | menos vértices (no menos draws) |
| **DPR adaptativo** | pantallas retina y GPUs débiles | −50 a −75 % de píxeles |
| **Reutilizar materiales/geometrías** | dos mallas iguales con materiales distintos no batchean | permite batching |
| **`dispose()`** | al cambiar de escena/modelo | evita fuga de VRAM |
| **`matrixAutoUpdate = false`** | objetos estáticos | menos trabajo por frame |
| **0 asignaciones por frame** | `new Vector3()` dentro del bucle | menos GC |
| **Shadow map barato** | una luz con sombra, `mapSize` 512–1024 | menos passes |

**Instrumentación:**
- `renderer.info.render.calls`, `.triangles`, `memory.geometries`,
  `.memory.textures`. Con `autoReset = false` + `reset()` si hay varias pasadas.
- **Spector.js**: captura un frame y lista cada llamada, textura y shader. Es la
  herramienta cuando el número dice "demasiadas llamadas" y hay que saber cuáles.
- **stats-gl / stats.js**: overlay de frame time.
- **Presupuesto realista**: < 100–150 draw calls en gama media; triángulos por
  debajo de un par de millones; memoria plana en reposo.

**En este repo:** ya hay conteo de `drawArrays` en `scripts/perf/measure.mjs`,
DPR adaptativo documentado y un techo para Iris Xe. Lo que falta es **presupuesto
en CI** (que un PR no suba draw calls ni memoria) y **comprimir los GLB**:
`gltf-transform optimize` (Draco/Meshopt + KTX2) suele bajar un GLB de puerta de
1,8 MB a la mitad sin tocar el código.

---

## 7. Herramientas: catálogo con veredicto para este repo

### 7.1 Calidad de código

| Herramienta | Qué aporta | Veredicto |
|---|---|---|
| **ESLint 9/10 flat config** | errores reales, reglas por plugin | ✅ ya está. Ampliar con `sonarjs` (complejidad, duplicación lógica) y reglas de tamaño en `warn` |
| **Prettier** | formato sin discusión | ✅ ya está, bien acotado |
| **Biome** (Rust) | lint + formato en un binario, ~20–100× más rápido | 🔶 alternativa si el CI se hace lento; migrar no aporta hoy |
| **Oxlint** (Rust) | lint compatibilidad ESLint, muy rápido | 🔶 idem; útil como pre-commit, no como reemplazo |
| **TypeScript `--checkJs`** | tipos sobre JSDoc, sin renombrar a `.ts` | ⭐ **el mayor retorno pendiente** |
| **SonarQube Cloud / SonarLint** | quality gate sobre código nuevo, deuda, hotspots | 🔶 gratis para OSS; útil si entran más manos |
| **knip** | archivos, exports y dependencias sin usar | ⭐ encontraría `js/legacy/dissolve.js` |
| **jscpd** | duplicación con umbral | ⭐ techo del 2 %, se baja con el tiempo |
| **dependency-cruiser** | reglas de arquitectura (sin ciclos, `core/` no importa `sections/`, nada importa `legacy/`) | ⭐ convierte la regla escrita en un test |
| **eslint-plugin-jsdoc** | que el JSDoc exista y sea válido | 🔶 útil junto con `checkJs` |
| **Stryker (mutation testing)** | calidad de los tests | 🔶 caro en tiempo; no ahora |

### 7.2 Documentación

| Herramienta | Qué aporta | Veredicto |
|---|---|---|
| **JSDoc** | referencia desde el código, tipado en el editor | ⭐ base de todo lo demás |
| **TypeDoc** | sitio HTML de referencia desde JSDoc | 🔶 solo si se publica; `tsc` ya da el tipado |
| **Diátaxis** | marco de cuatro tipos | ⭐ reorganizar `docs/` |
| **ADR** (`docs/decisiones/NNNN-*.md`) | el *por qué* inmutable | ⭐ mover lo que ya está en el README |
| **markdown-link-check / lychee** | enlaces roto en CI | 🔶 barato y evita docs podridos |
| **Mermaid** | diagramas como texto versionado | 🔶 para el grafo de módulos |
| **Docusaurus / MkDocs** | sitio de docs | ❌ sobredimensionado para este repo |

### 7.3 Rendimiento web

| Herramienta | Qué aporta | Veredicto |
|---|---|---|
| **PageSpeed Insights** | campo (CrUX) + laboratorio, gratis | ✅ usar como fuente de verdad |
| **Search Console** | estado CWV por grupo de URLs, 28 días | ✅ revisar mensual |
| **Lighthouse 13 + `npm run lh`** | diagnóstico local con nombre y apellido | ✅ ya está |
| **Lighthouse CI (`@lhci/cli`)** | aserciones por URL, mediana de N corridas, historial | ⭐ es lo que falta: convertir el número en un gate |
| **Chrome DevTools Performance** | perfil de CPU, long tasks, LCP por fases | ✅ uso diario |
| **WebPageTest** | red real, dispositivo real, comparación de videos | 🔶 gratis, útil para validar fuera del sandbox |
| **web-vitals (JS)** | RUM propio con la misma fórmula que Google | 🔶 requiere endpoint; sin backend, no |
| **CrUX API / BigQuery** | datos de campo por origen | 🔶 |
| **size-limit / bundlesize** | presupuesto de peso que falla el PR | ⭐ |
| **esbuild `--metafile` + análisis** | qué pesa dentro de `app.js` | ⭐ el build ya es esbuild: es una línea |
| **source-map-explorer** | mapa de bytes por módulo | 🔶 si el metafile no basta |

### 7.4 3D / WebGL

| Herramienta | Qué aporta | Veredicto |
|---|---|---|
| **`renderer.info`** | draws, triángulos, memoria | ✅ ya se cuenta |
| **Spector.js** | captura de un frame completo | ⭐ cuando haya que bajar draws |
| **stats-gl** | overlay de frame time | 🔶 |
| **gltf-transform CLI** | `optimize`, `meshopt`, `draco`, `ktx2`, `simplify` | ⭐ −40/−60 % en `puerta-v7b-fix.glb` |
| **three-mesh-bvh** | raycast rápido en mallas densas | 🔶 solo si el picking duele |
| **three.js `renderer.info` + heap snapshot** | detectar fugas de VRAM | ✅ método |

### 7.5 Red de seguridad que ya existe (no duplicar)

`node:test` (datos + unidad), `tools/smoke-test.mjs` (jsdom), `npm run shots`
(Puppeteer + capturas), `npm run hero:check` (12 viewports), `npm run perf`
(frames, long tasks, reflujos, CPU, draws), `npm run lh`. Cualquier herramienta
nueva tiene que **añadir** algo que estas no ven.

---

## 8. Lo que NO hacer (folclore y trampas)

| Tentación | Por qué no |
|---|---|
| Perseguir Lighthouse 100 | puntúa laboratorio con pesos fijos; Google usa campo. El 100 no garantiza CWV en verde |
| Migrar todo a TypeScript | reescribir 17 k líneas sin tests de comportamiento es cómo se rompe un relato |
| Reformatear `js/` y `css/` | el repo lo excluyó a propósito: comentarios alineados a mano, historial ilegible |
| Micro-optimizar sin perfil | el 90 % de las veces se optimiza lo que no está caliente |
| "Concatenar strings en bucle es O(n²)" | V8 usa *ropes*; es folclore desde hace años |
| Instalar 12 linters | cada regla nueva que no caza un bug real es ruido que se aprende a ignorar |
| Optimizar triángulos antes que draw calls | la mayoría de escenas lentas son draw-call-bound, no vertex-bound |
| `loading="lazy"` en la imagen LCP | la retrasa a propósito: es un antipatrón |
| Precargar todo "porque es importante" | 6 preloads compiten entre sí; solo los primeros 3 s |
| Bajar el número de líneas como objetivo | el objetivo es que se entienda y se pueda cambiar |

---

## 9. Plan propuesto por fases

Cada fase termina en un commit que deja **un número** en
`docs/rendimiento/linea-base.md`.

**Estado al 2026-12-30:** fases 0 (parcial), 1 y 3 ejecutadas; 2 y 4 pendientes.
Lo que se aplicó, lo que encontró y lo que costó está en §10.

### Fase 0 — Línea base congelada (medio día) ✅ (sin las mediciones de navegador)

1. Correr `npm run lint`, `npm run format:check`, `npm test`, `npm run check`,
   `npm run lh -- --both --json`, `npm run perf -- --json`.
2. Guardar los JSON y escribir la tabla en `docs/rendimiento/linea-base.md` con
   commit y fecha.
3. Conectar la CI que ya está en `docs/ci-github-actions.yml` (copiar a
   `.github/workflows/ci.yml`).

**Criterio de aceptación:** existe una tabla de números reproducible con un
comando, y CI corre en cada PR.

### Fase 1 — Verificación de tipos y código muerto (1–2 días) ✅

1. `npm i -D typescript knip jscpd dependency-cruiser`.
2. `tsconfig.json` con `allowJs`, `checkJs`, `noEmit`, `strict: false`, y
   `include` solo `js/core/`, `js/sections/`, `js/scene/`, `scripts/`. Se
   arreglan los errores reales; lo dudoso se documenta con `// @ts-expect-error`
   y un motivo.
3. `knip` con entradas `js/main.js`, `scripts/*.mjs`, `tools/*.mjs`, tests y
   `legacy/` excluido (es una decisión, no un olvido). Lo que reporte fuera de
   ahí se borra o se documenta con una línea.
4. `jscpd` con umbral igual al valor medido (se baja, no se sube).
5. `dependency-cruiser` con tres reglas: sin ciclos; `core/` no importa
   `sections/` ni `scene/`; nada importa `legacy/`.

**Criterio de aceptación:** `npm run verify` corre tsc + eslint + knip + jscpd +
depcruise y falla si algo empeora.

### Fase 2 — Las cinco funciones (3–5 días) ⏳ pendiente

Orden por riesgo, no por tamaño:

1. `initTimeline` (356) → `buildScales`, `buildAxes`, `buildAnnualLayer`,
   `bindInteractions`. Test: la escala y los dominios se pueden testear sin DOM.
2. `buildTimeline` (256) → construcción de nodos separada del estado del panel.
3. `buildOpenableBcchDoor` (283) y `buildCentralBankDoor` (305) → piezas
   (`leaf`, `hinge`, `frame`, `lights`) con la misma geometría resultante.
   Verificación: captura pixel a pixel de `npm run shots` antes/después.
4. `updateDoor` (385) → `updateDoorProgress`, `applyDoorPose`,
   `updateDoorMaterials`, `updateDoorLights`. Verificación: `npm run perf`
   antes/después (scripting por frame) + capturas.

**Criterio de aceptación:** 0 funciones > 120 líneas fuera de una lista de
excepciones escrita; `npm run perf` y `npm run shots` sin cambios; mismas
draw calls.

### Fase 3 — Documentación (2 días) ✅

1. Partir el README: deja tutorial + índice ≤ 300 líneas.
2. Crear `docs/decisiones/` con 5 ADRs extraídos del README (D3 a pedido,
   deferred boot, una hoja de CSS, no reformatear `js/`, presupuestos).
3. JSDoc en `js/core/*.js` y en las funciones exportadas de `js/scene/`.
4. `docs/referencia/scripts.md` generado desde `package.json`.
5. Link checker en CI.

**Criterio de aceptación:** cualquier "¿por qué así?" tiene un archivo al que
apuntar; cualquier script tiene una línea de referencia generada.

### Fase 4 — Rendimiento con presupuesto (3–5 días) ⏳ pendiente (los presupuestos ya existen)

1. `size-limit` (o script propio) con la tabla de §5.6, en CI.
2. `@lhci/cli` con aserciones: performance ≥ 0,90, LCP ≤ 2,5 s, TBT ≤ 300 ms,
   CLS ≤ 0,1, mediana de 3 corridas.
3. GLB: `npx gltf-transform optimize puerta-v7b-fix.glb puerta-v7b-fix.glb`
   (validar visualmente con `npm run shots`), y evaluar si la puerta necesita
   estar precargada.
4. D3: bundlear con esbuild para tree-shakear (ya está identificado en el README
   como pendiente, ~70 KB sin usar).
5. Revisar los 4 `preload as=fetch` del `<head>`: solo lo de los primeros 3 s.

**Criterio de aceptación:** los cinco números de la tabla de presupuestos pasan
en CI; LCP y TBT medidos en Chrome real, no en SwiftShader, quedan en verde.

---

## 10. Aplicado al repo: qué pasó al ejecutarlo (2026-12-30)

Esta sección no es teoría: es el registro de haber ejecutado el plan contra el
código. Los números son de este árbol de trabajo, no de una versión ideal.

### 10.1 Lo que cada herramienta encontró

| Comprobación | Primera pasada | Qué era | Estado |
|---|---|---|---|
| `tsc --checkJs` | 43 errores (con el addon vendorizado incluido) → 16 reales | Contratos, no sintaxis | 0 |
| `eslint` | 2 avisos | `prepareHeraldPath` (20 líneas) y `methodExitT`: código muerto en `main.js` | 0 |
| `knip` | 8 exports + 2 devDeps | `deferredBootState`, `corpusWarnings`, `PERIOD_LABEL_PLAIN`, `PERIOD_YEAR_WORD` (funciones/constantes que nadie usaba) y cuatro `export` de uso puramente interno | 0 |
| `jscpd` | 0,00 % en JS (12.861 líneas) y CSS (4.340); 1 clon en Python | Duplicación literal inexistente en el código web | techo 1 % |
| `dependency-cruiser` | 0 violaciones | Las reglas de arquitectura se cumplían… | verificado |
| `size` | 1 recurso por encima del techo | El techo estaba mal: sumaba `Puerta_particulas/entrada_v3.glb` (3,5 MB), que es fuente de Blender y no se publica | todo dentro |
| `health` | 6 funciones > 120 líneas | La deuda ya conocida, ahora declarada una por una | trinquete |
| `docs --check` | 0 enlaces rotos, 30 scripts | — | al día |
| `prettier --check` | **3 archivos** | `scripts/build-js.mjs` y dos tests llevaban tiempo sin formatear | 0 |

### 10.2 Los errores de tipo que sí eran errores

Ninguno era una excepción en ejecución; todos eran **suposiciones sobre el HTML
que el navegador no comprueba**:

| Sitio | Lo que decía el código | Lo que decía el DOM |
|---|---|---|
| `timeline.js` | `render = () => {}` | se llamaba `render(self.progress)`: la firma no tenía parámetro |
| `timeline.js` | `yearSelect: HTMLElement` | es un `<select>`: `.value` no existe en `HTMLElement` |
| `voice-explorer.js` | `detailSource: HTMLElement` | es un `<a>`: `.href` no existe en `HTMLElement` |
| `voice-explorer.js` | listener `keydown` sobre un `Element` | el evento llega como `Event` genérico; `.key` solo existe en `KeyboardEvent` |
| `figures.js` | fila del gabinete como `Element` | se usa `.dataset`, que es de `HTMLElement` |
| `deferred-boot.js` | `new Promise(...)` sin tipo | `resolve()` sin argumentos no estaba declarado |

El patrón se repite: **el código funcionaba porque el HTML era el correcto**. El
día que alguien cambie un `<a>` por un `<button>`, el bug aparece en producción
y no en el editor. Eso es exactamente lo que un chequeo de tipos compra.

### 10.3 Tres cosas que solo se ven al ejecutar

1. **El parser de knip aborta en contenedores con poca memoria.** oxc reserva un
   `ArrayBuffer` de varios GiB para "raw transfer" y lanza
   `RangeError: Array buffer allocation failed`. La variable
   `KNIP_DISABLE_RAW_TRANSFER=1` lo evita, pero knip importa su parser **antes**
   de leer `knip.config.js`, así que ponerla en el config llega tarde: hizo falta
   un envoltorio (`tools/knip.mjs`). Un plan que solo diga "instala knip" se
   rompe en el primer CI con 4 GB.
2. **Los `?v=` en los imports entre módulos bloqueaban el chequeo de tipos.** El
   query string era caché de la arquitectura anterior; el servidor de desarrollo
   ya manda `no-store` y producción sirve el bundle. Se quitaron (6 sitios) y
   además de desbloquear `tsc`, el grafo de módulos quedó más simple. El `?v=`
   de `app.js` y `bundle.css` en `index.html` **no** se toca: ese sí es caché de
   GitHub Pages.
3. **La duplicación no estaba donde se esperaba.** El riesgo teórico era el CSS
   por secciones y los tres `update*` que iteran partículas; jscpd encontró
   **cero** clones en JS y CSS, y uno de 12 líneas en un script de Blender. La
   lección: jscpd mide clones **literales**, no duplicación semántica. Dos
   funciones que hacen lo mismo con nombres distintos no las ve nadie; por eso
   sigue haciendo falta leer.

Y una cuarta, más incómoda: **`format:check` llevaba tiempo en rojo** (tres
archivos). No porque Prettier esté mal configurado, sino porque la CI nunca se
activó y nadie corría el comando. Una verificación que no se ejecuta no existe;
de ahí que el paso siguiente sea activar el workflow, no añadir otra regla.

### 10.4 Antes y después

| Señal | Antes | Después |
|---|---:|---:|
| Avisos de ESLint | 2 | **0** |
| Errores de tipo (alcance de `tsconfig`) | no se medían | **0** |
| Exports que nadie usa | 8 | **0** |
| Archivos con formato incorrecto | 3 | **0** |
| `?v=` en imports de módulos | 6 | **0** |
| Líneas propias netas (`js/`) | — | **−22** (`main.js`: −28) |
| Verificaciones que pueden fallar el build | 4 | **11** |
| Dependencias de desarrollo | 10 | 14 |

No es una mejora de rendimiento: es una mejora de **capacidad de detectar**. El
sitio pesa lo mismo y se ve igual; lo que cambia es que ahora un cambio que lo
empeora se ve antes de mergear.

### 10.5 Lo que ninguna herramienta decide

- Si `updateDoor` **debe** partirse, y por dónde. El script dice "383 líneas";
  no dice si el corte correcto es por fase (progreso/pose/materiales/luces) o
  por objeto (hoja izquierda/derecha/marco).
- Si tres funciones de 40 líneas con 20 parámetros compartidos son mejores que
  una de 120. La métrica premia lo que se puede medir, no lo que se puede leer.
- Si una excepción de la línea base sigue teniendo sentido. Eso lo firma una
  persona en el PR.
- Si el número de Lighthouse de este sandbox significa algo en producción. No.

### 10.6 Qué queda de este plan

1. **Fase 2**: partir las seis funciones declaradas, empezando por las dos de
   `timeline.js` (tienen tests y no tocan WebGL) y siguiendo por las de escena
   con capturas antes/después.
2. **Fase 4**: `@lhci/cli` con aserciones, `gltf-transform` sobre
   `puerta-v7b-fix.glb` (1,8 MB precargados), bundlear D3 con esbuild y revisar
   los cuatro `preload as=fetch` del `<head>`.
3. **Activar la CI** en la web de GitHub (el token del sandbox no tiene permiso
   `workflows`): sin eso, las once verificaciones dependen de que alguien se
   acuerde de correr `npm run verify`.

## 11. Fuentes

**Métricas y rendimiento web**
- Web Vitals (umbrales y percentil 75): <https://web.dev/articles/vitals>
- Optimizar LCP (cuatro partes): <https://web.dev/articles/optimize-lcp>
- INP: <https://web.dev/articles/inp> · CLS: <https://web.dev/articles/cls>
- Lighthouse: <https://developer.chrome.com/docs/lighthouse/overview>
- Lighthouse CI: <https://github.com/GoogleChrome/lighthouse-ci>
- web-vitals (RUM): <https://github.com/GoogleChrome/web-vitals>

**Three.js y WebGL**
- Manual, optimizar muchos objetos: <https://threejs.org/manual/#en/optimize-lots-of-objects>
- `WebGLRenderer.info`: <https://threejs.org/docs/#api/en/renderers/WebGLRenderer.info>
- InstancedMesh: <https://threejs.org/docs/#api/en/objects/InstancedMesh>
- Spector.js: <https://github.com/BabylonJS/Spector.js>
- gltf-transform: <https://gltf-transform.dev>

**JavaScript y V8**
- Rendimiento de JS en V8: <https://web.dev/articles/speed-v8>
- Node.js `--cpu-prof`, `--trace-deopt`: <https://nodejs.org/api/cli.html>

**Calidad de código**
- ESLint (flat config): <https://eslint.org/docs/latest/use/configure/configuration-files>
- Biome: <https://biomejs.dev> · Oxlint: <https://oxc.rs>
- knip: <https://knip.dev> · jscpd: <https://github.com/kucherenko/jscpd>
- dependency-cruiser: <https://github.com/sverweij/dependency-cruiser>
- size-limit: <https://github.com/ai/size-limit>
- TypeScript + JSDoc: <https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html>

**Documentación**
- Diátaxis: <https://diataxis.fr>
- Architecture Decision Record (Michael Nygard / Martin Fowler):
  <https://martinfowler.com/bliki/ArchitectureDecisionRecord.html>
- JSDoc: <https://jsdoc.app> · TypeDoc: <https://typedoc.org>
