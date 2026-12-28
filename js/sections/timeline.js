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
/* Misma URL (query incluida) que en main.js: con specifiers distintos el
   navegador instancia DOS módulos viewport.js, cada uno con su snapshot. */
import { getViewportSize } from '../core/viewport.js?v=2';
import { PERIOD_START, PERIOD_END, PERIOD_DATE_START, PERIOD_DATE_END } from '../core/period.js';
import { corpusYears, corpusSummary, corpusAnalyzableTotal } from '../core/utils.js';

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
  summary.textContent = `${total.toLocaleString('es-CL')} intervenciones H/D/N · ${Number(row.reuniones || 0).toLocaleString('es-CL')} reuniones · señal textual ${tone >= 0 ? '+' : '−'}${Math.abs(tone).toFixed(3).replace('.', ',')}`;
  composition.textContent = `Hawkish ${hawkish.toLocaleString('es-CL')} · Dovish ${dovish.toLocaleString('es-CL')} · Neutral ${neutral.toLocaleString('es-CL')}`;
  if (shareSummary) {
    const share = (value) => `${total ? ((value / total) * 100).toFixed(1).replace('.', ',') : '0,0'} %`;
    shareSummary.textContent = `Participación del año · Hawkish ${share(hawkish)} · Dovish ${share(dovish)} · Neutral ${share(neutral)}`;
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
  const signal = `${tone >= 0 ? '+' : '−'}${Math.abs(tone).toFixed(3).replace('.', ',')}`;
  return `${year}: señal textual ${signal} · ${total.toLocaleString('es-CL')} intervenciones (H ${hawkish.toLocaleString('es-CL')} / D ${dovish.toLocaleString('es-CL')} / N ${neutral.toLocaleString('es-CL')}) · ${Number(row.reuniones || 0).toLocaleString('es-CL')} reuniones`;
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
  const neutralShare = analyzableRows ? ((summary.neutral / analyzableRows) * 100).toFixed(1).replace('.', ',') : '—';
  return `Cada punto calcula <strong>(hawkish − dovish) / total H/D/N del año</strong>; incluye las intervenciones neutrales. ` +
    `La serie suma ${analyzableRows.toLocaleString('es-CL')} intervenciones clasificables; el archivo bruto contiene ${summary?.filas?.toLocaleString('es-CL') ?? '9.725'} filas y ${undecidableRows} no decidible queda fuera. ` +
    `Neutrales en el universo clasificable: ${neutralShare} %. H/D/N es señal textual, no una medición de la decisión efectiva; el score del modelo no está calibrado.`;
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
  aria: 'Señal textual anual del corpus: (hawkish − dovish) sobre el total de intervenciones H/D/N clasificables de cada año',
  note: getTimelineNote,
};

export function initTimeline() {
  const timelineTitle = document.querySelector('[data-timeline-title]');
  const resultsTimeline = document.getElementById('stageTimeline');
  const pinWrapper = document.querySelector('.timeline-pin-wrapper');
  if (!resultsTimeline || !pinWrapper || !timelineTitle) return;

  const syncTimelinePinHeight = () => {
    const contentBlocks = [
      timelineTitle,
      document.getElementById('timelineNote'),
      document.getElementById('timelineContainer'),
      document.querySelector('.timeline-next'),
      document.getElementById('timelineDetail'),
    ];
    const contentHeight = contentBlocks
      .filter(Boolean)
      .reduce((total, element) => total + element.getBoundingClientRect().height, 0);
    pinWrapper.style.minHeight = `${Math.max(window.innerHeight, contentHeight + window.innerHeight * 0.16)}px`;
  };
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

  const years = d3.range(PERIOD_START, PERIOD_END + 1);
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
  const yearSelect = document.getElementById('timelineYearSelect');
  const timelineRows = corpusSeries;
  if (yearSelect) {
    yearSelect.innerHTML = '';
    timelineRows.forEach((row) => {
      const option = document.createElement('option');
      option.value = String(row.year);
      option.textContent = String(row.year);
      yearSelect.appendChild(option);
    });
  }
  renderAnnualDetail(document, timelineRows.find((row) => row.year === PERIOD_START));
  let timelineBuilt = false;
  let timelinePath = null;
  let timelineTotalLen = 0;
  let render = () => {};
  let pinRefreshScheduled = false;

  function buildTimeline() {
    const container = document.getElementById('timelineContainer');
    if (!container) return;
    const selectedYear = yearSelect?.value || String(PERIOD_START);

    if (timelineBuilt) d3.select(container).selectAll('*').remove();
    timelineBuilt = true;
    const vp = getViewportSize();
    const shortViewport = vp.height < 620;
    const width = Math.min(1060, vp.width - 40);
    const height = shortViewport
      ? Math.max(230, Math.min(300, vp.height - 132))
      : 320;
    const margin = shortViewport
      ? { top: 24, right: 18, bottom: 44, left: 46 }
      : { top: 40, right: 30, bottom: 60, left: 56 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const series = corpusSeries;
    const byYearSeries = new Map(series.map((row) => [row.year, row]));
    const copy = SERIES_COPY;

    if (noteEl) noteEl.innerHTML = copy.note(corpusSummary());
    if (timelineDetail) timelineDetail.setAttribute('aria-describedby', 'timelineSelectedSummary timelineCompositionText');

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

    const x = d3.scaleTime().domain([PERIOD_DATE_START, PERIOD_DATE_END]).range([0, innerW]);

    /* Escala Y honesta: se ajusta al rango REAL de la serie que se dibuja.
       El corpus vive en ±0,25 (mayormente neutral), la muestra en ±0,9. Antes
       ambas se dibujaban sobre ±1 y el corpus parecía una línea muerta. */
    const extent = d3.max(series, (row) => Math.abs(row.value)) || 0.1;
    const y = d3.scaleLinear()
      .domain([-extent, extent])
      .nice(5)
      .range([innerH, 0]);
    const decimals = 2;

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
        return `${d > 0 ? '+' : '−'}${value}`;
      }))
      .selectAll('text').style('fill', '#e8ecf5').style('font-size', 'clamp(13px, 1.15vw, 15px)');
    g.selectAll('.domain').style('stroke', 'none');
    g.selectAll('.tick line').style('stroke', 'rgba(255,255,255,0.06)');

    g.append('line')
      .attr('x1', 0).attr('x2', innerW)
      .attr('y1', y(0)).attr('y2', y(0))
      .style('stroke', 'rgba(255,255,255,0.15)')
      .style('stroke-dasharray', '4,4');

    const gradientId = 'lineGrad';
    const gradient = svg.append('defs').append('linearGradient')
      .attr('id', gradientId).attr('x1', '0%').attr('x2', '100%');
    gradient.append('stop').attr('offset', '0%').attr('stop-color', '#8ab4f8');
    gradient.append('stop').attr('offset', '50%').attr('stop-color', '#ffd76a');
    gradient.append('stop').attr('offset', '100%').attr('stop-color', '#8ab4f8');

    const fullTimeline = years.map((year) => {
      const row = byYearSeries.get(year);
      return row || { year, date: new Date(year, 6, 1), value: null, hasSample: false };
    });
    const line = d3.line()
      .defined((d) => d.value !== null)
      .x((d) => x(d.date))
      .y((d) => y(d.value))
      .curve(d3.curveLinear);

    timelinePath = g.append('path')
      .datum(fullTimeline)
      .attr('fill', 'none')
      .attr('stroke', `url(#${gradientId})`)
      .attr('stroke-width', 2.5)
      .attr('d', line);

    timelineTotalLen = timelinePath.node().getTotalLength();
    timelinePath
      .attr('stroke-dasharray', timelineTotalLen)
      .attr('stroke-dashoffset', timelineTotalLen);

    /* ── La chispa: punto luminoso en la punta del trazo + año flotante ──
       Antes el pin solo movía el dashoffset de una línea de 2,5 px: 1,7
       pantallas de scroll con un único cambio visual tenue (medido: el 40 %
       del recorrido de Resultados sin cambio visible). Ahora el MISMO
       progress enciende la escena: chispa que recorre la curva, año que la
       acompaña, puntos y etiquetas que se iluminan a su paso y el peine de
       reuniones bajo el eje. Todo ligado al scroll (nada autónomo salvo el
       pulso del halo, solo con prefers-reduced-motion: no-preference). */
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

    /* Peine de reuniones: una marca por cada una de las 132 reuniones,
       repartida en el tramo de su año. Es la densidad real del corpus, no
       decoración: los años con más reuniones se ven más densos. */
    const meetingData = [];
    series.forEach((row) => {
      const cx = x(row.date);
      const half = innerW / (2 * Math.max(1, series.length - 1));
      const count = Math.max(0, Number(row.reuniones) || 0);
      for (let k = 0; k < count; k += 1) {
        meetingData.push({ cx: cx - half + ((k + 0.5) / count) * 2 * half });
      }
    });
    const meetingTicks = g.append('g')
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

    const toneColor = (d) => d.value > 0 ? '#ffd76a' : d.value < 0 ? '#8ab4f8' : '#cfd6e4';
    const points = g.append('g').attr('class', 'timeline-points')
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
      /* Atenuados hasta que la chispa los alcanza: el gráfico se CONSTRUYE
         con el scroll en vez de estar ya montado debajo del trazo. */
      .style('opacity', 0.16);
    const yearButtons = points.nodes();
    yearButtons.forEach((point, index) => {
      point.setAttribute('role', 'button');
      point.setAttribute('tabindex', index === 0 ? '0' : '-1');
      point.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
      point.setAttribute('aria-label', annualPointLabel(point.__data__));
    });
    bindAnnualPointInteractions(yearButtons, corpusSeries, (row) => renderAnnualDetail(document, row), selectedYear);
    points.append('title').text(annualPointLabel);

    /* Etiquetas de valor en cada punto: con la escala ajustada son legibles
       y evitan que el lector tenga que adivinar si +0,06 es mucho o poco.
       En pantallas estrechas solo se rotula un año de cada dos: 11 etiquetas
       de 5 caracteres no caben en 300 px y se pisaban («+0,060,07»). */
    const labelEvery = width < 520 ? 2 : 1;
    const valueLabels = g.append('g').attr('class', 'timeline-values')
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
      /* Igual que los puntos: apagadas hasta el paso de la chispa. */
      .style('opacity', 0.08)
      .text((d) => `${d.value >= 0 ? '+' : '−'}${Math.abs(d.value).toFixed(decimals).replace('.', ',')}`);

    /* Los rótulos de dirección van al extremo DERECHO del área: a la izquierda
       chocaban con el primer tick del eje («RESTRICTIVO +» encima de «+0,20»)
       y, en móvil, con los años del eje X. */
    g.append('text')
      .attr('class', 'timeline-direction timeline-direction--high')
      .attr('x', innerW).attr('y', 12).attr('text-anchor', 'end')
      .text('Hawkish · señal restrictiva +');
    g.append('text')
      .attr('class', 'timeline-direction timeline-direction--low')
      /* innerH+26: a innerH−6 quedaba pisado por el peine de reuniones que
         ahora vive sobre el eje (auditoría móvil). */
      .attr('x', innerW).attr('y', innerH + 26).attr('text-anchor', 'end')
      .text('Dovish · señal expansiva −');

    gsap.to(container, { opacity: 1, duration: 0.3 });
    render = (progress) => {
      if (!timelinePath) return;
      const clamped = Math.max(0, Math.min(1, progress));
      const drawn = clamped * timelineTotalLen;
      timelinePath.attr('stroke-dashoffset', timelineTotalLen - drawn);
      const tip = timelinePath.node().getPointAtLength(drawn);
      const tipX = tip.x;
      spark
        .attr('transform', `translate(${tip.x},${tip.y})`)
        .attr('opacity', clamped > 0.004 ? 1 : 0);
      /* El año es el último punto anual ALCANZADO por la chispa: cambia en
         el mismo frame en que se enciende su punto. (No se interpola por
         posición: los datos van a julio de cada año y el eje sobra por los
         extremos, así que x/innerW desalinea el rótulo.) Va al lado
         OPUESTO de la etiqueta de valor del punto —que sube con valores ≥ 0
         y baja con negativos— para que nunca se monten (medido en la
         auditoría: «2010» pisaba «+0,06»). */
      let yearNow = PERIOD_START;
      let yearValue = 0;
      for (let i = 0; i < series.length; i += 1) {
        if (tipX >= x(series[i].date) - 0.5) {
          yearNow = series[i].year;
          yearValue = series[i].value;
        } else break;
      }
      sparkYear
        .attr('x', Math.max(16, Math.min(innerW - 16, tipX)))
        .attr('y', yearValue >= 0
          ? Math.min(innerH - 14, tip.y + 24)
          : Math.max(14, tip.y - 22))
        .text(String(yearNow));
      const lit = (cx) => cx <= tipX + 0.5;
      points.style('opacity', (d) => (lit(x(d.date)) ? 0.95 : 0.16));
      valueLabels.style('opacity', (d) => (lit(x(d.date)) ? 1 : 0.08));
      meetingTicks.style('stroke', (d) =>
        (lit(d.cx) ? 'rgba(255,215,106,0.75)' : 'rgba(255,255,255,0.13)'));
    };
    syncTimelinePinHeight();
    if (!pinRefreshScheduled) {
      pinRefreshScheduled = true;
      requestAnimationFrame(() => {
        pinRefreshScheduled = false;
        ScrollTrigger.refresh();
      });
    }
  }

  ScrollTrigger.create({
    trigger: '#stageResults',
    start: 'top 85%',
    once: true,
    onEnter: buildTimeline,
  });

  let timelineResizeT;
  window.addEventListener('resize', () => {
    clearTimeout(timelineResizeT);
    timelineResizeT = setTimeout(() => {
      if (timelineBuilt) buildTimeline();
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
    onUpdate: (self) => render(self.progress),
    onRefresh: () => {
      if (!timelineBuilt) buildTimeline();
    },
  });
}
