# 0020 — Escalera de degradación: el impostor 2.5D entre el WebGL y el póster

## Contexto

El ADR 0019 midió el prototipo: sprites pre-renderizados compuestos en 2D
sostienen 60 fps en raster por software donde el WebGL rinde ~3 fps, pero el
canvas de partículas por frame era el talón (componer en CPU una capa que
cambia cada frame costaba 66–83 ms). La pregunta que abre esta decisión:
¿entra el impostor en la escalera real de degradación, entre el WebGL vivo y
el póster estático?

## Decisión

Sí, como nivel intermedio — no como reemplazo del WebGL:

- **Nivel 2 construido.** Hojas de puerta cada 6° (14 posiciones × 2, el
  crossfade deja de notarse) y partículas como 6 anillos pre-renderizados que
  rotan por transform CSS (cero canvas por frame). Lo genera
  `scripts/build-impostors.mjs`: 60 sprites, 1778 KiB.
- **Escalera WebGL → impostor → póster.** El motor (`js/scene/impostor.js`,
  payload diferido `js/impostor.min.js` de 3.1 KiB gzip) se pide solo al
  degradar: sin WebGL (retira el aviso de versión simplificada) o al colapsar
  el adaptativo al póster (la captura PNG queda de respaldo debajo y el
  módulo la retira si entró). En tier lite se precarga tras levantar la
  cortina para no esperar red en el cambio de nivel. Las visitas normales no
  lo pagan: ni bytes ni HTML —el DOM lo inyecta el módulo—.
- **Mapeo de scroll espejo.** `crossT` desde `scrollY` con el mismo tramo que
  el ScrollTrigger de producción (`'top 85%'` → `'+=250%'` sobre
  `#stageRoom`); hojas 78° · `smoothstep(crossT, 0.04, 0.42)` por crossfade;
  dolly como escala del portal (1→2.15) con el pedestal a menor escala
  (parallax falso); moneda por frames a 0.45 rad/s; salida con fundido en el
  tramo de `exitT` sobre `#stagePipeline` (los actos siguientes no tienen
  escena impostora: el escenario se apaga y queda el fondo del DOM).
- **`?impostor=1`** fuerza el nivel en cualquier máquina para revisión
  (mismo criterio que `?debug`). Expuesto también como `__D3_PERF.impostor`.
- **Presupuesto JS app 215→216 KiB:** +0.8 KiB gzip de pegamento en
  `main.js` (mismo precedente que el ADR 0017); el motor viaja en payload
  propio con techo medido (3.3 KiB) y los sprites con techo raw 1950 KiB
  (medido 1778).

## Medición (Chromium headless-shell, raster por software, 1440×900)

- Lab nivel 2: sala en reposo con los anillos rotando, p50 16.7 ms (60 fps,
  p95 16.8); autoscroll completo, p50 16.7 ms. Contra el canvas por frame del
  nivel 1 (66–83 ms): todo el escenario —partículas incluidas— es ya
  compositor puro, también bajo raster por CPU.
- Producción forzada (`?impostor=1`) y sin WebGL simulado
  (`--disable-webgl`): el nivel entra con cero errores de página; el aviso de
  versión simplificada se retira cuando corresponde; el escenario se funde a
  `visibility: hidden` al llegar a El Método. Verificado en escritorio y en
  móvil 390×844 (encuadre portrait: la puerta llena la altura y las columnas
  se recortan; el centrado va por `translate`, no por grid, porque con la
  caja más ancha que el viewport el desborde de grid no centra).
- La rama del póster comparte el mismo `engage()` probado por la vía forzada
  y sin-WebGL; no se ejercitó en vivo porque el adaptativo no arma con UA
  headless (misma salvedad histórica — queda para GPU real junto a la
  medición pendiente de `compileAsync`).

## Límites (los del ADR 0019, ahora acotados)

Luz horneada (fija por escena aquí); crossfade entre posiciones de 6° (apenas
perceptible, y su coste es el peso de los sprites); resolución fija de
generación (1200×1050: en pantallas grandes se ablandará; generar a 2×
multiplica el peso); actos posteriores a La Sala sin escenario 2.5D. El coste
nuevo es de mantención: si cambia un GLB del hero, hay que regenerar los
sprites (`node scripts/build-impostors.mjs`) o el impostor mostrará la
versión anterior.

## Consecuencias

El usuario sin GPU suficiente pasa de una imagen fija (o del aviso de versión
simplificada) a la animación completa a 60 fps; el usuario normal no paga
nada. El póster PNG sigue como último recurso si el payload o los sprites
fallan. Ir más lejos —impostor como vía principal— sigue pidiendo la pasada
de paridad visual contra fingerprints del ADR 0019, y hoy no compensa frente
a un WebGL que en GPU real rinde y ya tiene su mantenimiento pagado.
