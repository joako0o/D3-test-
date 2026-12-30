# Línea base de rendimiento

> Todo número de aquí tiene fecha, comando y commit. Si algo no se midió, dice
> "no medido" en vez de un número de memoria.

## 2026-12-30 (2) — después de partir las seis funciones grandes

Rama `arena/5a8fa328`, árbol de trabajo sobre `5ff8372`. Lo de abajo se midió
con el servidor `python3 scripts/serve.py 8000` y el mismo Chromium del sandbox
que la línea base anterior: solo es comparable **contra sí mismo**.

### Código

| Métrica | Antes | Después | Comando |
|---|---:|---:|---|
| Funciones en `js/`, `scripts/`, `tools/` | 328 | 353 | `npm run health` |
| Mediana de líneas por función | 13 | 13 | |
| Funciones > 120 líneas | 6 | **0** | |
| Excepciones en `code-health-baseline.json` | 6 | **0** (`{"exceptions": []}`) | |

Las seis que estaban fuera del techo y en cuánto quedaron:

| Función | Archivo | Antes | Después | Cómo se partió |
|---|---|---:|---:|---|
| `updateDoor` | `js/main.js` | 383 | 16 (orquestador) | `updateDoorFade`, `setDoorRigHidden`, `updateDoorPose`, `updateDoorVisualFlags`, `updateDoorMaterials`, `applyBcchDoorMaterials`, `applyDoorLineMaterials`, `applyDoorFigureMaterials`, `updateDoorRig` |
| `initTimeline` + `buildTimeline` | `js/sections/timeline.js` | 357 + 255 | 61 + 63 | `getTimelineLayout`, `createTimelineScales`, `drawTimelineAxes`, `drawZeroLine`, `drawSeriesGradient`, `drawSeriesLine`, `drawSpark`, `getMeetingTicks`, `drawMeetingTicks`, `drawSeriesPoints`, `annotateSeriesPoints`, `drawValueLabels`, `drawDirectionLabels`, `getSparkYear`, `createTimelineRender` |
| `buildCentralBankDoor` | `js/scene/build-door.js` | 305 | 17 | `createPartKit`, `buildFacade`, `buildDoorFrame`, `buildStairs`, `buildVestibule`, `buildDoorLeaf`, `buildLeafPanel`, `buildPilaster`, `assembleDoor` |
| `buildOpenableBcchDoor` | `js/main.js` | 282 | 28 | `collectBcchTriangles`, `recenterBcchStaticPieces`, `bcchLeafEdge`, `splitBcchMedals`, `placeBcchMedal`, `prepareBcchLeaves`, `createBcchPivots`, `buildBcchWall`, `paintBcchMasks`, `buildBcchMeshParts`, `assembleBcchMeshes` |
| `makeBcchMesh` | `js/main.js` | 128 | 20 | `prepareBcchMaterial`, `applyBcchRevealState`, `addBcchEdges` |

El resto de gates de `npm run verify` siguen en verde: `tsc` 0, `eslint` 0,
`prettier` limpio, `depcruise` 0, `jscpd` 1 clon / 0,06 %, `knip` 0, `size` todo
dentro del techo, `docs` 0 enlaces rotos. `npm test`: 67/67.

### Que no cambió nada (huellas)

Metodo y por qué no se usan píxeles: [ADR 0007](../decisiones/0007-huellas-deterministas.md).
`npm run fp:compare antes.json despues.json` campo por campo:

| Huella | Antes | Después | Resultado |
|---|---|---|---|
| `fp:dom` (795 elementos, 37 triggers, secciones) | `fp-before.json` | `fp-dom.json` | idénticas (solo `draws`, ruidoso, ignorado) |
| `fp:timeline` (svg, tags, ticks, path, 11 etiquetas, triggers, layout) | `fp-timeline-a.json` | `fp-timeline.json` | idénticas; determinista entre corridas (12/12 campos) |
| `fp:door` (18 mallas, 11.616 vértices, 38.232 índices) | `door-before.json` | `fp-door-geometry.json` | idénticas: mismos `posHash`/`idxHash` por malla |
| `fp:door-state` (7 posiciones × transform, 28 materiales, 15 luces, niebla, pivotes) | `door-state-before.json` | `fp-door-state.json` | idénticas: 7/7 frames |
| `fp:door-glb` (8 mallas, 217.584 triángulos, materiales, `userData`) | `bcch-before.json` | `fp-bcch.json` | idénticas |

Control del método: `fp:door-state` se corrió dos veces antes de tocar nada y
dio 7/7 frames idénticos, y `fp:timeline` dos veces después y también. Sin ese
control, "idéntico" no significaría nada.

### Capturas (contexto, no gate)

RMSE normalizado con `compare -metric RMSE`, 8 secciones a 1600×900:

| Sección | ruido (dos corridas del mismo código) | antes ↔ después |
|---|---:|---:|
| hero | 0,0705 | 0,0758 |
| objective | 0,0078 | 0,0081 |
| room | 0,0278 | 0,0211 |
| bridge | 0,1316 | 0,0145 |
| pipeline | 0,0343 | 0,0234 |
| results | 0,0095 | 0,0067 |
| voices | 0,0042 | 0,0023 |
| closing | 0,0069 | 0,0063 |

Todas las diferencias antes/después caen dentro del ruido de la misma corrida.

### Rendimiento (antes ↔ después)

`npm run perf -- --json=…` en el mismo sandbox, misma sesión:

| Métrica | Antes | Después | Presupuesto | Estado |
|---|---:|---:|---:|---|
| scripting por segundo | 393,4 ms | 365,3 ms | ≤ 120 ms | ✗ sigue fuera |
| estilo por segundo | 1,1 ms | 1,1 ms | ≤ 60 ms | ✓ |
| layout por segundo | 0,3 ms | 0,3 ms | ≤ 45 ms | ✓ |
| reflujos forzados | 0 | 0 | ≤ 3200 | ✓ |
| peor tarea larga | 25.666 ms | 21.335 ms | ≤ 1000 ms | ✗ sigue fuera |
| frames > 50 ms | 84,1 % | 84,6 % | informativo | raster por software |
| arranque hasta la cortina | 19.134 ms | 18.633 ms | ≤ 15.000 ms | ✗ sigue fuera |
| JS propio en reposo | 0,4 ms/s | 0,6 ms/s | — | sin cambio |

`npm run lh -- --device=desktop` antes y después:

| Métrica | Antes | Después |
|---|---:|---:|
| puntaje de rendimiento | 55 | 55 |
| FCP | 5,7 s | 5,7 s |
| LCP | 23,7 s | 23,7 s |
| TBT | 0 ms | 0 ms |
| CLS | 0,003 | 0,003 |
| unused JS | 210 KB (d3) + 204 KB (app) + 26 KB (gsap) | igual |
| unused CSS | 50 KB | igual |

**Lo que esto dice y lo que no.** El refactor no toca la ruta de carga: no
había nada que ganar en FCP/LCP y no se ganó. Las tres cosas que siguen fuera de
presupuesto son de arranque y de rasterizado, no de tamaño de funciones, y en
este entorno están dominadas por SwiftShader —medido en la sección (6): el 55 %
del arranque es compilación de shaders— (el propio informe avisa: "suelo
medible, no el número de un equipo real"). En producción el informe de
septiembre de 2026 da 56 de puntaje, FCP 1,8 s y LCP 1,9 s.

Queda abierto, con su medición ya hecha:

| Pendiente | Dato que lo justifica | Estado |
|---|---|---|
| d3 a pedido de verdad | Lighthouse: 210 KB de `vendor/d3.min.js` sin usar | **hecho**, ver abajo (ADR 0008) |
| GLB publicados con `gltf-transform` | `puerta-v7b-fix.glb` era el recurso más grande del sitio con 1.745 KB | **hecho por otra vía** (ADR 0009): texturas al tamaño en que se ven, −28 % de GLB |
| 4 `<link rel=preload as=fetch>` de `index.html` | el navegador los pide a los 18–32 ms y la app los usa | **auditado**: se reutilizan, no hay doble descarga (ver abajo) |

### 2026-12-30 (3) — d3 fuera de la ruta de carga

Medido con la herramienta nueva `npm run perf:resources`
(`scripts/perf/resource-timing.mjs`), que registra **cuándo** se pide cada
recurso respecto de la navegación y de `experience:ready` (la cortina).

| Dato | Antes | Después |
|---|---:|---:|
| `js/vendor/d3.min.js` pedido a los | 8.419 ms | **no se pide** (en un recorrido que llega hasta La Reunión) |
| Peticiones al cargar | 21 | **20** |
| Lighthouse · JS sin usar | 440 KB (d3 210 + app 204 + gsap 26) | **238 KB** (app 212 + gsap 26) |
| Lighthouse · peticiones | 37 | **36** |
| `experience:ready` (cortina, corridas de `perf:resources`) | 23.506 ms | 18.295 ms |

Las tres métricas de `perf` en este sandbox siguen en ruido respecto de la
corrida anterior (scripting 365 → 412 ms/s, peor tarea 21.335 → 26.951 ms,
cortina 18.633 → 18.152 ms): con rasterizado por software la varianza entre
corridas del mismo código ya es de ese orden. Lo que sí es determinista —qué se
pide, cuándo y cuántos bytes quedan sin usar— es lo que se movió, y está arriba.

Verificación de que el gráfico sigue igual: `fp:dom` (instantánea final tras
recorrer las secciones) y `fp:timeline` idénticas; `npm run shots` dentro del
ruido en las 8 secciones; `npm test` 67/67; `npm run verify` en verde.

### 2026-12-30 (4) — GLB: texturas al tamaño en que se ven

Desglose medido del contenedor (`node scripts/optimize-glb.mjs` y el lector de
chunks): de los 2.888,7 KiB de GLB, 1.648 KB eran texturas WebP y solo ~785 KB
geometría (ya con Draco). Tres texturas de la puerta venían a 2048² para un
pórtico que en pantalla no pasa de ~1.125 px, y las tres de la moneda a 2048²
para un objeto de ~200 px.

Reescaladas con `npm run glb:optimize` (WebP, calidad 82; método y criterio de
PSNR en el ADR 0009):

| Archivo | Antes | Después | − |
|---|---:|---:|---:|
| `puerta-v7b-fix.glb` | 1.745 KB | 1.276 KB | 27 % |
| `monedav7-draco.glb` | 696 KB | 354 KB | 49 % |
| `npm run size` · GLB publicados | 2.888,7 KiB | 2.078,5 KiB | 28 % |

Efecto en la carga (`npm run lh -- --device=desktop`, mismo sandbox):

| Métrica | Antes | Después |
|---|---:|---:|
| Peso total transferido | 4.628 KiB | **3.545 KiB** |
| LCP | 23,7 s | **19,8 s** |
| CLS | 0,003 | 0 |
| FCP | 5,7 s | 5,7 s (lo marca la fuente/CSS, no los GLB) |
| `experience:ready` (`perf:resources`) | 18.295 ms | 16.080 ms |

Geometría intacta: `npm run fp:door-glb` idéntica antes y después (mismos hashes
de posiciones e índices en las 8 mallas, 217.584 triángulos). Presupuestos
bajados con el recurso: moneda 700 → 390 KiB, GLB publicados 2960 → 2200 KiB.

### Fluidez

Lo que se puede afirmar y lo que no, medido:

| Medición | Herramienta | Resultado |
|---|---|---|
| Scroll continuo por todo el documento | `npm run perf:fluidity` | **No concluyente en este entorno**: los frames duran segundos (p50 233 ms, máx 16.049 ms con `--seconds=45`) y el suelo lo pone el rasterizado por software, no el código. La herramienta sirve para comparar contra sí misma y para localizar **dónde** se atasca. Ojo: hasta el 30-12-2026 avanzaba un paso fijo por `requestAnimationFrame`, así que en este entorno recorría 792 px de 20.634 —el 3,8 %, solo el hero— y todas sus cifras eran del hero sin decirlo. Ahora la posición sale del reloj y el mismo `--seconds` cubre el documento entero. |
| Atribución de los frames largos (LoAF) | idem | Las long animation frames se atribuyen al `FrameRequestCallback` de `gsap.min.js` (el ticker que llama a `renderer.render`): es el render 3D, no la lógica de scroll. |
| Coste del build diferido del gráfico | `npm run perf:timeline-build` | **43 ms de bloqueo** y una tarea larga de 109 ms, **una sola vez**, 1,5 pantallas antes de llegar a los resultados. Es el trabajo que el ADR 0008 movió de detrás de la cortina al acercamiento. |
| Reparto del hilo principal | `npm run perf:split` | **55 % del arranque y 63–86 % del scroll transcurren DENTRO de llamadas WebGL, y casi todo es compilación de shaders**; `drawElements` cuesta 0 ms. Detalle abajo (sección 6). |
| JS propio en reposo | `npm run perf` | 0,4–0,6 ms/s (sin cambios) |

**El bloqueo intermitente del scroll es la introspección de esos 3 programas.**
Con el arnés corregido aparecían, en la mitad de las corridas, tareas de 1,3–4,6 s
(4.401 ms de bloqueo la peor) que LoAF atribuía a un `FrameRequestCallback` de
`gsap.min.js` (`yl`, su `_tick`). Envolver `refresh`/`update`/`sort` de
ScrollTrigger no registró nada, y envolver `render` de todos los tweens y
timelines tampoco (> 60 ms: ninguno). La pila del perfil continuo resolvió el
caso:

    getProgramParameter ← WebGLProgram.getUniforms ← setProgram
      ← renderBufferDirect ← render

No era GSAP: GSAP solo conduce el frame. El tiempo se va en la **introspección
de uniforms** que three.js hace en el primer dibujo de un programa
(`getProgramParameter(ACTIVE_UNIFORMS)` + `getActiveUniform` en bucle), y es más
caro que el enlace que se medía antes: 874–2.928 ms por programa aquí, frente a
los ~600 ms que atribuía la sonda de `linkProgram`. Son los mismos 3 programas de
las figuras de La Sala de la sección anterior, o sea el trabajo que se decidió no
perseguir; lo que no estaba medido era su tamaño real.

Queda como pendiente de medición real (no se puede aquí): la fluidez en un
equipo con GPU. Los números de campo del informe de producción (septiembre,
puntaje 56) son los que valen para eso.

### 2026-12-30 (5) — los cuatro `preload as=fetch` se reutilizan

Sospecha de partida: el servidor manda `Cache-Control: no-store` en todo, y un
preload con `as=fetch` solo ahorra si la petición posterior lo reutiliza. Si no
lo hiciera, cada GLB se bajaría dos veces y lo correcto sería quitar los
preloads.

Medido con `npm run perf:preloads` (`scripts/perf/preload-audit.mjs`, que lee
`Network.requestWillBeSent` / `responseReceived` / `loadingFinished` por CDP):

| URL | Peticiones | KB | Iniciador |
|---|---:|---:|---|
| `/puerta-v7b-fix.glb` | 1 | 1.276 | `parser:index.html` |
| `/monedav7-draco.glb` | 1 | 355 | `parser:index.html` |
| `/js/vendor/draco/draco_decoder.wasm` | 1 | 188 | `parser:index.html` |
| `/js/vendor/draco/draco_wasm_wrapper.js` | 1 | 57 | `parser:index.html` |

Una petición por archivo, iniciada por el parser (o sea, por el preload) y
reutilizada por el `fetch()` de la app: **los cuatro preloads se mantienen**.
El único duplicado de la traza son cuatro `blob:` de 0 KB de la decodificación de
texturas, sin coste de red.

### 2026-12-30 (6) — de qué están hechos los tres presupuestos rojos

La frase "lo domina el rasterizado por software" que se venía repitiendo era una
hipótesis. `npm run perf:split` (`scripts/perf/main-thread-split.mjs`) la
convierte en una resta: cronometra cada llamada a WebGL por categoría, marca los
hitos del arranque y guarda la huella GLSL (`#define`) de cada programa que se
enlaza.

| Tramo | Tiempo de pared | Dentro de WebGL | De eso, compilación |
|---|---:|---:|---:|
| Arranque hasta la cortina | 16.017–17.197 ms | 8.805–9.680 ms (**55–56 %**) | 8.002–8.977 ms |
| Scroll de 12 s | 12.005–19.115 ms | 7.561–16.393 ms (**63–86 %**) | 7.561–16.082 ms |

Treinta y ocho `drawElements`/`drawArrays` por arranque cuestan **0 ms**: dibujar
no bloquea el hilo principal (lo hace el proceso de GPU), compilar sí. El resto
del arranque, fuera de WebGL, son las LoAF de Draco (`Worker.onmessage` 3,0 s) y
los `setTimeout` del precalentado.

En el scroll se enlazaban **9 programas**, casi todos en la entrada a la puerta
y en La Sala, a ~1 s cada uno en este entorno, dentro de un único frame de
7,2 s. La sonda de `linkProgram` partió la causa en dos: (1) **faltaba un estado
de luces** —el del Acto 2, cuando la moneda del hero se lleva sus dos luces— y
sobraba otro que no se pinta nunca; ya está corregido, y el arranque pasó de 47
a **41 programas**; (2) el resto se atribuyó a los siete materiales de la puerta
que el revelado alterna entre `side` y `transparent`. Lo segundo era **falso** y
se midió después: `side` no cambia nunca en toda la escena y la única transición
de `transparent` es un acierto de caché (las dos variantes se compilan en la
cortina). Forzar esos materiales a un solo pase dejaba el scroll igual y subía la
cortina de 41 a 46 programas: revertido.

Quedaban **10 programas enlazados durante el recorrido** (y≈5.6k–7.6k), y en
este entorno costaban **6.114 ms** de hilo principal, ~611 ms cada uno frente a
los ~206 ms de media en la cortina, porque compiten con el dibujado. Una sonda
por material (`onBeforeCompile`) los puso nombre y apellido: eran piezas de la
puerta —`Puerta_bcch_frame_1`, `frame_3`, `left/right_leaf_1`— que **se seguían
dibujando con opacidad 0**. Cada una llega a 0 antes que el grupo (tiene su
propio `hold`) y seguía entrando en la lista de dibujo; en las que se estrenan
tarde, eso compila su programa a mitad del scroll. Además three.js parte los
materiales transparentes a doble cara en dos pasadas —`side` a `BackSide`,
`needsUpdate`, dibuja, `FrontSide`, `needsUpdate`, dibuja
(`three.module.js:29319`)—, así que cada pieza invisible costaba dos dibujos y
dos bumps de versión **por frame**.

Ocultar el material cuando su opacidad llega a 0 (`m.visible = op > 0.001`) corta
antes, en la proyección: sin dibujo, sin doble pasada y sin compilación. No
cambia ni un píxel —a opacidad 0 no aporta nada— y en esta escena nadie proyecta
sombra (no hay un solo `castShadow`). Medido:

| | programas en el recorrido | tiempo compilando | scripting/s | peor tarea larga |
|---|---:|---:|---:|---:|
| antes | 10 | 6.114 ms | 268,9 ms ✗ | 20.661 ms ✗ |
| después | **3** | **2.843 ms** | **65,3–84,2 ms ✓** | **3.538–3.616 ms ✗** |

El presupuesto de scripting se pone **verde por primera vez** (límite 120 ms).
Quedan 3 programas, de las figuras de La Sala, y se midió que **calentarlos no
los quita**: se forzó a los objetos ocultos a ser visibles durante las dos
pasadas de calentamiento —que ocurren a los 3,1 s y a los 12,2 s, ambas antes de
la cortina a los 15,65 s— y los programas del recorrido siguieron siendo 3. La
razón la dio la sonda: su código de vértice y de fragmento es **idéntico** al de
programas ya compilados en la cortina, así que three.js no recompila por el
shader sino por otra clave de caché. No hay ni un `material.dispose()` en el
código, así que tampoco es una liberación de programa. Queda como está: es la
caché de programas de three, no el orden de carga.

**Menos basura en la construcción de la puerta (medido).** El constructor
guardaba por vértice un `THREE.Color` (que se sobrescribía entero en la pasada
de color), un `Vector3` de posición y otro de normal —más los `.clone()` de
tránsito—: 217.558 triángulos × 3 = **~650.000 vértices**. Ahora el vértice son
números planos (`x,y,z,nx,ny,nz,r,g,b,mask`), el color se calcula con un único
Color de trabajo y el recorrido del GLB reutiliza dos vectores.

Medido con la traza de V8 hasta la cortina (dos corridas por paso):

| | GC total | peor tarea (`npm run perf`) | scripting (`npm run perf`) |
|---|---:|---:|---:|
| antes | 13.032 / 15.692 ms | 26.584 ms | 387 ms/s |
| sin el Color por vértice | 10.206 / 12.288 ms | — | — |
| sin los dos `Vector3` | **5.473–8.354 ms** | **20.661 ms** | **268,9 ms/s** |

El recolector pasa de ~14,4 s a ~7,0 s (−51 %) y el scripting medido por el
banco oficial baja un 30 %. La cortina **no baja de forma concluyente** (mis
corridas 17,6–18,3 s frente a 19,6–21,4 s antes; el `npm run perf` oficial da
18,9 s en los dos lados), así que no se afirma. Se probó también aplanar el
`{u, v}` por vértice: **no movió ni el GC ni el heap**, así que se revirtió.

**De dónde sale el tiempo, por función** (perfil de CPU por muestreo hasta la
cortina, 18,7 s de muestras): `Cr` (three.js creando programas) 10,2 s,
`buildOpenableBcchDoor` 3,1 s, PMREM del mapa de entorno 1,2 s, recolector de
basura 1,1 s, subida de texturas 0,5 s.

Esa construcción de la puerta se troceó (ver
[ADR 0010](../decisiones/0010-el-coste-es-compilar-shaders.md)): de las cuatro
tareas de más de 1 s del arranque quedan dos, y las dos que se fueron eran
suyas. El total no baja —es el mismo trabajo— y los presupuestos oficiales
tampoco se mueven (scripting 387 ms/s, peor tarea 26.584 ms, cortina 18.899 ms):
el techo es una compilación de shader de 3,5 s que es una sola llamada.

Lo que esto cambia en la lectura: los tres presupuestos rojos no se arreglan
escribiendo menos JavaScript propio (en reposo el JS de la casa sigue en
0,4–0,6 ms/s). `KHR_parallel_shader_compile` no existe en este SwiftShader, así
que `compileAsync` no se puede usar ni medir aquí. Decisión y porqués en el
[ADR 0010](../decisiones/0010-el-coste-es-compilar-shaders.md).

## 2026-12-30 — estado del árbol de trabajo sobre `5ff8372`

Medido con Node 22.22.3 / npm 10.9.8, sin servidor (solo lo que no necesita
navegador). Los valores de campo siguen siendo los del informe de producción de
septiembre, que están más abajo.

### Peso (lo que se publica)

| Recurso | Crudo | gzip | Comando |
|---|---:|---:|---|
| `index.html` | 52,2 KiB | 16,6 KiB | `npm run size` |
| `css/bundle.css` | 96,6 KiB | 18,8 KiB | |
| `js/app.js` | 712,8 KiB | 202,5 KiB | |
| `js/data/quotes.min.js` | 60,5 KiB | 14,1 KiB | |
| `js/data/corpus.min.js` | 201,0 KiB | 20,2 KiB | |
| fuentes (3 woff2) | 230,3 KiB | — | |
| `monedav7-draco.glb` | 695,6 KiB | — | |
| GLB publicados (raíz + `figures/`) | 2.888,7 KiB | — | |

Presupuestos vigentes: `budgets.json`. Estado: **todo dentro del techo**.

### Código

| Métrica | Valor | Comando |
|---|---:|---|
| Funciones en `js/`, `scripts/`, `tools/` | 314 | `npm run health` |
| Mediana de líneas por función | 13 | |
| Funciones > 120 líneas | 6 (todas declaradas en la línea base) | |
| Duplicación (JS, CSS, scripts, tools) | 0,00 % / 1 clon en Python (0,06 % total) | `npm run cpd` |
| Violaciones de arquitectura | 0 | `npm run deps` |
| Archivos/exports/dependencias sin usar | 0 | `npm run knip` |
| Errores de tipo en `js/core`, `js/sections`, `js/scene` | 0 | `npm run types` |

Las seis excepciones de tamaño, con su número actual:

| Función | Archivo | Líneas |
|---|---|---:|
| `updateDoor` | `js/main.js` | 383 |
| `initTimeline` | `js/sections/timeline.js` | 357 |
| `buildCentralBankDoor` | `js/scene/build-door.js` | 305 |
| `buildOpenableBcchDoor` | `js/main.js` | 282 |
| `buildTimeline` | `js/sections/timeline.js` | 255 |
| `makeBcchMesh` | `js/main.js` | 128 |

### Lo que se limpió al establecer la línea base

| Qué | Dónde | Efecto |
|---|---|---|
| `prepareHeraldPath`, `heraldWorldAtScreen`, `HERALD_SCREEN_DEPTH`, `_heraldNdc`, `_heraldScreenRay`, `_heraldTargetPx`, `methodExitT` | `js/main.js` | Código muerto (sustituido por `prepareBalancePath`); ESLint pasa de 2 avisos a 0 |
| `deferredBootState`, `corpusWarnings`, `PERIOD_LABEL_PLAIN`, `PERIOD_YEAR_WORD`, `PERIOD_YEAR_COUNT` | `js/core/` | Exports que nadie consumía |
| `export` de `ROOM_Z`, `clamp`, `invalidateViewportSnapshot`, `FIGURE_DEFS` | `js/core/`, `js/scene/` | Uso interno: el export solo invitaba a depender de detalles |
| `?v=` en imports entre módulos | `js/main.js`, `sections/`, `scene/` | Caché de la arquitectura anterior (el servidor ya manda `no-store`); además impedía que `tsc` resolviera |

Ninguno cambia comportamiento: `npm test` (67 pruebas) y `npm run check`
(build + humo en jsdom) siguen en verde.

## 2026-09-12 — producción (Lighthouse 13.4.1, escritorio)

Datos del informe que ordenó el trabajo de rendimiento. Se conservan como
referencia histórica; **no** se re-midieron el 2026-12-30 porque requieren el
sitio publicado.

| Métrica | Valor |
|---|---:|
| Performance | 56 |
| FCP | 1,8 s |
| LCP | 1,9 s |
| TBT | 440 ms |
| CLS | 0,042 |
| Speed Index | 5,6 s |
| Cadena crítica | 3.656 ms (fuentes de portada a 3,1–3,6 s) |

Después de ese informe: 21 hojas de CSS → 1, arranque del 3D después de la
primera pinta, D3 a pedido, secciones en cola diferida. El detalle está en el
README raíz, § Rendimiento de carga.

## Cómo se reproduce

```bash
npm ci
npm run size
npm run health
npm run cpd
npm run deps
npm run knip
npm run types

# con navegador (otra terminal con npm start):
npm run lh -- --both --json=.shots/lh.json
npm run perf -- --json=.shots/perf.json
```

## Qué falta en esta línea base

- **LCP/TBT/INP de campo**: no hay dominio público todavía.
- **Rendimiento en GPU real**: este sandbox pinta con SwiftShader; el número
  trasladable es el coste del hilo principal, no los FPS.
- **Presupuesto de draw calls en CI**: hoy se cuentan a mano con `npm run perf`;
  convertirlo en puerta exige un navegador en CI (ver
  `INVESTIGACION_CALIDAD_Y_RENDIMIENTO.md`, fase 4).
