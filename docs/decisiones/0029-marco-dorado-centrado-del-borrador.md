# 0029 — Marco dorado centrado: se recupera el marco del borrador

- Fecha: 2027-01-02
- Estado: aceptada (enmienda a 0026 en el marco y el acercamiento)

## Contexto

A petición del autor: centrar bien las imágenes en el marco y revisar
el marco mismo, recordando que el borrador que entregó («Cuadros en el
método») tenía uno. El borrador componía la obra en tres capas: una
pared oscura con luz cenital, un marco dorado de banda uniforme
(`linear-gradient(135deg, #f6dc8e, #7d5f20 35%, #e4bb55 60%, #6b5019)`)
con filete oscuro junto a la pintura, y la placa dorada con texto
oscuro sobre la pared, bajo el marco.

El marco de producción (ADR 0026) era ébano oscuro con la placa dentro
de la banda inferior, y el acercamiento anclaba la pintura a la
esquina superior derecha (`transform-origin: 88% 10%`, escala 1 → 1,12):
al terminar, la obra quedaba corrida contra el borde superior
izquierdo, recortando más por la izquierda y abajo (en la captura del
autor, el cactus del *Valle del Aconcagua* quedaba cortado por el
filete). La imagen no ocupaba el centro de su marco.

## Decisión

Se recupera la estructura del borrador, adaptada al CSS existente:

1. **Pared:** `.pipe-cuadro` pasa a ser el panel de pared del borrador
   (degradé navy apenas más claro que el fondo del paso, luz cenital
   radial arriba, borde sutil, radio 4px), con aire superior y lateral
   alrededor del marco.
2. **Marco dorado:** nuevo `<span class="marco">` envolviendo cada
   `<img>` (cuatro en total, único cambio de HTML), con el degradé
   dorado del borrador, banda uniforme de 9–12px y sombra proyectada;
   recorta el acercamiento (`overflow: hidden`) para que la pintura
   nunca desborde el marco. La pintura lleva el filete oscuro del
   borrador: `border: 3px solid #241a08`.
3. **Centrado:** el acercamiento pasa a estar centrado en ambos ejes
   (`transform-origin: 50% 50%`) y cambia de sentido: la pintura crece
   de 0,89 a 1 hasta llenar exactamente el marco (el mismo +12 %
   relativo de zoom, sin salirse). En reposo la obra completa se ve,
   centrada, sin recorte asimétrico. Se mantiene el aspecto natural
   de cada archivo (sin `object-fit`): ninguna obra se recorta para
   emparejar alturas.
4. **Placa:** vuelve al dorado del borrador con texto oscuro
   (`#e9cd7d → #b99540`, `#231a06`), ahora sobre la pared bajo el
   marco, no dentro de la banda del marco. Créditos por licencia sin
   cambio (ADR 0027).

Del ADR 0026 se mantiene todo lo demás: columna y zigzag, texto
primero, entrada lateral (ADR 0028), medidas y archivos.

## Consecuencias

- Medido en navegador (1350×940, reposo): la pintura queda a 12px de
  los cuatro bordes interiores del marco dorado en los cuatro pasos;
  en móvil (390px), a 9px. Placa a 16px bajo el marco, sobre la pared.
  Sin overflow horizontal ni errores de consola.
- La figura crece ~50px de alto por el aire de pared y la placa fuera
  del marco (396 / 410 / 383 / 470px a 1350×940); sigue bajo el alto
  del cuerpo de texto en los portátiles medidos, sin afectar los
  cortes de ADR 0028.
- Sin `view()` o con `prefers-reduced-motion`, la pintura se muestra a
  escala 1 centrada en su marco: el estado estático es el correcto.
- Costo: HTML 17,9/18 KiB gzip y CSS 20,8/21 KiB gzip, dentro de
  presupuesto (`npm run verify`).
