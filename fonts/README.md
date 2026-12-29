# `fonts/` — Fuentes self-hosted

La pareja editorial del sitio, alojada en este repo como `.woff2` variables
(subconjunto *latin*, el que cubre el texto del sitio). `css/fonts.css` las
declara con `@font-face` de rango y `index.html` precarga las dos del pliegue
superior. Sin Google Fonts: el render no cambia entre local, CI y producción.

## Familias (ambas SIL OFL 1.1 — uso e incorporación web permitidos)

| Familia | Rol | Por qué |
|---|---|---|
| **Newsreader** (Production Type) | títulos, citas, cifras destacadas | Serif *editorial* con eje óptico (opsz 6–72): con `font-optical-sizing: auto` el titular usa el master de display y el texto el de lectura. Tono de archivo histórico sin lo ornamental de Playfair Display, a la que reemplaza. |
| **Source Sans 3** (Adobe) | interfaz, párrafos, métricas | Sans humanista sobria; reemplaza a Inter. Cifras tabulares vía `font-variant-numeric: tabular-nums` (ya declarado en las métricas). |

## Estado

- ✅ **2026-12-29**: migración Playfair Display + Inter → Newsreader +
  Source Sans 3, pasando de 9 archivos estáticos (≈224 KB) a **3 variables
  (≈232 KB)** que cubren todos los pesos (200–800 / 200–900). La itálica de
  Newsreader va en archivo aparte con el eje óptico fijo en lectura: es la
  única itálica que el sitio usa y ahorra ~110 KB frente a la variable opsz
  completa. Source Sans no necesita itálica: todas las itálicas del sitio
  son serif (citas y énfasis).

## Archivos

| Archivo | Peso | Ejes | Uso |
|---|---|---|---|
| `newsreader-variable-opsz.woff2` | 136 KB | wght 200–800, opsz 6–72 | títulos y citas |
| `newsreader-variable-italic.woff2` | 66 KB | wght 200–800 | itálicas serif |
| `source-sans-3-variable.woff2` | 29 KB | wght 200–900 | interfaz y cuerpo |

## Si necesitas actualizar o añadir pesos

Cualquier peso dentro de los rangos declarados ya funciona (las fuentes son
variables: `font-weight: 550` es válido). Para cambiar de familia:

1. `npm pack @fontsource-variable/<familia>` y descomprime el `.tgz`.
2. Copia el `.woff2` de `files/<familia>-latin-wght-normal.woff2`
   a esta carpeta con nombre legible.
3. Ajusta el `@font-face` de `css/fonts.css` (rango de `font-weight`
   incluido) y los `preload` del `<head>` en `index.html`.

> Si prefieres solo el alfabeto del sitio (es-latino + signos), usa el subset
> `latin` de fontsource; es el que está en el repo.
