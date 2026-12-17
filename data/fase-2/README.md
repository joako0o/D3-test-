# Datos fuente

Datos reales incorporados al laboratorio (copia vendorizada del repositorio
de análisis), para sustituir la maqueta inicial de `js/data/quotes.js`. La
pieza aún no tiene URL pública: los enlaces al repositorio de origen no se
publican en el sitio.

## Procedencia

- Commit incorporado: `9848cc75412b5ab06ab75f0c0b23fa7e4e3c5bea` (PR #7, 2026-12-16)
- Periodo: 2005–2015
- Corpus: 9.725 intervenciones
- Modelo: W+C+600

El archivo `manifest.json` conserva el manifiesto de la fuente original.

## Archivos incorporados

### Fuente y clasificación

- `corpus_bcch_2005_2015.csv`: corpus textual de las intervenciones.
- `actores_metadata.csv`: metadatos disponibles de actores.
- `resultados/clasificacion_wc600_9725.csv`: clasificación completa, voto
  final, probabilidades, score continuo y señales de acuerdo.

### Agregados para visualización

- `resultados/analisis_descriptivo/indices_por_anio.csv`
- `resultados/analisis_descriptivo/indices_por_reunion.csv`
- `resultados/analisis_descriptivo/indices_por_actor.csv`
- `resultados/analisis_descriptivo/indices_actor_por_anio.csv`
- `resultados/analisis_descriptivo/radar_tematico_actores.csv`
- `resultados/analisis_descriptivo/evolucion_topicos_modelo_anual.csv`
- `resultados/analisis_descriptivo/evolucion_topicos_modelo_por_reunion.csv`
- `resultados/analisis_descriptivo/topicos_modelo_por_actor.csv`
- `resultados/analisis_descriptivo/vocabulario_distintivo_por_actor.csv`

## Selección editorial en curso

`candidatos-particulas.csv` contiene 180 fragmentos candidatos para reemplazar
las partículas actuales: 60 `hawkish`, 60 `dovish` y 60 `neutral`. Se generó
uniendo clasificación y texto por `intervencion_id`, filtrando texto dañado y
filas no relevantes, priorizando acuerdo entre miembros, señal de postura,
riqueza temática, extensión legible y diversidad de actores/años.

El proceso es reproducible con:

```bash
python3 scripts/select-particle-candidates.py
```

Esta salida es una bandeja de revisión, no una selección editorial definitiva.
Los fragmentos deben revisarse antes de reemplazar `js/data/quotes.js`.

`candidatos-crisis.csv` contiene además 20 fragmentos de 2008–2009, eligiendo
pasajes que mencionan explícitamente la crisis financiera internacional,
recesión, iliquidez o turbulencias. Es una selección temática separada para
poder contar ese episodio sin forzar el balance H/D/N de la muestra general.
Se regenera con:

```bash
python3 scripts/select-crisis-particles.py
```

## Regla de uso

Esta carpeta contiene la copia fuente y los agregados originales del commit
`9848cc7`. No editar manualmente estos CSV: se re-vendorizan desde el
repositorio de análisis.

Las transformaciones para navegador NO van a `data/web/` (esa carpeta no
existe). Van a `js/data/corpus.js` (`window.CORPUS`), que se genera con:

```bash
python3 scripts/build-web-corpus.py
```

y se sirve minificado como `js/data/corpus.min.js` (lo produce
`npm run build:js`). El generador documenta en su cabecera qué columnas y filas
conserva de cada CSV. `datos_web/` del upstream (21 JSON, 23,8 MB) NO se
versiona aquí: es una vista derivada y pesada; el sitio lee el resumen
equivalente de `corpus.js`.
