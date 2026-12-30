# 0010 — Los tres presupuestos rojos son compilación de shaders, y se dejan así

- **Estado:** aceptada
- **Fecha:** 2026-12-30
- **Ámbito:** `js/main.js` (`warmUpScene`), `scripts/perf/main-thread-split.mjs`,
  `docs/rendimiento/linea-base.md`

## Contexto

Tres presupuestos de `npm run perf` llevaban meses en rojo —scripting por
segundo, peor tarea larga y arranque hasta la cortina— con una explicación que
nunca se había medido: *"lo domina el rasterizado por software"*. Una
explicación sin número es una excusa; cualquier día alguien "arregla" el
JavaScript equivocado.

`npm run perf:split` (`scripts/perf/main-thread-split.mjs`) mide por primera vez
el reparto: cuánto del hilo principal transcurre **dentro** de una llamada a
WebGL, por categoría, y cuál es la huella GLSL de cada programa que se enlaza.

## Medición (1440×900, Chromium + SwiftShader, 2026-12-30)

| Tramo | Tiempo | Dentro de WebGL | De eso, compilación |
|---|---:|---:|---:|
| Arranque hasta la cortina | 16.017–17.197 ms | 8.805–9.680 ms (55–56 %) | 8.002–8.977 ms |
| Scroll de 12 s por el documento | 12.005–19.115 ms | 7.561–16.393 ms (63–86 %) | 7.561–16.082 ms |

Desglose del arranque: 47 programas enlazados, **~200 ms cada uno**, y
`drawElements` cuesta **0 ms** — dibujar no bloquea el hilo principal, compilar
sí. El resto del tiempo (≈7,5 s) son las LoAF de la decodificación Draco
(`Worker.onmessage`, 3,0 s) y los `setTimeout` del propio precalentado.

Durante un scroll de 12 s se enlazan **9 programas más**, casi todos a
`y = 840` (entrada a la puerta) y `y = 2.100` (La Sala), a ~1 s cada uno, en un
solo frame de 7,2 s. Son **estados de material que se mutan al revelarse**
(`DOUBLE_SIDED`, `USE_COLOR`, mapas de rugosidad/metalness, y el número de
luces visibles), no objetos que llegan tarde: los cuatro GLB y las dos figuras
están descargados a los 2,3 s, mucho antes de la cortina.

Dos datos que acotan lo que se puede hacer aquí:

- `KHR_parallel_shader_compile` **no está disponible** en este SwiftShader, así
  que `renderer.compileAsync()` cae a la vía síncrona: la palanca estándar para
  no bloquear compilando no se puede usar ni medir en este entorno.
- El mismo trabajo en una GPU real cuesta uno o dos órdenes de magnitud menos
  (decenas de ms por programa). En producción el informe de septiembre da
  FCP 1,8 s y LCP 1,9 s, que es incompatible con segundos de compilación.

## Decisión

1. **No se toca el camino de render.** Precompilar los estados de revelado
   exigiría reproducir desde el arranque las mutaciones que hace la animación
   (`side`, `bumpMap`, luces encendidas): eso cambia qué caras se ven y cómo se
   iluminan, o sea el aspecto, y el criterio del proyecto es que si el aspecto
   cambia no se publica.
2. **El precalentado que ya existe se queda como está** (dos estados de luces,
   introspección de uniforms programa a programa, texturas al final): los tres
   budgets siguen en rojo con la atribución medida, no "arreglados".
3. Los números se documentan como **suelo del entorno**, no como los de un
   equipo real, y `perf:split` queda como el instrumento que permite repetir la
   resta cuando cambie algo.

## Lo que se probó para mejorarlo

**1. Trocear `renderer.compile()` por subárboles — probado y revertido.**
`compile(subárbol, camera, escena)` compila los materiales de ese subárbol con
las luces de la escena entera, así que los programas son los mismos. Medido:
la tarea más larga del arranque **no bajó** (3,1 → 3,6 s) y la cortina subió
(15,8 → 17,3 s por los `breathe` extra). El bloque grande no era esa llamada.

**2. Trocear la construcción de la puerta — hecho.** El perfil de CPU dice que
`buildOpenableBcchDoor` cuesta **3,1 s en una sola tarea** (1,5 s en
`assembleBcchMeshes`, el resto en recoger triángulos, pintar color y máscara por
vértice y el muro reconstruido). Ahora es asíncrona y cede el hilo entre fases y
entre las cuatro partes de la puerta; `manager.onLoad` la espera con
`doorBuildDone` dentro del mismo `Promise.all` de la cortina, así que el
precalentado sigue viendo la puerta montada.

Resultado medido con `npm run perf:split` (mismo entorno, tres corridas):

| Arranque | Antes | Después |
|---|---:|---:|
| tareas largas (> 50 ms) | 37 | 47 |
| tareas de más de 1 s | 4 (3.099 · 3.029 · 2.257 · 1.088 ms) | **2** (3.579 · 2.597 ms) |
| suma de tareas largas | 14,5 s | 15,3 s |

El trabajo total es el mismo y por eso la suma no baja: lo que cambia es que la
construcción de la puerta ya no congela el hilo durante segundos, que es lo que
el propio `warmUpScene` documenta como objetivo ("la acuñación quedaba congelada
justo el rato que el lector la está mirando"). Las dos tareas de más de 1 s que
quedan son **compilaciones de shader** (el 68 % de esos frames transcurre dentro
de una llamada a WebGL) y no se pueden trocear: son una sola llamada.

**3. Los presupuestos oficiales no se mueven** (`npm run perf`, misma sesión):
scripting 387 ms/s, peor tarea 26.584 ms, cortina 18.899 ms. Siguen en rojo y
por la misma razón medida en la sección anterior.

## Los programas que se enlazan en el scroll: causa medida

Con una sonda que engancha `linkProgram` y anota en ese instante **qué luces hay
visibles** y **qué propiedades tiene cada material**, aparecieron dos causas
distintas, y solo una era la que se creía.

**Causa 1 — un estado de luces que faltaba (arreglado).** El precalentado
compilaba «focos de la puerta encendidos» y «apagados», siempre con las luces de
la moneda encendidas. Pero el segundo estado **no ocurre en ningún frame**: los
focos de la puerta están encendidos desde el principio (la firma medida es
`Ambient1 Dir4-5 Point3-4 Spot5`). El estado que sí ocurre y no se compilaba es
el del **Acto 2**, cuando al ocultarse la moneda del hero se van sus dos luces
(`Dir5→4, Point4→3`). Eran 6 programas de trabajo tirado y ~6 de trabajo
pendiente, justo al cruzar. Ahora se compilan los dos estados que se pintan:
arranque **47 → 41 programas enlazados**, misma cobertura.

**Causa 2 — lo que queda NO es el revelado (medido, y era una hipótesis mía
equivocada).** Aquí decía que los enlaces restantes eran siete materiales de la
puerta alternando `side` y `transparent` durante el revelado. Se midió y es
falso: una sonda sobre los 62 materiales de la escena, fotografiados en cada
frame de un recorrido completo, **no ve ni una sola transición de `side`** (los
2/0/1 eran el `side` estático de materiales distintos, no de uno que cambia) y ve
una única transición de `transparent` (`false→true`, a y≈3276) en esos siete
materiales. Y esa transición **no cuesta ningún programa**: en el arranque la
puerta parte con opacidad 0 (variante alfa) y llega a 1 en el hero (variante
`OPAQUE`), así que las dos ya están compiladas y el cambio de mitad de scroll es
un acierto de caché.

Se comprobó al revés también, forzando esos materiales a quedarse en el pase
alfa para que no cambien nunca: el scroll seguía compilando **los mismos 10
programas** y la cortina subía de 41 a 46. Revertido.

Lo que sí queda son **10 programas enlazados durante el recorrido** (y≈5.6k–7.6k,
entrada a La Sala y El Método), todos de piezas que se pintan por primera vez
ahí. Llegan en parejas —material y su variante de profundidad— y su coste en
este entorno es **6.114 ms de hilo principal**, ~611 ms cada uno: el triple que
los ~206 ms de media que cuesta cada uno en la cortina, porque a mitad de scroll
compite con el dibujado. La única forma de quitarlos es compilarlos antes, que es
exactamente lo que este ADR rechaza (y ahora sabemos que el precio sube al
compilarlos en marcha). Queda medido y anotado, no hecho.

**Causa 3 — piezas invisibles que se seguían dibujando (arreglado).** Una
sonda por material (`onBeforeCompile`, que da el material y sus mallas) puso
nombre a los 10 programas que quedaban en el recorrido: piezas de la puerta
(`Puerta_bcch_frame_1`, `frame_3`, `left_leaf_1`, `right_leaf_1`) que se
dibujaban con **opacidad 0**. Cada pieza llega a 0 antes que el grupo, porque
tiene su propio `hold`, y seguía entrando en la lista de dibujo; las que se
estrenan tarde compilaban ahí su programa.

El coste no era solo la compilación: three.js parte los materiales
transparentes a doble cara en **dos pasadas** por frame —`side = BackSide`,
`needsUpdate = true`, dibuja, `side = FrontSide`, `needsUpdate = true`,
dibuja— (`three.module.js:29319` y `29963`). Con opacidad 0 eso son dos dibujos
y dos bumps de versión por pieza y por frame para no pintar nada.

`m.visible = op > 0.001` corta antes, en la proyección
(`three.module.js:29771`). No se ve distinto —a opacidad 0 el material no aporta
ni un píxel— y la escena no proyecta sombras (no hay un solo `castShadow`).
Medido: **10 → 3 programas** en el recorrido, **6.114 → 2.843 ms**, y en el
banco oficial **scripting 268,9 → 65,3–84,2 ms/s** (verde por primera vez) y
**peor tarea larga 20.661 → 3.538 ms**. Cortina plana (18,9/20,7 s, dentro de la
varianza conocida). Huella de la puerta idéntica y capturas de la portada, el
Acto 2 y La Sala revisadas.

Los 3 programas que quedan (figuras de La Sala) **no se quitan calentándolos**:
se forzó a los objetos ocultos a estar visibles durante las dos pasadas de
calentamiento —a los 3,1 s y a los 12,2 s, antes de la cortina a los 15,65 s— y
siguieron siendo 3. Su código de vértice y fragmento es idéntico al de programas
ya compilados antes de la cortina, y no hay ningún `material.dispose()` en el
código: three.js los reconstruye por una clave de caché distinta, no por el
shader ni por el orden de carga. El tamaño real de esos 3 programas se midió después, con el arnés de fluidez
corregido y perfil continuo: **874–2.928 ms cada uno**, no los ~600 ms que
atribuía la sonda de `linkProgram`. La diferencia es la **introspección de
uniforms** que three hace en el primer dibujo
(`getProgramParameter(ACTIVE_UNIFORMS)` + `getActiveUniform` en bucle, dentro de
`WebGLProgram.getUniforms`), que la sonda de enlazado no veía. Aparecían como
tareas de 1,3–4,6 s atribuidas por LoAF a un callback de GSAP; no era GSAP,
GSAP solo conduce el frame. Queda anotado con su tamaño real.

## El recolector de basura (medido y reducido)

El perfil de CPU atribuía 1,1 s al recolector; la traza de V8 hasta la cortina
dice que son **13–16 s de trabajo de GC** repartido en ~2.800 pausas (suma de
hilos). El constructor de la puerta guardaba, por vértice, un `THREE.Color` que
se sobrescribía entero en `paintBcchMasks`, un `Vector3` de posición y otro de
normal, más los `.clone()` de tránsito: ~650.000 vértices.

Dos pasos, cada uno medido por separado:

| Paso | GC (2 corridas) |
|---|---:|
| antes | 13.032 / 15.692 ms |
| un Color de trabajo + `r/g/b` en el vértice | 10.206 / 12.288 ms |
| y el vértice con números planos (`x,y,z,nx,ny,nz`) | **5.473–8.354 ms** |

Total: **−51 % de trabajo de recolector**, y en el banco oficial
`npm run perf`: **scripting 387 → 268,9 ms/s**, **peor tarea 26.584 → 20.661 ms**.
La cortina no baja de forma concluyente (18,9 s en los dos lados con el banco
oficial), así que no se afirma.

Sin cambiar ni un byte de geometría: huella profunda (posición, normal, uv,
color, índices, grupos y materiales) idéntica, `fp:door-glb` idéntica, capturas
de la puerta y de La Sala revisadas. Aplanar el `{u, v}` por vértice **no movió
el GC ni el heap**, así que se revirtió: en este repo lo que no se mide no se
queda.

## Consecuencias

- Queda claro **qué** queda: los 41 programas del arranque (que ya se pagan
  tapados) y **3** que se enlazan dentro del recorrido, de las figuras de La
  Sala. Esos 3 no se quitan calentándolos —su código es idéntico al de
  programas ya compilados y three los reconstruye por otra clave de caché—, así
  que quitarlos es cirugía dentro de la caché de programas de three.
- **Decisión (30-12-2026): se deja como está.** Con las piezas invisibles de la
  puerta fuera (`m.visible = op > 0.001`), el recorrido pasó de 10 programas a
  3 y el presupuesto de scripting se puso verde por primera vez (65,3–84,2 ms/s
  frente a 268,9). Perseguir los 3 restantes exige hurgar en la caché interna de
  three sin garantía de que el resultado sea accionable, y su coste en una GPU
  real es de decenas de milisegundos en total.
- La palanca pendiente, si el entorno cambia, es `renderer.compileAsync()` con
  `KHR_parallel_shader_compile` en una GPU real: convierte esos 9 enlaces en
  trabajo fuera del hilo principal sin cambiar ningún material. No se puede
  verificar aquí.
- `perf:split` también sirve de red: si un cambio futuro mete compilación en el
  scroll, la tabla de enlaces por altura lo delata con nombre y milisegundos.
