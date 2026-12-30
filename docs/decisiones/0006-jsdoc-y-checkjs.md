# 0006 — Tipos con JSDoc y `checkJs`, sin migrar a TypeScript

- **Estado:** aceptada
- **Fecha:** 2026-12-30
- **Ámbito:** `tsconfig.json`, `js/types/globals.d.ts`, `npm run types`

## Contexto

El sitio son ~17.600 líneas de JavaScript propio (sin three.js ni vendor) y no
tenía ninguna verificación de tipos. Los errores que más cuestan en un
scrollytelling no son de lógica: son de contrato —una propiedad que cambió de
nombre, un `getElementById` que devuelve `HTMLElement` cuando el código espera
un `<a>`, un `render` que se llama con un argumento y se declaró sin
parámetros—. Todos esos los caza un chequeo estático y ninguno lo caza ESLint.

## Decisión

- `typescript` como dependencia de desarrollo, con `allowJs` + `checkJs` y
  `noEmit`. **No hay archivos `.ts`**: el código sigue siendo JS y se ejecuta
  tal cual.
- Alcance inicial: `js/core/`, `js/sections/`, `js/scene/` y las declaraciones
  de `js/types/globals.d.ts` (vendor clásico y datos de `window`). `js/main.js`
  queda fuera por ahora: 6.800 líneas con estado global y `THREE` de por medio
  darían cientos de avisos de ruido, no de contrato.
- Los tipos se expresan con JSDoc en el sitio donde importan (`@type`,
  `(/** @type {HTMLAnchorElement|null} */ (document.getElementById(...)))`), no
  en un archivo aparte que se desincroniza.
- `npm run types` es parte de `npm run verify`, así que un PR que rompa un
  contrato no pasa.

## Alternativas consideradas

| Alternativa | Por qué no |
|---|---|
| Migrar todo a TypeScript | Reescribir 17.600 líneas y el build sin tests de comportamiento es cómo se rompe un relato; se puede hacer archivo por archivo, más adelante |
| `// @ts-check` archivo por archivo | Sin `tsconfig` no hay alcance ni exclusiones; y el archivo que se olvide no se revisa |
| Solo ESLint | ESLint no conoce tipos ni firmas: no ve el `render(progress)` mal llamado |
| Flow | Ecosistema y mantenimiento muy por detrás de `tsc` |

## Consecuencias

- **Bueno:** `npm run types` encontró 14 errores reales el primer día (todos
  corregidos: enlaces tipados como `HTMLElement`, `Event` sin `key`, `render`
  sin parámetro, `Promise` sin tipo de resolución).
- **Bueno:** el editor autocompleta y avisa sin instalar nada más: VS Code lee
  el `tsconfig` y el JSDoc.
- **Malo:** una dependencia de desarrollo más (~20 MB) y un paso nuevo en
  `verify`.
- **Malo:** `tsc` no resuelve imports con query (`./x.js?v=2`). Se quitaron los
  `?v=` de los imports entre módulos (eran caché de una arquitectura anterior:
  el servidor de desarrollo ya manda `no-store` y producción sirve el bundle).
  El `?v=` de `app.js` y `bundle.css` en `index.html` se mantiene.
- **Regla que se deriva:** un global nuevo de `index.html` se declara en
  `js/types/globals.d.ts` o `npm run types` falla con "Cannot find name".
