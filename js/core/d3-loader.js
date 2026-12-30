/* d3-loader.js — D3 a pedido, de verdad.
 *
 * POR QUÉ EXISTE
 *   `js/vendor/d3.min.js` son 273 KiB (91 KiB gzip) que la portada no usa: lo
 *   consume la línea de tiempo, que vive en `#stageResults`, a media página.
 *   Antes se pedía durante el arranque diferido, así que un lector que se iba
 *   sin bajar hasta los resultados lo descargaba y lo evaluaba igual: en
 *   Lighthouse aparecía como 210 KiB de JavaScript sin usar y la petición
 *   salía a los ~8 s, cuando el resto de la página ya estaba pedida.
 *   Ahora lo pide la sección que lo necesita, cuando el lector se acerca a
 *   ella (ver `prefetchD3OnApproach` en js/sections/timeline.js).
 *
 * QUÉ GARANTIZA
 *   · UNA SOLA INYECCIÓN: la promesa se cachea. Diez llamadas, un script.
 *   · SI YA ESTÁ: si alguien cargó d3 por fuera, se reutiliza el global.
 *   · SI FALLA: el rechazo llega a quien lo pidió y la promesa se reinicia,
 *     para que un segundo intento (otra sección, un resize) pueda reintentar
 *     en vez de quedarse pegado a un error para siempre.
 */

/** @type {Promise<any>|null} */
let d3Promise = null;

/**
 * Carga `js/vendor/d3.min.js` (una vez) y resuelve con el global `d3`.
 * @returns {Promise<any>}
 */
export function loadD3() {
  if (d3Promise) return d3Promise;
  if (window.d3) {
    d3Promise = Promise.resolve(window.d3);
    return d3Promise;
  }
  d3Promise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    /* Relativo al DOCUMENTO (index.html, la raíz), no a este módulo: igual que
       los GLB y el importmap. `async` para no bloquear el parser. */
    script.src = 'js/vendor/d3.min.js';
    script.async = true;
    script.onload = () => resolve(window.d3);
    script.onerror = () => {
      d3Promise = null;
      reject(new Error('No se pudo cargar js/vendor/d3.min.js'));
    };
    document.head.appendChild(script);
  });
  return d3Promise;
}
