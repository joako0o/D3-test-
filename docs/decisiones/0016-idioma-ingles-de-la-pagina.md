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

## Actualización: el cambio es en caliente, sin recargar

La primera versión cambiaba de idioma recargando, y el lector pagaba de nuevo
el calentamiento completo de la escena WebGL — segundos de cortina por un
cambio de rótulos. Antes de asumir ese costo como permanente, se midió dónde
estaba el riesgo que lo justificaba: el único SplitText de la pieza es el del
cierre (el hero no parte palabras) y los pins no impiden re-renderizar (la
timeline ya se reconstruía en cada resize). Con ese mapa, el intercambio en
caliente resultó acotado y se adoptó:

- **La escena no se toca.** `switchLanguageHot` (main.js) revierte los splits
  del cierre, cambia el estado de idioma (bindings en vivo: `isEN`/`DEC_SEP`
  son `let` exportados) y repinta el texto; WebGL, GLB y warmup no se repiten.
- **La vuelta EN→ES usa una foto del HTML en español** (`snapshotStatic` /
  `restoreStatic` en i18n.js), tomada antes de aplicar el inglés — en el
  arranque EN o en el primer intercambio desde ES. Los splits se revierten
  antes de fotografiar o restaurar; si no, los spans de palabra de GSAP
  quedarían dentro del HTML guardado y el texto saldría duplicado.
- **Las secciones se re-renderizan por refreshers registrados**
  (`onLanguageChange`): timeline y validación reconstruyen sus gráficos por
  el mismo camino que el resize, voces repinta tarjetas, detalle y perfil
  conservando la selección, y main.js repinta las stats del corpus, la nav de
  voces de la Sala, las tarjetas de cita, los captions del demo de método y
  los contadores. Los contenedores que acumulan nodos (tarjetas ancla,
  prevalencia) ahora se limpian antes de re-renderizar; antes solo se
  montaban una vez.
- **El diccionario baja en el primer ES→EN** (~12 KiB gzip) si aún no está en
  memoria; en arranque ES sigue sin pedirse nada. Un clic durante el arranque
  queda en cola (`pageReady`) y se aplica una sola vez; el panel de cita
  abierto se cierra al cambiar.
- **Scroll:** se ancla por sección antes del cambio y se restaura tras
  `refreshLayout()`. Dentro de un tramo fijado (pin) la restauración es por
  desplazamiento absoluto dentro del pin: queda la misma escena, no el mismo
  píxel del tramo.

La recarga queda solo como respaldo del toggle cuando se usa sin callback
(fuera de la app completa). Medición: `js/app.js` **213,7 / 214 KiB gzip**
(check-size en verde). QA con Chromium (1350×900 y 390×844): ida y vuelta en
hero, validación, timeline, cierre y perfil de voz abierto; cero errores,
cero desborde horizontal y auditoría de splits (una copia sr-only por
párrafo, palabras ≡ texto) en ambos idiomas. `tests/i18n.browser.mjs` prueba
ahora el ida y vuelta sin navegación (marca viva en `window`), sin bloques
duplicados al re-renderizar y con el scroll en la misma sección.
