/* topics.js — taxonomía temática del prototipo y normalización de texto.
 *
 * Datos puros y funciones sin estado: no tocan el DOM ni la escena 3D, así que
 * se pueden importar desde cualquier sitio y probar en aislamiento.
 */

/* Taxonomía transparente del prototipo: estas dimensiones son temas
   observables en el lenguaje económico. Con el corpus completo se valida
   y ajusta junto al equipo; no representan habilidades profesionales. */
export const TOPIC_DEFINITIONS = [
  { id: 'inflation', short: 'Inflación', label: 'Inflación y precios', terms: ['inflación', 'inflacionario', 'ipc', 'ipcx1', 'precios', 'subyacente', 'expectativas', 'meta'] },
  { id: 'activity', short: 'Actividad', label: 'Actividad y crecimiento', terms: ['crecimiento', 'pib', 'actividad', 'demanda', 'consumo', 'inversión', 'producto', 'brecha'] },
  { id: 'monetary', short: 'Tasas', label: 'Política monetaria', terms: ['tasa', 'tpm', 'política monetaria', 'estímulo', 'neutralidad', 'liquidez', 'iliquidez', 'mantener', 'subir', 'bajar'] },
  { id: 'external', short: 'Externo', label: 'Escenario internacional', terms: ['externo', 'internacional', 'estados unidos', 'ee.uu', 'global', 'mundial', 'china', 'europa', 'mercados externos'] },
  { id: 'financial', short: 'Mercados', label: 'Mercados y tipo de cambio', terms: ['mercados financieros', 'tipo de cambio', 'tasas forward', 'forward', 'activos', 'bonos', 'financiero', 'dólar', 'peso'] },
  { id: 'commodities', short: 'Commodities', label: 'Commodities y energía', terms: ['materias primas', 'petróleo', 'cobre', 'metales', 'metal', 'energía', 'alimentos', 'commodities'] },
  { id: 'labor', short: 'Laboral', label: 'Empleo y holguras', terms: ['empleo', 'desempleo', 'salarios', 'salario', 'holgura', 'trabajadores'] },
  { id: 'fiscal', short: 'Fiscal', label: 'Política fiscal', terms: ['fiscal', 'gasto', 'presupuesto', 'presupuestos', 'gobierno', 'impuesto', 'déficit'] },
];
export const normalizeTopicText = (value) => String(value || '').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/* topicHasTerm — coincidencia por PALABRA, no por subcadena.
 *
 * Antes era `normalizedText.includes(term)`, y eso metía «meta» dentro de
 * «metal», «peso» dentro de «pesado» y «liquidez» dentro de «iliquidez».
 * Sobre las 99 citas de la pieza, 16 de 357 coincidencias eran de ese tipo.
 *
 * La regla ahora exige frontera de palabra a los dos lados y admite solo la
 * flexión española de número/género o el enclítico `se` (holgura → holguras,
 * tasa → tasas, inflación → inflacionaria, mantener → mantenerse). No admite
 * prefijos ni compuestos: «desempleo» o «iliquidez» necesitan su propio
 * término en la taxonomía si se quieren contar aparte. */
const INFLECTION_SUFFIXES = ['s', 'es', 'a', 'o', 'as', 'os', 'se', 'aria', 'arias', 'ario', 'arios'];
const termPatternCache = new Map();
const termPattern = (normalizedTerm) => {
  let pattern = termPatternCache.get(normalizedTerm);
  if (!pattern) {
    const escaped = normalizedTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const suffixes = INFLECTION_SUFFIXES.join('|');
    pattern = new RegExp(`(^|[^a-z0-9])${escaped}(${suffixes})?(?=$|[^a-z0-9])`);
    termPatternCache.set(normalizedTerm, pattern);
  }
  return pattern;
};
export const topicHasTerm = (normalizedText, term) => {
  const normalizedTerm = normalizeTopicText(term);
  if (!normalizedTerm) return false;
  return termPattern(normalizedTerm).test(String(normalizedText || ''));
};
