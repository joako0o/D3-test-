# 0015 — El precalentado origina las compilaciones con compileAsync y verifica la lista real de programas

- **Estado:** aceptada
- **Fecha:** 2027-01-01
- **Ámbito:** `js/main.js` (`warmUpLightStates`, `renderScene`)
- **Relacionada:** [0010](0010-el-coste-es-compilar-shaders.md),
  [0014](0014-cortina-sin-esperar-secciones.md); investigación en
  [`../rendimiento/tecnicas-evaluadas-2027.md`](../rendimiento/tecnicas-evaluadas-2027.md) §1

## Contexto

Tras el ADR 0014, el coste restante del arranque sigue siendo el enlace de
programas de shader (`npm run startup`: `getUniforms` y derivados ocupan la
mayor parte del hilo principal). `warmUpLightStates` originaba cada estado
con `renderer.compile(...)` síncrono: el hilo esperaba cada enlace antes de
originar el siguiente.

Mecánica verificada en el build vendorizado (r160), no de oídas:
`WebGLShader` no consulta estado tras `compileShader`; `linkProgram` devuelve
al momento si el navegador expone `KHR_parallel_shader_compile` y el
`LINK_STATUS` recién se consulta en `onFirstUse` (three.module.js:20283),
que nuestro bucle `getUniforms()` dispara programa a programa. Con la
extensión, `isReady()` sondea `COMPLETION_STATUS_KHR` sin bloquear
(three.module.js:20399-20410); sin ella, `isReady()` es siempre verdadero y
`compileAsync` (three.module.js:29429) degrada al mismo `compile()` síncrono
de siempre.

## Decisión

- Cada estado de luces se origina con `renderer.compileAsync(compileRoot,
  camera, scene)` y las promesas se coleccionan **sin ceder entre estados**:
  originar es trabajo síncrono barato (recorrer y registrar); el enlace lo
  hace el driver en paralelo.
- Los renders se pausan durante la ventana de enlace (`warmUpRenderHold` en
  `renderScene`). En el pase de la cortina no se dibujaba de todos modos
  (`curtainUp` falso); en los pases acotados posteriores se congela solo el
  canvas, no el hilo (el scroll sigue vivo), frente al bloqueo total del
  compile síncrono.
- La preparación se verifica sobre **`renderer.info.programs`**, no sobre la
  promesa de `compileAsync`: esta sondea el `currentProgram` de cada material
  y al alternar estados ese programa cambia a mitad de espera, así que puede
  resolver con variantes todavía enlazando (patrón medido en three#36169:
  stall de 117–292 ms en el primer render). Sondear la lista real con tope de
  500 cesiones hace que ningún pase termine con un programa a medio enlazar.
- La estructura de pases del ADR 0014 (un pase completo tras la puerta,
  pases acotados por raíz, estados de luces) no cambia.

## Medición

Arnés Chromium/SwiftShader 1350×940, dos corridas frías por brazo. Ojo: este
arnés **no expone** `KHR_parallel_shader_compile` (verificado en página), así
que mide la ruta de degradación —cuyo comportamiento es idéntico al síncrono
por construcción—, no la ruta asíncrona:

| | `compile` (antes) | `compileAsync` |
|---|---|---|
| Cortina (nav. → `#load.hidden`) | 18,0 s / 13,0 s | 17,2 s / 11,7 s |
| Medida `warmUpScene` | 9.413 ms / 6.314 ms | 8.859 ms / 5.976 ms |
| Errores de página | 0 | 0 |

La varianza entre corridas de la propia línea base es ~30 %, así que la
diferencia local es **neutra** (no concluyente en ninguna dirección): no hay
regresión y tampoco se puede reclamar ganancia desde este arnés. La ganancia
esperada en GPU real con la extensión —enlaces de los tres estados en
paralelo en el driver, recogidos por el bucle `getUniforms()` ya listos o
con espera breve por programa; el mecanismo está verificado arriba— es de
**hilo principal libre durante el precalentado** (longtasks/TBT abajo), no
necesariamente de pared de cortina.

## Consecuencias

- **Validación pendiente en GPU real** (fuera del sandbox): correr
  `npm run startup` en una máquina con GPU y confirmar que la medida
  `warmUpScene` no se alarga y que no aparece stall en el primer render tras
  la cortina en navegadores con la extensión. Si apareciera, revertir es un
  diff pequeño (volver a `renderer.compile` + cesión entre estados).
- Un futuro upgrade de three debe conservar las dos defensas (pausa de
  renders durante la ventana y sondeo de `info.programs`): el fix de
  three#36169 aterriza en r189, pero el sondeo deja de ser necesario solo
  cuando se verifique en esa versión.
- Las demás técnicas evaluadas (meshopt, KTX2, subsetting de fuentes)
  quedan cerradas con medición en el informe de técnicas.
