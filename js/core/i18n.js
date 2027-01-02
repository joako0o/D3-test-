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
 * EL CAMBIO DE IDIOMA ES EN CALIENTE (sin recargar)
 *   La primera versión recargaba la página, y el lector pagaba de nuevo el
 *   calentamiento de la escena WebGL. El intercambio en vivo conserva la
 *   escena intacta: main.js revierte los únicos splits de texto (los del
 *   cierre), este módulo aplica el diccionario o restaura la foto del HTML
 *   en español, las secciones se re-renderizan vía los refreshers
 *   registrados con onLanguageChange(), y ScrollTrigger se refresca con
 *   restauración del scroll por sección. El estado de idioma es mutable
 *   (LANG/isEN/DEC_SEP son `let` exportados: los importadores ven el valor
 *   vigente en cada lectura). Ver ADR 0016, actualización.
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

/** Idioma vigente de la página (lo cambia setLang en el intercambio). */
let LANG =
  typeof location !== 'undefined'
    ? detectLang(location.search, readStoredLang())
    : 'es';

/** Atajo booleano para los sitios que eligen entre dos formas (plurales…). */
export let isEN = LANG === 'en';

/** Etiqueta de locale para Intl y toLocaleString: es-CL o en-US. */
let LOCALE = isEN ? 'en-US' : 'es-CL';

/** Separador decimal visible: coma en español, punto en inglés. */
export let DEC_SEP = isEN ? '.' : ',';

/**
 * Cambia el idioma vigente sin recargar. A partir de aquí tr(), fmtInt(),
 * dec() y quoteDateLabel() resuelven en el idioma nuevo, y los módulos que
 * importan LANG/isEN/DEC_SEP leen el valor actualizado (live bindings).
 * @param {string} next 'en' o 'es' (otros valores caen a español)
 * @returns {void}
 */
export const setLang = (next) => {
  LANG = normalizeLang(next);
  isEN = LANG === 'en';
  LOCALE = isEN ? 'en-US' : 'es-CL';
  DEC_SEP = isEN ? '.' : ',';
};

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

/* ── Refreshers de idioma ────────────────────────────────────────────────
   Cada sección que pinta textos al construirse registra aquí su función de
   re-render (timeline y validación reconstruyen sus gráficos, voces
   reconstruye tarjetas y detalle…). main.js los corre tras aplicar el
   diccionario o restaurar la foto en español. Un refresher que falla no
   puede dejar la página a medias: se captura y se sigue. */
const languageRefreshers = [];

/**
 * Registra el re-render de una sección para el intercambio de idioma.
 * @param {() => void} fn
 * @returns {void}
 */
export const onLanguageChange = (fn) => {
  if (typeof fn === 'function' && !languageRefreshers.includes(fn)) {
    languageRefreshers.push(fn);
  }
};

/** Corre todos los refreshers registrados, en orden de registro. */
export const runLanguageRefreshers = () => {
  languageRefreshers.forEach((fn) => {
    try {
      fn();
    } catch (error) {
      console.warn('i18n: una sección no pudo re-renderizarse al cambiar de idioma.', error);
    }
  });
};

/* ── Foto del HTML en español ────────────────────────────────────────────
   Para volver de EN a ES sin recargar hacen falta los innerHTML y atributos
   ORIGINALES de los contenedores del diccionario. Se capturan tal cual
   están la primera vez, antes de aplicar el inglés (en el arranque EN o en
   el primer intercambio). Ojo: quien intercambie debe revertir antes los
   SplitText del cierre, o la foto guarda los spans de las palabras. */
let staticSnapshot = null;

const snapshotAttrs = (/** @type {Element} */ el, /** @type {Record<string,string>} */ attrs) =>
  Object.fromEntries(
    Object.keys(attrs).map((name) => [name, el.getAttribute(name)]),
  );

const restoreAttrs = (/** @type {Element} */ el, /** @type {Record<string,string|null>} */ attrs) => {
  for (const [name, value] of Object.entries(attrs)) {
    if (value == null) el.removeAttribute(name);
    else el.setAttribute(name, value);
  }
};

/** Guarda el HTML/attrs vigentes (español) de todo lo que el diccionario toca. */
export const snapshotStatic = () => {
  if (staticSnapshot || typeof document === 'undefined') return;
  const dict = enDict();
  if (!dict) return;
  const snap = { title: document.title, html: {}, htmlAll: {}, attrs: {}, attrsAll: {} };
  for (const selector of Object.keys(dict.html || {})) {
    const el = document.querySelector(selector);
    if (el) snap.html[selector] = el.innerHTML;
  }
  for (const selector of Object.keys(dict.htmlAll || {})) {
    snap.htmlAll[selector] = [...document.querySelectorAll(selector)].map((el) => el.innerHTML);
  }
  for (const [selector, attrs] of Object.entries(dict.attrs || {})) {
    const el = document.querySelector(selector);
    if (el) snap.attrs[selector] = snapshotAttrs(el, attrs);
  }
  for (const [selector, attrList] of Object.entries(dict.attrsAll || {})) {
    snap.attrsAll[selector] = [...document.querySelectorAll(selector)].map((el, index) =>
      attrList[index] ? snapshotAttrs(el, attrList[index]) : null);
  }
  staticSnapshot = snap;
};

/** Restaura la foto en español (inverso de applyStaticTranslations). */
export const restoreStatic = () => {
  if (!staticSnapshot || typeof document === 'undefined') return;
  const snap = staticSnapshot;
  document.documentElement.lang = 'es';
  document.title = snap.title;
  for (const [selector, html] of Object.entries(snap.html)) {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = html;
  }
  for (const [selector, htmls] of Object.entries(snap.htmlAll)) {
    document.querySelectorAll(selector).forEach((el, index) => {
      if (htmls[index] != null) el.innerHTML = htmls[index];
    });
  }
  for (const [selector, attrs] of Object.entries(snap.attrs)) {
    const el = document.querySelector(selector);
    if (el) restoreAttrs(el, attrs);
  }
  for (const [selector, attrList] of Object.entries(snap.attrsAll)) {
    document.querySelectorAll(selector).forEach((el, index) => {
      if (attrList[index]) restoreAttrs(el, attrList[index]);
    });
  }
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
 * idioma destino. Al pulsarlo invoca `onSwitch` si main.js lo pasó (el
 * intercambio en caliente); sin callback conserva el comportamiento de
 * recarga de la primera versión, útil fuera de la app completa. Va por
 * encima de la cortina de carga (#load, z-100): si se pulsa durante el
 * arranque, el callback espera a que la página esté lista.
 * @param {() => void} [onSwitch]
 * @returns {void}
 */
export const initLangToggle = (onSwitch) => {
  if (typeof document === 'undefined' || document.getElementById('langToggle')) return;
  const button = document.createElement('button');
  button.id = 'langToggle';
  button.type = 'button';
  button.className = 'lang-toggle';
  button.addEventListener('click', () => {
    if (typeof onSwitch === 'function') {
      onSwitch();
      return;
    }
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
  updateLangToggle();
};

/** Pinta en el toggle el idioma destino según el idioma vigente. */
export const updateLangToggle = () => {
  if (typeof document === 'undefined') return;
  const button = document.getElementById('langToggle');
  if (!button) return;
  const label = isEN ? 'Ver la página en español' : 'View page in English';
  button.textContent = isEN ? 'ES' : 'EN';
  button.title = label;
  button.setAttribute('aria-label', label);
};

/** Bloquea el toggle mientras dura un intercambio (evita doble clic). */
export const setLangToggleBusy = (/** @type {boolean} */ busy) => {
  if (typeof document === 'undefined') return;
  const button = /** @type {HTMLButtonElement|null} */ (document.getElementById('langToggle'));
  if (!button) return;
  button.disabled = busy;
  button.classList.toggle('is-busy', busy);
};
