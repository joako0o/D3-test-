# 0023 — La formación se reproduce sola y los beats se sostienen (enmienda a 0022)

## Contexto

Pedir mirando la pantalla real, tres cosas:

1. La secuencia de partículas del gráfico (ADR 0022) solo avanzaba si se
   scrolleaba: llegar a la pantalla debía bastar para verla dispersa y
   ordenarse sola.
2. Esa pantalla acumulaba demasiado texto a la vez: la nota metodológica
   completa más el caption de cada tiempo.
3. El ritmo era inconsistente: «La reunión», La Sala y la demo del Método se
   componen y se sostienen un rato antes de seguir; la portada de
   Resultados, la cabecera de Validación y la intro de Voces se cruzaban en
   flujo continuo, sin pausa.

## Decisión

- **Autoplay único**: al fijarse el panel del gráfico, la formación se
  reproduce sola en ~8 s (`onEnter`/`onEnterBack` del pin existente, sin
  triggers nuevos). El progreso efectivo es `max(autoplay, scrub)`: si el
  lector scrollea más rápido, la secuencia cede sin saltar atrás. Se
  reproduce una vez por carga; con `prefers-reduced-motion` no arranca y el
  gráfico va completo, como en el ADR 0022.
- **Menos texto en la pantalla del gráfico**: la nota se recorta a la
  fórmula, el total clasificable y el límite de calibración (el detalle de
  filas brutas/no decidibles ya vive en la portada de Resultados y en el
  Acto IV); los captions 02–04 pierden una cláusula cada uno. La nota de la
  portada pierde solo su cláusula de entrenamiento/gold: los caveats de
  irrelevantes y de salidas crudas se quedan (los guardan los tests de
  contrato de datos).
- **Estándar de ritmo**: todo beat principal se compone completo y se
  sostiene ~1 pantalla de scroll antes de ceder, con sticky — el patrón que
  ya tenían el objetivo (200vh), La Sala (385vh) y la demo (sticky). Se
  suma a: portada de Resultados (230vh), cabecera de Validación (190vh) e
  intro de Voces (170vh), con apagado automático bajo 700px de alto de
  viewport para no recortar contenido en pantallas bajas. El cierre ya era
  una pantalla completa compuesta. El hero y el puente quedan declarados
  como tránsito (atracción y cruce de la chispa), sin pausa.

## Consecuencias

- La reversibilidad del ADR 0022 queda parcial: el scrub retrocede libre
  hasta donde el autoplay ya llegó; pasada la reproducción, el gráfico
  permanece completo aunque se suba (volver a entrar no lo repite).
- El documento crece ~4,5 pantallas de scroll en pausas; las paradas de
  cámara se derivan del DOM, así que se recolocan solas en el refresh.
- El texto recortado no desaparece del relato: sigue en el Acto IV y en la
  nota de la portada, donde tiene sitio propio.
