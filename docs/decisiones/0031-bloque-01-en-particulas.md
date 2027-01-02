# 0031 — El bloque 01 de Validación: el fondo forma el tono contra TPM

- Fecha: 2027-01-02
- Estado: aceptada (aplica a producción el fondo de partículas del bloque 01)

## Contexto

El bloque 01 («El tono contra la TPM acordada») era un gráfico SVG
convencional: 132 marcadores por reunión (triángulos o rectángulos según
el acuerdo) sobre los ejes índice × magnitud firmada, con anillos de giro
del shift y las anotaciones de 2009 y 2015. La lectura era correcta, pero
el gráfico aparecía ya formado: nada contaba cómo se llega a él.

La referencia es *Hamilton* (Pudding, 2017), diseccionado esta vez desde
su código fuente (`sxywu/hamilton`): su núcleo no es «puntos sobre ejes»,
sino **un mismo universo persistente de nodos** que una única simulación
de fuerzas asienta en cada capítulo —conservando posición y velocidad
entre mudanzas— y que al terminar el movimiento muta de círculo a
píldora, con el largo proporcional al volumen de la unidad. La unidad en
Hamilton es el conjunto de líneas (su largo manda el tamaño); el picking
usa un canvas oculto de colores únicos y solo existe cuando el
movimiento termina; entre capítulos, un fondo de círculos con carga
repulsiva espera sin formar. El autor pidió el efecto completo en este
bloque: que las partículas del fondo —admitiendo que temporalmente
aparezcan más— empiecen a formar **el gráfico tono×TPM**, no un scatter
nuevo sobre los ejes de siempre.

## Decisión

El bloque 01 llega al mismo destino de siempre —mismos ejes, triángulos,
anillos y anotaciones— pero alcanzado por mudanza desde el fondo:

1. **Universo persistente, sin payload nuevo ni muestreo:** los nodos son
   los **781 conjuntos actor×reunión** que el motor deriva en el runtime
   desde el payload de dispersión ya servido para el bloque 04 (ADR
   0030). Cada set hereda de Hamilton su volumen (n de intervenciones →
   radio y largo de píldora), su color por etiqueta dominante (dorado
   hawkish, azul dovish, gris neutral) y el anillo dorado si es la voz
   institucional. El universo completo cabe en un canvas, así que no hay
   muestra que declarar: nada se omite.
2. **Física única y persistente:** una sola `forceSimulation` (fuerzas X/Y
   hacia el foco de cada formación + collide; carga repulsiva solo en la
   nube) cuyos nodos se reutilizan entre formaciones. Al asentarse
   (evento `end`), los círculos mutan a píldora en 300 ms —del centro al
   borde, del radio completo al de píldora, crecimiento al largo— con la
   opacidad fantasma dentro de la misma interpolación; en el estado final
   solo queda en fantasma la reunión sin magnitud registrada. La nube
   inicial suma unos 360 brillos temporales que se apagan al formarse:
   las partículas extra autorizadas viven y mueren ahí. La nube nunca
   muta a píldora: es el fondo de círculos de Hamilton entre capítulos.
3. **Formaciones (capítulos):** el fondo (nube sin ejes con brillos) →
   en el tiempo (fecha × índice, con la línea del tono medio sobre los
   sets) → por decisión (columnas bajar/mantener/subir a su altura de
   tono) → **tono × magnitud firmada**, el gráfico de siempre, donde
   triángulos, anillos de |shift| ≥ 0,08 y las anotaciones 2009/2015 se
   dibujan sobre las píldoras en la fase de glifo. En esta última las
   píldoras se acortan (×0,62; más en pantallas angostas) para que los
   ~6 sets de cada reunión no se fundan en una mancha y los triángulos
   queden legibles.
4. **Recorrido y control:** al entrar el gráfico en pantalla
   (`IntersectionObserver`, umbral 0,35) el fondo se forma solo una vez
   hasta el estado final, con pausas entre mudanzas; cuatro botones con
   `aria-pressed` y uno de reproducción permiten revisitar cada
   formación. Durante una mudanza el cursor no identifica (el canvas está
   «ocupado», como `updating` en Hamilton).
5. **Lectura:** un canvas oculto de colores únicos, pintado solo al
   terminar el movimiento, resuelve el cursor al set: actor, cargo,
   fecha, etiqueta dominante con su score medio y su n, y el acuerdo de
   su reunión; su tarjeta salta al explorador con esa reunión elegida,
   donde viven las citas literales (el payload no trae textos).
6. **Recursos y degradación:** el motor `js/sections/tpm-particulas.js`
   → `.min.js` (5,2 KiB gzip medido, techo 5,6 fijado al medirlo) viaja
   diferido al acercarse a Resultados, reutilizando el payload de
   dispersión (ADR 0030) y el d3 ya cargado; la portada no paga nada y
   ningún techo preexistente subió (el diccionario EN se mantuvo bajo su
   techo recortando frases). A diferencia del bloque 04, este motor **sí
   necesita d3** —es la física—: sin d3 o sin motor vuelve el SVG de
   marcadores anterior (`drawTpmChart`, intacto) y sin payload, el aviso
   textual de siempre. El canvas va `aria-hidden`; el contenedor lleva
   `role="img"` con etiqueta textual que anuncia los botones, y la nota
   al pie explica el gráfico completo. `prefers-reduced-motion` muestra
   el estado final estático, sin recorrido ni física. Los redibujos por
   idioma y resize conservan la formación vigente, estáticos.

## Consecuencias

- Medido en navegador (producción, 1440×900): las cuatro formaciones con
  su rótulo en español e inglés; hover sobre un conjunto real (Rodrigo
  Vergara Montes, 14/05/2015, Neutral −0,020, 22 intervenciones,
  «Mantener 0 pb · TPM 3,00%») y el botón de la tarjeta deja elegida
  `RPM-2015-05-14` en el explorador. En móvil (390px) sin overflow
  horizontal; con `prefers-reduced-motion`, estado final directo sin
  recorrido. Sin errores de consola en ningún escenario.
- Los tests de navegador de Fase 3 e i18n afirman el contrato vigente:
  canvas + cinco botones, el chip operable por teclado (Enter activa
  «Tono × TPM») y cursor → tarjeta → explorador. El caso sin D3 conserva
  el suyo: el bloque 01 avisa y el 04 dibuja igual, porque el motor de
  este último es canvas vanilla y el de este bloque es la física d3.
- Salud del código: `dibujar`, el orquestador de la escena del motor TPM
  (159 líneas con cableado de DOM, eventos y arranque), queda como
  segunda excepción declarada en `code-health-baseline.json`; el
  trinquete del techo impide que crezca sin revisión.
- Reversible en un solo commit: el SVG anterior no se eliminó y el
  payload de dispersión se comparte con el bloque 04 sin tocarlo.
