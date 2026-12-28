/* utils.js — funciones puras compartidas.
 *
 * Sin DOM, sin THREE, sin estado global: lo que entra determina lo que sale.
 */


/* Layout reproducible: una nube de memoria no debería cambiar de forma en
   cada recarga. El pequeño jitter sigue siendo orgánico, pero está atado al
   índice del fragmento y no a Math.random(). */
export const particleRandom = (index, salt = 0) => {
  const value = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
};

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/* Intensidad de la orientación de una cita, en [0, 1].
 *
 * El `score` de js/data/quotes.js es el score continuo del clasificador de la
 * intervención completa (`score_hd_continuo` de
 * data/fase-2/resultados/clasificacion_wc600_9725.csv), no un score recalculado
 * sobre el extracto visible: positivo hacia hawkish, negativo hacia dovish. Lo
 * que mide "cuánto" es la
 * MAGNITUD; el signo ya lo expresa `label`. Antes se hacía clamp(score, 0, 1)
 * sobre el valor con signo, así que TODAS las dovish (score ≈ −0,85) caían a
 * 0 y colapsaban en la misma posición del eje. */
export const getQuoteScoreMagnitude = (q) => {
  const raw = q?.score;
  /* 0 es un score válido (neutral exacto), así que no vale `Number(raw) || 0.7`:
     lo que cuenta como «sin score» es null/undefined/vacío/NaN. */
  if (raw === null || raw === undefined || raw === '' || !Number.isFinite(Number(raw))) return 0.7;
  return clamp(Math.abs(Number(raw)), 0, 1);
};

/* Posición de una cita en el eje hawkish(+1)/dovish(−1).
 *
 * La comparten el mapa SVG de intervenciones y la nube de partículas: si
 * cada uno la calculase por su cuenta, el mismo acta acabaría en dos alturas
 * distintas según qué sección la dibuje. El jitter de las neutrales se
 * siembra con el contenido de la cita, no con Math.random(), para que una
 * recarga no mueva los puntos. */
export const getQuoteAxisSentiment = (q) => {
  const label = q?.label || 'neutral';
  const score = getQuoteScoreMagnitude(q);
  const seed = String(q?.date || '').length + String(q?.text || '').length;
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  const seeded = x - Math.floor(x);
  if (label === 'hawkish') return 0.30 + score * 0.40;
  if (label === 'dovish') return -(0.30 + score * 0.40);
  return (seeded - 0.5) * 0.18;
};

/* frameDampT — factor de amortiguación exponencial INDEPENDIENTE DEL
   REFRESCO, para reemplazar el lerp por frame clásico.
 *
 * `x = lerp(x, target, coef)` en cada frame converge 2,4× más rápido en un
 * monitor de 144 Hz que en uno de 60 Hz: coef es una fracción POR FRAME,
 * no por tiempo (gamedev.net, "frame rate independent friction"). Aquí se
 * interpreta coef como "fracción cubierta en 16,67 ms (60 fps)" y se
 * re-deriva para el dt real:
 *     t = 1 − (1 − coef)^(dt/16,67)
 * Así la misma animación corre al mismo ritmo en 60/120/144 Hz… y en una
 * máquina que solo llega a 30 fps da pasos más grandes para ALCANZAR el
 * objetivo (se mantiene fluida al 50% de los fps) en vez de arrastrarse.
 * dt se limita a 100 ms: tras un stall (cambio de pestaña) se recupera a
 * ~6 frames por frame, sin teletransportarse. coef=1 salta directo
 * (reduced motion); coef=0 no mueve nada. */
export const frameDampT = (coef, dtMs) => {
  if (coef >= 1) return 1;
  if (coef <= 0) return 0;
  const dt = Math.min(dtMs, 100) / (1000 / 60);
  return 1 - Math.pow(1 - coef, dt);
};

/* frameDamp — lerp amortiguado con el dt real del frame (ver frameDampT). */
export const frameDamp = (current, target, coef, dtMs) =>
  current + (target - current) * frameDampT(coef, dtMs);

/* Envolver un texto en comillas tipográficas sin anidar comillas dobles.
 *
 * Dos fragmentos de la muestra ya traen comillas internas («Comunicado “En su
 * reunión mensual…”», «actividad “resto”»). Si se envuelven con “…” el lector
 * ve dos aperturas seguidas sin cierre. Cuando el texto ya usa comillas
 * internas se envuelve con guillemets; cuando no, con las de siempre. */
export const wrapQuote = (text) => {
  const value = String(text == null ? '' : text);
  if (!value) return '';
  return /[“”«»"]/.test(value) ? `«${value}»` : `\u201C${value}\u201D`;
};

/* Un fragmento que en realidad es el comunicado oficial del Consejo (no una
 * intervención personal) se marca como tal donde se cite. */
export const isComunicado = (q) => /^Comunicado\b/i.test(String(q?.text || ''));

/* ── Acceso a la capa de corpus ──────────────────────────────────────────
   `js/data/corpus.js` (window.CORPUS) es un script clásico que se sirve antes
   del bundle. Puede no estar (un entorno sin red, un test) así que todo lo que
   lee de ahí tolera ausencia: sin CORPUS las secciones siguen funcionando con
   la muestra curada de quotes.js, que es lo que dibujaban antes. */
const corpus = () => (typeof window !== 'undefined' && window.CORPUS ? window.CORPUS : null);

/** Serie anual del corpus completo: [{anio, n, h, d, n_, tono, score, reuniones}]. */
export const corpusYears = () => corpus()?.anios || [];

/** Perfil de un actor del corpus por nombre, o null si no está. */
export const corpusActor = (name) => {
  const list = corpus()?.actores || [];
  if (!name) return null;
  const norm = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const target = norm(name);
  return list.find((item) => norm(item.actor) === target) || null;
};

/** Resumen del corpus {filas, reuniones, actores, ...} o null. */
export const corpusSummary = () => corpus()?.resumen || null;

/** Filas analizables en H/D/N: excluye `no_puedo_decidir` y otras filas sin etiqueta. */
export const corpusAnalysisCount = (summary = corpusSummary()) => {
  if (!summary) return null;
  const values = [summary.hawkish, summary.dovish, summary.neutral];
  if (values.some((value) => value === null || value === undefined || value === '')) return null;
  const counts = values.map(Number);
  return counts.every(Number.isFinite) ? counts.reduce((total, value) => total + value, 0) : null;
};

/** Advertencias metodológicas declaradas por la fuente (strings). */
export const corpusWarnings = () => corpus()?.advertencias || [];
