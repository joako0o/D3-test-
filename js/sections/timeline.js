/* timeline.js — "Orientación por año": el puente panorámico del Acto V.
 *
 * Una sola serie: el tono anual del corpus H/D/N analizable (9.725 filas
 * brutas; 9.724 analizables; window.CORPUS.anios, de data/fase-2). Se mide
 * como (hawkish − dovish) sobre el total analizable de cada año, incluidas las
 * neutrales (9 de cada 10), así que la curva vive entre ±0,25 y no en ±1. La
 * escala Y se ajusta al rango real de los datos y la nota lo declara: el score
 * del modelo no está calibrado.
 *
 * Hasta ahora había un conmutador con una segunda serie («Fragmentos
 * citados», el índice de los extractos de quotes.js). Se retiró: esos 99
 * fragmentos son un recurso visual, no la muestra analítica, y ofrecerlos
 * junto a la serie oficial sugería dos lecturas comparables del mismo eje.
 * El muestreo visual se explica en El método, donde sí corresponde.
 *
 * Se inserta dentro de la portada de Resultados; no crea un acto propio.
 * Sección autocontenida: DOM + D3 + GSAP. No toca la escena 3D.
 */
/* Formación con partículas (ADR 0022): al abrirse el pin, las intervenciones
 * comparecen como puntos que se tiñen, se ordenan por año y dibujan la
 * curva antes de desvanecerse. Módulo puro en payload diferido
 * (timeline-formation.js); si no llega o hay reduced-motion, el gráfico se
 * muestra completo, como antes de esta decisión. Al fijarse el panel la
 * secuencia se reproduce sola una vez (ADR 0023); el scrub manda si el
 * lector va más rápido.
 */
/* Misma URL (query incluida) que en main.js: con specifiers distintos el
   navegador instancia DOS módulos viewport.js, cada uno con su snapshot. */
import { loadD3 } from '../core/d3-loader.js';
import { getViewportSize } from '../core/viewport.js';
import { PERIOD_START, PERIOD_END, PERIOD_DATE_START, PERIOD_DATE_END } from '../core/period.js';
import { corpusYears, corpusSummary, corpusAnalyzableTotal } from '../core/utils.js';
import { tr, fmtInt, dec, DEC_SEP, onLanguageChange } from '../core/i18n.js';

export const renderAnnualDetail = (documentRef, row) => {
  const year = documentRef.getElementById('timelineSelectedYear');
  const selector = documentRef.getElementById('timelineYearSelect');
  const summary = documentRef.getElementById('timelineSelectedSummary');
  const composition = documentRef.getElementById('timelineCompositionText');
  const hawkishBar = documentRef.getElementById('timelineHawkish');
  const dovishBar = documentRef.getElementById('timelineDovish');
  const neutralBar = documentRef.getElementById('timelineNeutral');
  const shareSummary = documentRef.getElementById('timelineShareSummary');
  if (!row || !year || !summary || !composition || !hawkishBar || !dovishBar || !neutralBar) return;

  const yearValue = row.year ?? row.anio;
  const total = Number(row.total ?? row.n) || 0;
  const hawkish = Number(row.h) || 0;
  const dovish = Number(row.d) || 0;
  const neutral = Number(row.n_) || 0;
  year.textContent = String(yearValue);
  if (selector) selector.value = String(yearValue);
  const tone = Number(row.value ?? row.tono ?? 0);
  summary.textContent = tr('{total} intervenciones H/D/N · {reuniones} reuniones · señal textual {signal}', {
    total: fmtInt(total),
    reuniones: fmtInt(Number(row.reuniones || 0)),
    signal: `${tone >= 0 ? '+' : '−'}${dec(Math.abs(tone), 3)}`,
  });
  composition.textContent = `Hawkish ${fmtInt(hawkish)} · Dovish ${fmtInt(dovish)} · Neutral ${fmtInt(neutral)}`;
  if (shareSummary) {
    const share = (value) => `${total ? dec((value / total) * 100, 1) : `0${DEC_SEP}0`} %`;
    shareSummary.textContent = tr('Participación del año · Hawkish {h} · Dovish {d} · Neutral {n}', {
      h: share(hawkish), d: share(dovish), n: share(neutral),
    });
  }
  hawkishBar.style.width = `${total ? (hawkish / total) * 100 : 0}%`;
  dovishBar.style.width = `${total ? (dovish / total) * 100 : 0}%`;
  neutralBar.style.width = `${total ? (neutral / total) * 100 : 0}%`;
};

/* Una sola cadena para el nombre accesible y el tooltip del punto. Lighthouse
   exige que el nombre accesible contenga el texto visible del elemento; si
   aria-label y <title> divergen, los once años quedan marcados como
   label-content-name-mismatch aunque el navegador exponga ambos. */
export const annualPointLabel = (row = {}) => {
  const year = row.year ?? row.anio;
  const tone = Number(row.value ?? row.tono ?? 0);
  const total = Number(row.total ?? row.n) || 0;
  const hawkish = Number(row.h) || 0;
  const dovish = Number(row.d) || 0;
  const neutral = Number(row.n_) || 0;
  const signal = `${tone >= 0 ? '+' : '−'}${dec(Math.abs(tone), 3)}`;
  return tr('{year}: señal textual {signal} · {total} intervenciones (H {h} / D {d} / N {n}) · {reuniones} reuniones', {
    year,
    signal,
    total: fmtInt(total),
    h: fmtInt(hawkish),
    d: fmtInt(dovish),
    n: fmtInt(neutral),
    reuniones: fmtInt(Number(row.reuniones || 0)),
  });
};

const annualSelectionHandlers = new WeakMap();

export const bindAnnualPointInteractions = (points, rows, onSelect, initialYear = null) => {
  const pointGroups = Array.isArray(points[0]) ? points : [points];
  const pointsByIndex = rows.map((_, index) => pointGroups.map((group) => group[index]).filter(Boolean));
  const documentRef = pointsByIndex.flat()[0]?.ownerDocument;
  const selector = documentRef?.getElementById('timelineYearSelect');
  let selectedIndex = -1;
  const select = (index, moveFocus = false, focusGroup = 0) => {
    if (index < 0 || index >= rows.length || !pointsByIndex[index]?.length) return;
    selectedIndex = index;
    pointsByIndex.forEach((rowPoints, pointIndex) => {
      const active = pointIndex === selectedIndex;
      rowPoints.forEach((point) => {
        point.setAttribute('aria-pressed', String(active));
        point.setAttribute('tabindex', active ? '0' : '-1');
        point.classList.toggle('is-selected', active);
        if (point.tagName.toLowerCase() === 'circle') point.setAttribute('r', active ? '6' : '4');
      });
    });
    if (moveFocus) pointsByIndex[index][focusGroup]?.focus();
    if (selector) selector.value = String(rows[index].year ?? rows[index].anio);
    onSelect(rows[index]);
  };

  if (selector) {
    let selectionState = annualSelectionHandlers.get(selector);
    if (!selectionState) {
      selectionState = { selectYear: null };
      selector.addEventListener('change', () => selectionState.selectYear?.(selector.value));
      annualSelectionHandlers.set(selector, selectionState);
    }
    selectionState.selectYear = (year) => {
      const index = rows.findIndex((row) => String(row.year ?? row.anio) === String(year));
      if (index >= 0) select(index);
    };
  }
    pointGroups.forEach((group, groupIndex) => {
      group.forEach((point, index) => {
        point.addEventListener('click', () => select(index));
        point.addEventListener('keydown', (event) => {
          let nextIndex = null;
          if (event.key === 'Enter' || event.key === ' ') nextIndex = index;
          else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = Math.min(rows.length - 1, index + 1);
          else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = Math.max(0, index - 1);
          else if (event.key === 'Home') nextIndex = 0;
          else if (event.key === 'End') nextIndex = rows.length - 1;
          if (nextIndex === null) return;
          event.preventDefault();
          select(nextIndex, nextIndex !== index, groupIndex);
        });
      });
    });
  const initialIndex = rows.findIndex((row) => String(row.year ?? row.anio) === String(initialYear));
  if (rows.length) select(initialIndex >= 0 ? initialIndex : 0);
};

export const getTimelineNote = (summary) => {
  const analyzableRows = corpusAnalyzableTotal(summary) || 0;
  const undecidableRows = summary?.noDecidibles ?? 0;
  const neutralShare = analyzableRows ? dec((summary.neutral / analyzableRows) * 100, 1) : '—';
  return tr('Cada punto calcula <strong>(hawkish − dovish) / total H/D/N del año</strong>, neutrales incluidas. La serie suma {analyzable} intervenciones clasificables, de {filas} filas brutas; {undecidable} no decidible queda fuera. Neutrales: {neutralShare} %. Es señal textual, no una medición de la decisión efectiva, y el score no está calibrado.', {
    analyzable: fmtInt(analyzableRows),
    filas: summary?.filas != null ? fmtInt(summary.filas) : fmtInt(9725),
    undecidable: undecidableRows,
    neutralShare,
  });
};

export const getAnnualComposition = (rows) => rows.map((row) => {
  const total = Number(row.n) || 0;
  const hawkish = Number(row.h) || 0;
  const dovish = Number(row.d) || 0;
  const neutral = Number(row.n_) || 0;
  return {
    year: Number(row.year ?? row.anio),
    total,
    hawkish,
    dovish,
    neutral,
    shares: total > 0
      ? { hawkish: hawkish / total, dovish: dovish / total, neutral: neutral / total }
      : { hawkish: 0, dovish: 0, neutral: 0 },
  };
});

const SERIES_COPY = {
  /* Getter, no valor congelado: el aria se resuelve en cada dibujo para que
     el intercambio de idioma en caliente lo repinte sin recargar. */
  get aria() {
    return tr('Señal textual anual del corpus: (hawkish − dovish) sobre el total de intervenciones H/D/N clasificables de cada año');
  },
  note: getTimelineNote,
};

/* Caption de la formación: cuatro tiempos, misma voz que la nota. Los
   números salen de los conteos reales de la serie (nada fijo a mano). */
const FORMATION_CAPTION_LABELS = () => [
  tr('El universo'),
  tr('La señal'),
  tr('El resto'),
  tr('La curva'),
];

const formationCaptionText = (index, formation) => {
  const { counts, total, factor } = formation;
  const share = (value) => dec(total ? (value / total) * 100 : 0, 1);
  if (index === 0) {
    return factor > 1
      ? tr('Cada punto representa ~{factor} intervenciones, tal como se dijeron en la sala: {total} en total.', {
        factor: fmtInt(factor),
        total: fmtInt(total),
      })
      : tr('Cada punto es una intervención, tal como se dijeron en la sala: {total} en total.', {
        total: fmtInt(total),
      });
  }
  if (index === 1) {
    return tr('Al etiquetarlas, el {shareN} % queda neutral. Solo el {shareHD} % toma partido.', {
      shareN: share(counts.neutral),
      shareHD: share(counts.hawkish + counts.dovish),
    });
  }
  if (index === 2) {
    return tr('Las neutrales se atenúan, pero siguen en el cálculo. Tomaron partido {h} hawkish y {d} dovish.', {
      h: fmtInt(counts.hawkish),
      d: fmtInt(counts.dovish),
    });
  }
  const signed = (value) => `${value >= 0 ? '+' : '−'}${dec(Math.abs(value), 2)}`;
  return tr('Por año, su balance dibuja la curva. Con las neutrales en el denominador, la señal va de {min} a {max}.', {
    min: signed(formation.minValue),
    max: signed(formation.maxValue),
  });
};

/* Payload diferido de la formación (ADR 0022): patrón impostor — una
   promesa cacheada y un <script> clásico que registra
   window.__rpmTimelineFormation. Si falla o tarda más de 4 s, resolve(null)
   y el gráfico sigue su camino completo. */
let formationModulePromise = null;
const loadFormationModule = () => {
  if (formationModulePromise) return formationModulePromise;
  formationModulePromise = new Promise((resolve) => {
    if (window.__rpmTimelineFormation) {
      resolve(window.__rpmTimelineFormation);
      return;
    }
    const script = document.createElement('script');
    script.src = 'js/timeline-formation.min.js';
    script.async = true;
    const settle = () => {
      const api = window.__rpmTimelineFormation || null;
      if (!api) formationModulePromise = null;
      resolve(api);
    };
    script.onload = settle;
    script.onerror = settle;
    setTimeout(() => {
      if (!window.__rpmTimelineFormation) {
        script.remove();
        settle();
      }
    }, 4000);
    document.head.appendChild(script);
  });
  return formationModulePromise;
};
const formationApiNow = () => window.__rpmTimelineFormation || null;

const prefersReducedMotion = () => typeof window.matchMedia === 'function'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Piezas del dibujo ─────────────────────────────────────────────────
 * `initTimeline` monta y `buildTimeline` dibuja; cada paso del dibujo vive
 * aquí, con nombre. La razón es la de siempre: una función que hace 250
 * líneas no se puede revisar, y este gráfico se reconstruye en cada resize.
 * El ORDEN de las llamadas es parte del contrato visual (lo último que se
 * añade queda encima), así que `buildTimeline` lo lee de arriba abajo.
 */

/* Layout del SVG: tamaño, márgenes y área útil. En pantallas bajas se
   recorta el alto y se aprietan los márgenes; el porqué está medido en la
   auditoría móvil del README. */
function getTimelineLayout(vp) {
  const shortViewport = vp.height < 620;
  const width = Math.min(1060, vp.width - 40);
  const height = shortViewport ? Math.max(230, Math.min(300, vp.height - 132)) : 320;
  const margin = shortViewport
    ? { top: 24, right: 18, bottom: 44, left: 46 }
    : { top: 40, right: 30, bottom: 60, left: 56 };
  return {
    shortViewport,
    width,
    height,
    margin,
    innerW: width - margin.left - margin.right,
    innerH: height - margin.top - margin.bottom,
  };
}

/* Escala X de tiempo y escala Y ajustada al rango REAL de la serie que se
   dibuja. El corpus vive en ±0,25 (mayormente neutral) y antes se dibujaba
   sobre ±1, así que parecía una línea muerta. */
function createTimelineScales(series, innerW, innerH) {
  const x = d3.scaleTime().domain([PERIOD_DATE_START, PERIOD_DATE_END]).range([0, innerW]);
  const extent = d3.max(series, (row) => Math.abs(row.value)) || 0.1;
  const y = d3.scaleLinear().domain([-extent, extent]).nice(5).range([innerH, 0]);
  return { x, y };
}

function drawTimelineAxes(g, x, y, width, innerH, decimals) {
  g.append('g')
    .attr('transform', `translate(0,${innerH})`)
    .call(d3.axisBottom(x)
      .ticks(d3.timeYear.every(width < 520 ? 4 : 2))
      .tickFormat(d3.timeFormat('%Y')))
    .selectAll('text').style('fill', '#e8ecf5').style('font-size', 'clamp(14px, 1.25vw, 16px)');
  g.selectAll('.domain, .tick line').style('stroke', 'rgba(255,255,255,0.12)');

  g.append('g')
    .call(d3.axisLeft(y).ticks(4).tickFormat((d) => {
      if (Math.abs(d) < 1e-9) return '0';
      const value = decimals === 2 ? d3.format('.2f')(Math.abs(d)) : d3.format('.1f')(Math.abs(d));
      return `${d > 0 ? '+' : '−'}${value.replace('.', DEC_SEP)}`;
    }))
    .selectAll('text').style('fill', '#e8ecf5').style('font-size', 'clamp(13px, 1.15vw, 15px)');
  g.selectAll('.domain').style('stroke', 'none');
  g.selectAll('.tick line').style('stroke', 'rgba(255,255,255,0.06)');
}

/* Línea discontinua del cero: separa hawkish de dovish. */
function drawZeroLine(g, y, innerW) {
  g.append('line')
    .attr('x1', 0).attr('x2', innerW)
    .attr('y1', y(0)).attr('y2', y(0))
    .style('stroke', 'rgba(255,255,255,0.15)')
    .style('stroke-dasharray', '4,4');
}

/* Degradado azul → oro → azul del trazo. Devuelve el id para el `stroke`. */
function drawSeriesGradient(svg) {
  const gradientId = 'lineGrad';
  const gradient = svg.append('defs').append('linearGradient')
    .attr('id', gradientId).attr('x1', '0%').attr('x2', '100%');
  gradient.append('stop').attr('offset', '0%').attr('stop-color', '#8ab4f8');
  gradient.append('stop').attr('offset', '50%').attr('stop-color', '#ffd76a');
  gradient.append('stop').attr('offset', '100%').attr('stop-color', '#8ab4f8');
  return gradientId;
}

/* Trazo de la serie, con un punto por año; los años sin muestra dejan hueco
   (`defined`). Se dibuja completo y se revela con el dashoffset del scroll. */
function drawSeriesLine(g, fullTimeline, x, y, gradientId) {
  const line = d3.line()
    .defined((d) => d.value !== null)
    .x((d) => x(d.date))
    .y((d) => y(d.value))
    .curve(d3.curveLinear);
  const path = g.append('path')
    .datum(fullTimeline)
    .attr('fill', 'none')
    .attr('stroke', `url(#${gradientId})`)
    .attr('stroke-width', 2.5)
    .attr('d', line);
  const totalLen = path.node().getTotalLength();
  path.attr('stroke-dasharray', totalLen).attr('stroke-dashoffset', totalLen);
  return { path, totalLen };
}

/* La chispa que recorre la curva: halo, núcleo y el año flotante. */
function drawSpark(g) {
  const spark = g.append('g')
    .attr('class', 'timeline-spark')
    .attr('opacity', 0)
    .attr('aria-hidden', 'true');
  spark.append('circle').attr('class', 'timeline-spark-halo').attr('r', 9);
  spark.append('circle').attr('class', 'timeline-spark-core').attr('r', 3.2);
  const sparkYear = g.append('text')
    .attr('class', 'timeline-spark-year')
    .attr('text-anchor', 'middle')
    .attr('aria-hidden', 'true');
  return { spark, sparkYear };
}

/* Peine de reuniones: una marca por cada una de las 132 reuniones, repartida
   en el tramo de su año. Es la densidad real del corpus, no decoración. */
function getMeetingTicks(series, x, innerW) {
  const meetingData = [];
  series.forEach((row) => {
    const cx = x(row.date);
    const half = innerW / (2 * Math.max(1, series.length - 1));
    const count = Math.max(0, Number(row.reuniones) || 0);
    for (let k = 0; k < count; k += 1) {
      meetingData.push({ cx: cx - half + ((k + 0.5) / count) * 2 * half });
    }
  });
  return meetingData;
}

function drawMeetingTicks(g, meetingData, innerH) {
  return g.append('g')
    .attr('class', 'timeline-meetings')
    .attr('aria-hidden', 'true')
    .selectAll('line')
    .data(meetingData)
    .enter()
    .append('line')
    .attr('x1', (d) => d.cx).attr('x2', (d) => d.cx)
    .attr('y1', innerH - 8).attr('y2', innerH - 2)
    .style('stroke', 'rgba(255,255,255,0.13)')
    .style('stroke-width', 1.5);
}

const toneColor = (d) => d.value > 0 ? '#ffd76a' : d.value < 0 ? '#8ab4f8' : '#cfd6e4';

/* Puntos anuales: atenidos hasta que la chispa los alcanza, para que el
   gráfico se CONSTRUYA con el scroll en vez de estar montado debajo. */
function drawSeriesPoints(g, series, x, y) {
  return g.append('g').attr('class', 'timeline-points')
    .selectAll('circle')
    .data(series)
    .enter()
    .append('circle')
    .attr('class', 'timeline-point')
    .attr('cx', (d) => x(d.date))
    .attr('cy', (d) => y(d.value))
    .attr('r', 4)
    .style('fill', toneColor)
    .style('stroke', '#0a0e1a')
    .style('stroke-width', 2)
    .style('opacity', 0.16);
}

/* Accesibilidad y teclado de los puntos. El nombre accesible y el <title>
   salen de la MISMA cadena: si divergen, Lighthouse marca los once años como
   label-content-name-mismatch. */
function annotateSeriesPoints(points, rows, selectedYear) {
  const yearButtons = points.nodes();
  yearButtons.forEach((point, index) => {
    point.setAttribute('role', 'button');
    point.setAttribute('tabindex', index === 0 ? '0' : '-1');
    point.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
    point.setAttribute('aria-label', annualPointLabel(point.__data__));
  });
  bindAnnualPointInteractions(yearButtons, rows, (row) => renderAnnualDetail(document, row), selectedYear);
  points.append('title').text(annualPointLabel);
}

/* Valores sobre cada punto. En pantallas estrechas solo se rotula un año de
   cada dos: 11 etiquetas de 5 caracteres no caben en 300 px y se pisaban. */
function drawValueLabels(g, series, x, y, decimals, width) {
  const labelEvery = width < 520 ? 2 : 1;
  return g.append('g').attr('class', 'timeline-values')
    .selectAll('text')
    .data(series.filter((_, index) => index % labelEvery === 0))
    .enter()
    .append('text')
    .attr('x', (d) => x(d.date))
    .attr('y', (d) => y(d.value) + (d.value >= 0 ? -10 : 16))
    .attr('text-anchor', 'middle')
    .style('fill', 'rgba(232,236,245,0.62)')
    .style('font', '600 10px var(--font-body)')
    .style('font-variant-numeric', 'tabular-nums')
    .style('opacity', 0.08)
    .text((d) => `${d.value >= 0 ? '+' : '−'}${dec(Math.abs(d.value), decimals)}`);
}

/* Rótulos de dirección, al extremo DERECHO: a la izquierda chocaban con el
   primer tick del eje; abajo, con el peine de reuniones (auditoría móvil). */
function drawDirectionLabels(g, innerW, innerH) {
  g.append('text')
    .attr('class', 'timeline-direction timeline-direction--high')
    .attr('x', innerW).attr('y', 12).attr('text-anchor', 'end')
    .text(tr('Hawkish · señal restrictiva +'));
  g.append('text')
    .attr('class', 'timeline-direction timeline-direction--low')
    .attr('x', innerW).attr('y', innerH + 26).attr('text-anchor', 'end')
    .text(tr('Dovish · señal expansiva −'));
}

/* Año que marca la chispa: el último punto anual ALCANZADO por ella, no una
   interpolación por posición (los datos van a julio y el eje sobra por los
   extremos, así que x/innerW desalineaba el rótulo). */
function getSparkYear(tipX, series, x, fallbackYear) {
  let year = fallbackYear;
  let value = 0;
  for (let i = 0; i < series.length; i += 1) {
    if (tipX >= x(series[i].date) - 0.5) {
      year = series[i].year;
      value = series[i].value;
    } else break;
  }
  return { year, value };
}

/* ── Formación con partículas (ADR 0022) ────────────────────────────────
 * Canvas sobre el área del gráfico: el SVG manda en la geometría (viewBox) y
 * el canvas se dibuja en esas mismas coordenadas escaladas, así las
 * columnas de partículas nacen alineadas con los ejes y la curva que luego
 * las reemplaza. Una pasada por clase; sin puntero (el SVG sigue recibiendo
 * los clics de los puntos por debajo). */

/* Crea la capa si el módulo puro ya llegó y el movimiento es bienvenido.
   Mismo criterio en cada build: el canvas vive en el contenedor que
   buildTimeline vacía, así que se recrea con la geometría vigente. */
function createFormationLayer(ctx, container, layout, x, y) {
  const api = formationApiNow();
  const caption = document.getElementById('formationCaption');
  if (!caption || !api || prefersReducedMotion()) {
    if (caption) caption.hidden = true;
    return null;
  }
  const series = ctx.corpusSeries;
  const canvas = document.createElement('canvas');
  canvas.className = 'timeline-formation-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  container.appendChild(canvas);
  const layer = {
    api,
    canvas,
    ctx2d: canvas.getContext('2d'),
    formation: api.buildFormationParticles(series, {
      innerW: layout.innerW,
      innerH: layout.innerH,
      zeroY: y(0),
      xForYear: (year) => x(new Date(year, 6, 1)),
      yearStep: series.length > 1
        ? (x(series[series.length - 1].date) - x(series[0].date)) / (series.length - 1)
        : layout.innerW / 10,
    }),
    layout,
    caption,
    captionIndex: -1,
    slide: { x: 0, y: 0 },
    dirty: false,
  };
  caption.hidden = false;
  return layer;
}

function clearFormationCanvas(layer) {
  if (!layer.dirty || !layer.ctx2d || !layer.canvas) return;
  layer.dirty = false;
  layer.ctx2d.setTransform(1, 0, 0, 1, 0, 0);
  layer.ctx2d.clearRect(0, 0, layer.canvas.width, layer.canvas.height);
}

/* Un frame de la nube: tiñe por clase, asienta con stagger y deja derivar.
   El radio nace en px CSS y se pasa a unidades del viewBox (que se encoge
   en móvil), con un extra suave cuando cada punto agrupa varias filas. */
function drawFormation(layer, phases, timeSec) {
  const { canvas, ctx2d, formation, layout, api, slide } = layer;
  if (!canvas || !ctx2d || !canvas.clientWidth || !canvas.clientHeight) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(canvas.clientWidth * dpr);
  const height = Math.round(canvas.clientHeight * dpr);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const scaleX = width / layout.width;
  const scaleY = height / layout.height;
  ctx2d.setTransform(scaleX, 0, 0, scaleY, layout.margin.left * scaleX, layout.margin.top * scaleY);
  ctx2d.clearRect(-layout.margin.left, -layout.margin.top, layout.width, layout.height);
  const unit = layout.width / canvas.clientWidth;
  const baseRadius = 1.25 * Math.pow(formation.factor, 0.35) * unit;
  formation.byClass.forEach((particles, cls) => {
    const style = api.formationStyleAt(cls, phases);
    if (style.alpha <= 0.01 || !particles.length) return;
    ctx2d.globalAlpha = style.alpha;
    ctx2d.fillStyle = `rgb(${style.color[0]},${style.color[1]},${style.color[2]})`;
    ctx2d.beginPath();
    particles.forEach((particle) => {
      api.particlePositionAt(particle, phases.settle, timeSec, slide);
      const radius = baseRadius * particle.sizeJitter;
      ctx2d.moveTo(slide.x + radius, slide.y);
      ctx2d.arc(slide.x, slide.y, radius, 0, Math.PI * 2);
    });
    ctx2d.fill();
  });
  ctx2d.globalAlpha = 1;
  layer.dirty = true;
}

/* Caption narrativo de cada tiempo: texto nuevo con una entrada suave. No es
   aria-live: la nota del gráfico y el detalle anual ya cuentan esto a quien
   usa lector de pantalla; aquí solo cambia lo visible, sin anunciar. */
function updateFormationCaption(layer, index) {
  if (!layer || layer.captionIndex === index) return;
  layer.captionIndex = index;
  const stepEl = layer.caption.querySelector('.formation-step');
  let textEl = stepEl ? stepEl.nextElementSibling : null;
  if (!textEl && stepEl) {
    textEl = document.createElement('span');
    stepEl.after(textEl);
  }
  if (stepEl) {
    stepEl.textContent = tr('{n} · {label}', {
      n: String(index + 1).padStart(2, '0'),
      label: FORMATION_CAPTION_LABELS()[index],
    });
  }
  if (textEl) textEl.textContent = formationCaptionText(index, layer.formation);
  if (typeof layer.caption.animate === 'function') {
    layer.caption.animate(
      [{ opacity: 0.2, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 450, easing: 'ease-out' },
    );
  }
}

/* El frame de scroll: mueve el dashoffset, la chispa, el año flotante y
   enciende lo que la chispa ya pasó. Todo sale de un único `progress`. */
function createTimelineRender(scene) {
  return (progress) => {
    if (!scene.path) return;
    const { state } = scene;
    const clamped = Math.max(0, Math.min(1, progress));
    state.progress = clamped;
    const layer = state.formationLayer || null;
    const phases = layer ? layer.api.formationAt(clamped) : null;
    state.lastPhases = phases;
    /* La chispa dibuja en su ventana final cuando hay formación; sin capa,
       identidad (comportamiento histórico) salvo el gráfico ya completo. */
    const line = phases ? phases.line : (state.staticComplete ? 1 : clamped);
    const drawn = line * scene.totalLen;
    scene.path.attr('stroke-dashoffset', scene.totalLen - drawn);
    const tip = scene.path.node().getPointAtLength(drawn);
    const tipX = tip.x;
    const sparkVisible = !state.staticComplete && line > 0.004;
    scene.spark
      .attr('transform', `translate(${tip.x},${tip.y})`)
      .attr('opacity', sparkVisible ? 1 : 0);
    const { year, value } = getSparkYear(tipX, scene.series, scene.x, PERIOD_START);
    scene.sparkYear
      .attr('x', Math.max(16, Math.min(scene.innerW - 16, tipX)))
      .attr('y', value >= 0
        ? Math.min(scene.innerH - 14, tip.y + 24)
        : Math.max(14, tip.y - 22))
      .attr('opacity', sparkVisible ? 1 : 0)
      .text(String(year));
    const lit = (cx) => cx <= tipX + 0.5;
    /* Antes de la ventana de la chispa, puntos y valores esperan ocultos:
       lo que se ve son las partículas contando su parte de la historia. */
    const preLine = Boolean(layer) && line <= 0;
    scene.points.style('opacity', (d) => (preLine ? 0 : (lit(scene.x(d.date)) ? 0.95 : 0.16)));
    scene.valueLabels.style('opacity', (d) => (preLine ? 0 : (lit(scene.x(d.date)) ? 1 : 0.08)));
    scene.meetingTicks.style('stroke', (d) =>
      (!preLine && lit(d.cx) ? 'rgba(255,215,106,0.75)' : 'rgba(255,255,255,0.13)'));
    if (layer) {
      updateFormationCaption(layer, phases.captionIndex);
      if (phases.fade < 1) drawFormation(layer, phases, performance.now() / 1000);
      else clearFormationCanvas(layer);
    }
  };
}

/* Dibuja (o redibuja) el gráfico entero dentro de #timelineContainer.
 * Se llama al entrar en Resultados (`once`), al redimensionar y en el
 * refresh de ScrollTrigger. El estado que sobrevive entre llamadas va en
 * `state`; lo demás se reconstruye desde cero, como antes. */
function buildTimeline(ctx) {
  const { state } = ctx;
  const container = document.getElementById('timelineContainer');
  if (!container) return;
  const selectedYear = ctx.yearSelect?.value || String(PERIOD_START);

  if (state.built) d3.select(container).selectAll('*').remove();
  state.built = true;
  const layout = getTimelineLayout(getViewportSize());
  const { width, height, margin, innerW, innerH } = layout;

  const series = ctx.corpusSeries;
  const byYearSeries = new Map(series.map((row) => [row.year, row]));
  const copy = SERIES_COPY;

  if (ctx.noteEl) ctx.noteEl.innerHTML = copy.note(corpusSummary());
  if (ctx.timelineDetail) {
    ctx.timelineDetail.setAttribute('aria-describedby', 'timelineSelectedSummary timelineCompositionText');
  }

  const svg = d3.select(container)
    .append('svg')
    .attr('width', width)
    .attr('height', height)
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('role', 'group')
    .attr('aria-label', copy.aria)
    .attr('aria-describedby', 'timelineNote')
    .style('max-width', '100%')
    .style('height', 'auto');

  const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
  const { x, y } = createTimelineScales(series, innerW, innerH);
  const decimals = 2;

  drawTimelineAxes(g, x, y, width, innerH, decimals);
  drawZeroLine(g, y, innerW);
  const gradientId = drawSeriesGradient(svg);

  const fullTimeline = ctx.years.map((year) => {
    const row = byYearSeries.get(year);
    return row || { year, date: new Date(year, 6, 1), value: null, hasSample: false };
  });
  const { path, totalLen } = drawSeriesLine(g, fullTimeline, x, y, gradientId);
  state.path = path;
  state.totalLen = totalLen;

  const { spark, sparkYear } = drawSpark(g);
  const meetingTicks = drawMeetingTicks(g, getMeetingTicks(series, x, innerW), innerH);
  const points = drawSeriesPoints(g, series, x, y);
  annotateSeriesPoints(points, series, selectedYear);
  const valueLabels = drawValueLabels(g, series, x, y, decimals, width);
  drawDirectionLabels(g, innerW, innerH);

  /* Formación (ADR 0022): capa de partículas si el payload diferido ya
     llegó. La geometría queda guardada para crearla sin reconstruir si el
     módulo llega tarde (settleFormationApi). */
  state.timelineGeom = { layout, x, y };
  state.staticComplete = prefersReducedMotion() || state.formationFailed;
  state.formationLayer = createFormationLayer(ctx, container, layout, x, y);

  gsap.to(container, { opacity: 1, duration: 0.3 });
  state.render = createTimelineRender({
    path, totalLen, series, x, innerW, innerH, spark, sparkYear, points, valueLabels, meetingTicks, state,
  });
  /* Tras reconstruir (resize/idioma/módulo tardío) el frame vigente manda:
     sin esto, el gráfico volvía al progress 0 hasta el próximo scroll. */
  state.render(Math.max(state.progress || 0, state.formationAutoP || 0));

  ctx.syncPinHeight();
  if (!state.pinRefreshScheduled) {
    state.pinRefreshScheduled = true;
    requestAnimationFrame(() => {
      state.pinRefreshScheduled = false;
      ScrollTrigger.refresh();
    });
  }
}

/* Construcción del gráfico: espera a d3 (una sola vez, cacheado) y avisa si
   no llega. `pending` evita dos builds simultáneos si el trigger y el refresh
   del pin coinciden antes de que termine la descarga. */
function createRequestBuild(ctx) {
  /* El gráfico necesita d3; el resto de la sección no. Se pide al acercarse
     (IntersectionObserver con 1,5 pantallas de margen) y, si el lector llega
     antes de que termine la descarga, el build espera a la promesa. */
  const requestBuild = () => {
    /* built también frena: el disparo anticipado (IntersectionObserver) y
       el ScrollTrigger de respaldo pueden pedir el mismo build; sin esta
       guarda el segundo reconstruiría el gráfico con el lector encima. */
    if (ctx.state.pending || ctx.state.built) return;
    ctx.state.pending = true;
    loadD3()
      .then(() => {
        ctx.state.pending = false;
        buildTimeline(ctx);
        if (typeof ctx.kickFormationLoad === 'function') ctx.kickFormationLoad();
      })
      .catch((error) => {
        ctx.state.pending = false;
        /* Mismo trato que el arranque diferido: se avisa y la página sigue. */
        console.warn('Línea de tiempo sin d3:', error);
      });
  };
  return requestBuild;
}

/* Serie anual del corpus H/D/N y el selector de año. Se calcula al montar la
   sección (no necesita d3). */
function collectTimelineData() {
  /* Antes era d3.range(): este módulo se monta antes de que d3 exista, así que
     el rango se calcula con Array.from (mismos valores, sin dependencia). */
  const years = Array.from({ length: PERIOD_END - PERIOD_START + 1 }, (_, index) => PERIOD_START + index);
  const noteEl = document.getElementById('timelineNote');

  /* ── Serie A: corpus H/D/N analizable (window.CORPUS.anios) ─────────── */
  const corpusSeries = corpusYears()
    .filter((row) => years.includes(row.anio))
    .map((row) => ({
      year: row.anio,
      date: new Date(row.anio, 6, 1),
      value: Number(row.tono),
      h: row.h,
      d: row.d,
      n_: row.n_,
      total: row.n,
      reuniones: row.reuniones,
    }));
  const timelineDetail = document.getElementById('timelineDetail');
  const yearSelect = /** @type {HTMLSelectElement|null} */ (document.getElementById('timelineYearSelect'));
  if (yearSelect) {
    yearSelect.innerHTML = '';
    corpusSeries.forEach((row) => {
      const option = document.createElement('option');
      option.value = String(row.year);
      option.textContent = String(row.year);
      yearSelect.appendChild(option);
    });
  }
  renderAnnualDetail(document, corpusSeries.find((row) => row.year === PERIOD_START));
  return { years, corpusSeries, noteEl, timelineDetail, yearSelect };
}

/* Alto mínimo del contenedor fijado (el pin necesita saber cuánto mide su
   contenido para no recortarlo en pantallas bajas). */
function createTimelinePinSync(timelineTitle, pinWrapper) {
  return () => {
    /** @type {(HTMLElement|null)[]} */
    const contentBlocks = [
      timelineTitle,
      document.getElementById('timelineNote'),
      document.getElementById('timelineContainer'),
      document.querySelector('.timeline-next'),
      document.getElementById('timelineDetail'),
    ];
    const contentHeight = contentBlocks
      .filter((element) => element !== null)
      .reduce((total, element) => total + element.getBoundingClientRect().height, 0);
    pinWrapper.style.minHeight = `${Math.max(window.innerHeight, contentHeight + window.innerHeight * 0.16)}px`;
  };
}

/* Pide d3 cuando `#stageResults` está a menos de 1,5 pantallas: para cuando
   el lector llega al gráfico ya está descargado y evaluado. IntersectionObserver
   en vez de un ScrollTrigger a propósito: así no se añade un trigger más a la
   lista ordenada que gobierna el relato (y `npm run fp:dom` sigue contando 37). */
function isTimelineNear() {
  const section = document.getElementById('stageResults');
  if (!section) return false;
  const rect = section.getBoundingClientRect();
  /* Mismo margen que el observer: 1,5 pantallas por arriba y por abajo. */
  return rect.top < window.innerHeight * 2.5 && rect.bottom > -window.innerHeight * 1.5;
}

function prefetchD3OnApproach(onApproach) {
  const target = document.getElementById('stageResults');
  if (!target || typeof IntersectionObserver === 'undefined') return;
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    loadD3().catch(() => { /* el build vuelve a intentarlo y avisa */ });
    if (typeof onApproach === 'function') onApproach();
  }, { rootMargin: '150% 0px 150% 0px' });
  observer.observe(target);
}

export function initTimeline() {
  const timelineTitle = /** @type {HTMLElement|null} */ (document.querySelector('[data-timeline-title]'));
  const resultsTimeline = document.getElementById('stageTimeline');
  const pinWrapper = /** @type {HTMLElement|null} */ (document.querySelector('.timeline-pin-wrapper'));
  if (!resultsTimeline || !pinWrapper || !timelineTitle) return;

  const syncTimelinePinHeight = createTimelinePinSync(timelineTitle, pinWrapper);
  syncTimelinePinHeight();
  window.addEventListener('resize', syncTimelinePinHeight);
  ScrollTrigger.addEventListener('refresh', syncTimelinePinHeight);
  window.__timelineResizeCleanup = () => ScrollTrigger.removeEventListener('refresh', syncTimelinePinHeight);

  gsap.fromTo(timelineTitle,
    { opacity: 0, y: 20 },
    {
      opacity: 1, y: 0,
      duration: 0.8,
      ease: 'cinematicOut',
      scrollTrigger: { trigger: timelineTitle, start: 'top 88%', toggleActions: 'play none none reverse' }
    }
  );


  /* Estado que sobrevive a cada reconstrucción. `render` es lo que el
     ScrollTrigger del pin llama en cada frame; empieza en no-op porque el
     gráfico todavía no existe. */
  /** @type {{ built: boolean, pending: boolean, path: any, totalLen: number, render: (progress: number) => void, pinRefreshScheduled: boolean, progress: number, formationLayer: any, formationFailed: boolean, formationVisible: boolean, driftRaf: number, lastPhases: any, timelineGeom: any, staticComplete: boolean, scrubProgress: number, formationAutoP: number, formationAutoStarted: boolean, formationAutoPending: boolean }} */
  const state = {
    built: false,
    pending: false,
    path: null,
    totalLen: 0,
    render: () => {},
    pinRefreshScheduled: false,
    progress: 0,
    formationLayer: null,
    formationFailed: false,
    formationVisible: false,
    driftRaf: 0,
    lastPhases: null,
    timelineGeom: null,
    staticComplete: false,
    scrubProgress: 0,
    formationAutoP: 0,
    formationAutoStarted: false,
    formationAutoPending: false,
  };
  /* Los datos de la serie se calculan aquí (no necesitan d3); el gráfico se
     construye después, cuando d3 está descargado. */
  const ctx = {
    ...collectTimelineData(),
    state,
    syncPinHeight: syncTimelinePinHeight,
    kickFormationLoad: () => {},
    startFormationAutoplay: () => {},
  };

  wireFormation(ctx, syncTimelinePinHeight);

  /* Deriva ambiental: rAF solo mientras la sección es visible y quedan
     partículas en escena. El scrub dibuja en render(); esto anima el
     flotado entre frames del pin. */
  ctx.state.driftRaf = requestAnimationFrame(function driftTick() {
    ctx.state.driftRaf = requestAnimationFrame(driftTick);
    const layer = ctx.state.formationLayer;
    const phases = ctx.state.lastPhases;
    if (layer && phases && phases.fade < 1 && ctx.state.formationVisible) {
      drawFormation(layer, phases, performance.now() / 1000);
    }
  });
  if (typeof IntersectionObserver !== 'undefined') {
    const formationVisibility = new IntersectionObserver((entries) => {
      ctx.state.formationVisible = entries.some((entry) => entry.isIntersecting);
    });
    const formationTarget = document.getElementById('stageTimeline');
    if (formationTarget) formationVisibility.observe(formationTarget);
  }

  const requestBuild = createRequestBuild(ctx);

  /* Intercambio de idioma en caliente: si el gráfico ya existe se redibuja
     con el idioma vigente (mismo camino que el resize); si no, nace ya en el
     idioma nuevo cuando el lector llega a la sección. */
  onLanguageChange(() => {
    if (ctx.state.built) buildTimeline(ctx);
    syncTimelinePinHeight();
  });

  prefetchD3OnApproach(() => ctx.kickFormationLoad());

  wireTimelineScroll(ctx, requestBuild);
}

/* Formación (ADR 0022 + enmienda ADR 0023): al acercarse se pide el payload
   diferido; al llegar se monta la capa sobre la geometría ya construida (sin
   reconstruir el SVG) y se repinta el frame vigente; si falla, el gráfico
   queda completo y estático, como si la secuencia no existiera. El autoplay
   (0023) reproduce la secuencia en ~8 s al fijarse el panel: el progreso
   efectivo es el máximo entre autoplay y scrub, no se repite en esta carga
   y con reduced-motion no arranca. */
function wireFormation(ctx, syncTimelinePinHeight) {
  /* Formación (ADR 0022): al acercarse se pide el payload diferido. Al
     llegar se monta la capa sobre la geometría ya construida (sin
     reconstruir el SVG) y se repinta el frame vigente; si falla, el gráfico
     queda completo y estático, como si la secuencia no existiera. */
  const settleFormationApi = (api) => {
    if (!api) {
      ctx.state.formationFailed = true;
      if (ctx.state.built && ctx.state.progress < 0.88) buildTimeline(ctx);
      return;
    }
    if (!ctx.state.built || ctx.state.formationLayer || prefersReducedMotion()) return;
    const container = document.getElementById('timelineContainer');
    const geom = ctx.state.timelineGeom;
    if (!container || !geom) return;
    ctx.state.formationLayer = createFormationLayer(ctx, container, geom.layout, geom.x, geom.y);
    if (ctx.state.formationLayer) {
      ctx.state.render(Math.max(ctx.state.progress || 0, ctx.state.formationAutoP || 0));
      syncTimelinePinHeight();
      /* El caption recién visible agranda el tramo fijado: sin refresh, el
         fin del pin queda calculado con el alto anterior. */
      requestAnimationFrame(() => ScrollTrigger.refresh());
      if (ctx.state.formationAutoPending) {
        ctx.state.formationAutoPending = false;
        startFormationAutoplay();
      }
    }
  };
  const kickFormationLoad = () => { loadFormationModule().then(settleFormationApi); };
  ctx.kickFormationLoad = kickFormationLoad;

  /* Autoplay de la formación (enmienda ADR 0023): al fijarse el panel, la
     secuencia se reproduce sola en ~8 s, sin pedir scroll. El progreso
     efectivo es el máximo entre el autoplay y el scrub: si el lector
     scrollea más rápido, la secuencia cede sin saltar atrás; una vez
     reproducida no se repite en esta carga. Con reduced-motion no arranca
     (el gráfico va completo, como hasta ahora). */
  const startFormationAutoplay = () => {
    if (ctx.state.formationAutoStarted || prefersReducedMotion()) return;
    if (!ctx.state.formationLayer) {
      ctx.state.formationAutoPending = true;
      return;
    }
    ctx.state.formationAutoStarted = true;
    const proxy = { p: ctx.state.formationAutoP || 0 };
    gsap.to(proxy, {
      p: 1,
      duration: 8 * (1 - proxy.p),
      ease: 'none',
      onUpdate: () => {
        ctx.state.formationAutoP = proxy.p;
        ctx.state.render(Math.max(proxy.p, ctx.state.scrubProgress || 0));
      },
    });
  };
  ctx.startFormationAutoplay = startFormationAutoplay;
}

/* Triggers de la sección: uno construye el gráfico al entrar, el otro fija el
   panel mientras dura la lectura. Se crean en el MISMO orden que antes de
   partir el módulo (el pin cambia la altura del documento). */
function wireTimelineScroll(ctx, requestBuild) {
  /* Construcción anticipada: al acercarse a 1,5 pantallas el gráfico ya
     existe cuando el pin se monta, en vez de pagar d3 + SVG con el lector
     en el umbral del tramo (tirón medido en `perf:timeline-build`). El
     ScrollTrigger de abajo queda como respaldo sin IntersectionObserver. */
  if (typeof IntersectionObserver !== 'undefined') {
    const earlyBuild = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      earlyBuild.disconnect();
      ctx.kickFormationLoad();
      requestBuild();
    }, { rootMargin: '150% 0px 150% 0px' });
    const pinTarget = document.getElementById('stageTimeline');
    if (pinTarget) earlyBuild.observe(pinTarget);
  }

  ScrollTrigger.create({
    trigger: '#stageResults',
    start: 'top 85%',
    once: true,
    onEnter: () => requestBuild(),
  });

  let timelineResizeT;
  window.addEventListener('resize', () => {
    clearTimeout(timelineResizeT);
    timelineResizeT = setTimeout(() => {
      if (ctx.state.built) buildTimeline(ctx);
    }, 200);
  });

  ScrollTrigger.create({
    trigger: '#stageTimeline',
    start: 'top top',
    end: 'bottom bottom',
    pin: '.timeline-pin-wrapper',
    /* 0,5 en vez de 1: con scrub=1 el trazo perseguía al dedo con ~1 s de
       retraso y, al scrollear a saltos (teclado/barra), la escena se veía
       quieta un instante antes de reaccionar — justo en el clímax. */
    scrub: 0.5,
    onEnter: () => ctx.startFormationAutoplay(),
    onEnterBack: () => ctx.startFormationAutoplay(),
    onUpdate: (self) => {
      ctx.state.scrubProgress = self.progress;
      ctx.state.render(Math.max(self.progress, ctx.state.formationAutoP || 0));
    },
    /* Un refresh NO debe construir el gráfico por su cuenta: el primer
       ScrollTrigger.refresh() del arranque lo hacía y arrastraba los 273 KiB de
       d3 a la ruta de carga, que es justo lo que se está evitando. Solo se
       construye si el lector ya está cerca (o dentro) de la sección. */
    onRefresh: () => {
      if (!ctx.state.built && isTimelineNear()) requestBuild();
    },
  });
}
