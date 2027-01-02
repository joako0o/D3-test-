# 0030 — El bloque 04 de Validación: una nube que muta entre formaciones

- Fecha: 2027-01-02
- Estado: aceptada (aplica a producción el prototipo de partículas del bloque 04)

## Contexto

El bloque 04 («El Consejo es una voz entre varias») mostraba la dispersión
solo agregada por reunión: la banda mín.–máx. del score medio por consejero
y la línea de la voz institucional sobre 132 reuniones. Las intervenciones
individuales —la unidad real del corpus— no comparecían.

La referencia es *Hamilton* (Pudding, 2017), diseccionado en `preview/`:
su núcleo no es «puntos en un scatter», sino **un mismo universo de
partículas que se reposiciona entre formaciones** —el logo, las canciones
en bloque, los capítulos de Angelica y Eliza con lo no seleccionado en
fantasma al 0,15—, guiado como una historia y liberado al final. Una
primera aplicación tomó solo la mitad de esa mecánica (punto por unidad +
hover, sobre los ejes de siempre) y el autor la descartó por no tener nada
que ver con la referencia: se leía como el gráfico anterior con puntos
encima. Esta decisión es la revisión.

## Decisión

El bloque 04 es una nube de intervenciones que muta entre cinco
formaciones, con el gráfico agregado de siempre como estado final y como
respaldo si el motor no llega:

1. **Universo y muestra:** payload compacto `js/data/dispersion.js`
   (generado por `scripts/build-fase3-data.py`): fechas e ids por reunión,
   actores `[nombre, cargo]` y filas `[reunión, actor, tipo, etiqueta,
   score×1000]` de las 5.540 intervenciones de consejeros y voz
   institucional. El motor dibuja una **muestra determinista de 1 de cada
   3** en orden de palabra (1.847 de 5.540; Hamilton trabaja con ~2.000
   unidades): a ese tamaño las formaciones se leen como formas y no como
   mancha, y la nota al pie lo declara con los conteos. En pantallas
   angostas se suma la agregación de la formación (×2 ≥520px, ×4 bajo:
   el divisor efectivo llega a 12, declarado igual).
2. **Formaciones (capítulos):** la nube sin orden → por fecha × score →
   por consejero (columnas por voz, ordenadas por score medio descendente,
   la institucional en anillo dorado al final) → por etiqueta (tres
   estratos sobre el tiempo: hawkish arriba, neutral al medio, dovish
   abajo; las neutrales en fantasma a 0,15 para leer las minorías
   direccionales) → la banda de siempre (mín.–máx. por consejero y línea
   institucional resaltadas sobre la nube). La banda solo se dibuja en los
   estados de fecha, donde significa.
3. **Recorrido:** al entrar el gráfico en pantalla se reproduce solo una
   vez, con pausas entre mudanzas (como la formación del Acto V, ADR
   0022); cinco botones con `aria-pressed` y uno de reproducción permiten
   revisitar cada formación en libertad —guiado primero, exploración
   después, como en Hamilton—, cada una con su rótulo textual. Durante una
   mudanza el cursor no identifica (mientras `updating`, en la referencia
   tampoco).
4. **Lectura:** al pasar el cursor (o tocar, con fijación en
   `pointerdown`) se identifica la intervención más cercana a ≤12px —
   actor, cargo, fecha, etiqueta y score no calibrado— y un botón salta al
   explorador con esa reunión elegida, donde viven las citas literales (el
   payload no trae textos a propósito).
5. **Recursos diferidos:** el payload (15,7 KiB gzip medido, techo 17) y
   el motor `js/sections/dispersion-particulas.js` → `.min.js` (4,3 KiB
   gzip medido, techo 4,7 fijado al medir esta versión) viajan solo al
   acercarse a Resultados; la portada no paga ninguno. El pegamento en
   `validation.js` quedó dentro del techo JS app vigente (218; medido
   217,1): ningún techo preexistente subió.
6. **Accesibilidad y degradación:** el canvas va `aria-hidden`; el
   contenedor lleva `role="img"` con etiqueta textual que anuncia los
   botones, y la nota al pie explica el gráfico completo con la muestra.
   `prefers-reduced-motion` muestra la formación final estática, sin
   recorrido. El motor es canvas vanilla (sin D3): sin D3 el bloque igual
   dibuja. Si payload o motor no llegan, vuelve el SVG agregado anterior
   (`drawDispersionChart`, intacto); si tampoco hay D3, el aviso textual
   de siempre. Los redibujos por idioma y resize conservan la formación
   vigente, estáticos.

## Consecuencias

- Medido en navegador (producción, 1350×940): seis botones (cinco
  formaciones + reproducir), rótulos por formación en español e inglés,
  nota «Muestra determinista: 1 de cada 3 intervenciones (1.847 de
  5.540)…»; hover sobre una intervención real (José De Gregorio Rebeco,
  16/03/2006, Hawkish +0,644) y el botón de la tarjeta deja elegida
  `RPM-2006-03-16` en el explorador. En móvil (390px): «1 de cada 12
  (462 de 5.540)». Movimiento reducido: estado final sin recorrido. Sin
  overflow horizontal ni errores de consola en ningún escenario.
- El test de navegador de Fase 3 afirma el contrato vigente: canvas +
  botones + nota con la muestra; y el caso sin D3, que las partículas
  dibujan igual.
- Salud del código: `dibujar`, el orquestador de la escena del motor
  (152 líneas con cableado de DOM, eventos y arranque), queda como
  excepción declarada en `code-health-baseline.json`; el trinquete del
  techo impide que crezca sin revisión.
- Reversible en un solo commit: el SVG anterior no se eliminó.
