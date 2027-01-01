# 0014 — La cortina se levanta tras un solo precalentado con el elenco completo, sin esperar a las secciones

- **Estado:** aceptada
- **Fecha:** 2027-01-01
- **Ámbito:** `js/main.js` (warmup y `manager.onLoad`), `js/core/deferred-boot.js`
- **Relacionada:** [0003](0003-arranque-diferido.md) (las secciones se construyen
  después de la primera pinta), [0008](0008-d3-al-acercarse.md)

## Contexto

La cortina de carga esperaba tres cosas: el precalentado de shaders, la
construcción de la puerta y la cola diferida entera (con `flushDeferredBoot()`
construyendo las secciones en modo apuro justo antes de levantar). Medido en
el arnés (Chromium con SwiftShader, 1350×940, dos corridas):

| | Antes |
|---|---|
| Pases de `warmUpScene` medidos | 2 (8.219 ms + 1.856 ms en frío) |
| Cortina (navegación → `#load.hidden`) | 14,1 s frío / 8,9 s tibio |

El primer pase lo disparaba el aviso de las figuras sobre el elenco a medio
montar (placeholders, sin moneda ni puerta GLB) y el segundo recompilaba la
escena entera tras la puerta. Además, las secciones diferidas se construían
en modo apuro compitiendo con el precalentado, solo para que la cortina las
esperara — cuando las primeras secciones están a varios viewports de scroll
(Acto II: 200vh, Acto III: 385vh) y la cola en huecos las termina mucho antes
de que el lector llegue.

## Decisión

- **Un solo pase completo, con el elenco en escena.** `warmUpScene()` antes
  de `markStagePrimed()` no corre ningún pase: el aviso queda en espera
  (`stageWaiters`). `manager.onLoad` espera la construcción de la puerta y
  recién ahí dispara el pase único, que compila moneda, puerta, partículas y
  figuras presentes en los tres estados de luces.
- **Pases acotados para lo que llega tarde.** `warmUpScene({ root })` corre
  el mismo recorrido de estados de luces pero acotado al subárbol (figuras
  al cargar sus GLB reales; puerta procedural si llegara tarde). Un pase
  completo encolado satisface las raíces pendientes (las limpia al correr).
- **Solapar el pase con la construcción de la puerta: descartado por
  medición.** Arrancar el pase completo en `manager.onLoad` sin esperar a la
  puerta dio 13,0 s de cortina contra 11,8 s en secuencial (arnés, frío):
  ambos trabajos saturan el hilo principal y se estorban. Queda en secuencial.
- **La cortina ya no espera a la cola diferida.** Se levanta tras el pase
  único (`doorBuildDone → markStagePrimed`), y las secciones siguen su ritmo
  en huecos por detrás; `onDeferredBootDone → scheduleRefreshLayout()` sigue
  recalculando los triggers cuando la cola se vacía. Seguro anti-scroll: el
  primer scroll o tecla del lector dispara `flushDeferredBoot()` (los
  listeners se retiran al terminar la cola). El aviso de demora (15 s) y la
  red de seguridad (30 s, que ya levantaban la cortina con trabajo pendiente)
  no cambian.
- El fallback procedural de la puerta ya no devuelve `warmUpScene()`: si el
  escenario no está listo, resolver ya (el pase único lo calienta); esperar
  ahí sería circular, porque `doorBuildDone` es lo que dispara ese pase.

## Verificación

Arnés Chromium/SwiftShader (las cifras absolutas son suelo de software; lo
que vale es la comparación mismo-arnés):

| | Antes | Después |
|---|---|---|
| Pases de warmup | 2 (8.219 + 1.856 ms frío) | 1 (5.727 ms frío / 3.520 tibio) |
| Cortina | 14,1 s frío / 8,9 s tibio | 12,6 s frío / 7,8 s tibio |

- QA visual: hero (moneda, puerta, faroles) y Acto II (puerta abriendo,
  figura visible) sin regresión ni errores de consola.
- `npm run startup` sin tareas nuevas fuera del warmup; `npm test`,
  `npm run test:browser`, `npm run check` y `npm run verify` en verde.

## Consecuencias

- La portada se destapa ~1,5 s antes en el arnés (en GPU real la proporción
  se repite sobre un total mucho menor: el coste dominante sigue siendo
  compilar shaders, ahora una sola vez por estado).
- Si el lector baja al instante, el primer scroll fuerza la cola diferida:
  las secciones se construyen en modo apuro, como antes, pero solo cuando
  hacen falta.
- Coste: el warmup gana los conceptos de *etapa lista* y *raíces acotadas*;
  la disciplina «cada aviso merece su pase» se mantiene (pase completo o de
  subárbol por aviso, encolados, nunca simultáneos).
- Rust/WASM descartado para la carga inicial: el perfil del arranque lo
  domina three.js (compilación de programas e introspección de uniforms en
  `getUniforms`), no cómputo propio; el decodificador Draco ya es WASM.
