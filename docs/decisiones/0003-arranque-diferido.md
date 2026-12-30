# 0003 — Las secciones se construyen después de la primera pinta

- **Estado:** aceptada
- **Fecha:** 2026-09-12 (registrada aquí el 2026-12-30)
- **Ámbito:** `js/core/deferred-boot.js`, `js/main.js`

## Contexto

`main.js` construía las cinco secciones de datos (mapa de intervenciones,
evolución del lenguaje, navegador de actas, voces, línea de tiempo) en la misma
evaluación del módulo: ~1.500 nodos entre SVG de D3, tarjetas y ScrollTriggers,
**antes de que el navegador pintara nada**. En el informe de producción eso se
veía como 1,5 s de "Style & Layout" y tareas largas de 68/128/438 ms dentro del
TBT: el lector no puede hacer scroll a una sección que todavía no existe, pero
paga el coste igual.

## Decisión

Una cola FIFO (`deferBoot`) que corre cada `init…` cuando el hilo principal está
libre, en el **mismo orden** en que `main.js` los registraba, cediendo el hilo
entre una tarea y la siguiente. Tres garantías explícitas:

1. **Orden:** el orden de creación de los ScrollTrigger es parte del contrato
   del relato (un `pin` cambia la altura del documento y con ella las posiciones
   de los demás).
2. **Una por vez:** cada tarea espera *su* hueco; cinco tareas de 100 ms no se
   miden como una de 500 ms, que es lo que cuenta el TBT.
3. **Plazo:** el hueco se espera con `requestIdleCallback` y un tope. Cuando
   terminan los GLB, `flushDeferredBoot()` deja de esperar y la cola se vacía.

## Alternativas consideradas

| Alternativa | Por qué no |
|---|---|
| Construir todo al cargar | Es el problema que se está resolviendo |
| `IntersectionObserver` por sección | El `pin` de una sección cambia la altura del documento; construir sobre la marcha cambia las posiciones de las demás y provoca saltos |
| `requestAnimationFrame` encadenado | No cede el hilo: sigue compitiendo con el arranque del 3D |
| Un `Worker` | Las secciones son DOM: no se pueden construir fuera del hilo principal |

## Consecuencias

- **Bueno:** el arranque deja de tener tareas largas de cientos de ms; la
  cortina de carga tiene una condición clara para levantarse.
- **Malo:** hay un estado más (la cola) y una regla que respetar: **nunca**
  construir una sección fuera de la cola si depende del orden de los pins.
- **Regla que se deriva:** el trabajo que no se ve en la portada se encola; el
  que sí se ve, se hace antes de pintar.
