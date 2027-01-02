# 0024 — Sin captions de fase, autoplay al centro y pasos a pantalla completa

- Fecha: 2027-01-02
- Estado: aceptada (enmienda a 0022 y 0023)

## Contexto

Revisión del autor sobre el PR de ADR 0022/0023, con tres observaciones:

1. El texto de fases 01–04 sobre el gráfico sobra: la secuencia ya se
   entiende por el movimiento y la pantalla de la línea de tiempo quedó con
   demasiado texto (la queja original de ADR 0023).
2. El autoplay debe partir cuando el gráfico está en el medio de la
   pantalla, no recién al fijarse arriba con el pin.
3. Las secciones no se sienten aisladas: al leer el paso 03 del Acto IV
   («The model — Two text decisions; one signal per intervention») se ve
   cortado el texto del paso 02 arriba y el borde del paso 04 abajo, y el
   contenido del 03 queda agrupado en un rincón de su bloque en vez de
   distribuirse en pantalla. Los beats con pin o dwell sticky ya se leen
   solos; el flujo continuo de los pasos del método, no.

## Decisión

- **Captions eliminados.** Fuera el slot HTML, `updateFormationCaption`,
  los textos de fase, sus reglas CSS y sus entradas del diccionario EN. La
  secuencia es solo visual. El denominador (neutrales incluidas) sigue
  declarado en la nota del gráfico, que es el caveat contractual. El
  muestreo por agregación en pantallas angostas deja de declararse en
  pantalla: no altera ningún valor del gráfico (es una decisión de
  dibujo del canvas) y el factor queda documentado en ADR 0022 y en el
  módulo. Como la capa ya no cambia el alto del panel al montarse, el
  refresh de ScrollTrigger post-settle también se elimina.
- **Autoplay al centrarse.** Un ScrollTrigger dedicado con
  `start: 'top center'` dispara `startFormationAutoplay` (`onEnter` /
  `onEnterBack`) cuando el panel llega al centro de la pantalla. El pin
  conserva solo el scrub. El flag de una sola vez por carga no cambia:
  las partículas ya vienen tiñéndose cuando el panel termina de fijarse.
- **Pasos a pantalla completa.** Cada paso del Acto IV es un panel
  `position: sticky; top: 0; min-height: 100svh` que se fija arriba y es
  cubierto por el siguiente al seguir scrolleando (apilado en orden de
  documento), con fondo opaco en degradé del tono de superficie — sin
  fondo se transparentaría el paso de debajo. El contenido se centra
  verticalmente en el panel: un paso solo en pantalla, bien distribuido,
  sin asomar vecinos en los márgenes. En pantallas angostas (≤900px) o
  bajas (≤620px de alto) el contenido de un paso supera el alto útil y
  el panel lo recortaría: ahí los pasos vuelven al flujo, mismo criterio
  de corte que los dwells de ADR 0023.

## Consecuencias

- La pantalla de la línea de tiempo pierde cuatro líneas de texto; el
  presupuesto de HTML baja (el slot salió) y el JS también (sin textos
  de fase en el bundle de la sección).
- El Acto IV gana recorrido (~1 pantalla por paso): se lee de a un paso
  por vez, como los beats con pin, y el canvas fijo deja de verse tras
  los paneles del método (los gutters laterales lo conservan).
- Riesgo aceptado: nada en pantalla declara ya la agregación en móvil.
  Si una revisión posterior lo pide, el lugar natural es la nota del
  gráfico, no un caption dedicado.
