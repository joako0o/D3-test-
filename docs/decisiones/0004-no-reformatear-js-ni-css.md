# 0004 — Prettier no toca `js/` ni `css/`

- **Estado:** aceptada
- **Fecha:** 2026-09-12 (registrada aquí el 2026-12-30)
- **Ámbito:** `.prettierrc.json`, `.prettierignore`, `eslint.config.mjs`

## Contexto

El proyecto se escribió con comentarios alineados a mano y bloques que se leen
en columnas: tablas de constantes en `js/core/config.js`, cabeceras de 70
columnas que explican el "por qué" de cada función, CSS agrupado por secciones
con alineación vertical.

Prettier reescribe todo eso: rellena tablas, cambia el ancho de línea y
reindenta. En un archivo de 6.800 líneas con comentarios alineados, el resultado
es un diff de miles de líneas que no cambia el comportamiento y **borra la
autoría** de cada línea en `git blame`.

## Decisión

- **Prettier sí formatea:** `scripts/`, `tools/`, `tests/`, JSON y la
  configuración. Ahí el formato automático no destruye nada.
- **Prettier no formatea:** `js/` (salvo los derivados), `css/`, `index.html` y
  los `.md`. Están en `.prettierignore` con el motivo escrito.
- **ESLint sí revisa todo el código propio**, pero solo con reglas que cazan
  errores reales (variable sin definir, código inalcanzable, clave duplicada,
  `let` que debía ser `const`). El estilo no es asunto del linter.
- `.editorconfig` fija sangría y fin de línea para cualquier editor.

## Alternativas consideradas

| Alternativa | Por qué no |
|---|---|
| Formatear todo con Prettier | Diff masivo, `git blame` inservible, cero cambio funcional |
| No usar Prettier en nada | Los scripts y los JSON se desordenan sin que nadie lo note |
| Formatear solo los archivos nuevos | Regla imposible de automatizar sin excepciones por archivo |
| Un formateador de CSS distinto | Añade herramienta y discusión para un problema que no duele |

## Consecuencias

- **Bueno:** el formato automático donde suma, y el formato a mano donde el
  formato *es* documentación.
- **Malo:** el estilo de `js/` depende de la disciplina; un PR puede colar una
  indentación rara y el linter no lo dirá.
- **Regla que se deriva:** si algún día se reescribe un archivo de `js/` entero
  por otro motivo, ese es el momento de formatearlo, en un commit aparte.
