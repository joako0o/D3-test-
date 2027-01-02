/* validation.js — Fase 3: la curva anual se convierte en medición.
 *
 * Seis bloques encadenados después de la línea de tiempo anual (que no se
 * toca): (1) el índice por reunión —tono ×40 en escala -10/+10— anclado a
 * la TPM que el Consejo acordó; (2) tres citas literales con keyword de
 * política; (3) el heatmap postura × tema; (4) la dispersión de consejeros
 * frente a la voz institucional; (5) un explorador por reunión; (6) el
 * banner de prevalencia natural.
 *
 * Los datos llegan en dos payloads diferidos (generados por
 * scripts/build-fase3-data.py): window.FASE3 (js/data/fase3.min.js, núcleo
 * sin citas por reunión) se pide al acercarse a #stageValidation, como d3;
 * window.FASE3_CITAS (js/data/fase3-citas.min.js, las citas literales del
 * explorador) se pide recién al acercarse al explorador o al tocar un
 * marcador. La portada no paga ninguno. Sin datos, queda el resumen
 * estático del HTML: la sección nunca queda muda.
 *
 * Reglas de lectura (las mismas del cotejo): asociación descriptiva, nunca
 * causalidad; probabilidades siempre «no calibradas»; conteos H/D/N como
 * salida del modelo, no como verdad; el Consejo institucional no se
 * rankea (n chico por reunión); las citas son extractos literales de las
 * actas reconstruidas, no transcripciones estenográficas.
 *
 * No crea ScrollTriggers ni pins: un observador de intersección basta para
 * cargar y revelar, y el orden de pins de main.js no se mueve.
 */
import { loadD3 } from '../core/d3-loader.js';
import { tr, fmtInt, DEC_SEP, formatDateLong, onLanguageChange } from '../core/i18n.js';

/** Factor del índice unificado: tono x40 lleva -0,214..+0,245 a -8,6..+9,8. */
export const INDEX_FACTOR = 40;

/** Umbral del shift 3-vs-3 que marca un giro (media últimas 3 vs 3 previas). */
export const SHIFT_THRESHOLD = 0.08;

/** @param {number|string|null|undefined} tono tono neto por reunión. */
export const toIndex = (tono) => {
  /* null/undefined/'' no son un tono 0: Number(null) persuadiría lo contrario. */
  if (tono === null || tono === undefined || tono === '') return null;
  const value = Number(tono);
  return Number.isFinite(value) ? Math.round(value * INDEX_FACTOR * 10) / 10 : null;
};

/**
 * Una reunión se lee «con incertidumbre» si el ensamble estuvo dividido en
 * una fracción relevante de sus intervenciones o si alguna cita mostrada
 * quedó bajo 0,5 de probabilidad (no calibrada) en su dirección.
 * @param {{ citas?: Array<{prob?: number}>, desacuerdo?: number }} reunion
 *   fila de window.FASE3.reuniones.
 * @param {Array<{prob?: number}>} [citasArg] citas literales de la reunión,
 *   desde window.FASE3_CITAS (payload separado). Si se omite, se usa
 *   reunion.citas por compatibilidad con el payload único anterior.
 * @returns {{ incierto: boolean, desacuerdo: boolean, probBaja: boolean }}
 */
export const meetingUncertainty = (reunion, citasArg) => {
  const citas = Array.isArray(citasArg)
    ? citasArg
    : Array.isArray(reunion?.citas)
      ? reunion.citas
      : [];
  const desacuerdo = Number(reunion?.desacuerdo || 0) >= 0.1;
  const probBaja = citas.some((cita) => Number(cita?.prob) < 0.5);
  return { incierto: desacuerdo || probBaja, desacuerdo, probBaja };
};

/**
 * Ubicación de una reunión en el orden hawkish→dovish de todo el período,
 * para etiquetar su lectura sin esconder dónde cae: «la más dovish»,
 * «entre las 10 más hawkish (puesto 3 de 132)» o una posición intermedia.
 * @param {{ id?: string, indice?: number }} reunion
 * @param {Array<{ id?: string, indice?: number }>} reuniones
 * @returns {string}
 */
export const meetingRankLabel = (reunion, reuniones) => {
  const lista = Array.isArray(reuniones) ? reuniones : [];
  const total = lista.length;
  if (!reunion || !total) return '';
  const orden = [...lista].sort(
    (a, b) => Number(b?.indice || 0) - Number(a?.indice || 0),
  );
  const puesto = orden.findIndex((r) => r?.id === reunion.id) + 1;
  if (puesto === 1) return tr('la lectura más hawkish de las {total} reuniones', { total });
  if (puesto === total) return tr('la lectura más dovish de las {total} reuniones', { total });
  if (puesto <= 10 && total > 10) return tr('entre las 10 lecturas más hawkish (puesto {puesto} de {total})', { puesto, total });
  if (total - puesto < 10 && total > 10) return tr('entre las 10 lecturas más dovish (puesto {desde} de {total} desde abajo)', { desde: total - puesto + 1, total });
  return tr('una lectura intermedia (puesto {puesto} de {total} en orden hawkish)', { puesto, total });
};

/** Número en el formato del locale de la página: separador decimal localizado y signo menos tipográfico. */
export const formatEs = (value, decimals = 3) => {
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  const texto = Math.abs(number).toFixed(decimals).replace('.', DEC_SEP);
  return `${number < 0 ? '−' : ''}${texto}`;
};

const formatSigned = (value, decimals = 3) =>
  `${Number(value) >= 0 ? '+' : '−'}${formatEs(Math.abs(Number(value)), decimals)}`;

const parseDate = (iso) => {
  const [year, month, day] = String(iso || '').split('-').map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
};

const accionTexto = (reunion) => {
  if (!reunion?.accion) return tr('Sin acuerdo registrado');
  const label = { subir: tr('Subir'), bajar: tr('Bajar'), mantener: tr('Mantener') }[reunion.accion]
    || reunion.accion;
  const mag = reunion.magPb === null || reunion.magPb === undefined
    ? ''
    : ` ${formatEs(Math.abs(reunion.magPb), 0)}${tr(' pb')}`;
  const tpm = reunion.tpm === null || reunion.tpm === undefined
    ? ''
    : tr(' · TPM {tpm}%', { tpm: formatEs(reunion.tpm, 2) });
  return `${label}${mag}${tpm}`;
};

const fechaLarga = (iso) => formatDateLong(iso);

/* ── Carga diferida de los payloads (una sola inyección cada uno) ─────── */

/**
 * @template T
 * @param {string} src
 * @param {'FASE3'|'FASE3_CITAS'|'FASE3_DISP'|'FASE3_DISP_PARTICULAS'|'FASE3_TPM_PARTICULAS'} key
 * @returns {() => Promise<T>}
 */
function deferredDataLoader(src, key) {
  /** @type {Promise<T>|null} */
  let promise = null;
  return () => {
    if (window[key]) return Promise.resolve(window[key]);
    if (promise) return promise;
    promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => {
        if (window[key]) resolve(window[key]);
        else reject(new Error(`${src} no definió window.${key}`));
      };
      script.onerror = () => {
        promise = null;
        reject(new Error(`No se pudo cargar ${src}`));
      };
      document.head.appendChild(script);
    });
    return promise;
  };
}

/* Núcleo al acercarse a la sección; citas recién al explorador/marcador. */
const loadFase3Data = deferredDataLoader('js/data/fase3.min.js', 'FASE3');
const loadFase3Citas = deferredDataLoader(
  'js/data/fase3-citas.min.js',
  'FASE3_CITAS',
);
/* Bloque 04 en partículas (ADR 0030): payload compacto + motor, diferidos
   como la formación; si alguno falla, el bloque vuelve al SVG de siempre. */
/** @type {any} */
let dispersionDatos = null;
/** @type {any} */
let dispersionMotor = null;
const loadDispersionData = deferredDataLoader(
  'js/data/dispersion.min.js',
  'FASE3_DISP',
);
const loadDispersionEngine = deferredDataLoader(
  'js/dispersion-particulas.min.js',
  'FASE3_DISP_PARTICULAS',
);
/* Bloque 01 (ADR 0031): el fondo forma el tono contra TPM con física d3;
   reutiliza el payload de dispersión (mismos sets actor×reunión). Si el
   motor o d3 no llegan, vuelve el SVG de marcadores de siempre. */
/** @type {any} */
let tpmMotor = null;
const loadTpmEngine = deferredDataLoader(
  'js/tpm-particulas.min.js',
  'FASE3_TPM_PARTICULAS',
);

/* ── Bloque 2: citas ancla literales ───────────────────────────────────── */

function renderAnchorQuotes(data) {
  const container = document.getElementById('anchorQuotes');
  if (!container) return;
  container.replaceChildren();
  const etiquetas = { h: 'Hawkish', d: 'Dovish', n: 'Neutral' };
  (data.citasAncla || []).forEach((cita) => {
    const card = document.createElement('article');
    card.className = `anchor-card anchor-card--${cita.etiqueta}`;
    const tag = document.createElement('span');
    tag.className = 'anchor-tag';
    tag.textContent = etiquetas[cita.etiqueta] || cita.etiqueta;
    const quote = document.createElement('blockquote');
    quote.textContent = cita.texto;
    quote.setAttribute('lang', 'es');
    const footer = document.createElement('footer');
    footer.textContent =
      `${cita.actor} · ${fechaLarga(cita.fecha)} · ` +
      `prob. ${etiquetas[cita.etiqueta]?.toLowerCase() || ''} ${formatEs(cita.prob, 2)} ${tr('(no calibrada)')} · ` +
      `score ${formatSigned(cita.score, 2)}`;
    const link = document.createElement('a');
    link.href = cita.fuente;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = tr('Ver acta en bcentral.cl ↗');
    footer.appendChild(document.createTextNode(' · '));
    footer.appendChild(link);
    card.append(tag, quote, footer);
    container.appendChild(card);
  });
}

/* ── Bloque 3: heatmap stance × tema (6 ejes, tópico dominante) ───────── */

function renderHeatmap(data) {
  const container = document.getElementById('heatmapGrid');
  const caption = document.getElementById('heatmapCaption');
  if (!container) return;
  const rows = data.heatmap || [];
  const table = document.createElement('table');
  table.className = 'heatmap-table';
  const head = document.createElement('thead');
  const headRow = document.createElement('tr');
  [tr('Eje temático'), 'Hawkish %', 'Dovish %', 'Neutral %', tr('Tono neto'), 'n'].forEach((label) => {
    const th = document.createElement('th');
    th.textContent = label;
    th.scope = 'col';
    headRow.appendChild(th);
  });
  head.appendChild(headRow);
  table.appendChild(head);
  const body = document.createElement('tbody');
  rows.forEach((row) => {
    const rowEl = document.createElement('tr');
    const cells = [
      { text: `${tr(row.corto)} — ${tr(row.nombre)}`, className: 'heatmap-axis' },
      { text: formatEs(row.h, 1), shade: [255, 215, 106, Math.min(0.85, row.h / 25)] },
      { text: formatEs(row.d, 1), shade: [138, 180, 248, Math.min(0.85, row.d / 25)] },
      { text: formatEs(row.n_, 1), shade: [203, 213, 225, 0.12] },
      {
        text: formatSigned(row.tono, 3),
        className: row.tono > 0.02 ? 'is-tonoh' : row.tono < -0.02 ? 'is-tonod' : '',
      },
      { text: fmtInt(row.n), className: 'heatmap-n' },
    ];
    cells.forEach((cell, idx) => {
      /* La primera celda es el encabezado de fila (eje temático), no un dato. */
      const td = idx === 0 ? document.createElement('th') : document.createElement('td');
      if (idx === 0) td.scope = 'row';
      td.textContent = cell.text;
      if (cell.className) td.className = cell.className;
      if (cell.shade) {
        const [r_, g_, b_, a] = cell.shade;
        td.style.background = `rgba(${r_},${g_},${b_},${a.toFixed(2)})`;
        /* Con fondo claro (dorado/azul intenso) el texto de la página no se
           lee: la celda sombra fuerte pasa a tinta oscura. */
        if (a >= 0.4) td.style.color = '#14100a';
      }
      rowEl.appendChild(td);
    });
    body.appendChild(rowEl);
  });
  table.appendChild(body);
  container.replaceChildren(table);
  if (caption && rows.length) {
    const top = rows[0];
    const resto = rows.slice(1);
    const min = Math.min(...resto.map((row) => row.tono));
    const max = Math.max(...resto.map((row) => row.tono));
    caption.textContent = tr('Solo la inflación es direccional: hawkish {h}% · dovish {d}% · tono neto {tono} (n={n}). Los otros cinco ejes quedan entre {min} y {max}: la postura nace de la inflación, no del discurso general.', {
      h: formatEs(top.h, 1),
      d: formatEs(top.d, 1),
      tono: formatSigned(top.tono, 3),
      n: fmtInt(top.n),
      min: formatSigned(min, 3),
      max: formatSigned(max, 3),
    });
  }
}

/* ── Bloque 6: prevalencia natural vs gold enriquecido ─────────────────── */

function prevalenceRow(container, label, gold, natural) {
  const row = document.createElement('div');
  row.className = 'prevalence-row';
  const name = document.createElement('span');
  name.className = 'prevalence-name';
  name.textContent = label;
  const track = document.createElement('span');
  track.className = 'prevalence-track';
  ['gold', 'natural'].forEach((kind) => {
    const value = kind === 'gold' ? gold : natural;
    const bar = document.createElement('i');
    bar.className = `prevalence-bar prevalence-bar--${kind}`;
    bar.style.width = `${Math.round(value * 100)}%`;
    bar.title = `${kind === 'gold' ? 'Gold' : tr('Prevalencia natural')}: ${formatEs(value, 3)}`;
    track.appendChild(bar);
  });
  const values = document.createElement('span');
  values.className = 'prevalence-values';
  values.textContent = `${formatEs(gold, 3)} → ${formatEs(natural, 3)}`;
  row.append(name, track, values);
  container.appendChild(row);
}

function renderPrevalenceLegend(container) {
  const legend = document.createElement('p');
  legend.className = 'prevalence-legend';
  const item = (kind, label) => {
    const wrap = document.createElement('span');
    wrap.className = 'prevalence-legend-item';
    const swatch = document.createElement('i');
    swatch.className = `legend-swatch legend-swatch--${kind}`;
    swatch.setAttribute('aria-hidden', 'true');
    wrap.append(swatch, document.createTextNode(label));
    return wrap;
  };
  legend.append(
    item('gold', tr('Precisión en el gold enriquecido (barra superior)')),
    item('natural', tr('Precisión con prevalencia natural del corpus (barra inferior)')),
  );
  container.appendChild(legend);
}

function renderPrevalence(data) {
  const container = document.getElementById('prevalenceBanner');
  if (!container) return;
  container.replaceChildren();
  const prev = data.prevalencia || {};
  renderPrevalenceLegend(container);
  prevalenceRow(container, tr('Precisión hawkish'), prev.hGold, prev.hNatural);
  prevalenceRow(container, tr('Precisión dovish'), prev.dGold, prev.dNatural);
  const chips = document.createElement('p');
  chips.className = 'prevalence-chips';
  chips.textContent = tr('El gold es una muestra enriquecida (234 neutrales de 299), no la prevalencia natural del corpus (H {h}% · D {d}%). Baseline de diccionario: {diccionario} (cifra del cotejo previo, no recalculada en esta entrega) frente a {wc600} del W+C+600 en la misma evaluación ciega. Cuando el ensamble es unánime acierta {unanime}; con desacuerdo, {desacuerdo} (muestra chica: también se declara). Solo {pct}% de las intervenciones ({n}) queda bajo 0,5 de probabilidad máxima no calibrada.', {
    h: formatEs(499 / 9724 * 100, 1),
    d: formatEs(360 / 9724 * 100, 1),
    diccionario: formatEs(prev.diccionario, 3),
    wc600: formatEs(prev.wc600, 3),
    unanime: formatEs(prev.unanime, 3),
    desacuerdo: formatEs(prev.desacuerdo, 3),
    pct: formatEs(prev.probBajaPct, 1),
    n: fmtInt(prev.probBajaN),
  });
  container.appendChild(chips);
}

/* ── Gráficos SVG (bloques 1 y 4) ──────────────────────────────────────── */

const chartWidth = () => Math.min(1060, document.documentElement.clientWidth - 40);

function chartSvg(container, height) {
  const width = chartWidth();
  const margin = { top: 26, right: 16, bottom: 44, left: 48 };
  container.replaceChildren();
  const svg = d3.select(container)
    .append('svg')
    .attr('width', width)
    .attr('height', height)
    .attr('viewBox', `0 0 ${width} ${height}`)
    .style('max-width', '100%')
    .style('height', 'auto');
  const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;
  return { svg, g, width, height, innerW, innerH };
}

function drawTimeAxis(g, x, innerH) {
  g.append('g')
    .attr('transform', `translate(0,${innerH})`)
    .call(d3.axisBottom(x).ticks(d3.timeYear.every(2)).tickFormat(d3.timeFormat('%Y')))
    .selectAll('text').style('fill', '#e8ecf5').style('font-size', '12px');
  g.selectAll('.domain, .tick line').style('stroke', 'rgba(255,255,255,0.12)');
}

function meetingTitle(reunion) {
  return `${fechaLarga(reunion.fecha)} · ${tr('índice')} ${formatSigned(reunion.indice, 1)} · ` +
    `${tr('Consejo:')} ${accionTexto(reunion)}`;
}

const ACCION_FILL = { subir: '#ffd76a', bajar: '#8ab4f8', mantener: '#cfd6e4' };

function drawTpmMarkers(g, reuniones, x, y, onSelect) {
  const grupos = g.append('g').attr('class', 'tpm-markers')
    .selectAll('g')
    .data(reuniones.filter((reun) => reun.accion))
    .enter().append('g')
    .attr('class', 'tpm-marker')
    .attr('data-meeting', (d) => d.id)
    .attr('transform', (d) => `translate(${x(parseDate(d.fecha))},${y(d.indice)})`)
    .attr('tabindex', 0)
    .attr('role', 'button')
    .attr('aria-label', (d) => meetingTitle(d))
    .style('cursor', 'pointer');
  grupos.each(function marker(d) {
    const sel = d3.select(this);
    const mag = Math.abs(Number(d.magPb || 0));
    /* Escala acotada + keyline oscuro (abajo): con recortes seguidos de
       150-250 pb los triángulos se encimaban y se fundían en una masa azul
       (racimo 2013-2014); el contorno los separa sin cambiar el tamaño
       relativo que codifica la magnitud. */
    const radius = 3 + Math.min(5, mag / 60);
    /* Área táctil de 20 px de diámetro (r=10 en unidades del gráfico): el
       glifo visible es chico y los dedos no lo atinan. El círculo_hit es
       transparente pero captura el puntero; el glifo no, para que el hit
       sea siempre el círculo. */
    sel.append('circle')
      .attr('class', 'tpm-marker-hit')
      .attr('r', 10)
      .style('fill', 'rgba(0,0,0,0)')
      .style('pointer-events', 'all');
    if (d.accion === 'subir') sel.append('path').attr('d', `M0,${-radius} L${radius},${radius} L${-radius},${radius} Z`);
    else if (d.accion === 'bajar') sel.append('path').attr('d', `M0,${radius} L${radius},${-radius} L${-radius},${-radius} Z`);
    else sel.append('rect').attr('x', -5).attr('y', -1.4).attr('width', 10).attr('height', 2.8);
    sel.selectAll('path, rect')
      .attr('fill', ACCION_FILL[d.accion])
      .attr('fill-opacity', 0.92)
      .attr('stroke', '#0a0e1a')
      .attr('stroke-width', 1.3)
      .style('pointer-events', 'none');
    sel.append('title').text(meetingTitle(d));
  });
  /* Un solo oyente (delegación) en vez de uno por marcador: clic y teclado
     (Enter/Espacio sobre el marcador enfocado) abren la reunión igual. */
  const layer = grupos.node()?.parentNode;
  if (layer) {
    const activar = (/** @type {EventTarget|null} */ target) => {
      const markerEl = target instanceof Element
        ? target.closest('.tpm-marker')
        : null;
      const id = markerEl?.getAttribute('data-meeting');
      if (id) onSelect?.(id);
    };
    layer.addEventListener('click', (event) => activar(event.target));
    layer.addEventListener('keydown', (event) => {
      const key = /** @type {KeyboardEvent} */ (event).key;
      if (key !== 'Enter' && key !== ' ') return;
      event.preventDefault();
      activar(event.target);
    });
  }
  return grupos;
}

/** Bloque 1: índice por reunión (-10/+10) con la TPM acordada encima. */
function drawTpmChart(data, onSelect) {
  if (typeof d3 === 'undefined') return;
  const container = document.getElementById('tpmChart');
  const caption = document.getElementById('tpmCaption');
  if (!container) return;
  const reuniones = data.reuniones || [];
  const short = window.innerHeight < 620;
  const { g, innerW, innerH } = chartSvg(container, short ? 260 : 340);
  container.setAttribute('role', 'img');
  container.setAttribute('aria-label',
    tr('Índice de tono por reunión en escala menos diez a más diez, con la TPM acordada por el Consejo.'));
  const x = d3.scaleTime()
    .domain([new Date(2005, 0, 1), new Date(2015, 11, 31)])
    .range([0, innerW]);
  const y = d3.scaleLinear().domain([-10, 10]).range([innerH, 0]);
  g.append('g').call(d3.axisLeft(y).ticks(4).tickFormat((d) => formatSigned(d, 0)))
    .selectAll('text').style('fill', '#e8ecf5').style('font-size', '12px');
  g.selectAll('.domain').style('stroke', 'none');
  g.selectAll('.tick line').style('stroke', 'rgba(255,255,255,0.06)');
  g.append('line')
    .attr('x1', 0).attr('x2', innerW).attr('y1', y(0)).attr('y2', y(0))
    .style('stroke', 'rgba(255,255,255,0.18)').style('stroke-dasharray', '4,4');
  drawTimeAxis(g, x, innerH);
  const line = d3.line()
    .x((d) => x(parseDate(d.fecha)))
    .y((d) => y(d.indice))
    .curve(d3.curveLinear);
  g.append('path')
    .datum(reuniones)
    .attr('fill', 'none')
    .attr('stroke', '#ffd76a')
    .attr('stroke-width', 2)
    .attr('d', line);
  /* En pantallas angostas las posiciones fijas en px colisionan con la nota
     del eje (arriba a la derecha) y con el tramo 2010-2011: ahí las
     etiquetas se ubican en unidades de datos (escala y), no en px. */
  const estrecho = innerW < 560;
  /* Anillos donde el shift 3-vs-3 supera el umbral: los giros del relato.
     En angosto van más chicos y tenues: con reuniones a ~2px de distancia
     los aros de 6.5px se encimaban entre sí. */
  g.append('g').attr('class', 'tpm-shifts')
    .selectAll('circle')
    .data(reuniones.filter((d) => Math.abs(Number(d.shift3 || 0)) >= SHIFT_THRESHOLD))
    .enter().append('circle')
    .attr('cx', (d) => x(parseDate(d.fecha)))
    .attr('cy', (d) => y(d.indice))
    .attr('r', estrecho ? 5.25 : 6.5)
    .attr('fill', 'none')
    .attr('stroke', estrecho ? 'rgba(255,255,255,0.38)' : 'rgba(255,255,255,0.45)')
    .attr('stroke-dasharray', '3,3');
  /* Anotaciones de los dos giros que el relato nombra: sin ellas, el lector
     tiene que adivinar dónde cayeron 2009 y 2015. La colocación está medida
     contra el gráfico real: la de 2009 NO puede vivir sobre su punto (es el
     valle más profundo y ahí aterrizan el rebote y los triángulos de la
     crisis, que la tapaban), así que sube a la zona alta —libre en esa
     columna porque la curva solo la toca en el punto— con su guía vertical;
     la de 2015 sube por sobre el tramo 2014 para quedar en cielo libre. */
  const anotaciones = [
    /* En móvil ambas van arriba en dos niveles: 2009 en +7,4 (bajo la nota
       del eje, sobre la meseta 2010) y 2015 en +5,4, nivel que en su tramo
       2011-2015 solo encuentra la recta en 0/-2, muy por debajo. */
    { id: 'RPM-2009-02-12', texto: tr('2009 · crisis: giro dovish'), anchor: 'start', dx: 10, yLabel: estrecho ? y(7.4) : 14 },
    { id: 'RPM-2015-03-19', texto: tr('2015 · giro hawkish'), anchor: 'end', dx: -12, dy: -36, yLabel: estrecho ? y(5.4) : undefined },
  ];
  anotaciones.forEach(({ id, texto, anchor, dx, dy = -20, yLabel }) => {
    const reunion = reuniones.find((r) => r.id === id);
    if (!reunion) return;
    const px = x(parseDate(reunion.fecha));
    const py = y(reunion.indice);
    const labelY = yLabel ?? Math.max(12, py + dy);
    g.append('line')
      .attr('class', 'chart-annotation-line')
      .attr('x1', px).attr('x2', px)
      .attr('y1', py).attr('y2', labelY + 4);
    g.append('text')
      .attr('class', 'chart-annotation')
      .attr('x', px + dx)
      .attr('y', labelY)
      .attr('text-anchor', anchor)
      .text(texto);
  });
  drawTpmMarkers(g, reuniones, x, y, onSelect);
  g.append('text')
    .attr('class', 'chart-note-text')
    .attr('x', innerW).attr('y', 12).attr('text-anchor', 'end')
    .text(tr('Hawkish + · índice −10/+10 (tono ×40)'));
  if (caption) {
    const porAccion = data.validacion?.porAccion || {};
    const tonoDe = (accion) => formatSigned(porAccion[accion]?.tono, 3);
    caption.textContent = tr('El índice por reunión contra la magnitud firmada de los acuerdos: correlación {corr} en {nPares} de {total} reuniones (una sin magnitud registrada en el acta). Tono medio según lo acordado: subir {subir} · bajar {bajar} · mantener {mantener}. Los anillos marcan giros del shift (media de 3 reuniones vs las 3 previas, |shift| ≥ 0,08): 2009 crisis dovish y 2015. Triángulos: dirección acordada; tamaño: magnitud en pb. Es asociación descriptiva, no causalidad.', {
      corr: formatEs(data.validacion?.corr, 3),
      nPares: data.validacion?.nPares || '—',
      total: reuniones.length,
      subir: tonoDe('subir'),
      bajar: tonoDe('bajar'),
      mantener: tonoDe('mantener'),
    });
  }
}

/** Bloque 4 en partículas (ADR 0030): motor diferido; 0 si no pudo. */
function dibujarDispersionParticulas(
  /** @type {any} */ data,
  /** @type {boolean} */ animar,
  /** @type {(id: string) => void} */ onSelect,
) {
  const cont = document.getElementById('dispersionChart');
  if (!dispersionMotor?.dibujar || !dispersionDatos?.filas?.length || !cont) return 0;
  const res = dispersionMotor.dibujar({
    contenedor: cont,
    datos: dispersionDatos,
    reuniones: data.reuniones || [],
    animar,
    alElegir: (/** @type {string} */ id) => {
      onSelect?.(id);
      const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document
        .getElementById('meetingExplorer')
        ?.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'center' });
    },
    decSep: DEC_SEP,
    textos: {
      institucional: tr('Voz institucional'),
      verReunion: tr('Ver esta reunión en el explorador'),
      etiquetas: [tr('Neutral'), tr('Hawkish'), tr('Dovish')],
      chips: [
        tr('La nube'),
        tr('Por fecha'),
        tr('Por consejero'),
        tr('Por etiqueta'),
        tr('La banda'),
      ],
      replay: tr('Reproducir el recorrido'),
      captions: [
        tr('El universo: {n} intervenciones en una nube, todavía sin orden. (Muestra de 1 de cada {cada} sobre {total}.)'),
        tr('Por fecha y score: el tiempo manda; arriba lo hawkish, abajo lo dovish, al centro la masa neutral.'),
        tr('Por consejero: cada columna es una voz, ordenada por su score medio; la institucional, en anillo dorado, va al final.'),
        tr('Por etiqueta: tres estratos sobre el tiempo. Las neutrales se atenúan para leer las minorías direccionales.'),
        tr('La banda de siempre: mínimo–máx. por consejero y línea institucional sobre la nube.'),
      ],
      ejeY: (/** @type {number} */ v) => formatSigned(v, 1),
      fecha: (/** @type {string} */ iso) => fechaLarga(iso),
      scoreLinea: (/** @type {string} */ etiqueta, /** @type {string} */ score) =>
        tr('Etiqueta {etiqueta} · score {score} (no calibrado)', { etiqueta, score }),
    },
  });
  if (!res) return 0;
  cont.setAttribute('role', 'img');
  cont.setAttribute(
    'aria-label',
    tr(
      'Nube de intervenciones que muta entre formaciones por fecha, consejero y etiqueta. Cada punto es una intervención; los botones cambian la formación y el cursor identifica cada punto para saltar a su reunión.',
    ),
  );
  const note = document.getElementById('dispersionNote');
  if (note) {
    const dispStats = data.dispersion || {};
    note.textContent =
      tr(
        'Cada punto es una intervención de un miembro del Consejo o de la voz institucional. La nube muta entre formaciones —por fecha y score, por consejero y por etiqueta— y el cursor identifica cada punto para saltar a su reunión. Dispersión media {media}, máxima {maxima} en las medias por consejero; la voz institucional no se rankea contra las personas.',
        {
          media: formatEs(dispStats.spreadMedio, 3),
          maxima: formatEs(dispStats.spreadMax, 3),
        },
      ) +
      tr(
        ' Muestra determinista: 1 de cada {cada} intervenciones ({n} de {total}), en orden de palabra, así que conserva las proporciones del universo.',
        { cada: res.cada, n: fmtInt(res.n), total: fmtInt(res.total) },
      );
  }
  return res;
}

/** Bloque 4: voz institucional y banda de consejeros por reunión. */
function drawDispersionChart(data) {
  if (typeof d3 === 'undefined') return;
  const container = document.getElementById('dispersionChart');
  const note = document.getElementById('dispersionNote');
  if (!container) return;
  const reuniones = (data.reuniones || []).filter((d) => d.consejeros && d.consejo);
  const short = window.innerHeight < 620;
  const { g, innerW, innerH } = chartSvg(container, short ? 240 : 320);
  container.setAttribute('role', 'img');
  container.setAttribute('aria-label',
    tr('Banda de dispersión de los consejeros por reunión y línea del Consejo institucional.'));
  const x = d3.scaleTime()
    .domain([new Date(2005, 0, 1), new Date(2015, 11, 31)])
    .range([0, innerW]);
  const y = d3.scaleLinear().domain([-1, 1]).range([innerH, 0]);
  g.append('g').call(d3.axisLeft(y).ticks(4).tickFormat((d) => formatSigned(d, 1)))
    .selectAll('text').style('fill', '#e8ecf5').style('font-size', '12px');
  g.selectAll('.domain').style('stroke', 'none');
  g.selectAll('.tick line').style('stroke', 'rgba(255,255,255,0.06)');
  g.append('line')
    .attr('x1', 0).attr('x2', innerW).attr('y1', y(0)).attr('y2', y(0))
    .style('stroke', 'rgba(255,255,255,0.18)').style('stroke-dasharray', '4,4');
  drawTimeAxis(g, x, innerH);
  const px = (d) => x(parseDate(d.fecha));
  const area = d3.area()
    .x(px)
    .y0((d) => y(d.consejeros.min))
    .y1((d) => y(d.consejeros.max));
  g.append('path')
    .datum(reuniones)
    .attr('class', 'dispersion-band')
    .attr('fill', 'rgba(138,180,248,0.20)')
    .attr('stroke', 'none')
    .attr('d', area);
  const mediaLine = d3.line().x(px).y((d) => y(d.consejeros.media));
  g.append('path')
    .datum(reuniones)
    .attr('fill', 'none')
    .attr('stroke', 'rgba(138,180,248,0.75)')
    .attr('stroke-width', 1.2)
    .attr('stroke-dasharray', '4,3')
    .attr('d', mediaLine);
  const consejoLine = d3.line().x(px).y((d) => y(d.consejo.score));
  g.append('path')
    .datum(reuniones)
    .attr('fill', 'none')
    .attr('stroke', '#ffd76a')
    .attr('stroke-width', 2)
    .attr('d', consejoLine);
  const puntos = g.append('g').selectAll('circle')
    .data(reuniones)
    .enter().append('circle')
    .attr('cx', px)
    .attr('cy', (d) => y(d.consejo.score))
    .attr('r', 2.2)
    .attr('fill', '#ffd76a');
  puntos.append('title').text((d) =>
    tr('{fecha} · Consejo institucional {score} (n={n}) · consejeros {min} a {max} (n={n2})', {
      fecha: fechaLarga(d.fecha),
      score: formatSigned(d.consejo.score, 2),
      n: d.consejo.n,
      min: formatSigned(d.consejeros.min, 2),
      max: formatSigned(d.consejeros.max, 2),
      n2: d.consejeros.n,
    }));
  /* Leyenda visible dentro del gráfico: sin ella, banda y línea se confunden
     con el fondo y entre sí hasta leer la nota al pie. Va anclada arriba a
     la derecha —desde 2012 la banda no supera +0,3 y el cielo está libre—;
     a la izquierda los picos 2005-2010 la tapaban. El rectángulo, más ancho
     (el texto de la línea dorada medía ~247px y se salía del de 196px) y
     más opaco (0,62 dejaba pasar los picos), la mantiene legible igual. */
  const legend = g.append('g').attr('class', 'chart-legend')
    .attr('transform', `translate(${innerW - 264}, 0)`);
  legend.append('rect')
    .attr('x', 0).attr('y', 0).attr('width', 256).attr('height', 38)
    .attr('rx', 6).attr('fill', 'rgba(10,14,26,0.78)');
  legend.append('rect')
    .attr('x', 10).attr('y', 6).attr('width', 22).attr('height', 8)
    .attr('fill', 'rgba(138,180,248,0.35)');
  legend.append('text').attr('class', 'chart-legend-text')
    .attr('x', 40).attr('y', 14).text(tr('Banda: consejeros (mín.–máx.)'));
  legend.append('line')
    .attr('x1', 10).attr('x2', 32).attr('y1', 28).attr('y2', 28)
    .attr('stroke', '#ffd76a').attr('stroke-width', 2.5);
  legend.append('text').attr('class', 'chart-legend-text')
    .attr('x', 40).attr('y', 32).text(tr('Línea dorada: Consejo institucional'));
  if (note) {
    const disp = data.dispersion || {};
    note.textContent = tr('Banda: mínimo–máximo del score medio por consejero en cada reunión (dispersión media {media}, máxima {maxima}; score continuo no calibrado). Línea dorada: score medio de las intervenciones del Consejo institucional en esa reunión (n visible en el explorador de abajo). La voz institucional no se rankea contra las personas: es una voz más del acta, con muestra chica por reunión.', {
      media: formatEs(disp.spreadMedio, 3),
      maxima: formatEs(disp.spreadMax, 3),
    });
  }
}

/** Bloque 4 (ADR 0030): partículas; si el motor no llegó, el SVG de siempre
 *  (con D3) o el aviso textual (sin D3). */
function renderDispersion(
  /** @type {any} */ data,
  /** @type {boolean} */ animar,
  /** @type {boolean} */ hasD3,
  /** @type {(id: string) => void} */ onSelect,
) {
  if (dibujarDispersionParticulas(data, animar, onSelect)) return;
  if (hasD3) {
    drawDispersionChart(data);
    return;
  }
  const el = document.getElementById('dispersionChart');
  if (el) {
    el.textContent = tr('Gráfico no disponible: no se pudo cargar D3. El resto de la sección sigue visible.');
  }
}

/** Bloque 1 en partículas (ADR 0031): el fondo forma el gráfico tono×TPM. */
function dibujarTpmParticulas(
  /** @type {any} */ data,
  /** @type {boolean} */ animar,
  /** @type {(id: string) => void} */ onSelect,
) {
  const cont = document.getElementById('tpmChart');
  if (!tpmMotor?.dibujar || !dispersionDatos?.filas?.length || !cont) return 0;
  const res = tpmMotor.dibujar({
    contenedor: cont,
    datos: dispersionDatos,
    reuniones: data.reuniones || [],
    animar,
    d3: typeof d3 !== 'undefined' ? d3 : null,
    alElegir: (/** @type {string} */ id) => {
      onSelect?.(id);
      const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document
        .getElementById('meetingExplorer')
        ?.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'center' });
    },
    decSep: DEC_SEP,
    textos: {
      institucional: tr('Voz institucional'),
      verReunion: tr('Ver esta reunión en el explorador'),
      etiquetas: [tr('Neutral'), tr('Hawkish'), tr('Dovish')],
      acciones: { subir: tr('Subir'), mantener: tr('Mantener'), bajar: tr('Bajar') },
      chips: [tr('El fondo'), tr('En el tiempo'), tr('Por decisión'), tr('Tono × TPM')],
      replay: tr('Reproducir el recorrido'),
      captions: [
        tr('El fondo: cientos de intervenciones todavía sin lugar. Al entrar, empiezan a formar el gráfico.'),
        tr('En el tiempo: cada reunión es un puñado; su altura es el tono acordado en esa sesión.'),
        tr('Por decisión: subir, mantener o bajar. El tono no siempre acompaña el gesto.'),
        tr('Tono × TPM: cada intervención queda sobre el acuerdo de su reunión. La nube forma el gráfico de siempre.'),
      ],
      anotaciones: [tr('2009 · crisis: giro dovish'), tr('2015 · giro hawkish')],
      ejeY: (/** @type {number} */ v) => formatSigned(v, 0),
      ejeX: (/** @type {number} */ v) => formatSigned(v, 0),
      fecha: (/** @type {string} */ iso) => fechaLarga(iso),
      setLinea: (/** @type {string} */ etiqueta, /** @type {string} */ score, /** @type {string} */ n) =>
        tr('Etiqueta {etiqueta} · score medio {score} · {n} intervenciones', { etiqueta, score, n }),
      accionDe: (/** @type {any} */ reunion) => accionTexto(reunion),
    },
  });
  if (!res) return 0;
  cont.setAttribute('role', 'img');
  cont.setAttribute(
    'aria-label',
    tr(
      'Gráfico de tono contra TPM formado por intervenciones: la nube del fondo muta entre el tiempo, la decisión y el tono por magnitud. Los botones cambian la formación y el cursor identifica cada conjunto.',
    ),
  );
  const caption = document.getElementById('tpmCaption');
  if (caption) {
    const reuniones = data.reuniones || [];
    const porAccion = data.validacion?.porAccion || {};
    const tonoDe = (/** @type {string} */ accion) => formatSigned(porAccion[accion]?.tono, 3);
    caption.textContent =
      tr(
        'El índice por reunión contra la magnitud firmada de los acuerdos: correlación {corr} en {nPares} de {total} reuniones (una sin magnitud registrada en el acta). Tono medio según lo acordado: subir {subir} · bajar {bajar} · mantener {mantener}. Los anillos marcan giros del shift (media de 3 reuniones vs las 3 previas, |shift| ≥ 0,08): 2009 crisis dovish y 2015. Triángulos: dirección acordada; tamaño: magnitud en pb. Es asociación descriptiva, no causalidad.',
        {
          corr: formatEs(data.validacion?.corr, 3),
          nPares: data.validacion?.nPares || '—',
          total: reuniones.length,
          subir: tonoDe('subir'),
          bajar: tonoDe('bajar'),
          mantener: tonoDe('mantener'),
        },
      ) +
      tr(
        ' Cada píldora es un conjunto de intervenciones de un consejero en una reunión; su largo es su volumen.',
      );
  }
  return res;
}

/** Bloque 1 (ADR 0031): partículas del fondo; si el motor no llega, el SVG. */
function renderTpm(
  /** @type {any} */ data,
  /** @type {boolean} */ animar,
  /** @type {boolean} */ hasD3,
  /** @type {(id: string) => void} */ onSelect,
) {
  if (dibujarTpmParticulas(data, animar, onSelect)) return;
  if (hasD3) {
    drawTpmChart(data, onSelect);
    return;
  }
  const el = document.getElementById('tpmChart');
  if (el) {
    el.textContent = tr('Gráfico no disponible: no se pudo cargar D3. El resto de la sección sigue visible.');
  }
}

/* ── Bloque 5: explorador por reunión ──────────────────────────────────── */

function citaCard(cita) {
  const article = document.createElement('article');
  article.className = `meeting-quote meeting-quote--${cita.etiqueta}`;
  const quote = document.createElement('blockquote');
  quote.textContent = cita.texto;
  quote.setAttribute('lang', 'es');
  const footer = document.createElement('footer');
  const direccion = cita.etiqueta === 'h' ? 'hawkish' : cita.etiqueta === 'd' ? 'dovish' : 'neutral';
  footer.textContent =
    `${cita.actor} · prob. ${direccion} ${formatEs(cita.prob, 2)} ${tr('(no calibrada)')} · ` +
    `score ${formatSigned(cita.score, 2)} · ${tr('ensamble')} ${tr(cita.acuerdo)}`;
  article.append(quote, footer);
  return article;
}

/* reunion: fila de FASE3.reuniones. citas: literales de FASE3_CITAS —
   undefined = payload aún no pedido/cargando; null = falló la carga.
   rankLabel: ubicación de la lectura en el período (meetingRankLabel). */
function renderMeeting(reunion, citas, rankLabel) {
  const summary = document.getElementById('meetingSummary');
  const quotesBox = document.getElementById('meetingQuotes');
  const flag = document.getElementById('meetingFlag');
  if (!summary || !quotesBox || !flag || !reunion) return;
  summary.textContent =
    `${fechaLarga(reunion.fecha)} · ${tr('índice')} ${formatSigned(reunion.indice, 1)} ` +
    `(${tr('tono')} ${formatSigned(reunion.tono, 3)}) · ${tr('TPM acordada:')} ${accionTexto(reunion)} · ` +
    `${fmtInt(reunion.n)} ${tr('intervenciones')} ` +
    `(H ${reunion.h} · D ${reunion.d} · N ${fmtInt(reunion.n_)}; ` +
    `${tr('conteos del modelo, no verdad')})` +
    (rankLabel ? tr(' Es {rank}.', { rank: rankLabel }) : '');
  quotesBox.replaceChildren();
  if (citas === undefined) {
    const loading = document.createElement('p');
    loading.className = 'meeting-quotes-loading';
    loading.textContent = tr('Cargando las citas literales de esta reunión…');
    quotesBox.appendChild(loading);
  } else if (citas === null) {
    const failed = document.createElement('p');
    failed.className = 'meeting-quotes-loading';
    failed.textContent = tr('No se pudieron cargar las citas literales (payload diferido). La ficha de la reunión y los gráficos siguen disponibles.');
    quotesBox.appendChild(failed);
  } else {
    citas.forEach((cita) => quotesBox.appendChild(citaCard(cita)));
    if (!citas.length) {
      const empty = document.createElement('p');
      empty.textContent = tr('Sin cita con keyword de política en esta reunión.');
      quotesBox.appendChild(empty);
    }
  }
  const uncertainty = meetingUncertainty(reunion, citas || undefined);
  flag.classList.toggle('is-uncertain', uncertainty.incierto);
  if (uncertainty.incierto) {
    const motivos = [];
    if (uncertainty.desacuerdo) {
      motivos.push(
        tr('el ensamble discrepa en {pct}% de la reunión', { pct: formatEs(reunion.desacuerdo * 100, 0) }));
    }
    if (uncertainty.probBaja) {
      motivos.push(tr('alguna cita mostrada queda bajo {t} de probabilidad no calibrada', { t: formatEs(0.5, 1) }));
    }
    flag.textContent = tr('Lectura con incertidumbre: {motivos}. En la evaluación ciega, el ensamble unánime acierta {a} y con desacuerdo {b}.', {
      motivos: motivos.join(tr(' y ')),
      a: formatEs(0.868, 3),
      b: formatEs(0.583, 3),
    });
  } else {
    flag.textContent = tr('Lectura comparativamente firme: ensamble mayoritariamente unánime y citas sobre {t}.', { t: formatEs(0.5, 1) });
  }
}

function initMeetingExplorer(data, onSelect, onNeedCitas) {
  const select = /** @type {HTMLSelectElement|null} */ (
    document.getElementById('meetingSelect'));
  const prev = document.getElementById('meetingPrev');
  const next = document.getElementById('meetingNext');
  if (!select) return;
  const reuniones = data.reuniones || [];
  reuniones.forEach((reunion) => {
    const option = document.createElement('option');
    option.value = reunion.id;
    option.textContent = tr('{fecha} · índice {indice} · {accion}', {
      fecha: reunion.fecha,
      indice: formatSigned(reunion.indice, 1),
      accion: accionTexto(reunion),
    });
    select.appendChild(option);
  });
  /* Las citas viven en el segundo payload: hasta que llega, el explorador
     muestra la ficha con un aviso de carga en vez de citas vacías. */
  /** @type {Record<string, Array<object>>|null} */
  let citasByMeeting = null;
  let citasFailed = false;
  const citasDe = (/** @type {object} */ reunion) => {
    const id = /** @type {{id?: string}} */ (reunion).id;
    if (citasFailed) return null;
    if (!citasByMeeting) return undefined;
    return (id && citasByMeeting[id]) || [];
  };
  const pintar = (/** @type {object} */ reunion) =>
    renderMeeting(reunion, citasDe(reunion), meetingRankLabel(reunion, reuniones));
  let current = 0;
  const goTo = (index) => {
    if (index < 0 || index >= reuniones.length) return;
    current = index;
    select.value = reuniones[index].id;
    pintar(reuniones[index]);
    onSelect?.(reuniones[index].id);
  };
  select.addEventListener('change', () => {
    const index = reuniones.findIndex((r) => r.id === select.value);
    if (index >= 0) {
      onNeedCitas?.();
      goTo(index);
    }
  });
  prev?.addEventListener('click', () => { onNeedCitas?.(); goTo(current - 1); });
  next?.addEventListener('click', () => { onNeedCitas?.(); goTo(current + 1); });
  /* Inicio: la reunión del giro de 2009, el momento en que la curva y la
     decisión se despegan juntas. Sin pedir las citas todavía: llegan al
     acercarse al explorador (ver initValidation). */
  const inicio = reuniones.findIndex((r) => r.id === 'RPM-2009-02-12');
  goTo(inicio >= 0 ? inicio : 0);
  return {
    selectById: (id) => {
      const index = reuniones.findIndex((r) => r.id === id);
      if (index >= 0) {
        onNeedCitas?.();
        goTo(index);
      }
    },
    setCitas: (/** @type {Record<string, Array<object>>} */ mapa) => {
      citasByMeeting = mapa;
      pintar(reuniones[current]);
    },
    setCitasFailed: () => {
      citasFailed = true;
      pintar(reuniones[current]);
    },
    /* Re-pinta textos del explorador con el idioma vigente (intercambio en
       caliente) sin volver a registrar listeners. */
    rerender: () => {
      reuniones.forEach((reunion, index) => {
        const option = select.options[index];
        if (option) {
          option.textContent = tr('{fecha} · índice {indice} · {accion}', {
            fecha: reunion.fecha,
            indice: formatSigned(reunion.indice, 1),
            accion: accionTexto(reunion),
          });
        }
      });
      pintar(reuniones[current]);
    },
  };
}

function markSelectedMeeting(id) {
  document.querySelectorAll('#tpmChart .tpm-marker.is-selected')
    .forEach((el) => el.classList.remove('is-selected'));
  const marker = document.querySelector(`#tpmChart .tpm-marker[data-meeting="${id}"]`);
  marker?.classList.add('is-selected');
}

/** Redibuja los bloques ya montados con el idioma vigente (intercambio en
 *  caliente). Vive fuera de initValidation para no inflar su tamaño: solo
 *  re-renderiza contenido, sin registrar listeners nuevos. */
function refreshValidationBlocks(/** @type {{ data: any, explorer: any, hasD3: boolean }} */ state) {
  if (!state.data) return;
  renderAnchorQuotes(state.data);
  renderHeatmap(state.data);
  renderPrevalence(state.data);
  renderTpm(state.data, false, state.hasD3, (id) => state.explorer?.selectById(id));
  renderDispersion(state.data, false, state.hasD3, (id) => state.explorer?.selectById(id));
  state.explorer?.rerender?.();
  const currentSelect = /** @type {HTMLSelectElement|null} */ (document.getElementById('meetingSelect'));
  markSelectedMeeting(currentSelect?.value);
}

/* ── Arranque: datos + d3 a pedido, una vez ────────────────────────────── */

export function initValidation() {
  const root = document.getElementById('stageValidation');
  if (!root) return;
  let started = false;
  let hasD3 = false;
  let explorer = null;
  let data = null;

  /* Segundo payload perezoso: se pide una sola vez, al acercarse al
     explorador o al interactuar con él (marcador, selector, flechas). */
  let citasRequested = false;
  const ensureCitas = () => {
    if (citasRequested || !explorer) return;
    citasRequested = true;
    loadFase3Citas()
      .then((mapa) => explorer?.setCitas(mapa))
      .catch((error) => {
        console.warn('Citas literales de Fase 3 no disponibles:', error);
        explorer?.setCitasFailed();
      });
  };

  const renderAll = (payload, loadedD3, dispPayload, dispMotor, tpmMotorArg) => {
    data = payload;
    hasD3 = loadedD3;
    dispersionDatos = dispPayload;
    dispersionMotor = dispMotor;
    tpmMotor = tpmMotorArg;
    renderAnchorQuotes(payload);
    renderHeatmap(payload);
    renderPrevalence(payload);
    renderTpm(payload, true, hasD3, (id) => explorer?.selectById(id));
    renderDispersion(payload, true, hasD3, (id) => explorer?.selectById(id));
    explorer = initMeetingExplorer(payload, markSelectedMeeting, ensureCitas);
    /* Al acercarse al explorador se piden las citas sin esperar la
       interacción: para cuando el lector llega, ya están. */
    const explorerEl = document.getElementById('meetingExplorer');
    if (explorerEl && typeof IntersectionObserver !== 'undefined') {
      const citasObserver = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        citasObserver.disconnect();
        ensureCitas();
      }, { rootMargin: '80% 0px 80% 0px' });
      citasObserver.observe(explorerEl);
    } else {
      ensureCitas();
    }
    root.classList.add('is-loaded');
    document.getElementById('validationFallback')?.remove();
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderTpm(data, false, hasD3, (id) => explorer?.selectById(id));
        renderDispersion(data, false, hasD3, (id) => explorer?.selectById(id));
        const currentSelect = /** @type {HTMLSelectElement|null} */ (
          document.getElementById('meetingSelect'));
        markSelectedMeeting(currentSelect?.value);
      }, 200);
    });
  };

  /* Intercambio de idioma en caliente (ver refreshValidationBlocks). */
  onLanguageChange(() => refreshValidationBlocks({ data, explorer, hasD3 }));

  const start = () => {
    if (started) return;
    started = true;
    /* Datos y D3 corren en paralelo pero no se bloquean: si D3 falla, las
       citas, el heatmap y el explorador se renderizan igual (sin gráficos);
       si el payload falla, queda el resumen estático del HTML. */
    const d3Ready = loadD3()
      .then(() => true)
      .catch((error) => {
        console.warn('D3 no disponible para la sección de validación:', error);
        return false;
      });
    const dispersionReady = Promise.all([
      loadDispersionData().catch(() => null),
      loadDispersionEngine().catch(() => null),
      loadTpmEngine().catch(() => null),
    ]);
    loadFase3Data()
      .then((payload) =>
        Promise.all([d3Ready, dispersionReady]).then(([hasD3, [disp, motor, tpm]]) =>
          renderAll(payload, hasD3, disp, motor, tpm),
        ),
      )
      .catch((error) => console.warn('Sección de validación sin datos:', error));
  };

  if (typeof IntersectionObserver === 'undefined') {
    start();
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    root.classList.add('is-inview');
    start();
  }, { rootMargin: '120% 0px 120% 0px' });
  observer.observe(root);
}
