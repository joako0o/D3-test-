/* timeline-formation.js — las partículas que forman «Orientación por año».
 *
 * Módulo PURO (sin DOM, sin d3): genera las partículas desde los conteos
 * anuales reales del corpus y describe, para cada `progress` del pin, en qué
 * fase está la formación. Lo consume timeline.js, que dibuja; aquí ni se
 * dibuja ni se sabe qué es un elemento. Se publica como payload diferido
 * (js/timeline-formation.min.js, patrón impostor — ADR 0022): solo viaja al
 * acercarse a Resultados, y el bundle principal no crece.
 *
 * La promesa que cobra es la de La Sala («cada partícula es una
 * intervención»): en escritorio cada punto ES una intervención (9.724);
 * en pantallas estrechas se agrupan ×2 o ×4 con redondeo estocástico de
 * semilla fija por año×clase, y el caption lo declara. Las fracciones
 * resultantes son las reales: ~91 % neutral, ~5 % hawkish, ~4 % dovish.
 *
 * Determinista a propósito: misma semilla → mismas partículas tras cada
 * resize o cambio de idioma, así la nube no «salta» entre reconstrucciones.
 */

/** Semilla fija del generador: la nube es siempre la misma nube. */
export const FORMATION_SEED = 20270102;

export const CLASS_NEUTRAL = 0;
export const CLASS_HAWKISH = 1;
export const CLASS_DOVISH = 2;

/* Color de partida («luz de la sala», casi blanco cálido) y color de cada
   clase ya etiquetada: los mismos dorado/azul/gris del gráfico. */
export const CLASS_START_RGB = [233, 237, 246];
export const CLASS_RGB = [
  [158, 167, 184],
  [255, 215, 106],
  [138, 180, 248],
];

/* Ventanas del pin en las que ocurre cada tiempo (ver ADR 0022). El tramo
 * 0,88–1 queda libre: gráfico completo, para leer e interactuar. */
export const FORMATION_WINDOWS = Object.freeze({
  tint: [0.14, 0.36],
  dim: [0.34, 0.54],
  settle: [0.36, 0.6],
  line: [0.56, 0.8],
  fade: [0.74, 0.88],
});

/** Generador con semilla (mulberry32): JS puro, misma serie en todo motor. */
export const mulberry32 = (seed) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const clamp01 = (value) => Math.max(0, Math.min(1, value));

/* Progreso normalizado dentro de una ventana [a, b]; fuera, saturado. */
export const seg01 = (progress, window) => {
  const [a, b] = window;
  if (!(b > a)) return progress >= b ? 1 : 0;
  return clamp01((progress - a) / (b - a));
};

export const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const lerp = (a, b, t) => a + (b - a) * t;

/* Intervenciones por punto según el ancho ÚTIL del área: en escritorio la
 * nube completa cabe sin perder lectura; en móvil se agrupa y se declara. */
export const aggregationFactorForWidth = (innerW) => (innerW >= 760 ? 1 : innerW >= 520 ? 2 : 4);

/**
 * Estado de la formación para un `progress` del pin: cuánto va el tinte, el
 * atenuado de neutrales, el asentamiento, el dibujo de la curva (lo consume
 * la chispa existente, remapeada) y el desvanecido final. `captionIndex`
 * (0–3) es el caption narrativo de ese tramo.
 *
 * @param {number} progress avance del pin, 0..1
 */
export const formationAt = (progress) => {
  const p = clamp01(Number(progress) || 0);
  return {
    tint: seg01(p, FORMATION_WINDOWS.tint),
    dim: seg01(p, FORMATION_WINDOWS.dim),
    settle: seg01(p, FORMATION_WINDOWS.settle),
    line: seg01(p, FORMATION_WINDOWS.line),
    fade: seg01(p, FORMATION_WINDOWS.fade),
    captionIndex: p < 0.14 ? 0 : p < 0.34 ? 1 : p < FORMATION_WINDOWS.line[0] ? 2 : 3,
  };
};

/* Color y alfa base de una clase en una fase: neutrales hacia gris tenue,
 * hawkish/dovish a pleno; todo se desvanece junto al final. Lo que varía por
 * partícula (jitter) lo aplica el dibujo. */
export const formationStyleAt = (cls, phases) => {
  const target = CLASS_RGB[cls] || CLASS_START_RGB;
  /* El tinte llega antes que el reloj: a mitad de ventana el color ya se lee
     (medido en QA: lineal se veía lavado contra el fondo). */
  const tintT = Math.pow(phases.tint, 0.6);
  const color = [
    Math.round(lerp(CLASS_START_RGB[0], target[0], tintT)),
    Math.round(lerp(CLASS_START_RGB[1], target[1], tintT)),
    Math.round(lerp(CLASS_START_RGB[2], target[2], tintT)),
  ];
  const baseAlpha = cls === CLASS_NEUTRAL
    ? lerp(lerp(0.8, 0.6, tintT), 0.16, phases.dim)
    : lerp(0.85, 1, tintT);
  return { color, alpha: baseAlpha * (1 - phases.fade) };
};

/**
 * @typedef {object} FormationParticle
 * @property {number} cls 0 neutral, 1 hawkish, 2 dovish
 * @property {number} x0 posición dispersa inicial (espacio del gráfico)
 * @property {number} y0
 * @property {number} x1 destino: columna de su año
 * @property {number} y1
 * @property {number} stagger desfase 0..1 dentro del tiempo de asentamiento
 * @property {number} wobPhase fase de la deriva
 * @property {number} wobAmp amplitud de la deriva (px del gráfico)
 * @property {number} wobSpeed velocidad angular de la deriva
 * @property {number} sizeJitter multiplicador de radio 0,8–1,3
 */

/**
 * Posición de una partícula en un instante: interpola dispersa→destino con
 * el asentamiento (desfase propio + easing) y suma la deriva senoidal, que
 * decae a cero al asentarse. Escribe en `out` (sin asignar por frame).
 *
 * @param {FormationParticle} particle
 * @param {number} settle avance global del asentamiento, 0..1
 * @param {number} timeSec reloj para la deriva, en segundos
 * @param {{ x: number, y: number }} out
 */
export const particlePositionAt = (particle, settle, timeSec, out) => {
  const local = easeInOutCubic(clamp01((settle - particle.stagger * 0.35) / 0.65));
  const drift = 1 - local;
  out.x = lerp(particle.x0, particle.x1, local)
    + Math.sin(timeSec * particle.wobSpeed + particle.wobPhase) * particle.wobAmp * drift;
  out.y = lerp(particle.y0, particle.y1, local)
    + Math.cos(timeSec * particle.wobSpeed * 0.83 + particle.wobPhase * 1.7) * particle.wobAmp * 0.7 * drift;
  return out;
};

/* Conteo reducido por agregación, con redondeo estocástico: el total de
 * puntos se mantiene en proporción al corpus sin sesgo por clase. */
const scaledCount = (count, factor, rng) => {
  if (!(count > 0) || !(factor >= 1)) return 0;
  const exact = count / factor;
  const base = Math.floor(exact);
  return base + (rng() < exact - base ? 1 : 0);
};

/**
 * Genera las partículas desde las filas anuales del corpus (`h`, `d`, `n_`
 * como en corpusYears()). Coordenadas en el espacio del área del gráfico
 * (0..innerW × 0..innerH, cero en `zeroY`): el dibujo las traslada al
 * viewBox completo. Devuelve las partículas agrupadas por clase (una pasada
 * de canvas por clase) y los totales reales para los captions.
 *
 * Destinos: hawkish se apila sobre el cero y dovish bajo el cero, columna
 * por año, con paso vertical calculado para que el año mayor alcance casi
 * el borde (el alto ES el conteo); las neutrales forman una banda tenue
 * centrada en el cero, también por año.
 *
 * @param {Array<{ year: number, h: number, d: number, n_?: number, neutral?: number, value?: number }>} series
 * @param {{ innerW: number, innerH: number, zeroY: number, xForYear: (year: number) => number, yearStep?: number }} geom
 */
export const buildFormationParticles = (series, geom) => {
  const { innerW, innerH, zeroY, xForYear } = geom;
  const yearStep = geom.yearStep || innerW / Math.max(1, series.length - 1);
  const factor = aggregationFactorForWidth(innerW);
  const rng = mulberry32(FORMATION_SEED);
  const colHalf = Math.max(3, Math.min(18, yearStep * 0.18));

  const counts = { neutral: 0, hawkish: 0, dovish: 0 };
  let minValue = Infinity;
  let maxValue = -Infinity;
  const plan = series.map((row) => {
    const neutral = Number(row.n_ ?? row.neutral) || 0;
    const hawkish = Number(row.h) || 0;
    const dovish = Number(row.d) || 0;
    counts.neutral += neutral;
    counts.hawkish += hawkish;
    counts.dovish += dovish;
    const value = Number(row.value);
    if (Number.isFinite(value)) {
      minValue = Math.min(minValue, value);
      maxValue = Math.max(maxValue, value);
    }
    return {
      year: row.year,
      neutral: scaledCount(neutral, factor, rng),
      hawkish: scaledCount(hawkish, factor, rng),
      dovish: scaledCount(dovish, factor, rng),
    };
  });

  const maxDirectional = Math.max(1, ...plan.flatMap((row) => [row.hawkish, row.dovish]));
  const availUp = Math.max(8, zeroY - 8);
  const availDown = Math.max(8, innerH - zeroY - 8);
  const stackStep = Math.min(availUp, availDown) / maxDirectional;

  const byClass = [[], [], []];
  const pushParticle = (cls, x1, y1) => {
    byClass[cls].push({
      cls,
      /* Nace dentro del área con un margen: la nube no debe apoyarse sobre
         las etiquetas de los ejes ni partirse en el borde del trazo. */
      x0: 6 + rng() * Math.max(0, innerW - 12),
      y0: 6 + rng() * Math.max(0, innerH - 12),
      /* El jitter de las columnas extremas no debe salir del área: quedaría
         sobre las etiquetas de los ejes en vez de sobre el gráfico. */
      x1: Math.max(2, Math.min(innerW - 2, x1)),
      y1,
      stagger: rng(),
      wobPhase: rng() * Math.PI * 2,
      wobAmp: 1.2 + rng() * 2.2,
      wobSpeed: 0.3 + rng() * 0.6,
      sizeJitter: 0.8 + rng() * 0.5,
    });
  };

  plan.forEach((row) => {
    const yearX = xForYear(row.year);
    for (let i = 0; i < row.hawkish; i += 1) {
      pushParticle(CLASS_HAWKISH, yearX + (rng() * 2 - 1) * colHalf, zeroY - (i + 0.5) * stackStep);
    }
    for (let i = 0; i < row.dovish; i += 1) {
      pushParticle(CLASS_DOVISH, yearX + (rng() * 2 - 1) * colHalf, zeroY + (i + 0.5) * stackStep);
    }
    for (let i = 0; i < row.neutral; i += 1) {
      const band = ((rng() + rng() + rng()) / 3 - 0.5) * 2 * innerH * 0.3;
      pushParticle(
        CLASS_NEUTRAL,
        yearX + (rng() * 2 - 1) * colHalf * 1.7,
        Math.max(3, Math.min(innerH - 3, zeroY + band)),
      );
    }
  });

  return {
    byClass,
    factor,
    counts,
    total: counts.neutral + counts.hawkish + counts.dovish,
    minValue: Number.isFinite(minValue) ? minValue : 0,
    maxValue: Number.isFinite(maxValue) ? maxValue : 0,
  };
};

/* Registro para el consumidor diferido (timeline.js pide el payload al
 * acercarse a Resultados y lo encuentra aquí). En Node (tests) no hay
 * window y el módulo queda como ES module puro. */
if (typeof window !== 'undefined') {
  window.__rpmTimelineFormation = {
    buildFormationParticles,
    formationAt,
    formationStyleAt,
    particlePositionAt,
    aggregationFactorForWidth,
    FORMATION_WINDOWS,
  };
}
