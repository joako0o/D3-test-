# Datos fuente y contrato de etiquetas

Este directorio contiene una copia vendorizada de los datos del proyecto
`joako0o/FASE_2`, que se usa para auditar y alimentar el scrollytelling. La
fuente declarada es el commit
[`9848cc75412b5ab06ab75f0c0b23fa7e4e3c5bea`](https://github.com/joako0o/FASE_2/tree/9848cc75412b5ab06ab75f0c0b23fa7e4e3c5bea)
(PR #7, 2026-12-16). El periodo es 2005–2015 y el modelo declarado es W+C+600.

## Qué está sincronizado

`vendor-manifest.json` guarda la URL, el commit y el SHA-256 de cada archivo
copiado. El snapshot incluye los CSV/JSON de `data/` y `resultados/`, además de
`docs/CODEBOOK.md`, `docs/METODOLOGIA_Y_BENCHMARK.md` y
`docs/RESULTADOS_LIMITACIONES.md`. No incluye los modelos `.joblib`, `datos_web/`
ni el README upstream. `README.md` y los archivos `candidatos-*.csv` son archivos
locales, no parte del snapshot upstream.

El archivo `manifest.json` es el manifiesto original de `data/` de FASE_2 y se
conserva como evidencia de la fuente; **no** sustituye al manifiesto local de
`vendor-manifest.json`, cuyas rutas sí corresponden a esta copia. En
`files[].sha256` se guarda el hash de la copia local; `local_patches` registra
los ajustes locales necesarios para que los enlaces relativos y el whitespace
functionen después de vendorizar la documentación, junto con los hashes upstream
originales.

## Regla canónica para H/D/N y relevancia

La referencia para los agregados es `resultados/analisis_descriptivo/tabla_maestra.csv`.
Sus columnas `etiqueta_analisis` y `relevancia_analisis` se construyen así:

| Procedencia | Filas | Regla |
|---|---:|---|
| Entrenamiento | 1.596 | Usa `etiqueta_v3` y `relevancia_v3` de `entrenamiento_wc600.csv`. |
| Evaluación ciega | 300 | 299 casos evaluables usan el gold; una fila no decidible queda fuera de H/D/N. |
| Inferencia no etiquetada | 7.829 | Usa `prediccion_v3` y `pred_relevancia_v3` de la clasificación publicada. |

La fila no decidible es `RPM-2010-02-11:2918:1`. Por eso el corpus tiene
**9.725 filas brutas**, pero **9.724 filas analizables H/D/N**. La distribución
maestra es **499 hawkish / 360 dovish / 8.865 neutral**. La distribución cruda
`prediccion_v3`, que no debe confundirse con la maestra, es
**513 / 380 / 8.832** sobre las 9.725 filas. Hay 68 filas cuya etiqueta final
difiere de la predicción cruda, incluida la fila no decidible.

La relevancia también tiene dos capas. `pred_relevancia_v3` suma **7.806
relevantes / 1.919 irrelevantes**; `relevancia_analisis` suma **7.814 / 1.911**
sobre todas las filas. Entre las 9.724 filas H/D/N analizables hay **7.813
relevantes / 1.911 irrelevantes**. La diferencia proviene de 10 filas con
relevancia humana en entrenamiento o evaluación (9 de 0 a 1 y 1 de 1 a 0), no
de los textos marcados como dañados. El test de regresión documenta este cruce.

## Archivos principales

- `corpus_bcch_2005_2015.csv`: texto y metadatos de las 9.725 intervenciones.
- `resultados/clasificacion_wc600_9725.csv`: predicciones, probabilidades no
  calibradas, score continuo y señales de acuerdo del modelo.
- `resultados/analisis_descriptivo/tabla_maestra.csv`: unión de corpus,
  clasificación, entrenamiento y gold con procedencia por fila.
- `entrenamiento_wc600.csv` y `evaluacion_ciega_gold.csv`: referencias humanas
  usadas para derivar y auditar la tabla maestra.
- `resultados/analisis_descriptivo/orientacion_*.csv`: agregaciones por año,
  reunión, actor y actor–año en `todas_las_intervenciones` (9.724 filas
  analizables) e `intervenciones_relevantes` (7.813 filas analizables).
- `docs/CODEBOOK.md`: criterios H/D/N y reglas de decisión.

## Generación y verificación

No editar manualmente los archivos vendorizados ni los archivos generados para
el navegador. Después de cambiar una fuente o un generador:

```bash
python3 scripts/build-web-corpus.py
python3 scripts/select-particle-candidates.py   # solo si se revisa la regla editorial
python3 scripts/select-crisis-particles.py      # solo si se revisa la regla editorial
python3 scripts/build-particle-quotes.py
npm run build:js
npm test
npm run lint
npm run check
npm run format:check
```

Los scripts de candidatos todavía usan la predicción cruda y la relevancia del
modelo como criterio editorial. Por eso una regeneración de esa bandeja requiere
revisar si se desea mantener esa selección o migrarla a la tabla maestra; no se
debe presentar automáticamente como una muestra de etiquetas humanas.

Las URLs de `js/data/quotes.js` se validan localmente por sintaxis, dominio y
ID de reunión, pero **no se afirma que cada enlace BCCh haya sido abierto o que
el acta correspondiente haya sido contrastada externamente**. La reproducción
independiente de W+C+600 también queda pendiente hasta vendorizar los modelos y
sus dependencias; este snapshot audita los artefactos publicados, no reentrena
el modelo.
