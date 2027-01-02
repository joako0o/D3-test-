# Narrativa: qué cuenta hoy la pieza y qué debería contar

Documento de trabajo. Recoge el arco que quieres contar, lo que el DOM contaba
antes y el reordenamiento propuesto. **Ejecutado**: el orden de `index.html` ya
sigue el §4 (actos I–V, portada de Resultados incluida). Las secciones de este
documento describen el estado previo y la decisión que lo cambió.

---

## 1. El arco que quieres

1. La **moneda** atrae.
2. La **puerta**: qué es una RPM, y que de ahí sale un acta.
3. **La Sala**: el acta contiene más de lo que creemos.
4. **Metodología** a grandes rasgos, con la figura de La Sala reapareciendo
   mediante un juego de cámara.
5. **Resultados**, con foco en los actores y un gráfico de puntuación general.

## 2. Lo que el DOM cuenta hoy

Orden real de `index.html`, con el kicker que ve el lector:

| # | Sección | Kicker visible | Beat |
|---|---|---|---|
| 0 | `hero` | — | 1 ✅ |
| 1 | `stageObjective` | LA REUNIÓN | 2 ✅ |
| 2 | `stageRoom` | LA SALA | 3 ✅ |
| 3 | `stageHook` | EL MÉTODO | 4 — método, parte 1 |
| 4 | `stageAxes` | Mapa de intervenciones | 5 — resultado, sin anunciar |
| 5 | `stageWordEvolution` | **Acto 4** · El lenguaje cambia | 5 |
| 6 | `stageVoices` | **Acto 5** · Las voces | 5 ✅ actores |
| 7 | `stageActs` | **Acto 6** · Navegador de actas | 5 |
| 8 | `stageCounters` | Antes de seguir: dos escalas de lectura | 4 — método, parte 2 |
| 9 | `stagePipeline` | Metodología | 4 — método, parte 3 |
| 10 | `stageTimeline` | Índice exploratorio de orientación por año | 5 — el gráfico general |
| 11 | `stageQuotes` | Epílogo · Volver a la evidencia | cierre |
| 12 | `stageClosing` | — | cierre |

Los beats 1, 2 y 3 están perfectos y no hay que tocarlos.

## 3. Los tres defectos

**a) La metodología está partida en TRES, no en dos.**
`stageHook` (#3), `stageCounters` (#8) y `stagePipeline` (#9). Entre la
primera y la segunda hay cuatro secciones de resultados. El lector recibe "el
modelo convierte el acta en señales", ve cuatro visualizaciones, y entonces le
explican cómo funciona el modelo. La explicación llega cuando ya no la
necesita.

**b) `stageCounters` dice "ANTES DE SEGUIR" en la posición 9 de 13.**
Es una advertencia sobre el alcance de los datos (once años —2005–2015—,
132 reuniones, 9.725 intervenciones, 55 actores en el corpus; la pieza cita
fragmentos de esas actas). Llega cuando ya has seguido. Ese
mismo bloque, colocado al cerrar la metodología, es exactamente lo que hace
falta antes de enseñar el primer resultado.

**c) La numeración de actos está rota, y se ve.**
"Acto 1", "Acto 2" y "Acto 3" existen **solo como comentarios HTML**. Son
invisibles. El primer número que ve el lector es **"Acto 4"**, en la sexta
sección. Después la numeración se abandona: "Antes de seguir", "Metodología",
"Epílogo". No hay ningún acto 1, 2, 3 ni 7.

**d) Falta la portada de Resultados.** Se pasa de "EL MÉTODO" a un diagrama de
dispersión sin anunciar que empiezan los hallazgos.

## 4. Orden propuesto

```
  ACTO I    hero                  la moneda
  ACTO II   stageObjective        LA REUNIÓN — qué es una RPM, de ahí sale un acta
  ACTO III  stageRoom             LA SALA — el acta contiene más de lo que creemos

  ACTO IV   stageHook             EL MÉTODO — el acta se convierte en señales
            stagePipeline         cómo, en cuatro pasos            ← sube del #9
            stageCounters         alcance del corpus              ← sube del #8
                                  (aquí "antes de seguir" por fin significa algo)

  ACTO V    [NUEVO]               portada de RESULTADOS            ← no existe
            stageTimeline         índice general por año           ← sube del #10
            stageAxes             mapa de intervenciones
            stageWordEvolution    el lenguaje cambia
            stageVoices           las voces — los actores
            stageActs             de la señal a la fuente (cierra devolviendo evidencia)

  CIERRE    stageQuotes           volver a la evidencia
            stageClosing
```

Cuatro movimientos y una sección nueva. El resto se queda donde está.

**Por qué `stageTimeline` abre Resultados y no cierra:** es el único plano
general que tienes (una línea por año, 2005–2015). Es el "esto es lo que
encontramos" que justifica las cuatro secciones de detalle que vienen detrás.
Hoy está enterrado entre la metodología y el epílogo, donde no lo lee nadie.

**Por qué `stageActs` cierra Resultados:** es el navegador que te lleva del
dato a la frase original. Terminar los hallazgos con "y puedes verificarlo tú"
es el final natural, y encadena con el epílogo.

## 5. La figura de La Sala reapareciendo en la metodología

Es factible y sale barato. `cameraChoreographyStops` se deriva de la posición
en el DOM de cada sección por `id`, y hoy `#stageRoom` **está excluido a
propósito** (el cruce del umbral lo gobierna su propio dolly). La estatua no se
destruye al salir de La Sala: `figureSystem.group` sigue en la escena con
`visible = figureReveal > 0.01`.

O sea que el retablo sigue ahí, apagado. Volver a encenderlo desde la
metodología es subir `figureReveal` y añadir una parada de cámara que orbite
hacia `z = -4.8`, en vez de modelar nada nuevo.

**Cuidado con una cosa:** el encuadre de La Sala ahora se resuelve contra el
titular `#roomTitle` (`refreshRoomAim()`). Si la figura reaparece en la
metodología, el copy de esa sección es otro y hay que decidir contra qué se
encuadra allí.

## 6. Qué cuesta ejecutarlo

| Tarea | Coste | Riesgo |
|---|---|---|
| Mover 4 `<section>` en `index.html` | bajo | bajo |
| Reordenar el array `cameraChoreographyStops` | bajo | **medio** — el orden del array fuerza la monotonía |
| Retocar `pos`/`look` de las paradas movidas | medio | medio — hay que volver a mirarlo |
| Renumerar los kickers a actos I–V | bajo | bajo |
| Escribir la portada de Resultados | — | **necesita tu voz** |
| `npm run shots` + revisión visual | 2 min | — |

No hay riesgo de romper ScrollTrigger: cada `pin`/`scrub` cuelga de su propia
sección y viaja con ella.

## 7. Lo que necesito de ti antes de tocar nada

1. **¿Apruebas el orden de §4?** En concreto, subir `stageTimeline` a abrir
   Resultados es el movimiento con más consecuencias narrativas.
2. **La portada de Resultados**: ¿escribo yo un borrador y lo corriges, o
   prefieres darme tú el titular?
3. **Numeración**: ¿actos I–V con números romanos visibles en los cinco
   kickers, o quitamos los números y dejamos solo los nombres? Hoy hay medio
   sistema, que es peor que ninguno.
4. **El gráfico de puntuación general por acta** que mencionaste: `stageTimeline`
   agrega **por año**, no por acta. ¿Quieres que además exista el desglose por
   acta, o el anual te vale como plano general?

---

### Nota sobre los datos (afecta a lo que se puede prometer en Resultados)

`js/data/quotes.js`: capa visual de fragmentos citados (no se anuncia como
tamaño de muestra; los resultados salen del corpus completo), **2005–2015** (sin huecos),
**33 hawkish / 33 dovish / 33 neutral**, cada cita con `id`, `meeting_id` y
`source` que enlaza a la RPM original, y `score` real del modelo (con signo:
positivo = hawkish, negativo = dovish).

> Actualización 2026-12-16: la nota anterior decía «17 participantes,
> 2001–2015, 35/35/29, 0 citas con `source`, score maqueta». Ya no es cierto:
> el join con el corpus real está hecho y `quotes.js` se regenera con
> `python3 scripts/build-particle-quotes.py` desde
> `data/fase-2/candidatos-particulas.csv` y `candidatos-crisis.csv`. El badge
> «PROTOTIPO · DATOS DE PRUEBA» se retiró de la pieza.

---

## 6. Recorte de 2026-12 — primer recorte

El diagnóstico de arriba se aplicó y, tras revisar el recorrido completo, se retiraron las secciones que repetían una idea o la contaban dentro de un pin.

Orden real de `index.html` tras el primer recorte (8 `<section>`):

| # | Sección | Kicker visible | Qué hace |
|---|---|---|---|
| 0 | `hero` | — | la moneda y el título |
| 1 | `stageObjective` | Acto II · La reunión | qué es una RPM |
| 2 | `stageRoom` | Acto III · La sala | el acta contiene más de lo que creemos |
| 3 | `stagePipeline` | Acto IV · El método | intuición conceptual + universo, criterio, clasificador y evaluación |
| 4 | `stageResults` | Acto V · Resultados | portada: alcance del corpus y sus cifras |
| 5 | `stageTimeline` | Acto V · El plano general | tono anual del corpus, integrado en resultados |
| 6 | `stageVoices` | Acto V · Las voces | directorio y perfil; la cita curada de la ficha enlaza al acta oficial |
| 7 | `stageClosing` | — | una cita final atribuida y vuelta al comienzo |

Retiradas en ese recorte, con su motivo:

- `stageHook` — se fusionó con `stagePipeline`: eran dos bloques con pin que decían lo mismo. La frase de método y las dos señales viven ahora en el encabezado de `stagePipeline`.
- `stageCounters` — la rejilla de cifras se absorbió en `stageResults`, que es donde «alcance del corpus» significa algo porque lo que sigue son resultados.
- `stageAxes` — mapa de intervenciones. Dependía de un SVG de D3 fijo sobre la escena y de un puente de escalas (`axesState.scales`) que ataba la nube de partículas al gráfico. Retirarlo deja el relato de partículas autocontenido.
- `stageWordEvolution` — la huella de vocabulario duplicaba lo que ya cuenta `stageTimeline` y el perfil temático de `stageVoices`.
- `stageQuotes` — el epílogo de dos tarjetas se redujo a las mismas dos tarjetas dentro de `stageClosing` (misma hidratación por `data-quote-id`).
- Panel 04 del pipeline (trazabilidad) — `stageActs` ya demuestra ese mismo recorrido con datos reales.
- Conmutador «Corpus completo / Fragmentos citados» de `stageTimeline` — los 99 fragmentos son un recurso visual, no una segunda muestra comparable; su carácter ilustrativo se explica en `stagePipeline`.
- Explorador por reunión (`stageActs`, 2026-12-28) — índice, filtro anual y lector de citas. Tras una restauración temporal se retira del camino principal: la verificación de cada cita queda en su enlace directo al acta oficial desde la ficha de la voz.

### Acto IV · contenido metodológico

`stagePipeline` mantiene el encabezado y la cita del acto como una demostración conceptual: sus resaltados editoriales no son una inferencia en vivo ni la explicación del algoritmo. Después, cuatro bloques distinguen (1) universo, unidad y procedencia de las filas; (2) criterio H/D/N y conjunto etiquetado; (3) la arquitectura supervisada W+C+600 y su filtro de relevancia; y (4) las métricas históricas del gold v2 con sus soportes y límites. La evaluación no se presenta como validación intacta de la revisión v3. Las cifras y afirmaciones del bloque deben mantenerse sincronizadas con `joako0o/FASE_2`, en especial `docs/CODEBOOK.md`, `docs/METODOLOGIA_Y_BENCHMARK.md` y `data/resultados_evaluacion_ciega.json`.

> La sección siguiente es la actualización del arco posterior al Acto IV; el diagnóstico y las decisiones históricas anteriores se mantienen como contexto.

## 7. Arco actualizado después del Acto IV

Este documento describe el recorrido vigente y los puentes entre actos. Los actos I–IV se conservan; el Acto V y el cierre siguen la secuencia anual → voz → intervención → acta.

### Idea central

**Una señal abre el mapa; una voz y su acta devuelven la lectura a su contexto.**

La chispa que aterriza en El Método se vuelve una línea temporal. El plano agregado conduce a un perfil temático; el perfil selecciona una cita curada; la cita enlaza directamente con su acta oficial. Ningún cambio de cámara ni rótulo debe sugerir que un tema explica por sí solo la postura de un consejero.

### Recorrido

| Orden | Sección | Beat | Puente hacia la siguiente |
|---|---|---|---|
| I | `hero` | La moneda atrae. | La moneda revela la puerta. |
| II | `stageObjective` | Una RPM y el acta que registra la reunión. | Las hojas se abren y las partículas cruzan contigo. |
| III | `stageRoom` | La sala donde ocurre la deliberación. | Una chispa sale de la escena hacia la demostración metodológica. |
| IV | `stagePipeline` | Universo, criterio, clasificador y evaluación con límites. | La chispa se transforma en una serie anual, no en un ranking. |
| V-A | `stageResults` + `stageTimeline` | Alcance del corpus y orientación anual completa. | Selector anual y serie comparten el estado; la composición H/D/N conecta el plano agregado con las voces. |
| V-B | `stageVoices` | Elegir un miembro del Consejo y explorar su mezcla temática estimada. | La selección de una voz conduce a una cita curada con su atribución y fecha. |
| V-C | `stageClosing` | La evidencia compacta vive en la ficha de la voz: cita atribuida y enlace directo a la fuente oficial. | La evidencia vuelve al documento institucional. |
| Cierre | `stageClosing` | Una última cita atribuida, fuente y regreso al comienzo. | El círculo narrativo se cierra en la moneda. |

El timeline ahora añade un selector anual sincronizado con los puntos del gráfico. La ficha del año muestra conteos H/D/N, participación porcentual y barras de composición; todas las proporciones usan las filas clasificables de ese año como denominador. La selección debe conservarse con teclado, puntero y al reconstruir el gráfico tras un resize. No es una segunda muestra: orienta la lectura del mismo corpus anual y su scroll-scrub sigue siendo reversible.

Al abrirse el pin, el gráfico se forma con sus partículas (ADR 0022): las
intervenciones comparecen como puntos que se tiñen por su clase, se ordenan
en columnas por año — dorado sobre el cero, azul bajo el cero — y la curva
se dibuja sobre ellas antes de que se desvanezcan. Es el mismo gesto que La
Sala anuncia («cada partícula es una intervención») cobrado una sola vez, al
presentar la curva por primera vez; la nota del gráfico declara que las
neutrales (91,2 %) siguen en el denominador. Sin captions de fase (ADR
0024): la secuencia se cuenta solo con el movimiento, y en pantallas
estrechas cada punto puede agrupar varias intervenciones sin que el
gráfico cambie ningún valor. Al llegar el panel al centro de la pantalla,
la secuencia se reproduce sola una vez, sin pedir scroll; el scrub manda
si el lector va más rápido. El mismo ADR fija el estándar de ritmo de
toda la pieza — cada beat se compone y se sostiene ~1 pantalla antes de
ceder — con la portada de Resultados, la cabecera de Validación y la intro
de Voces sumadas a las pausas que ya tenían el objetivo, La Sala y la demo.
Desde ADR 0024, los pasos del Acto IV se apilan como paneles sticky de
pantalla completa: cada paso se lee solo, bien distribuido, sin asomar el
anterior ni el siguiente en los márgenes (en pantallas angostas o bajas
vuelven al flujo para no recortar el contenido). Los seis bloques gráficos
de la Validación reciben el mismo panel sticky en pantallas de escritorio
(ADR 0025); en angostas o bajas fluyen, porque su contenido construido
supera el alto útil y el panel lo recortaría. Desde ADR 0030 el bloque 04 («El Consejo es una voz entre varias») es una nube de intervenciones que muta entre formaciones como los capítulos de Hamilton —sin orden, por fecha y score, por consejero en columnas, por etiqueta en tres estratos con las neutrales en fantasma y la banda agregada de siempre como estado final y respaldo—; una muestra determinista de 1 de cada 3 intervenciones, declarada en la nota, basta para que las formas se lean; el recorrido se reproduce solo al entrar en pantalla y el cursor identifica cada punto para saltar a su reunión. Desde ADR 0031 el bloque 01 («El tono contra la TPM acordada») se forma igual desde el fondo: 781 conjuntos actor×reunión —el universo completo, derivado del mismo payload y sin muestreo— que una única física de fuerzas asienta conservando su velocidad entre mudanzas y que al terminar cada movimiento mutan de círculo a píldora, con el largo según su volumen, desde la nube inicial con brillos temporales hasta componer el gráfico de triángulos, anillos y anotaciones de siempre; el cursor solo identifica cuando el movimiento termina. Desde ADR 0026, cada paso del
Acto IV se acompaña de una pintura enmarcada servida desde archivos libres de Wikimedia Commons (ADR 0027), —amanecer cordillerano, bahía en calma, valle del Aconcagua y
salida de luna— con su placa de autor, título y crédito de la imagen: el cuadro llena la
columna del número fantasma, zigzaga en los pasos pares y se acerca
suavemente al entrar el panel. Desde ADR 0029 el marco es el dorado del
borrador del autor —pared oscura, banda dorada uniforme, filete oscuro
junto a la pintura y placa dorada sobre la pared— y la pintura crece
centrada hasta llenarlo, sin recortar la obra. Desde ADR 0028 el desplazamiento entre
pasos sigue vertical y aislado, pero cada llegada tiene entrada
lateral: la pintura entra desde su lado y el texto en contraparte,
terminando antes para leerse primero; en portátiles bajos el cuerpo
se compacta y el paso 04 (el más cargado) vuelve al flujo para no
quedar bajo el pliegue.

La sección V-C vive dentro de la ficha de la voz: una cita de la voz seleccionada, su atribución, fecha y un enlace directo a la RPM oficial. El explorador por reunión (índice, filtro anual y lector) se restauró una vez y finalmente se retiró del camino principal (2026-12-28); la trazabilidad se concentra en esa tarjeta compacta. El enlace solo se habilita para una fuente HTTPS del dominio oficial del Banco Central.

El gráfico anual ya no funciona como sección aislada: es el tramo de panorama dentro de la portada de resultados. La evidencia compacta tampoco es otro acto independiente: cierra el perfil devolviendo la cita a su acta. El perfil conserva un enlace directo a la fuente cuando la cita curada lo trae.

### Perfil temático de la voz

FASE_2 ajusta NMF sobre texto por separado del clasificador W+C+600. NMF tiene catorce componentes; seis se agrupan en ejes económicos auditados y los otros seis componentes se presentan juntos como **Otros temas del acta**. Los perfiles se proyectan sobre las 9.724 filas H/D/N analizables, incluidas las irrelevantes; esto no significa que usen las mismas etiquetas canónicas del clasificador. Los componentes, sus nombres y la agrupación están documentados en `data/fase-2/README.md`, `radar_tematico_metodo.json` y `topicos_modelo_nmf.csv`.

Para cada persona el paquete web incluye:

- proporciones normalizadas dentro de los seis ejes seleccionados por FASE_2;
- los seis componentes excluidos, separados en «Otros componentes» y expresados como participación de la mezcla original de catorce tópicos;
- índice base 100 frente a la mezcla del corpus para leer énfasis relativo en los seis ejes seleccionados;
- los catorce componentes originales, glosas auditadas y tipo/confianza;
- recuento de filas del perfil NMF y reuniones para situar el tamaño de muestra;
- bandera de elegibilidad comparativa: nueve miembros del Consejo superan el umbral de cien intervenciones.

Las barras de los seis ejes comparten la misma escala 0–100 %; la marca vertical indica la participación corpus dentro de esos seis ejes. «Otros componentes» conserva sus participaciones en la mezcla original NMF de catorce tópicos y por ello no se suma visualmente a la mezcla renormalizada de los seis ejes. Las dos cifras responden a denominadores distintos.

El perfil temático muestra composición relativa, no capacidad ni desempeño. El puntaje de rango de FASE_2 no se usa como calificación ni como tabla de posiciones. «Otros componentes» se conserva desplegable para mostrar el residuo sin presentarlo como un séptimo eje homogéneo.

La cita del perfil procede de los fragmentos curados de `quotes.js`, no necesariamente de una intervención con asignación NMF al eje seleccionado. Si el eje se selecciona, los términos solo sirven para buscar un ejemplo por coincidencia léxica en esa pequeña muestra; la interfaz lo identifica como ejemplo léxico y no como asignación del NMF. Si no hay coincidencia, se indica que la muestra curada no aporta una cita para ese eje; no se inventa ni se sustituye por una afirmación sobre la persona.

### Puentes e interacción

- **IV → V:** el texto enlaza la demostración del método con la orientación anual del corpus analizable.
- **Panorama → voz:** la nota del gráfico invita a bajar a la composición temática del discurso individual.
- El perfil muestra la señal textual en su propio ámbito; la evidencia compacta posterior aporta fecha, voz, cita y enlace directo al acta cuando la fuente oficial está disponible.
- **Voz → acta:** la etapa final muestra una sola cita atribuida, fecha y enlace oficial; no fuerza un navegador con listados/filtros repetidos.
- **Perfil → cita:** los términos se buscan solo en la muestra de citas curadas y se identifican como coincidencias léxicas, nunca como asignación NMF a la intervención; sin coincidencia no se muestra una cita genérica como si perteneciera al tema.
- **V → cierre:** el cierre recuerda que la lectura agregada debe volver a la evidencia atribuida y termina con citas/fuentes del corpus.

La navegación principal sigue siendo controlada por scroll. La apertura de un perfil o un enlace a una reunión no bloquea el scroll con una cutscene; los controles de exploración deben funcionar también con teclado.

### Límites de lectura que deben permanecer visibles

- El corpus reúne 9.725 filas brutas de 132 reuniones (2005–2015); 9.724 tienen H/D/N analizable y una es no decidible. Las etiquetas y la relevancia de los agregados siguen la regla canónica de `tabla_maestra.csv`: entrenamiento y gold validado, con predicción del modelo solo en inferencia no etiquetada. Las salidas crudas quedan publicadas por separado. Las 7.813 filas relevantes analizables son un subconjunto, no un corpus alternativo.
- El score de postura no está calibrado y no equivale a una probabilidad ni a puntos base.
- H/D/N describe evidencia textual conforme al criterio; no define una identidad política permanente.
- Los tópicos NMF son patrones no supervisados del texto. Sus nombres son glosas auditadas posteriores al modelo, no categorías de W+C+600.
- Los perfiles temáticos son descriptivos y pueden reflejar asunto, función institucional y composición histórica. No prueban habilidad, influencia, causalidad ni especialización estable.
- Los nueve consejeros elegibles para la comparación entre miembros no representan automáticamente a todo participante. Los perfiles con menos intervenciones se muestran con su tamaño de muestra, sin rango comparativo.
- Las actas publicadas son registros institucionales, no transcripciones estenográficas.
- El gold evaluable corresponde a la evaluación histórica v2, fue abierto durante el desarrollo y no es un test intacto de la revisión v3.
- El registro textual de votos y acuerdos no certifica las preferencias individuales ni convierte unanimidad inferida en voto observado.

### Fuentes canónicas

Sincronizar cifras y etiquetas de temas con el repositorio `joako0o/FASE_2`, especialmente `README.md`, `docs/CODEBOOK.md`, `docs/METODOLOGIA_Y_BENCHMARK.md`, `docs/RESULTADOS_LIMITACIONES.md`, `resultados/analisis_descriptivo/topicos_modelo_nmf.csv`, `radar_tematico_actores.csv` y `radar_tematico_metodo.json`. `js/data/corpus.js` es un derivado generado por `scripts/build-web-corpus.py`; no editarlo a mano.