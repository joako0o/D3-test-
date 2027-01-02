/* globals.d.ts — lo que el chequeo de tipos necesita saber y no está en un módulo.
 *
 * POR QUÉ EXISTE
 *   `tsc --checkJs` (npm run types) revisa js/core, js/sections y js/scene.
 *   Esos archivos usan tres cosas que TypeScript no puede adivinar:
 *     1. Vendor cargado como <script> clásico: gsap, ScrollTrigger, d3, Lenis,
 *        SplitText y CustomEase existen en `window`, no se importan.
 *     2. Datos publicados por scripts clásicos: window.QUOTES y window.CORPUS.
 *     3. Globals que el propio código cuelga de window (limpiezas de resize).
 *
 *   Declararlos aquí NO relaja el chequeo: sigue cazando lo que importa
 *   (variables sin definir, propiedades mal escritas, firmas cambiadas). Lo
 *   único que evita es que el compilador invente un error por algo que existe
 *   en tiempo de ejecución.
 *
 *   Los vendor se declaran `any` a propósito: no son nuestros, no se editan y
 *   tiparlos de verdad sería escribir un .d.ts de GSAP a mano. Cuando algo se
 *   use mucho y duela, se le pone su interfaz mínima aquí.
 *
 * MANTENIMIENTO
 *   Si añades un <script defer> en index.html, añade su global aquí o `npm run
 *   types` fallará con "Cannot find name".
 */

declare global {
  /* ── Vendor clásico (index.html) ─────────────────────────────────────── */
  const gsap: any;
  const ScrollTrigger: any;
  const SplitText: any;
  const CustomEase: any;
  const Lenis: any;
  /* d3 lo inyecta loadD3() a pedido (js/main.js); puede no existir todavía. */
  const d3: any;

  interface Window {
    /* Datos. Los publican js/data/quotes.min.js y corpus.min.js. */
    QUOTES?: any[];
    CORPUS?: any;
    /* Fase 3: lo publica js/data/fase3.min.js, pedido a demanda al acercarse
       a #stageValidation (ver js/sections/validation.js). */
    FASE3?: any;
    /* Fase 3, segundo payload diferido: js/data/fase3-citas.min.js trae las
       citas literales por reunión (window.FASE3_CITAS) y se pide recién al
       acercarse al explorador o al tocar un marcador, porque los gráficos
       no lo necesitan. El núcleo FASE3 no lleva citas por reunión. */
    FASE3_CITAS?: any;
    /* Diccionario inglés de la página: lo publica js/data/i18n-en.min.js,
       que solo se pide en modo(en) (ver js/core/i18n.js y el ADR 0016). */
    __I18N_EN?: any;
    /* Vendor que main.js comprueba antes de usar (arranque defensivo). */
    gsap?: any;
    ScrollTrigger?: any;
    SplitText?: any;
    CustomEase?: any;
    Lenis?: any;
    d3?: any;
    /* Formación del gráfico anual (ADR 0022): payload diferido
       js/timeline-formation.min.js, pedido al acercarse a Resultados. */
    __rpmTimelineFormation?: any;
    /* Limpieza del listener de resize de la línea de tiempo. */
    __timelineResizeCleanup?: () => void;
    /* Marca de arranque completo de main.js (la usan las pruebas de navegador). */
    __rpmReady?: boolean;
  }
}

export {};
