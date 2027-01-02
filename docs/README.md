# Documentación

Este directorio no es un cajón: cada clase de documento responde una pregunta
distinta y vive en un sitio distinto. El marco es **Diátaxis** (tutorial,
how-to, referencia, explicación): mezclarlos en un solo archivo es la razón por
la que la documentación de muchos proyectos no sirve para nada.

| Si vienes a… | Es un… | Empieza por |
|---|---|---|
| montar el proyecto por primera vez | tutorial | [`../README.md`](../README.md) § Cómo ejecutar |
| hacer una tarea concreta (añadir sección, medir, publicar) | how-to | [`como-trabajar.md`](como-trabajar.md) |
| saber qué hace un script o un parámetro | referencia | [`referencia/scripts.md`](referencia/scripts.md) |
| entender **por qué** algo está así | explicación | [`decisiones/`](decisiones/) |
| saber qué se midió, cuándo y con qué | explicación | [`rendimiento/linea-base.md`](rendimiento/linea-base.md) |
| saber qué técnicas de rendimiento se evaluaron y por qué se descartaron | explicación | [`rendimiento/tecnicas-evaluadas-2027.md`](rendimiento/tecnicas-evaluadas-2027.md) |
| entender el relato que cuenta la pieza | explicación | [`NARRATIVA.md`](NARRATIVA.md) |
| saber qué falta para el "nivel premium" | hoja de ruta | [`PLAN_NIVEL_PREMIUM.md`](PLAN_NIVEL_PREMIUM.md) |
| validar la curva de resultados contra la TPM (Fase 3) | explicación | [`FASE3_RESULTADOS.md`](FASE3_RESULTADOS.md) |
| ver la investigación que originó las verificaciones | explicación | [`INVESTIGACION_CALIDAD_Y_RENDIMIENTO.md`](INVESTIGACION_CALIDAD_Y_RENDIMIENTO.md) |

## Reglas de la casa

1. **La referencia se genera, no se escribe.** `docs/referencia/scripts.md`
   sale de `package.json` con `npm run docs`; `npm run docs -- --check` falla si
   quedó viejo o si un enlace relativo apunta a un archivo que no existe.
2. **El "por qué" va a un ADR**, no al README. Un ADR es corto, tiene fecha y
   **no se reescribe**: si la decisión cambia, se escribe otro que la reemplaza
   y se anota el anterior.
3. **Un doc equivocado es peor que ninguno.** Si algo quedó obsoleto y nadie lo
   va a arreglar esta semana, se borra; git lo recuerda.
4. **Los ejemplos se ejecutan.** Un comando en la documentación que no funciona
   es deuda: `npm run verify` incluye el chequeo de enlaces y de scripts.

## Los ADR

| # | Decisión |
|---|---|
| [0001](decisiones/0001-una-hoja-de-css.md) | Una sola hoja de CSS en producción |
| [0002](decisiones/0002-d3-a-pedido.md) | D3 se carga a pedido |
| [0003](decisiones/0003-arranque-diferido.md) | Las secciones se construyen después de la primera pinta |
| [0004](decisiones/0004-no-reformatear-js-ni-css.md) | Prettier no toca `js/` ni `css/` |
| [0005](decisiones/0005-presupuestos-medidos.md) | Presupuestos de peso y de tamaño de funciones |
| [0006](decisiones/0006-jsdoc-y-checkjs.md) | Tipos con JSDoc y `checkJs`, sin migrar a TypeScript |
| [0007](decisiones/0007-huellas-deterministas.md) | Refactors verificados con huellas deterministas, no con píxeles |
| [0008](decisiones/0008-d3-al-acercarse.md) | d3 se pide al acercarse a los resultados, no al arrancar |
| [0009](decisiones/0009-texturas-de-los-glb.md) | Las texturas de los GLB se ajustan al tamaño en que se ven |
| [0010](decisiones/0010-el-coste-es-compilar-shaders.md) | Los tres presupuestos rojos son compilación de shaders |
| [0011](decisiones/0011-precalentar-solo-la-puerta-visible.md) | No precalentar el respaldo procedural cuando el GLB existe |
| [0012](decisiones/0012-calentar-estado-de-luces-de-las-figuras.md) | Calentar el estado de luces de las figuras de La Sala |
| [0013](decisiones/0013-fase3-dos-payloads-diferidos.md) | Fase 3 parte su payload en dos diferidos: núcleo y citas |
| [0014](decisiones/0014-cortina-sin-esperar-secciones.md) | La cortina se levanta tras un solo precalentado con el elenco completo |
| [0015](decisiones/0015-compileasync-en-el-precalentado.md) | El precalentado origina compilaciones con compileAsync y verifica la lista real de programas |
| [0016](decisiones/0016-idioma-ingles-de-la-pagina.md) | Toggle ES/EN en caliente de la página; las citas quedan literales en español |
| [0017](decisiones/0017-hreflang-y-barra-de-herramientas.md) | hreflang ES/EN, `lang="es"` en citas literales y barra Compartir/GitHub (preparado) |
| [0018](decisiones/0018-adaptativo-de-dpr-mas-rapido.md) | El adaptativo de DPR decide antes y recorta en proporción; timeline anticipada |
| [0019](decisiones/0019-impostores-25d-prototipo.md) | Prototipo de impostores 2.5D: sprites pre-renderizados de los GLB compuestos en 2D (sin WebGL) |
| [0020](decisiones/0020-escalera-degradacion-impostor.md) | Escalera WebGL → impostor 2.5D → póster: payload diferido solo al degradar |
| [0021](decisiones/0021-warmup-por-fases.md) | Warmup por fases: el hero antes de la cortina, el resto detrás |
| [0022](decisiones/0022-grafico-formado-por-particulas.md) | El gráfico se forma con sus partículas: cada punto es una intervención (una sola vez, al abrir Resultados) |
| [0023](decisiones/0023-formacion-automatica-y-ritmo.md) | La formación se reproduce sola al llegar y los beats se sostienen (enmienda a 0022) |
| [0024](decisiones/0024-sin-captions-al-centro-y-pasos-a-pantalla.md) | Sin captions de fase; la formación parte al centrarse el gráfico y los pasos del Acto IV ocupan solos la pantalla (enmienda a 0022 y 0023) |
| [0025](decisiones/0025-la-pausa-cubre-la-validacion.md) | Los bloques gráficos de la Validación se quedan en pantalla para leerse, con flujo en pantallas angostas o bajas (enmienda a 0024) |
| [0026](decisiones/0026-cuadros-en-el-metodo.md) | Cuadros enmarcados de la colección del BCCh acompañan los cuatro pasos del método, con placa y acercamiento por scroll; autorización de reproducción pendiente |
| [0027](decisiones/0027-cuadros-desde-commons.md) | Los cuadros se sirven desde archivos libres de Wikimedia Commons con crédito por licencia; la autorización del BCCh deja de ser puerta (enmienda a 0026) |
| [0028](decisiones/0028-hibrido-vertical-con-entrada-lateral.md) | El scroll 01→04 sigue vertical y aislado, con entrada lateral del cuadro y su texto (sin pin horizontal); el paso 04 fluye en portátiles bajos para no recortar (enmienda a 0024 y 0026) |
| [0029](decisiones/0029-marco-dorado-centrado-del-borrador.md) | El marco recupera el dorado del borrador (pared, banda dorada, filete y placa sobre la pared) y el acercamiento crece centrado hasta llenar el marco, sin recortar la obra (enmienda a 0026) |
| [0030](decisiones/0030-bloque-04-en-particulas.md) | El bloque 04 de Validación es una nube de intervenciones que muta entre cinco formaciones estilo Hamilton (muestra determinista 1/3 declarada; payload y motor diferidos), con la banda agregada como estado final y respaldo |
| [0031](decisiones/0031-bloque-01-en-particulas.md) | El bloque 01 de Validación se forma desde el fondo: 781 conjuntos actor×reunión (sin payload nuevo ni muestreo) que la física d3 asienta y muta de círculo a píldora entre el tiempo, la decisión y el tono×TPM —el gráfico de siempre como estado final—; motor diferido y SVG de marcadores como respaldo |

## Estado de cada tipo (honesto)

- **Tutorial:** el README cumple. Se probó en limpio (`npm ci` + `npm start`).
- **How-to:** hay cuatro recetas; las preguntas que más se repiten están, las
  demás todavía no.
- **Referencia:** scripts generados; la API de `js/core` está documentada con
  JSDoc en el código, sin sitio HTML (no hace falta para un repo de una persona).
- **Explicación:** seis ADR y la línea base de rendimiento. El README raíz
  conserva las explicaciones largas de rendimiento; moverlas aquí es trabajo
  pendiente, no una promesa.
