# Lab — laboratorio 2.5D (impostores)

Prototipo del que nació el nivel impostor de producción
([ADR 0019](../docs/decisiones/0019-impostores-25d-prototipo.md) y
[ADR 0020](../docs/decisiones/0020-escalera-degradacion-impostor.md)).
Compone los sprites de `assets/impostor/` con transforms 2D para inspeccionar
el problema y su coste sin tocar la pieza real.

- **No es producción.** El motor real es `js/scene/impostor.js` (payload
  diferido `js/impostor.min.js`); este lab añade un HUD de medición
  (fps/progreso) y un scroll propio de 600vh.
- **Regenerar los sprites**: `npm run impostors`. Sirve el repo en un puerto
  efímero y renderiza los GLB una vez en Chromium headless. Solo hace falta
  cuando cambia un GLB del hero (moneda, puerta, pedestal/balanza).
- **Correr el lab**: `npm start` y abrir
  `http://localhost:8000/lab/impostor.html`.
- **Forzar el nivel en la página real**: `/?impostor=1` (o simular un equipo
  sin WebGL con `--disable-webgl` en el lanzador de Chromium).
