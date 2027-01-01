# Fase 3 — Resultados: de la descripción a la medición

La curva anual («la chispa») no se tocó. La Fase 3 añade, justo después de
la línea de tiempo y dentro de `#stageResults`, la validación que faltaba:
el índice anclado a la TPM acordada, la descomposición por tema, la
dispersión de consejeros, tres citas literales de política, un explorador
por reunión y el banner de prevalencia natural.

Entrada: `js/sections/validation.js` (`initValidation`, arranque diferido
después de la línea de tiempo). Estilos: `css/18-stage-validation.css`.
Datos: dos payloads generados por `scripts/build-fase3-data.py`
(`npm run data:fase3`) y minificados por `build-js`: `js/data/fase3.js` →
`window.FASE3` (núcleo sin citas por reunión) y `js/data/fase3-citas.js` →
`window.FASE3_CITAS` (citas literales por reunión). El núcleo se pide a
demanda al acercarse a la sección, como d3; las citas, recién al acercarse
al explorador o al tocar un marcador, porque solo él las necesita (ver
[ADR 0013](decisiones/0013-fase3-dos-payloads-diferidos.md)). La portada no
paga ninguno y `corpus.min.js` no crece.

## Adaptación respecto del plan original

El plan suponía un repo con `datos_web/`, `FASE3_COTEJO_IDEAS.md`,
`PRACTICAS.md` y un `Makefile` (`make cotejo`, `make web`, `make test`).
Este repo es otro: los datos viven vendorizados en `data/fase-2/`, el
payload web lo genera `scripts/build-web-corpus.py` y la verificación es
npm (`npm test`, `npm run verify`, `npm run check`). Por eso:

- «Añadir el cálculo a `preparar_datos_web.py` y regenerar» se traduce a
  `scripts/build-fase3-data.py` (fuente única, reproducible) →
  `js/data/fase3.js` → `fase3.min.js`. Nada se copia a mano.
- «`make test` (26 tests)» es aquí `npm test`: 67 tests de base + 8 JS y
  5 Python nuevos de Fase 3, más `tests/fase3.browser.mjs` (4 casos E2E
  permanentes, `npm run test:browser`).
- El explorador por reunión es nuevo (`#meetingExplorer`); el antiguo
  `#stageActs` retirado sigue retirado y el smoke test no se alteró.
- Sin pins ni ScrollTriggers nuevos: la sección se carga por
  IntersectionObserver, para no mover el orden de triggers de `main.js`.

## Números reproducidos (tests/test_fase3.py + tests/fase3.test.mjs)

| Idea | Resultado en la página |
|---|---|
| Corr tono vs magnitud firmada | 0,484 (n=131 con magnitud) |
| Índice −10/+10 | tono −0,214..+0,245 ×40 = −8,6..+9,8 |
| Shift 3 vs 3 previas | 2009-02 −0,182; 2015-03 +0,121 (anillos \|shift\| ≥ 0,08) |
| Heatmap (tópico dominante → 6 ejes) | Inflación H 20,4% · D 6,5% · tono +0,139; resto entre −0,011 y +0,014 |
| Incertidumbre (gold) | unánime 0,868 vs desacuerdo 0,583; prob < 0,5: 2,9% (280) |
| Prevalencia | H 0,696→0,416; D 0,516→0,347 (matriz wc_600 reponderada) |
| Dispersión consejeros | rango min–max medio 0,233, máximo 0,875 |

Desviaciones menores declaradas: el tono medio de «subir» con magnitud
registrada es +0,124 (n=34), no +0,127 (incluía reuniones sin magnitud);
la dispersión media 0,233 es el rango entre consejeros de `consejeros_por_reunion`
(definición del gráfico), distinto de cualquier suma global del cotejo.
El baseline de diccionario (0,548) viene del cotejo Fase 3: no está como
artefacto en `data/fase-2/` y se muestra rotulado como tal en el banner.

## Reglas de lectura (sin excepción en ningún bloque)

- Asociación descriptiva; nada sugiere causalidad, preferencias privadas,
  influencia o habilidad.
- Probabilidades siempre «no calibradas»; conteos H/D/N como salida del
  modelo (precisión real ≈ 0,4 en prevalencia natural), no como verdad.
- Citas: oraciones literales extraídas con keyword de política
  (subir/bajar/mantener/inflación/tasa…), del corpus de actas reconstruidas;
  nunca «transcripción». Los tests verifican que cada cita aparece textual
  en `corpus_bcch_2005_2015.csv`.
- El Consejo institucional se muestra con su n y sin rankear: es una voz
  más del acta, con muestra chica por reunión.
- El gold es muestra enriquecida: el banner lo dice con números.

## Regenerar y verificar

```bash
npm run data:fase3   # build-fase3-data.py + minifica (fase3.min.js y fase3-citas.min.js)
npm test             # incluye tests/test_fase3.py y tests/fase3.test.mjs
npm run test:browser # E2E permanente: flujo completo + modos de fallo (payload/d3/sin JS)
npm run verify       # lint, tipos, deps, cpd, knip, salud, tamaño, docs
npm run check        # derivados al día + smoke en jsdom
```

Presupuestos nuevos en `budgets.json`: `JS datos: fase 3 núcleo (diferido)`
(6,9 KiB gzip medido, techo 8) y `JS datos: fase 3 citas (diferido)`
(17,6 KiB gzip medido, techo 19). La suma de techos (27) es menor que la del
payload único original (29) y ningún techo existente subió: partir el
payload bajó el total. HTML sigue en 17,9/18 KiB gzip.

Notas de cierre: la regeneración es determinista (dos corridas del
generador, md5 idéntico en ambos archivos); los marcadores TPM tienen área
táctil de 20 px y operan por teclado (delegación + Enter/Espacio); el
gráfico TPM anota los giros de 2009 y 2015; dispersión y prevalencia tienen
leyenda visible dentro del bloque/banda; el heatmap usa tinta oscura sobre
celdas claras; y el explorador declara el puesto de cada reunión en el
período («la más hawkish/dovish», «entre las 10…», intermedia) y el caption
principal explicita «131 de 132». Pendiente solo de revisión humana: las
URL de acta (`bcentral.cl`, ancla `#RPM-…` por reunión) no pudieron
verificarse en vivo desde el sandbox de desarrollo (sin egreso a ese
dominio); conviene un clic manual antes de publicar. Lighthouse móvil
(`npm run lh`, Chromium con SwiftShader: el puntaje de performance es un
suelo de software, no el de producción): accesibilidad 100, buenas
prácticas 100, SEO 100, CLS 0,001. La primera pasada dio accesibilidad 97
con los 15 textos de esta sección bajo contraste — causa raíz: el contenedor
nacía con `opacity: .35`; se quitó la atenuación y quedó en 100.
