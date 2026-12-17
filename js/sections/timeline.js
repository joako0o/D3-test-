/* timeline.js — "Orientación por año": el plano general del Acto V.
 *
 * Dos series que antes se confundían en una sola:
 *   · «Corpus completo» — tono anual del corpus de 9.725 intervenciones
 *     (window.CORPUS.anios, de data/fase-2). VIVE ENTRE ±0,25: 9 de cada 10
 *     intervenciones son neutrales, así que el promedio se queda cerca de cero.
 *   · «Fragmentos citados» — el índice exploratorio (hawkish − dovish) / total
 *     de los fragmentos de quotes.js que la pieza cita, que se mueve entre ±0,9.
 *     Es una capa visual (ilustrar cada señal), no la muestra analítica: los
 *     resultados se calculan sobre el corpus completo.
 *
 * Antes el eje era fijo ±1 para todo: la serie real parecía una línea plana
 * pegada al cero. Ahora cada modo usa una escala ajustada a SUS datos
 * (`d3.scaleLinear().domain(...).nice()`), y el eje se rotula con la métrica
 * que se está dibujando. El cambio de modo no mezcla escalas: nunca se leen
 * dos series sobre el mismo eje sin decirlo.
 *
 * Sección autocontenida: DOM + D3 + GSAP. No toca la escena 3D.
 */
/* Misma URL (query incluida) que en main.js: con specifiers distintos el
   navegador instancia DOS módulos viewport.js, cada uno con su snapshot. */
import { getViewportSize } from '../core/viewport.js?v=2';
import { PERIOD_START, PERIOD_END, PERIOD_DATE_START, PERIOD_DATE_END } from '../core/period.js';
import { corpusYears, corpusSummary } from '../core/utils.js';

let quotes = [];

const MODE_COPY = {
  corpus: {
    aria: 'Tono anual del corpus completo: (hawkish − dovish) sobre el total de intervenciones de cada año',
    note: (summary) =>
      `Serie oficial del corpus: <strong>(hawkish − dovish) / total de intervenciones del año</strong> sobre las ` +
      `${summary ? summary.filas.toLocaleString('es-CL') : '9.725'} intervenciones (incluye las neutrales, que son ` +
      `${summary && summary.filas ? ((summary.neutral / summary.filas) * 100).toFixed(1).replace('.', ',') : '90,8'} %). ` +
      `El <em>score</em> del modelo no está calibrado: la escala se ajusta a los datos (±0,3), no a ±1.`,
  },
  muestra: {
    aria: 'Índice por año de los fragmentos citados en la pieza',
    note: () =>
      `Índice de los <strong>fragmentos citados</strong>: (hawkish − dovish) / fragmentos con etiqueta de cada año. ` +
      `Son extractos elegidos para ilustrar cada señal, no la muestra analítica: se dibuja sobre su propia escala (±1).`,
  },
};

export function initTimeline(quotesData = []) {
  quotes = quotesData;

  const timelineTitle = document.querySelector('[data-timeline-title]');
  gsap.fromTo(timelineTitle,
    { opacity: 0, y: 20 },
    {
      opacity: 1, y: 0,
      duration: 0.8,
      ease: 'cinematicOut',
      scrollTrigger: { trigger: timelineTitle, start: 'top 80%', toggleActions: 'play none none reverse' }
    }
  );

  const years = d3.range(PERIOD_START, PERIOD_END + 1);
  const noteEl = document.getElementById('timelineNote');

  /* ── Serie A: corpus completo (window.CORPUS.anios) ─────────────────── */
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
  const hasCorpus = corpusSeries.length === years.length;

  /* ── Serie B: muestra curada (quotes.js) ────────────────────────────── */
  const byYear = new Map(years.map((year) => [year, { hawkish: 0, dovish: 0, neutral: 0, total: 0 }]));
  const sourceYear = (q) => {
    const match = String(q.date || '').match(/^(\d{4})/);
    return match ? Number(match[1]) : Number(q.year);
  };
  quotes.forEach((q) => {
    const year = sourceYear(q);
    const bucket = byYear.get(year);
    if (!bucket) return;
    const tone = ['hawkish', 'dovish', 'neutral'].includes(q.label) ? q.label : 'neutral';
    bucket[tone] += 1;
    bucket.total += 1;
  });
  const sampleSeries = years
    .filter((year) => byYear.get(year).total > 0)
    .map((year) => {
      const bucket = byYear.get(year);
      return {
        year,
        date: new Date(year, 6, 1),
        value: (bucket.hawkish - bucket.dovish) / bucket.total,
        h: bucket.hawkish,
        d: bucket.dovish,
        n_: bucket.neutral,
        total: bucket.total,
      };
    });

  let mode = hasCorpus ? 'corpus' : 'muestra';
  let timelineBuilt = false;
  let timelinePath = null;
  let timelineTotalLen = 0;
  let render = () => {};

  const modeButtons = document.querySelectorAll('[data-timeline-mode]');
  const syncModeButtons = () => {
    modeButtons.forEach((button) => {
      const active = button.dataset.timelineMode === mode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  };

  function buildTimeline() {
    const container = document.getElementById('timelineContainer');
    if (!container) return;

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

    const series = mode === 'corpus' ? corpusSeries : sampleSeries;
    const byYearSeries = new Map(series.map((row) => [row.year, row]));
    const copy = MODE_COPY[mode];

    if (noteEl) noteEl.innerHTML = copy.note(corpusSummary());

    const svg = d3.select(container)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('role', 'img')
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
      .nice(mode === 'corpus' ? 5 : 4)
      .range([innerH, 0]);
    const decimals = mode === 'corpus' ? 2 : 1;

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

    const gradientId = `lineGrad-${mode}`;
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
      .style('opacity', 0.95);
    points.append('title').text((d) => (mode === 'corpus'
      ? `${d.year}: tono ${d.value >= 0 ? '+' : ''}${d.value.toFixed(3)} · ${d.total.toLocaleString('es-CL')} intervenciones (H ${d.h} / D ${d.d} / N ${d.n_}) · ${d.reuniones} reuniones`
      : `${d.year}: índice ${d.value >= 0 ? '+' : ''}${d.value.toFixed(2)} · ${d.total} fragmentos (H ${d.h} / D ${d.d} / N ${d.n_})`));

    /* Etiquetas de valor en cada punto: con la escala ajustada son legibles
       y evitan que el lector tenga que adivinar si +0,06 es mucho o poco.
       En pantallas estrechas solo se rotula un año de cada dos: 11 etiquetas
       de 5 caracteres no caben en 300 px y se pisaban («+0,060,07»). */
    const labelEvery = width < 520 ? 2 : 1;
    g.append('g').attr('class', 'timeline-values')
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
      .text((d) => `${d.value >= 0 ? '+' : '−'}${Math.abs(d.value).toFixed(decimals).replace('.', ',')}`);

    /* Los rótulos de dirección van al extremo DERECHO del área: a la izquierda
       chocaban con el primer tick del eje («RESTRICTIVO +» encima de «+0,20»)
       y, en móvil, con los años del eje X. */
    g.append('text')
      .attr('class', 'timeline-direction timeline-direction--high')
      .attr('x', innerW).attr('y', 12).attr('text-anchor', 'end')
      .text(mode === 'corpus' ? 'restrictivo +' : 'hawkish +');
    g.append('text')
      .attr('class', 'timeline-direction timeline-direction--low')
      .attr('x', innerW).attr('y', innerH - 6).attr('text-anchor', 'end')
      .text(mode === 'corpus' ? 'expansivo −' : 'dovish −');

    /* Eventos macro importantes */
    const events = [
      { date: new Date(2008, 8), label: 'Crisis financiera externa' },
    ];
    const evG = g.selectAll('.ev').data(events).enter().append('g').attr('class', 'ev');
    evG.append('line')
      .attr('x1', (d) => x(d.date)).attr('x2', (d) => x(d.date))
      .attr('y1', 0).attr('y2', innerH)
      .style('stroke', 'rgba(255,215,106,0.25)')
      .style('stroke-dasharray', '3,3');
    evG.append('text')
      .attr('x', (d) => (x(d.date) < innerW * 0.34 ? x(d.date) : x(d.date) - 6))
      .attr('y', -8)
      .attr('text-anchor', (d) => (x(d.date) < innerW * 0.34 ? 'start' : 'end'))
      .style('font-size', 'clamp(12px, 1.15vw, 15px)')
      .style('fill', '#ffd76a')
      .style('opacity', 0.7)
      .text((d) => d.label);

    gsap.to(container, { opacity: 1, duration: 0.3 });
    render = (progress) => {
      if (!timelinePath) return;
      timelinePath.attr('stroke-dashoffset', timelineTotalLen * (1 - progress));
    };
  }

  modeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const next = button.dataset.timelineMode;
      if (next === mode || !['corpus', 'muestra'].includes(next)) return;
      if (next === 'corpus' && !hasCorpus) return;
      mode = next;
      syncModeButtons();
      buildTimeline();
      render(1);
    });
  });
  syncModeButtons();

  ScrollTrigger.create({
    trigger: '#stageTimeline',
    start: 'top 80%',
    onEnter: buildTimeline,
    onEnterBack: buildTimeline,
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
    end: '+=120%',
    pin: '.timeline-pin-wrapper',
    scrub: 1,
    onUpdate: (self) => render(self.progress),
    onRefresh: () => {
      if (!timelineBuilt) buildTimeline();
    },
  });
}
