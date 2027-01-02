# 0025 — La pausa de lectura cubre la Validación; el resto ya se quedaba

- Fecha: 2027-01-02
- Estado: aceptada (enmienda a 0024 en alcance)

## Contexto

A petición del autor, el «quedarse en pantalla para dar tiempo de lectura»
debe aplicar a todas las secciones, no solo al gráfico de la línea de
tiempo. Una auditoría sección por sección muestra que casi todo ya se
quedaba solo en pantalla:

- Hero: alto de viewport completo, título abajo.
- Objetivo (200vh), La Sala (escena sticky), demo del método (sticky
  100svh) y pasos del Acto IV (paneles de ADR 0024): beats de pantalla.
- Portada de Resultados (dwell), línea de tiempo (pin), cabecera de
  Validación (dwell) e intro de Voces (wrapper sticky): beats de pantalla.
- Cierre: `min-height: 100vh` centrado.
- Bridge: transición de scroll sin contenido que leer (solo florecen los
  heraldos sobre el canvas); se mantiene como respiro entre actos.
- Explorador de Voces: vive dentro del wrapper sticky con scroll interno
  propio; es interactivo y ya se lee solo en pantalla.

El único flujo puro eran los seis bloques gráficos de la Validación, con
los vecinos asomando cortados en los márgenes al pasar.

## Decisión

Los seis `.validation-block` pasan al patrón de ADR 0024: panel
`position: sticky; top: 0; min-height: 100svh`, fondo opaco en degradé del
tono de superficie, contenido centrado verticalmente. Cada gráfico se
queda solo en pantalla para leerse y el siguiente lo cubre.

Medición de alturas construidas (los bloques se construyen al acercarse,
así que se midieron tras el build): en escritorio el mayor bloque mide
581px a 940px de alto y 661px a 768px — cabe con margen. En móvil
(390×844) el bloque de citas mide 1049px: supera el alto útil y un panel
sticky lo recortaría bajo el bloque siguiente. Por eso el patrón aplica
con fallback a flujo en pantallas ≤900px de ancho o ≤700px de alto
(mismo criterio de corte que los pasos en ADR 0024), donde los bloques
recuperan su margen y fondo translúcido originales.

Descartada la versión «suave» sin sticky (alto de pantalla en flujo): el
contenido deriva al scrollear y no cumple el «quedarse» pedido, aunque
tampoco recorta. Y descartado el sticky universal sin fallback por el
recorte medido en móvil.

## Consecuencias

- La sección de Validación suma ~3vh de recorrido (1vh por bloque) y cada
  gráfico se lee solo, centrado, sin vecinos cortados en los márgenes.
- En móvil la Validación fluye como antes: legibilidad sobre aislamiento,
  deliberado y documentado acá.
- Con esto, ninguna sección con contenido se desplaza ya en flujo continuo
  permanente: o se queda en pantalla, o está dentro de un wrapper que se
  queda (Voces), o es transición sin contenido (Bridge).
