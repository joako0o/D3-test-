# 0017 — hreflang ES/EN, idioma de las partes en las citas y barra Compartir/GitHub

- **Estado:** aceptada
- **Fecha:** 2027-01-02
- **Ámbito:** `index.html` (head), `sitemap.xml`, `css/32-lang-toggle.css`,
  `js/main.js` (`initShareTools`), secciones que pintan citas
- **Relacionada:** [0016](0016-idioma-ingles-de-la-pagina.md) (toggle e
  intercambio en caliente), [0005](0005-presupuestos-medidos.md) (presupuestos)

## Contexto

Desde la enmienda al ADR 0016 existe una versión en inglés (`?lang=en`,
intercambio en caliente), pero nadie la había declarado: sin `hreflang`
Google canonicaliza el inglés a la versión en español y nunca la muestra a
lectores angloparlantes, y la URL en inglés no tiene identidad propia en
índices ni tarjetas sociales. En paralelo, las citas literales de las actas
siguen en español dentro de la página en inglés **sin marcar su idioma**,
de modo que un lector de pantalla las pronuncia con voz inglesa (WCAG
3.1.2, «idioma de las partes»). Y la pieza no tenía ningún mecanismo para
compartirla: ni hoja nativa, ni copiar enlace.

## Decisión

- **Cluster hreflang** en el `<head>` y en `sitemap.xml`:
  `es` → raíz, `en` → `?lang=en`, `x-default` → raíz, más
  `og:locale:alternate` `en_US`. La canónica sigue apuntando a la raíz: la
  versión EN es la misma página con parámetro (no hay deploy duplicado), y
  el parámetro manda en la resolución de idioma sobre `localStorage`
  (ADR 0016), así que la URL alternativa es estable.
- **`lang="es"` en todo texto de cita literal**, en ambos idiomas: panel de
  cita de la Sala, tarjetas del cierre, demo de El método (HTML estático),
  detalle y evidencia de Las voces, y los `blockquote` de Validación. En
  español es redundante e inocuo; en inglés es lo que hace que la cita se
  lea como español.
- **Barra de herramientas arriba a la derecha** (`#shareTools`, mismo
  lenguaje visual que el toggle): `[GitHub] [Compartir] [ES/EN]`.
  - **Compartir:** `navigator.share` cuando existe; si no, portapapeles con
    respaldo de selección clásica. La URL compartida lleva `?lang=` del
    idioma que se está leyendo, y la confirmación de copiado es un estado
    efímero del propio botón (ícono ✓ + «Enlace copiado» 1,8 s). Sin
    terceros ni píxeles de redes.
  - **GitHub: preparado pero inerte.** La constante `GITHUB_URL` (main.js)
    nace vacía: el botón se renderiza desactivado (`aria-disabled`, cursor
    `not-allowed`, clic sin navegación, `aria-label` «…(próximamente)»).
    Activarlo cuando exista URL pública es fijar la constante y ajustar el
    rótulo; la estructura, el estilo y la traducción ya están.

## Medición

- Presupuestos: `js/app.js` pasa de 214 a **215 KiB** gzip (la barra y los
  `lang` suman ~0,8 KiB; queda en 214,5). El HTML se mantiene en **18,0/18**
  recortando comentarios del `<head>`, no subiendo el techo. CSS 19,9/21.
- `tests/i18n.browser.mjs` cubre el cluster `hreflang` en el DOM, las citas
  con `lang="es"` en modo EN (demo, cierre, Validación), la barra en ambos
  idiomas (toggle dentro del cluster, «Share», GitHub `aria-disabled`) y el
  clic de Compartir con el portapapeles sustituido (lógica del botón, no
  del sistema operativo).
- QA Chromium 1350×900 y 390×844: barra visible sin desborde (en móvil
  Compartir colapsa a ícono), intercambio de idioma con la barra ya montada
  y cero errores de página.

## Consecuencias

- `?lang=en` queda como URL canónica de la versión inglesa a efectos de
  índices: si algún día la versión EN se sirve bajo otra ruta, hay que
  mover el cluster con ella.
- El botón de GitHub visible e inerte es una promesa de interfaz: debería
  activarse o retirarse, no quedar así para siempre.
- Ninguna frase de la barra viaja sin traducir: las cuatro claves nuevas
  viven en el diccionario y el contrato de `tests/i18n.test.mjs` las vigila.
