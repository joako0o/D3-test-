# 0013 — Fase 3 parte su payload en dos: núcleo al acercarse, citas al explorador

- **Estado:** aceptada
- **Fecha:** 2027-01-01
- **Ámbito:** `scripts/build-fase3-data.py`, `scripts/build-js.mjs`,
  `js/sections/validation.js`, `budgets.json`, `js/types/globals.d.ts`
- **Relacionada:** [0008](0008-d3-al-acercarse.md) (d3 se pide al acercarse,
  no al arrancar: el mismo criterio aplicado a los datos)

## Contexto

La primera versión de Fase 3 publicaba un solo payload diferido,
`js/data/fase3.min.js` (122,6 KiB sin minificar, 27,1 KiB gzip, techo 29),
con las citas literales de las 132 reuniones dentro de cada fila. Pero solo
el explorador por reunión (bloque 05) usa esas citas: los gráficos de la TPM
y de la dispersión, el heatmap, las citas ancla y el banner de prevalencia
funcionan con el núcleo. Quien bajaba hasta la sección pagaba igual los
~17 KiB gzip de texto de citas aunque nunca abriera el explorador.

## Decisión

- El generador escribe **dos** archivos: `js/data/fase3.js` (`window.FASE3`,
  núcleo sin `citas` por reunión) y `js/data/fase3-citas.js`
  (`window.FASE3_CITAS`, mapa `meeting_id → citas`). `build-js.mjs`
  minifica ambos (`fase3.min.js`, `fase3-citas.min.js`).
- `validation.js` pide el núcleo al acercarse a `#stageValidation` (como
  d3) y las citas **recién al acercarse al explorador** o al interactuar con
  él (clic/teclado en un marcador, selector, flechas). Un observador sobre
  `#meetingExplorer` dispara la descarga antes de que el lector llegue.
- Mientras las citas no llegan, el explorador muestra la ficha de la reunión
  con un aviso de carga («Cargando las citas literales…») en vez de citas
  vacías que parecerían un dato real.
- **Matriz de fallos** (verificada en navegador): si se bloquea el núcleo,
  queda el resumen estático del HTML; si se bloquea d3, se pintan citas
  ancla, heatmap, prevalencia y explorador, y los gráficos avisan en su caja
  («Gráfico no disponible…»); si se bloquean las citas, el explorador avisa
  y el resto de la sección no se entera. Sin JS, el resumen estático se lee
  igual. Datos y d3 ya no se bloquean entre sí (`Promise.all` → caminos
  independientes).
- Los payloads diferidos **no llevan `?v=`** (igual que `d3.min.js` y el
  resto de datos): la versión de caché solo versiona `js/app.js`, que es lo
  que referencia al cargador. GitHub Pages revalida a los minutos, y el
  payload es determinista (doble corrida del generador, md5 idéntico), así
  que un núcleo nuevo nunca encuentra un cargador viejo que lo interprete
  mal en la práctica: ambos cambian en el mismo despliegue.
- `budgets.json` pasa de una línea de 29 KiB a dos: núcleo 8 (medido 6,9) y
  citas 19 (medido 17,6). La suma de techos (27) es **menor** que la del
  payload único: partirlo bajó el techo total, no lo subió.

## Verificación

- `tests/fase3.browser.mjs` (nuevo, permanente): flujo completo con cero
  errores de página/consola, aserción de que `window.FASE3_CITAS` sigue
  `undefined` con los gráficos ya pintados, marcadores operables por teclado,
  y los tres modos de fallo de arriba más el caso sin JavaScript.
- Tests unitarios del contrato partido en `tests/fase3.test.mjs` y
  `tests/test_fase3.py`: el núcleo no lleva `citas`, el segundo payload cubre
  las 132 reuniones, y toda cita sigue siendo literal del corpus.
- `npm run size`: núcleo y citas dentro de sus techos nuevos; HTML, CSS y JS
  app siguen dentro de los suyos sin tocar ningún techo preexistente.
- QA visual en Chromium (1440 px y 390 px): sin overflow horizontal en
  móvil.

## Consecuencias

- Quien no llega a la sección no paga ningún payload; quien llega pero no
  abre el explorador se ahorra 17,6 KiB gzip de descarga y parseo.
- Coste: dos archivos generados que mantener en sincronía (el contrato está
  fijado por test en ambos lenguajes) y un instante de «cargando» en el
  explorador si el lector llega antes que la descarga.
- El explorador gana dos lecturas que el payload único no declaraba: el
  puesto de la reunión en el orden hawkish→dovish del período («la lectura
  más dovish…», «entre las 10 más hawkish (puesto X de 132)», intermedia),
  calculado en el cliente con `meetingRankLabel`.
