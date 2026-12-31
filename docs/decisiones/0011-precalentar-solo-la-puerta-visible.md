# 0011 — No precalentar el respaldo procedural cuando el GLB existe

- **Estado:** aceptada
- **Fecha:** 2026-12-30
- **Ámbito:** `js/main.js` (carga y precalentado de la puerta)

## Contexto

La puerta procedural se construía y se adjuntaba a la escena aunque el GLB
principal cargara después. `updateDoorVisualFlags()` lo ocultaba cuando el GLB
estaba disponible, pero `renderer.compile(scene, camera)` recorre los materiales
de todo el árbol, incluidos los objetos invisibles. El respaldo pagaba por tanto
compilación de shaders durante el arranque sin aportar píxeles.

El ADR 0010 ya dejó medido que el coste restante del scroll no se resuelve con
`compileAsync()` en este entorno: SwiftShader no ofrece la extensión paralela y
la introspección de uniforms sigue bloqueando el hilo principal.

## Decisión

El modelo procedural se mantiene como respaldo, pero no se adjunta a
`doorModelGroup` mientras el GLB principal esté disponible. Mientras está
desenlazado, `doorModel` queda en `null` para que el rig de la puerta no se encienda
sobre una geometría que no se dibuja.

`useProceduralDoorFallback()` adjunta el procedural si falla la descarga, si falla
la construcción o si el GLB no tiene geometría utilizable. Restaura la huella y la
escala procedural, retira un GLB fallido, invalida el caché de materiales y encola
otro precalentado. La validación rechaza antes de construir una caja de origen
vacía o no finita y exige las dos hojas; también valida la caja resultante. Así un
glTF válido pero sin mallas no genera bisagras infinitas ni triángulos `NaN`.
El camino normal del GLB no cambia.

## Medición

Entorno local: `npm start`, Chromium y SwiftShader, 1440×900. Se hicieron dos
corridas de cada variante (las parejas iniciales se alternaron) con:

```bash
npm run perf:split -- --scroll=0 --json=.shots/split-final-baseline-1.json
npm run perf:split -- --scroll=0 --json=.shots/split-final-lazy-1.json
```

Los JSON guardan milisegundos; las cifras siguientes están expresadas en
segundos. La segunda columna de cada par es la segunda corrida.

| Métrica de arranque | Baseline | Optimizado |
|---|---:|---:|
| Cortina (`experience:ready`) | 17,732 / 17,107 s | **14,885 / 15,395 s** |
| Enlaces de programas | 41 / 41 | **36 / 35** |
| Tiempo dentro de compilación WebGL | 9,299 / 8,667 s | **7,095 / 7,368 s** |
| Peor tarea larga | 3,696 / 3,717 s | **3,294 / 3,302 s** |

En móvil (390×844, misma pareja de comandos con `--w=390 --h=844`), la cortina
pasó de **13,769 s** a **12,172 s** y la peor tarea larga de **2,071 s** a
**1,908 s**.

El recorrido completo no demuestra una mejora concluyente de fluidez: p50, p95,
frames >50 ms y scripting se mueven dentro de la varianza de las corridas. El
perfil sigue mostrando tiempo considerable en `getProgramParameter`; los tres
programas tardíos de las figuras no se eliminaron. No se afirma que el sitio
publicado haya mejorado sin una medición de red y navegador válido.

## Verificación

- `npm run verify`: lint, formato, tipos, dependencias, duplicación, código muerto,
  salud, tamaño y documentación en verde.
- `npm test`: **67/67**; `npm run check`: build derivado y humo en verde.
- Huella del GLB idéntica antes/después: **8 mallas, 217.584 triángulos**.
- El estado activo de la puerta coincide al excluir los materiales y pivotes
  procedural que ya no están en la escena; cámara, transforms, luces y niebla
  conservan sus valores.
- Capturas A/B de portada y Acto II en escritorio y móvil, y fallback forzado
  bloqueando `puerta-v7b-fix.glb`: el procedural sigue visible y la cortina
  termina; el `net::ERR_FAILED` es el aborto deliberado. Las capturas son
  contexto visual, no una prueba determinista de píxeles.
- Fallback con un glTF válido servido con HTTP 200 pero sin mallas: la validación
  lo rechaza antes de construir geometría, la cortina termina, aparecen las 19
  mallas procedural (17 visibles en el hero) y `errors: []`. El recorrido de
  hero → Acto II → La Sala → puente → Acto IV también terminó sin errores; los
  pivotes procedurales abrieron y la puerta se ocultó al salir de La Sala.
- La huella del GLB normal posterior a esta corrección sigue siendo idéntica al
  baseline excluyendo `errores`: 8 mallas y 217.584 triángulos. No se hizo una
  nueva pareja de mediciones de rendimiento después de la corrección; las cifras
  anteriores no la presentan como una mejora adicional.

## Consecuencias

Se reduce trabajo de arranque sin cambiar geometría, animación ni coreografía de
scroll. El fallback conserva su comportamiento anterior. Los programas tardíos
de las figuras se abordan en [0012](0012-calentar-estado-de-luces-de-las-figuras.md);
la introspección de uniforms sigue siendo un coste medido, no un problema resuelto
por esta optimización.
