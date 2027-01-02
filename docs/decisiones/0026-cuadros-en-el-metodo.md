# 0026 — Cuadros enmarcados acompañan los cuatro pasos del método

- Fecha: 2027-01-02
- Estado: aceptada; autorización de reproducción del BCCh pendiente (ver Consecuencias)

## Contexto

A petición del autor, los cuatro pasos del Acto IV (universo, criterio y
entrenamiento, modelo y evaluación ciega) se acompañan de pinturas
enmarcadas de la colección del Banco Central de Chile, con calidad
cinematográfica pero sin quitarle el primer plano al texto: una sola
aparición suave por cuadro, sin animación continua. Un prototipo local
validó el gesto —marco de ébano con filete dorado, paspartú oscuro, luz
cenital, placa de latón y acercamiento de la pintura durante la permanencia
del panel— antes de tocar producción.

La selección se hizo sobre el Catálogo Digital de la colección (314 obras),
privilegiando paisaje sereno, formato apaisado y un arco de luz que va del
amanecer a la luna:

1. Pedro Lira, _Paisaje de cordillera_ (58,2 × 100,5 cm): cordillera nevada
   en amanecer rosado sobre alameda invernal → universo completo.
2. Thomas Somerscales, _Bahía de Valparaíso_ (68 × 110 cm): mar tranquilo
   con la flota en formación → criterio aprendido por repetición.
3. Thomas Somerscales, _Valle del Aconcagua_ (77 × 121 cm): el valle
   cruzado por el río → el modelo como estructura del territorio.
4. Alberto Valenzuela Llanos, _Salida de Luna en la quebrada_ (1915;
   171 × 241 cm): quebrada invernal y resplandor lunar → evaluación a
   media luz, sin etiquetas.

Los tres autores fallecieron hace más de setenta años (1912, 1927 y 1925):
la obra pictórica está en dominio público. La colección, en cambio, es del
Banco Central, que también es titular de sus fotografías.

## Decisión

Cada `.pipe-step` incorpora un `<figure class="pipe-cuadro">` en la columna
que ocupaba solo el número fantasma, sin tocar textos, cifras ni enlaces:
el texto conserva su columna y su orden de lectura; en los pasos pares el
cuadro pasa a la derecha (zigzag). La placa bajo cada marco declara autor,
título y «Banco Central de Chile».

El acercamiento es CSS puro y ligado al scroll: la pintura se desvanece
una vez y escala de 1 a 1,12 con origen en la esquina superior derecha
durante la entrada del panel (`animation-timeline: view()`), quedando así
mientras el paso permanece fijo. El marco no se mueve: el `overflow` del
figure recorta la pintura. Con `prefers-reduced-motion` no hay zoom ni
desvanecido; sin soporte de `view()` la imagen queda estática. En pantallas
≤900px el panel ya vuelve al flujo (ADR 0024) y el cuadro se reduce a
320px sobre el texto.

Los archivos viajan perezosos (`loading="lazy"`, solo al acercarse al Acto
IV) como WebP en `assets/cuadros/c1…c4.webp`: 228 KiB en total y cada uno
bajo 150 KiB, con partida propia en `budgets.json` (techo 250 KiB raw). El
techo del HTML no subió: las cuatro figuras se absorbieron recortando
comentarios redundantes y atributos del propio `index.html` (18 KiB gzip,
dentro del techo).

## Consecuencias

- El Acto IV gana una presencia de sala sin costo JS: nada corre por frame
  y el trío heraldo actual no se toca.
- **La autorización de reproducción del BCCh está pendiente.** Los WebP del
  repositorio provienen de reproducciones públicas del catálogo y sirven
  para prototipar en esta rama; deben reemplazarse por los archivos que el
  Banco autorice en alta (con la versión e inventario exactos de Bahía de
  Valparaíso y del Valle del Aconcagua, del que hay dos telas) antes de
  fusionar o publicar. La solicitud se redactó para enviar a
  `contacto@bcentral.cl`; el repositorio digital del Banco publica sus
  obras bajo licencias CC no comerciales con crédito, y sus términos piden
  informar adaptaciones por correo.
- El recorrido cuadro a cuadro del trío heraldo (partícula guía + dos
  compañeras) queda para un ADR siguiente: el heraldo 3D actual viaja en el
  canvas WebGL y los paneles del Acto IV son opacos (ADR 0024), así que
  sobre los cuadros solo puede verse un overlay 2D propio, no la geometría
  de la escena.
