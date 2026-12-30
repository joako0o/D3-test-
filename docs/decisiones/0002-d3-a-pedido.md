# 0002 — D3 se carga a pedido, no en el arranque

- **Estado:** aceptada
- **Fecha:** 2026-09-12 (registrada aquí el 2026-12-30)
- **Ámbito:** `js/main.js` (`loadD3`), `index.html`, `js/vendor/d3.min.js`
- **Actualizada por:** [0008](0008-d3-al-acercarse.md) — se pedía en el arranque diferido, no al acercarse

## Contexto

D3 pesa 91 KiB (273 KB sin comprimir, ~30 KiB gzip). En la versión anterior
viajaba como `<script defer src="js/vendor/d3.min.js">`, es decir: se
descargaba y se evaluaba **antes de la primera pinta**, compitiendo por la
conexión con el CSS y con las fuentes del `<h1>` (que es el LCP).

Ninguna parte de la portada usa D3. Lo consumen la línea de tiempo y el mapa de
intervenciones, que están a varios miles de píxeles de scroll.

## Decisión

`js/main.js` expone `loadD3()`: una promesa perezosa y cacheada que inyecta el
`<script>` la primera vez que una sección lo pide, ya con la portada pintada. Si
el archivo falla, las secciones avisan y el resto de la página sigue
funcionando.

## Alternativas consideradas

| Alternativa | Por qué no (hoy) |
|---|---|
| Dejarlo con `defer` en el HTML | Es lo que se midió: compite con el LCP por ancho de banda y por hilo principal |
| Bundlear D3 con esbuild y tree-shakearlo | **Mejor solución a futuro**: quitaría ~70 KiB sin usar según Lighthouse. Es un cambio aislado; queda anotado como pendiente en el README |
| Cargar D3 solo en la sección con `IntersectionObserver` | Equivalente a lo elegido para la primera sección, pero llega tarde si el lector scrollea rápido |
| Quitar D3 y dibujar a mano | Reescribir el mapa y la línea de tiempo; no hay motivo |

## Consecuencias

- **Bueno:** la portada no paga 91 KiB que no usa; el `<head>` deja de tener un
  `<script>` que bloquea.
- **Malo:** la primera sección que necesita D3 espera una petición (una sola
  vez, y solo si el lector llega). Se añade un estado ("¿ya cargó?") que hay que
  respetar.
- **Regla que se deriva:** una dependencia que no se usa en la portada no se
  pide en el arranque. `loadD3` es el patrón a copiar.
