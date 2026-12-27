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
| 6 | `stageVoices` + `stageActs` | Acto V · Las voces → la reunión | directorio y perfil; debajo, el navegador para comprobar la cita en su reunión |
| 7 | `stageClosing` | — | una cita final atribuida y vuelta al comienzo |

Retiradas en ese recorte, con su motivo:

- `stageHook` — se fusionó con `stagePipeline`: eran dos bloques con pin que decían lo mismo. La frase de método y las dos señales viven ahora en el encabezado de `stagePipeline`.
- `stageCounters` — la rejilla de cifras se absorbió en `stageResults`, que es donde «alcance del corpus» significa algo porque lo que sigue son resultados.
- `stageAxes` — mapa de intervenciones. Dependía de un SVG de D3 fijo sobre la escena y de un puente de escalas (`axesState.scales`) que ataba la nube de partículas al gráfico. Retirarlo deja el relato de partículas autocontenido.
- `stageWordEvolution` — la huella de vocabulario duplicaba lo que ya cuenta `stageTimeline` y el perfil temático de `stageVoices`.
- `stageQuotes` — el epílogo de dos tarjetas se redujo a las mismas dos tarjetas dentro de `stageClosing` (misma hidratación por `data-quote-id`).
- Panel 04 del pipeline (trazabilidad) — `stageActs` ya demuestra ese mismo recorrido con datos reales.
- Conmutador «Corpus completo / Fragmentos citados» de `stageTimeline` — los 99 fragmentos son un recurso visual, no una segunda muestra comparable; su carácter ilustrativo se explica en `stagePipeline`.

### Acto IV · contenido metodológico

`stagePipeline` mantiene el encabezado y la cita del acto como una demostración conceptual: sus resaltados editoriales no son una inferencia en vivo ni la explicación del algoritmo. Después, cuatro bloques distinguen (1) universo, unidad y procedencia de las filas; (2) criterio H/D/N y conjunto etiquetado; (3) la arquitectura supervisada W+C+600 y su filtro de relevancia; y (4) las métricas históricas del gold v2 con sus soportes y límites. La evaluación no se presenta como validación intacta de la revisión v3. Las cifras y afirmaciones del bloque deben mantenerse sincronizadas con `joako0o/FASE_2`, en especial `docs/CODEBOOK.md`, `docs/METODOLOGIA_Y_BENCHMARK.md` y `data/resultados_evaluacion_ciega.json`.

> La sección siguiente es la actualización del arco posterior al Acto IV; el diagnóstico y las decisiones históricas anteriores se mantienen como contexto.

## 7. Arco actualizado después del Acto IV

Este documento describe el recorrido vigente y los puentes entre actos. Los actos I–IV se conservan; el Acto V y el cierre siguen la secuencia anual → voz → intervención → acta.

### Idea central

**Una señal abre el mapa; una voz, una reunión y su acta devuelven la lectura a su contexto.**

La chispa que aterriza en El Método se vuelve una línea temporal. El plano agregado conduce a un perfil temático; el perfil selecciona una cita curada; la cita lleva a una reunión y desde allí al acta. Ningún cambio de cámara ni rótulo debe sugerir que un tema explica por sí solo la postura de un consejero.

### Recorrido

| Orden | Sección | Beat | Puente hacia la siguiente |
|---|---|---|---|
| I | `hero` | La moneda atrae. | La moneda revela la puerta. |
| II | `stageObjective` | Una RPM y el acta que registra la reunión. | Las hojas se abren y las partículas cruzan contigo. |
| III | `stageRoom` | La sala donde ocurre la deliberación. | Una chispa sale de la escena hacia la demostración metodológica. |
| IV | `stagePipeline` | Universo, criterio, clasificador y evaluación con límites. | La chispa se transforma en una serie anual, no en un ranking. |
| V-A | `stageResults` + `stageTimeline` | Alcance del corpus y orientación anual completa. | El pulso agregado se descompone en voces. |
| V-B | `stageVoices` | Elegir un miembro del Consejo y explorar su mezcla temática estimada. | La selección de una voz conduce a una cita; una cita de la muestra curada puede saltar a su reunión. |
| V-C | `stageActs` dentro de `stageVoices` | Reunión, participantes, fragmentos atribuidos, términos y enlace al acta. | La evidencia vuelve del modelo al documento institucional. |
| Cierre | `stageClosing` | Una última cita atribuida, fuente y regreso al comienzo. | El círculo narrativo se cierra en la moneda. |

El gráfico anual ya no funciona como sección aislada: es el tramo de panorama dentro de la portada de resultados. El navegador de actas tampoco es otro acto independiente: ocupa la segunda mitad del recorrido de voces como paso de verificación. El perfil conserva un enlace directo a la fuente cuando la cita curada lo trae.

### Perfil temático de la voz

FASE_2 ajusta NMF sobre texto por separado del clasificador W+C+600. NMF tiene catorce componentes; seis se agrupan en ejes económicos auditados y los otros seis componentes se presentan juntos como **Otros temas del acta**. Los componentes, sus nombres y la agrupación están documentados en `data/fase-2/README.md`, `radar_tematico_metodo.json` y `topicos_modelo_nmf.csv`.

Para cada persona el paquete web incluye:

- proporción temática relativa entre los siete ejes, normalizada para sumar aproximadamente 100 %;
- índice base 100 frente a la mezcla temática del corpus para interpretar énfasis relativo;
- los catorce componentes originales, glosas auditadas, tipo/confianza y términos destacados;
- recuento de intervenciones y reuniones para situar el tamaño de muestra;
- bandera de elegibilidad comparativa: nueve miembros del Consejo superan el umbral de cien intervenciones.

El radar muestra composición temática relativa, no capacidad ni desempeño. El puntaje de rango de FASE_2 no se usa como calificación ni como tabla de posiciones. «Otros temas» se conserva explícitamente para que los componentes institucionales, temporales o de decisión no desaparezcan dentro de los ejes económicos seleccionados.

La cita del perfil procede de los fragmentos curados de `quotes.js`, no necesariamente de una intervención con asignación NMF al eje seleccionado. Si el eje se selecciona, los términos solo sirven para buscar un ejemplo por coincidencia léxica en esa pequeña muestra; la interfaz lo identifica como ejemplo léxico y no como asignación del NMF. Si no hay coincidencia, se indica que la muestra curada no aporta una cita para ese eje; no se inventa ni se sustituye por una afirmación sobre la persona.

### Puentes e interacción

- **IV → V:** el texto enlaza la demostración del método con la orientación anual del corpus completo.
- **Panorama → voz:** la nota del gráfico invita a bajar a la composición temática del discurso individual.
- **Perfil → reunión:** el botón «Abrir esta intervención en la reunión» conserva fecha, persona e identificador de la cita; el navegador destaca la reunión y el fragmento correspondiente.
- **Voz → acta:** el lector puede abrir la fuente oficial desde el perfil o el navegador. La interfaz distingue cita seleccionada, muestra curada y corpus analítico completo.
- **Perfil → cita:** los términos se buscan solo en la muestra de citas curadas y se identifican como coincidencias léxicas, nunca como asignación NMF a la intervención; sin coincidencia no se muestra una cita genérica como si perteneciera al tema.
- **V → cierre:** el cierre recuerda que la lectura agregada debe volver a la evidencia atribuida y termina con citas/fuentes del corpus.

La navegación principal sigue siendo controlada por scroll. La apertura de un perfil o un enlace a una reunión no bloquea el scroll con una cutscene; los controles de exploración deben funcionar también con teclado.

### Límites de lectura que deben permanecer visibles

- El corpus reúne 9.725 intervenciones de 132 reuniones (2005–2015); 9.724 tienen H/D/N analizable. Las 7.813 intervenciones relevantes son un subconjunto, no un corpus alternativo.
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