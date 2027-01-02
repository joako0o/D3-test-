# 0019 — Impostores 2.5D: prototipo de sprites pre-renderizados (sin WebGL)

## Contexto

Casi todo el 3D de la página es estático o cinemático: la moneda gira sobre su
eje, las hojas de la puerta rotan sobre sus bisagras hasta 78°, el pedestal no
se mueve. Lo genuinamente dinámico por frame son las partículas ambientales y
el avance de la cámara. La pregunta que abre este prototipo: ¿cuánto del 3D es
realmente 3D en tiempo de ejecución, y cuánto es una película de la que ya
conocemos todos los fotogramas?

## Decisión (prototipo; no toca el camino de producción)

Pre-renderizar cada pieza una sola vez desde los GLB reales, con la misma
iluminación de la escena, y componer los sprites con transforms 2D:

- `scripts/build-impostors.mjs` genera `assets/impostor/`: la moneda en
  turntable de 24 fotogramas (su giro continuo se lee como animación por
  frames); la puerta en un lienzo común de 1200×1050 (el marco `Cubo015` más
  cada hoja a 0/26/52/78° rotando sobre el pivote real del GLB, con faroles y
  globos ocultos); el pedestal con la estatua apilada como en la escena.
- `lab/impostor.html` compone sin WebGL ni three.js: capas DOM con
  `transform`/`opacity`, crossfade entre ángulos de hoja, dolly simulado con
  escala de capa, moneda por índice de frame, y el enjambre de La Sala como
  canvas 2D a media resolución con puntos pre-renderizados (sprites de
  degradado, no `arc()` por frame).

## Medición (Chromium headless-shell, raster por software, 1440×900)

Entorno hostil para todo —sin GPU—; las cifras absolutas no representan
hardware real, pero el contraste en el mismo rasterizador sí:

- Producción WebGL (harness de fluidez del PR #68): ~170 frames en 60 s,
  ≈ 2.8 fps.
- Lab, solo capas (canvas de partículas oculto), en reposo **y** en autoscroll:
  p50 16.7 ms → **60 fps**.
- Lab, con el canvas de partículas activo: p50 66–83 ms. Atribución
  experimental: el canvas solo cuesta lo mismo en reposo que en scroll
  (A ≈ C ≈ 15 fps; sin canvas, 60 fps), y bajar su resolución de respaldo
  (entera, /2, /4) no cambia el resultado. No es el dibujo: es componer en CPU
  una capa que cambia cada frame, un camino que ningún navegador real usa
  (el canvas se compone en GPU). Si algún día se quiere paridad también en
  raster por software, la salida es la misma filosofía: pre-renderizar las
  partículas como tira de fotogramas.
- Peso y arranque: 34 WebP ≈ 1190 KiB frente a ~2150 KiB gzip de los GLB
  equivalentes, sin parseo de geometría, sin subida a GPU y sin precalentado
  de shaders (el coste dominante del arranque, ADR 0010).

## Límites honestos

- **Luz horneada.** En esta pieza cada escena tiene luz fija; si una luz
  cambiara, el sprite no se enteraría.
- **Ángulos discretos.** El crossfade entre pasos de 26° se nota al mirar de
  cerca; más ángulos es más peso (a 13° serían 7 posiciones por hoja).
- **Resolución fija.** Hay que generar a 2× para pantallas retina o grandes.
- **El cruce es escala, no cámara.** La cámara de esta pieza nunca gira, solo
  avanza; el dolly simulado con escala de capa funciona por eso. Un giro real
  del punto de vista no es impostable con un solo sprite.

## Veredicto

Viable y medido. No se toca el camino de producción: el WebGL actual tiene
paridad visual completa y su coste de mantenimiento ya está pagado. El
impostor queda como (a) candidato a nivel de degradación superior al póster
estático para equipos sin WebGL suficiente, y (b) vía evaluable si algún día
se quiere retirar WebGL. Si se retoma: 8–12 ángulos por hoja, tira de
partículas pre-renderizada y una pasada de paridad contra los fingerprints
existentes.

_Actualización: el nivel 2 se construyó (hojas cada 6°, partículas como
anillos pre-renderizados rotando por transform) y entró como nivel
intermedio de la escalera WebGL → impostor → póster. Ver ADR 0020._
