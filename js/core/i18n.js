/* i18n.js — idioma de la PÁGINA (es/en), sin tocar las citas.
 *
 * POR QUÉ ASÍ Y NO UN FRAMEWORK
 *   El texto visible de la página vive repartido entre index.html y cuatro
 *   módulos que construyen plantillas con datos. La decisión (ver ADR 0016)
 *   es traducir la página completa EXCEPTO las citas y actas, que se
 *   reproducen literales en español: son la evidencia y el modelo leyó ese
 *   texto. Por eso el diccionario inglés NO entra al bundle: vive en
 *   js/data/i18n-en.min.js y solo se baja si el idioma resuelto es inglés
 *   (los presupuestos de js/app.js e index.html no tienen aire para las dos
 *   versiones). En español no se descarga nada y nada cambia.
 *
 * LA CLAVE ES LA FRASE EN ESPAÑOL
 *   `tr('…')` recibe el texto fuente tal cual está escrito en el código. En
 *   español devuelve eso mismo (las plantillas quedan byte a byte como
 *   antes); en inglés busca la frase exacta en el diccionario y, si no está,
 *   conserva el español antes que mostrar un hueco. Clave = texto fuente:
 *   nadie tiene que mantener un catálogo de IDs en dos sitios, y el diff de
 *   una frase nueva se ve en el mismo commit que su traducción.
 *
 * EL CAMBIO DE IDIOMA ES UNA RECARGA
 *   Nada de intercambio en caliente: el hero se anima palabra a palabra con
 *   SplitText y las secciones fijadas (pinned) miden alturas al construirse;
 *   cambiar el texto en caliente rompería ambas cosas. El toggle guarda la
 *   elección en localStorage, fija ?lang= y recarga; al volver, este módulo
 *   aplica el diccionario HTML antes de que main.js construya nada.
 *
 * SIN DOM AL IMPORTAR
 *   Los tests de Node importan los módulos de sección sin ventana: todo
 *   acceso a window/document/location va guardado y LANG cae a 'es'.
 */

/**
 * Normaliza un valor de idioma (`en`, `en-US`, `EN`…) a 'en' o 'es'.
 * @param {unknown} value
 * @returns {'en'|'es'}
 */
export const normalizeLang = (value) =>
  String(value || '').trim().toLowerCase().startsWith('en') ? 'en' : 'es';

/**
 * Resuelve el idioma: `?lang=` manda; si no, la elección guardada; si no,
 * español (el idioma del documento y de las actas citadas).
 * @param {string|null|undefined} search query string, con o sin '?'
 * @param {string|null|undefined} stored valor de localStorage
 * @returns {'en'|'es'}
 */
export const detectLang = (search, stored) => {
  const fromUrl = new URLSearchParams(search || '').get('lang');
  if (fromUrl) return normalizeLang(fromUrl);
  return normalizeLang(stored);
};

const readStoredLang = () => {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem('rpm-lang') : null;
  } catch {
    return null;
  }
};

/** Idioma resuelto para esta carga de la página. */
const LANG =
  typeof location !== 'undefined'
    ? detectLang(location.search, readStoredLang())
    : 'es';

/** Atajo booleano para los sitios que eligen entre dos formas (plurales…). */
export const isEN = LANG === 'en';

/** Etiqueta de locale para Intl y toLocaleString: es-CL o en-US. */
const LOCALE = isEN ? 'en-US' : 'es-CL';

/** Separador decimal visible: coma en español, punto en inglés. */
export const DEC_SEP = isEN ? '.' : ',';

/**
 * Traducción pura con plantilla: la frase española (o su versión inglesa si
 * el diccionario la tiene) con `{nombre}` sustituidos. Sin variables, es la
 * frase tal cual.
 * @param {Record<string, string>|null|undefined} texts diccionario es→en
 * @param {string} es frase fuente en español (la clave)
 * @param {Record<string, string|number>} [vars]
 * @returns {string}
 */
export const translateWith = (texts, es, vars) => {
  const template = (texts && texts[es]) || es;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match,
  );
};

/** Diccionario inglés ya descargado, si lo hay (window.__I18N_EN). */
const enDict = () =>
  typeof window !== 'undefined' ? window.__I18N_EN || null : null;

/**
 * Traduce una frase de la página. En español (o sin diccionario) devuelve la
 * frase fuente intacta; en inglés, su versión del diccionario.
 * @param {string} es frase fuente en español, con `{variables}` si aplica
 * @param {Record<string, string|number>} [vars]
 * @returns {string}
 */
export const tr = (es, vars) => {
  if (!isEN) return translateWith(null, es, vars);
  return translateWith(enDict()?.texts, es, vars);
};

/** Enteros con separador de miles del locale (9.725 en es-CL, 9,725 en en-US). */
export const fmtInt = (value) => Number(value).toLocaleString(LOCALE);

/** Valor con decimales fijos y separador del locale, sin signo añadido. */
export const dec = (value, digits = 3) =>
  Number(value).toFixed(digits).replace('.', DEC_SEP);

/**
 * Fecha larga (`14 de junio de 2007` / `June 14, 2007`) desde un ISO
 * `YYYY-MM-DD` de una cita. Pura salvo por el locale recibido.
 * @param {'en'|'es'} lang
 * @param {string} iso
 * @returns {string}
 */
export const dateLongFor = (lang, iso) => {
  const [year, month, day] = String(iso || '').split('-').map(Number);
  if (!year || !month || !day) return '';
  return new Date(year, month - 1, day).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-CL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

/** Fecha larga en el locale de la página. */
export const formatDateLong = (iso) => dateLongFor(LANG, iso);

/**
 * Fecha de una cita de quotes.js para mostrar en créditos y paneles.
 * En español se respeta `formatted_date` del dato (así renderizaba siempre);
 * en inglés se reformatea el ISO del mismo dato (`date`) al locale inglés.
 * El texto de la cita no se toca: esto es solo el metadato de fecha.
 * @param {{date?: string, formatted_date?: string}} q
 * @returns {string}
 */
export const quoteDateLabel = (q) => {
  if (!q) return '';
  if (!isEN) return q.formatted_date || q.date || '';
  return dateLongFor('en', q.date) || q.formatted_date || q.date || '';
};

/** @type {Promise<void>|null} */
let dictPromise = null;

/**
 * Baja el diccionario inglés si el idioma es inglés y espera a que esté.
 * En español resuelve al instante sin pedir nada. Si la red falla, resuelve
 * igual: la página queda en español (nunca bloqueada por el diccionario) y
 * el toggle sigue presente para reintentar. Se llama UNA vez, al inicio de
 * main.js, antes de aplicar el HTML y de construir escena y secciones.
 * @returns {Promise<void>}
 */
export const awaitLangDict = () => {
  if (!isEN || typeof document === 'undefined') return Promise.resolve();
  if (enDict()) return Promise.resolve();
  if (!dictPromise) {
    dictPromise = new Promise((resolve) => {
      const script = document.createElement('script');
      let settled = false;
      const done = () => {
        if (!settled) {
          settled = true;
          resolve();
        }
      };
      script.src = 'js/data/i18n-en.min.js';
      script.async = true;
      script.onload = done;
      script.onerror = done;
      document.head.appendChild(script);
      /* Red de seguridad: un diccionario colgado no puede frenar el arranque. */
      setTimeout(done, 4000);
    });
  }
  return dictPromise;
};

/**
 * Aplica el diccionario al HTML ya servido (en inglés): título, lang,
 * innerHTML de contenedores y atributos (aria-label…). Los contenedores con
 * hijos en línea (`<em>`, `<strong>`, `<a>`) se reemplazan enteros: traducir
 * nodo a nodo fragmentaría las frases. Las entradas `…All` son listas en el
 * mismo orden que devuelve querySelectorAll (p. ej. los 6 títulos de bloque).
 * @returns {void}
 */
export const applyStaticTranslations = () => {
  if (!isEN || typeof document === 'undefined') return;
  const dict = enDict();
  if (!dict) return;
  document.documentElement.lang = 'en';
  if (dict.title) document.title = dict.title;
  const setHtml = (/** @type {Element} */ el, /** @type {string} */ html) => {
    el.innerHTML = html;
  };
  for (const [selector, html] of Object.entries(dict.html || {})) {
    const el = document.querySelector(selector);
    if (el) setHtml(el, html);
  }
  for (const [selector, htmls] of Object.entries(dict.htmlAll || {})) {
    document.querySelectorAll(selector).forEach((el, index) => {
      if (htmls[index] != null) setHtml(el, htmls[index]);
    });
  }
  const setAttrs = (/** @type {Element} */ el, /** @type {Record<string,string>} */ attrs) => {
    for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  };
  for (const [selector, attrs] of Object.entries(dict.attrs || {})) {
    const el = document.querySelector(selector);
    if (el) setAttrs(el, attrs);
  }
  for (const [selector, attrList] of Object.entries(dict.attrsAll || {})) {
    document.querySelectorAll(selector).forEach((el, index) => {
      if (attrList[index]) setAttrs(el, attrList[index]);
    });
  }
};

/**
 * Botón ES/EN fijo arriba a la derecha (la página no tiene header estático:
 * el chrome es fijo y escaso —progressBar, indicador de sección—). Muestra el
 * idioma destino y al pulsarlo guarda la elección, fija ?lang= conservando
 * el ancla y recarga. Va por encima de la cortina de carga (#load, z-100)
 * para poder cambiar de idioma incluso durante el arranque.
 * @returns {void}
 */
export const initLangToggle = () => {
  if (typeof document === 'undefined' || document.getElementById('langToggle')) return;
  const button = document.createElement('button');
  button.id = 'langToggle';
  button.type = 'button';
  button.className = 'lang-toggle';
  button.textContent = isEN ? 'ES' : 'EN';
  button.title = isEN ? 'Ver la página en español' : 'View page in English';
  button.setAttribute('aria-label', isEN ? 'Ver la página en español' : 'View page in English');
  button.addEventListener('click', () => {
    const next = isEN ? 'es' : 'en';
    try {
      localStorage.setItem('rpm-lang', next);
    } catch {
      /* sin almacenamiento: queda el ?lang= de la URL */
    }
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    location.href = url.href;
  });
  document.body.appendChild(button);
};
