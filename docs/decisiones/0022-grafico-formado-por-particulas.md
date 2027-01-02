# 0022 — El gráfico se forma con sus partículas: cada punto es una intervención

## Contexto

La Sala promete «cada partícula de luz es una intervención» sobre el fondo
3D. En el Acto V esa promesa no se cobraba: el gráfico «Orientación por
año» aparecía ya formado y la chispa dibujaba la curva, pero las 9.724
intervenciones analizables no comparecían nunca.

La idea: que el propio gráfico nazca de sus partículas, una sola vez.
Repetido en cada gráfico diluiría el gesto (la misma disciplina que retiró
la balanza repetida): el momento es la apertura de Resultados, donde la
curva se presenta por primera vez.

## Decisión

Dentro del pin existente de `#stageTimeline` (sin triggers nuevos: el
`progress` del ScrollTrigger actual reparte los tiempos), un canvas sobre
el área del gráfico ejecuta cuatro tiempos:

| `p` | Qué se ve | Caption |
|---|---|---|
| 0–0,18 | Las partículas flotan dispersas, con deriva lenta («luz de la sala») | 01 · El universo |
| 0,14–0,36 | Se tiñen por su clase: dorado hawkish, azul dovish, gris neutral | 02 · La señal |
| 0,34–0,58 | Las neutrales se atenúan; hawkish y dovish migran a columnas por año: dorado sobre el cero, azul bajo el cero, alto proporcional al conteo | 03 · El resto |
| 0,56–0,80 | La curva se dibuja con la chispa sobre las columnas; 0,74–0,88 las partículas se desvanecen y queda el gráfico limpio; 0,88–1 lectura e interacción | 04 · La curva |

Reglas de honestidad (no negociables):

- Las proporciones son las reales del corpus: 8.865 neutrales (91,2 %),
  499 hawkish (5,1 %), 360 dovish (3,7 %) sobre 9.724 analizables.
- Las neutrales **siguen en el denominador**: lo dicen los captions 03/04
  y la nota del gráfico. Las columnas son conteos H/D por año; la curva,
  el balance sobre el total — son dos lecturas declaradas, no mezcladas.
- En escritorio cada punto es **una** intervención. Bajo 800 px de ancho
  del área se agrupa ×2 y bajo 520 px ×4 (redondeo estocástico con semilla
  fija por año×clase, determinista); el caption 01 lo declara.
- Todo es reversible: subir deshace la secuencia, porque cada fase es
  función pura del `progress` (la deriva senoidal es el único término
  temporal, y decae al asentarse).

Arquitectura:

- `js/sections/timeline-formation.js`: módulo puro y testeable (semilla,
  partículas, ventanas de fase, interpolaciones). Se publica como payload
  diferido `js/timeline-formation.min.js` (patrón del impostor, ADR 0020):
  se pide al acercarse a Resultados junto con d3 y el bundle principal no
  crece. Presupuesto nuevo en `budgets.json`, medido como los demás.
- `timeline.js` monta el canvas (coordenadas del viewBox escaladas al
  tamaño real, DPR con techo 2), remapea la chispa a la ventana
  0,56–0,80 y gobierna el caption. El dibujo agrupa por clase en una sola
  pasada; el rAF de deriva solo corre con la sección visible y partículas
  aún presentes.
- Accesibilidad: con `prefers-reduced-motion`, sin canvas o si el payload
  falla, el gráfico se muestra completo y estático (comportamiento
  anterior) y el caption se oculta. El caption no es `aria-live`: la nota
  metodológica y el detalle anual ya narran esa historia para lector de
  pantalla; el canvas es `aria-hidden`.

## Límites y consecuencias

- La chispa comprime su recorrido (antes 0–1, ahora 0,56–0,80) a cambio
  de un tramo final de lectura; el pin no se alarga.
- La deriva es tiempo real, no scroll: dos lectores en el mismo `p` ven
  fases distintas de la oscilación. Es atmósfera, no dato.
- Confirmación en GPU real pendiente, como el resto de la casa; el riesgo
  es bajo (≤9.724 puntos agrupados en 3 pasadas, solo cerca de Resultados).
- Revertir: quitar el canvas y el caption y devolver `render(p)` a la
  identidad. El gráfico anterior no dependía de nada de esto.

## Medición y QA

- Payload diferido medido: 1,5 KiB gzip (techo 1,9→1,7 al pasar el motor a
  IIFE: como ES module rompía el `<script>` clásico, cazado por
  `test:browser`). El pegamento en `timeline.js` llevó el bundle a
  216,7 KiB gzip: techo JS app 216→218, misma discusión que en los
  ADR 0017/0020.
- QA de navegador por fases (1350×940, 390×844, reduced-motion): captions
  01–04 en orden, tinte/dim/asentamiento/curva en sus ventanas, cero errores
  de página; con `prefers-reduced-motion` el gráfico va completo y sin
  caption ni canvas. Capturas en `preview/formacion-*.png` (no se versionan).
- Tests nuevos del módulo puro: `tests/timeline-formation.test.mjs` (8).
