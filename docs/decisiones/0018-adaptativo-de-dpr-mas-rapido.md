# 0018 — El adaptativo de DPR decide antes y recorta en proporción; la timeline se construye al acercarse

- **Estado:** aceptada
- **Fecha:** 2027-01-02
- **Ámbito:** `js/main.js` (adaptativo en `renderScene`), `js/sections/timeline.js`
- **Relacionada:** [0014](0014-cortina-sin-esperar-secciones.md) (arranque),
  [0015](0015-compileasync-en-el-precalentado.md) (compilación de shaders)

## Contexto

El reporte fue «aún no llega al nivel de fluidez» en una GPU integrada. La
pieza ya tenía tiers de calidad y DPR adaptativo medido con el tiempo real
de frame, así que la pregunta era dónde se quedaba corto el mecanismo:

- **Reaccionaba tarde.** La decisión del adaptativo se tomaba cada 90
  frames con pasos fijos de 0,25. Una sonda con UA no-headless (para activar
  la lógica bajo GPU emulada) midió **90 frames desde que se arma el
  adaptativo hasta el primer escalón**: a 15 fps son 6 s a resolución
  completa, y desde el techo de DPR 1,25 hacían falta dos ventanas (180
  frames) para llegar al suelo de 0,75. La zona muerta (12–26 ms) además
  dejaba la escena estable en ~40 fps, que se lee como «pesada» en un
  monitor de 60 Hz.
- **La atribución del arnés de fluidez** (`perf:fluidity`, rasterizado por
  software: los absolutos no representan ninguna GPU real, pero el *dónde*
  sí) concentra los peores tirones en el hero y al cruzar a La Sala, dentro
  del callback del ticker de GSAP (render + updates) — es decir, coste de
  fragmento del canvas, no del DOM.
- **La timeline pagaba su construcción en el umbral:** el gráfico se pedía
  al entrar la sección al 85 % del viewport (`perf:timeline-build` mide el
  bloqueo asociado), con el lector ya encima del tramo fijado.

## Decisión

- **Adaptativo v2** (sigue desactivado en headless y con
  `prefers-reduced-motion`): ventana de **48 frames**; bajada
  **proporcional** al exceso sobre 16,7 ms (factor acotado a [0,62…0,9] por
  ventana, suelo 0,75); umbral de bajada en avg > 21 ms (antes 26); subida
  de +0,25 solo con **dos ventanas buenas** (histéresis anti-oscilación).
- **Modo póster con tiempo-equivalente**: seis ventanas malas seguidas
  (6 × 48 = 288 frames ≈ 12 s a <24 fps, frente a las 3 × 90 = 270
  anteriores) y la misma guarda de 15 s desde que se levanta la cortina.
- **Timeline anticipada:** un IntersectionObserver a 1,5 pantallas pide el
  gráfico antes de que el pin se monte; el ScrollTrigger queda de respaldo
  y `requestBuild` ahora también ignora llamadas cuando ya construyó
  (los otros caminos —resize e idioma— reconstruyen directo, sin tocar).

## Medición

- Sonda del adaptativo (mismo arnés antes/después, GPU emulada, 640×400):
  **frames hasta el suelo de DPR: 90 → 48**. Desde un techo de 1,25, la
  bajada proporcional llega al entorno del suelo en una ventana cuando el
  exceso es grande, donde antes el mínimo eran dos ventanas fijas.
- En GPU capaz no cambia nada: el techo de DPR se mantiene y la zona muerta
  (12–21 ms) no toca una escena que ya va fluida.
- Para diagnosticar un portátil concreto sigue bastando la consola del
  navegador: `__D3_PERF` expone `tier`, `gpu`, `dpr`, `cap`, `avgMs` y
  `poster` en vivo.

## Consecuencias

- En GPU débil la imagen baja de resolución antes y de forma más decidida:
  unos segundos de bordes más suaves a cambio de no arrastrar 40 fps.
- La construcción anticipada de la timeline gasta el mismo trabajo, solo
  que antes: si el lector nunca llega, ese build fue en vano (la
  anticipación ya existía para la descarga de d3; esto la extiende al
  dibujo).
- Quedan fuera, a propósito: tocar el `duration` de Lenis (es criterio de
  tacto, no un defecto medido) y rebajar los `backdrop-filter` (ya auditados
  en su día; el panel grande de Voces perdió el suyo en `20-breakpoints`).
