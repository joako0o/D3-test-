# 0001 — Una sola hoja de CSS en producción

- **Estado:** aceptada
- **Fecha:** 2026-09-12 (registrada aquí el 2026-12-30)
- **Ámbito:** `css/`, `scripts/build-css.mjs`, `index.html`

## Contexto

El sitio llegó a tener 21 `<link rel="stylesheet">`. Cada uno es una petición
que bloquea el render; sobre HTTP/1.1 se encolan de a seis por origen. En el
informe de Lighthouse, esa cadena era la causa principal del FCP y del LCP: 21
peticiones, 147 KiB, y una sola hoja "culpable" de 58,6 KiB con 850 ms de
ahorro estimado.

Las hojas están numeradas (`00-`, `10-`, … `30-`) y **ese número es el orden de
cascada**. No son módulos independientes: el orden importa y hay reglas que
dependen de las anteriores.

## Decisión

`scripts/build-css.mjs` (Node puro, sin dependencias) concatena `css/*.css` en
el orden numérico y minifica el resultado en `css/bundle.css`. En producción se
sirve **una** hoja; los fuentes siguen siendo `css/*.css`, que es lo único que
se edita. El bundle es un derivado y `npm run check` falla si quedó viejo.

Verificación de la equivalencia: se comparó el AST con PostCSS antes y después
(1.027 reglas, 3.424 declaraciones y 61 `@`-rules idénticas).

## Alternativas consideradas

| Alternativa | Por qué no |
|---|---|
| Dejar las 21 hojas y confiar en HTTP/2 | El multiplexado evita la cola, no 21 bloqueos de render ni 21 cabeceras |
| Inlinear todo el CSS en el HTML | Aumenta el HTML en cada visita y mata la caché del CSS |
| CSS crítico en línea + resto diferido | Más correcto a largo plazo, pero exige mantener dos rutas y hoy el CSS entero son 19 KiB gzip: no compensa |
| Un bundler (Vite/PostCSS) | Otra dependencia y otro paso de build para concatenar y minificar |

## Consecuencias

- **Bueno:** 21 peticiones → 1; 147 KiB → ~97 KiB; el orden de cascada queda
  escrito en un script en vez de en 21 líneas de HTML.
- **Malo:** hay que recordar `npm run build:css` (lo hace `npm start` y lo
  verifica `npm run check`); el `?v=` de la hoja se sube a mano.
- **Regla que se deriva:** una hoja nueva se numera según dónde va en la
  cascada, no por nombre bonito. `css/README.md` documenta qué hace cada una.
