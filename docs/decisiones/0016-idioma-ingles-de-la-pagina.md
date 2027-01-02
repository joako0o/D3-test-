# 0016 — La página tiene toggle ES/EN; las citas quedan literales en español

- **Estado:** aceptada
- **Fecha:** 2027-01-01
- **Ámbito:** `js/core/i18n.js`, `js/data/i18n-en.js`, `index.html` (vía diccionario), secciones y `js/main.js`
- **Relacionada:** [0005](0005-presupuestos-medidos.md) (presupuestos),
  [0013](0013-fase3-dos-payloads-diferidos.md) (payloads diferidos a pedido)

## Contexto

La pieza se publica en español y una parte natural de su audiencia lee en
inglés. La pregunta no era «¿se traduce?», sino qué parte es traducible sin
mentir: el relato, la interfaz, los gráficos y los metadatos sí; las citas
de las actas, no. Los fragmentos reproducen lo que el modelo efectivamente
leyó (español) y son la evidencia del análisis; traducirlos fabricaría una
fuente que nunca existió. El texto de la demo de El método y las tarjetas de
cierre son citas: quedan en español en ambos idiomas, con sus rótulos
traducidos alrededor.

Dos límites medidos mandan en el diseño:

- `index.html` está en 17,9 de 18 KiB gzip y `js/app.js` en ~211 de 214:
  no hay aire para guardar las dos versiones de cada frase en el bundle o
  en el HTML.
- El hero se anima palabra a palabra con SplitText y las secciones fijadas
  (timeline, voces) miden alturas al construirse: cambiar el texto en
  caliente rompería animaciones y pins. El idioma solo puede cambiarse
  recargando.

## Decisión

- **Toggle ES/EN fijo arriba a la derecha**, inyectado por JS (la página no
  tiene header estático). Muestra el idioma destino; al pulsarlo guarda la
  elección en `localStorage` (`rpm-lang`), fija `?lang=` conservando el
  ancla y recarga. Resolución al cargar: `?lang=` primero, lo guardado
  después, español por defecto.
- **Diccionario inglés como payload diferido más**: `js/data/i18n-en.js`
  (minificado a `.min.js` por `build-js.mjs`, con techo propio en
  `budgets.json`). Solo se pide si el idioma resuelto es inglés; en español
  no se descarga nada. `main.js` lo espera (`awaitLangDict`) y aplica el
  HTML traducido antes de construir la escena: la cortina de carga tapa la
  portada, así que no hay destello en español.
- **La clave de traducción es la frase en español tal cual está en el
  código.** `tr('…')` devuelve la frase fuente en español (el camino
  español queda byte a byte intacto) y su versión inglesa si el diccionario
  la trae; si falta, conserva el español antes que un hueco. Los contenedores
  del HTML con hijos en línea (`<em>`, `<strong>`, `<a>`) se reemplazan
  enteros por su `innerHTML` inglés, no nodo a nodo.
- **Números y fechas siguen al idioma**: separador decimal (coma/punto),
  separador de miles (`9.725`/`9,725`) y fechas largas (`14 de junio de
  2007`/`June 14, 2007`) vía `Intl` con `es-CL`/`en-US`. Las fechas de
  crédito de una cita se reformatean desde el `date` ISO del mismo dato;
  el texto de la cita no se toca.
- **Sin diccionario no hay página bloqueada**: si el payload inglés falla,
  el arranque sigue en español y el toggle queda disponible.

## Medición

- Diccionario: 31,7 KiB crudo → **11,7 KiB gzip** (techo 13), solo en EN.
- `js/app.js` con el núcleo i18n: **212,1 / 214 KiB gzip**;
  `css/bundle.css` con el toggle: **19,8 / 21 KiB**. En español el costo de
  red del feature es cero.
- QA con Chromium (1350×900 y 390×844, `?lang=en`): cero errores de página,
  cero desborde horizontal en hero, método, resultados, los 6 bloques de
  Validación, voces/perfil y cierre. Las citas siguen en español en ambos
  modos (verificado en la demo y en el perfil de voz).
- Tests: unitarios del núcleo y del contrato clave↔frase fuente
  (`tests/i18n.test.mjs`), regresión de navegador EN→ES con recarga
  (`tests/i18n.browser.mjs`). La suite en español previa no cambia ningún
  valor esperado.

## Consecuencias

- Toda frase visible nueva nace en español en el código; su traducción se
  agrega al diccionario en el mismo commit o la página en inglés la
  mostrará en español (degradado deliberado, nunca un hueco).
- `tests/i18n.test.mjs` falla si una clave del diccionario deja de existir
  como frase fuente: reescribir una frase obliga a reflejarlo en ambos
  lados.
- Los HUD de debug (`?debug`) quedan fuera del alcance: sus valores ya son
  neutros (`hero`, `voices`, `closing`).
