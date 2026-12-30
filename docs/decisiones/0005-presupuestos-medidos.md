# 0005 — Presupuestos medidos, con techo y con trinquete

- **Estado:** aceptada
- **Fecha:** 2026-12-30
- **Ámbito:** `budgets.json`, `code-health-baseline.json`, `scripts/check-size.mjs`,
  `scripts/check-code-health.mjs`, `package.json`

## Contexto

El repo ya medía mucho (`npm run perf`, `npm run lh`, `npm run startup`,
`npm run perf:*`), pero **nada impedía empeorar**. Un PR podía subir el bundle
100 KiB, añadir una función de 400 líneas o duplicar un bloque, y todas las
verificaciones seguían en verde: las mediciones existían para leerlas, no para
bloquear.

## Decisión

Dos presupuestos con la misma forma —un número, un archivo y un comando que
sale con código 1—:

1. **Peso** (`budgets.json` + `npm run size`): techo por recurso, gzip para
   texto y crudo para lo ya comprimido (woff2, glb, jpg). Los números son el
   peso medido más un 5–10 % de margen, y **solo bajan**.
2. **Tamaño de funciones** (`code-health-baseline.json` + `npm run health`):
   techo de 120 líneas; las funciones que hoy lo pasan están listadas una por
   una con su número actual. Una función nueva que lo pase falla; una listada
   que crezca, también; una listada que ya no exista obliga a actualizar la
   lista (nada de entradas muertas).

Regla compartida: **si un cambio necesita más presupuesto, la discusión es qué
se saca, no cuánto se sube el número.** Subir un techo es una decisión de
producto y va en el mismo PR, a la vista.

## Alternativas consideradas

| Alternativa | Por qué no |
|---|---|
| Confiar en el puntaje de Lighthouse | Es laboratorio con pesos fijos y, en este sandbox, SwiftShader: un suelo, no una puerta |
| Un umbral global de "funciones cortas" en ESLint | Marca las mismas 6 para siempre y no distingue deuda declarada de deuda nueva |
| `size-limit` como dependencia | El script propio son 100 líneas, sin dependencias y con la misma salida para cualquier archivo |
| No poner techos y "revisar en el PR" | Es lo que había: funcionó hasta que dejó de funcionar |

## Consecuencias

- **Bueno:** la regresión se ve en el PR, con nombre y número, antes de mergear.
- **Bueno:** las excepciones son visibles y se pueden discutir; cuando se
  arreglan, se borran y el techo efectivo baja solo.
- **Malo:** un archivo nuevo que la página carga en la portada hay que añadirlo
  a `budgets.json`; si no, no se mide (el script avisa si un glob no encuentra
  nada, pero no adivina archivos nuevos).
- **Malo:** `check-size` compara con gzip, no con brotli; el número real servido
  por GitHub Pages será menor. Es un techo conservador a propósito.
