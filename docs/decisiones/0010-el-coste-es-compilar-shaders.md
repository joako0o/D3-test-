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

## Consecuencias

- Queda claro **qué** habría que mover si algún día se ataca: los 47 programas
  del arranque (que ya se pagan tapados) y los 9 del revelado (que no se pueden
  mover sin tocar el aspecto).
- La palanca pendiente, si el entorno cambia, es `renderer.compileAsync()` con
  `KHR_parallel_shader_compile` en una GPU real: convierte esos 9 enlaces en
  trabajo fuera del hilo principal sin cambiar ningún material. No se puede
  verificar aquí.
- `perf:split` también sirve de red: si un cambio futuro mete compilación en el
  scroll, la tabla de enlaces por altura lo delata con nombre y milisegundos.
