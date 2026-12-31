# 0012 — Calentar el estado de luces de las figuras de La Sala

- **Estado:** aceptada
- **Fecha:** 2026-12-30
- **Ámbito:** `js/main.js` (`warmUpLightStates`)

## Contexto

Los ADR 0010 y 0011 dejaron medidos tres programas tardíos al entrar en La
Sala. Forzar los objetos ocultos a visibles no los eliminó: el shader era el
mismo, pero la clave de caché de Three.js cambiaba. Una sonda posterior mostró
la diferencia que sí afecta a la clave: el número de luces visibles.

En el hero hay `5 directional / 4 point / 5 spot`; al entrar en El Método la
puerta y la moneda se apagan y quedan `4 directional / 3 point / 1 spot`. El
precalentado ya cubría los estados de la puerta y de la moneda, pero no ese
estado específico de las figuras.

## Decisión

Se añade el estado `{ door: false, coin: false, figuresOnly: true }` a
`warmUpLightStates()`. Para ese estado se usa:

```js
renderer.compile(figureSystem.group, camera, scene);
```

El tercer argumento, `scene`, permite recoger las luces de toda la escena;
el primer argumento limita los materiales compilados al subárbol de figuras.
Los programas recogidos de ese mismo subárbol pasan a la introspección de
uniforms ya existente. La visibilidad de las luces se restaura en `finally`.
No se cambian geometría, materiales, cámara, animación ni el camino de render.

## Medición

Entorno local: Chromium con SwiftShader, 1440×900 y `--budget=false`. No son
mediciones de una GPU real ni del sitio publicado. Se hicieron dos parejas
A/B alternando el orden, con `perf:split --scroll=0` para Startup y `perf
--quick --budget=false` para el recorrido de bajada.

| Métrica | Baseline (2 runs) | Con estado de figuras (2 runs) |
|---|---:|---:|
| `experience:ready` (ms) | 14.749,8 / 15.844,6 | 15.681,8 / 14.715,1 |
| Enlaces de programas en Startup | 36 / 36 | 38 / 37 |
| `createProgram` durante scroll | 3 / 3 | **1 / 1** |
| Scripting (ms/s) | 57,0 / 70,3 | **18,5 / 22,9** |
| Peor tarea larga (ms) | 1.774 / 2.832 | **459 / 670** |
| `getProgramParameter` en el perfil (ms) | 2.460,0 / 3.578,5 | **447,3 / 645,9** |

El Startup no tiene una mejora concluyente: las medias son 15,30 s y 15,20 s,
pero los rangos se solapan. Una corrida completa adicional también apuntó en la
misma dirección del scroll —`createProgram` 8→6, scripting 99,2→48,1 ms/s, peor tarea
3.550→1.886 ms y `getProgramParameter` 8.493,6→3.971,7 ms—, pero la cortina
pasó de 16.960 a 18.083 ms y las frames p50/p95/jank siguen dentro de una
varianza grande. No se declara eliminación completa de programas tardíos ni
mejora de FPS en una GPU real.

## Experimento descartado

Una variante más amplia que también calentaba las variantes opaca y
transparente de toda la puerta y esperaba a las figuras y a la puerta antes
del pase subió en
una pareja limpia `experience:ready` de 16.152 a 18.028 ms y los enlaces de 35
a 58. Se revirtió: no forma parte de este cambio. La sonda de luces y los
archivos de evidencia quedan en `.cache/` y `.shots/` para repetir la medición.

## Verificación

- `npm test`: 10 pruebas Python y 67 pruebas Node correctas.
- `npm run verify` y `npm run check`: correctos. El smoke test conserva los
  avisos conocidos de WebGL/Draco/GSAP en stderr, pero termina con `errores: 0`.
- Huella GLB idéntica al excluir `errores`: `found=true`, 8 mallas y 217.584
  triángulos.
- Las luces vuelven a los conteos esperados en hero, La Sala y El Método. El
  fallback forzado abortando `puerta-v7b-fix.glb` levanta la cortina y muestra
  las mallas procedurales; el `net::ERR_FAILED` es el aborto deliberado.
- El estado crudo de `door-state` no se declara equivalente: las capturas de
  animación conservan diferencias de tiempo. Las capturas móviles tampoco son
  una prueba determinista de píxeles por la orientación visible de la moneda.
