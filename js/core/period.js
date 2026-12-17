/* period.js — el período real del corpus, en un solo sitio.
 *
 * Antes el período se declaraba de cinco maneras distintas: «2000–2015 / 16
 * años» en meta, package.json y JSON-LD; «2005–2015» en la portada; «2001–2015
 * con huecos» en docs/NARRATIVA.md. El corpus de verdad
 * (data/fase-2/corpus_bcch_2005_2015.csv) cubre 2005–2015: 11 años, 132
 * reuniones, 9.725 intervenciones. Los años 2000–2004 no tienen una sola fila,
 * y las secciones que los dibujaban lo hacían como huecos «sin muestra».
 *
 * Este módulo no inventa el período: lo fija a lo que el corpus mide. Quien
 * cambie el corpus tiene que cambiar estas dos constantes y el copy que las
 * usa; `tests/period.test.mjs` falla si el HTML o los datos las contradicen.
 */
export const PERIOD_START = 2005;
export const PERIOD_END = 2015;

/* Años con datos (inclusive), y la lista completa para d3.range. */
export const PERIOD_YEARS = Object.freeze(
  Array.from({ length: PERIOD_END - PERIOD_START + 1 }, (_, i) => PERIOD_START + i)
);
export const PERIOD_YEAR_COUNT = PERIOD_YEARS.length;
/* Años desde el inicio hasta el final; se usa para normalizar 0..1. */
export const PERIOD_SPAN = PERIOD_END - PERIOD_START;

/* Etiqueta corta ("2005–2015") y con años ("11 años"). */
export const PERIOD_LABEL = `${PERIOD_START}\u2013${PERIOD_END}`;
export const PERIOD_LABEL_PLAIN = `${PERIOD_START}-${PERIOD_END}`;
export const PERIOD_YEAR_WORD = PERIOD_YEAR_COUNT === 1 ? 'año' : 'años';

export const inPeriod = (year) =>
  Number.isFinite(year) && year >= PERIOD_START && year <= PERIOD_END;

/* 0 en el primer año, 1 en el último. */
export const periodT = (year) =>
  (Math.min(Math.max(year, PERIOD_START), PERIOD_END) - PERIOD_START) / PERIOD_SPAN;

/* Inicio y fin como Date (para d3.scaleTime). */
export const PERIOD_DATE_START = new Date(PERIOD_START, 0, 1);
export const PERIOD_DATE_END = new Date(PERIOD_END, 11, 31);
