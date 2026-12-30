# 0008 — d3 se pide al acercarse a los resultados, no al arrancar

- **Estado:** aceptada
- **Fecha:** 2026-12-30
- **Ámbito:** `js/core/d3-loader.js`, `js/sections/timeline.js`, `js/main.js`
- **Relacionada:** [0002](0002-d3-a-pedido.md) (la intención era esta; se
  cumplía a medias)

## Contexto

El ADR 0002 decidió que D3 se cargara "a pedido" en vez de como `<script defer>`
en el `<head>`. Se cumplió a medias: `main.js` lo pedía dentro del arranque
diferido, así que **todo** el que entraba a la portada descargaba y evaluaba
`js/vendor/d3.min.js` (273 KiB, 91 KiB gzip) aunque no bajara nunca hasta los
resultados.

Medido con `scripts/perf/resource-timing.mjs` (nuevo en este cambio):

| Dato | Antes |
|---|---|
| `js/vendor/d3.min.js` pedido a los | 8.419 ms |
| `experience:ready` (cortina) | 23.506 ms |
| Peticiones totales al cargar | 21 |
| Lighthouse · `unused-javascript` | 210 KB de d3, 204 KB de app, 26 KB de gsap |

El precio no era la primera pinta (d3 llegaba después, a los 8 s): era CPU y
red gastadas en algo que la portada no usa, en un equipo donde "el arranque
hasta la cortina" está fuera de presupuesto.

## Decisión

- `loadD3()` sale de `js/main.js` a `js/core/d3-loader.js`: inyecta el script
  una sola vez, reutiliza `window.d3` si ya existe y **se reinicia si falla**
  (un segundo intento puede reintentar en vez de quedarse pegado al error).
- `initTimeline()` ya no necesita d3: el rango de años era `d3.range(...)` y
  ahora es `Array.from(...)` (mismos valores). Todo lo demás de la sección
  —pivote, pin, ScrollTriggers, serie anual, selector— se monta igual y en el
  mismo orden que antes.
- d3 se pide de dos maneras, ambas por proximidad:
  1. `IntersectionObserver` sobre `#stageResults` con 1,5 pantallas de margen,
     para que la descarga ocurra mientras el lector se acerca;
  2. el propio build (`requestBuild`) espera la promesa si el lector llega
     antes de que termine. Un flag `pending` evita dos builds simultáneos.
- **El `onRefresh` del pin ya no construye el gráfico por su cuenta.** Era la
  vía por la que el primer `ScrollTrigger.refresh()` del arranque lo construía
  (y con él cargaba d3). Ahora solo construye si la sección está a menos de 1,5
  pantallas (`isTimelineNear()`).
- Se elige `IntersectionObserver` y no un `ScrollTrigger` extra a propósito: no
  añade un trigger más a la lista ordenada que gobierna el relato.

## Verificación

- `fp:dom` (con la instrumentación nueva: instantánea al cargar + instantánea
  final tras recorrer las secciones): **DOM final, elementos, alturas y los 37
  triggers idénticos**. Lo único que cambia es la instantánea *inicial*, que es
  exactamente el objetivo: al cargar aún no hay SVG del gráfico.
- `fp:timeline` (recorre hasta los resultados): **idéntica** a la de antes, y
  idéntica entre dos corridas.
- `npm run shots`: las 8 secciones, diferencia antes/después ≤ ruido de dos
  corridas del mismo código.
- `npm test` 67/67, `npm run verify` en verde.

## Consecuencias

- Un lector que no llega a los resultados ya no descarga 273 KiB ni los evalúa.
- Cuando llega, la descarga empezó 1,5 pantallas antes: el gráfico se construye
  con d3 ya en caché, sin espera perceptible.
- Si d3 falla, la sección queda sin gráfico y avisa por consola; el resto de la
  página sigue funcionando (mismo trato que el arranque diferido).
- Coste: hay un instante (antes de acercarse) en que `#stageResults` no tiene
  SVG. Ninguna otra sección depende de su altura: la construye el propio build y
  `buildTimeline()` ya termina con `ScrollTrigger.refresh()`.
