# `figures/` — Dioramas 3D que modelas tú en Blender

Aquí viven los GLB de las "figuras" del proyecto. La idea es que cada **dato**
tenga un **objeto** propio (como ya tienes moneda y puerta), de modo que el
lector "toque" la evidencia en vez de solo leerla.

## Convención de export (la que usa `js/scene/figures.js`)

- **Formato:** `.glb` + compresión **Draco** (igual que `monedav5-draco.glb`).
- **Nombres:** minúsculas y sin espacios, exactamente estos (o actualiza la
  lista en `js/scene/figures.js`):

| Archivo esperado | Figura | Dato que representa | Prioridad |
|---|---|---|---|
| `figures/soporte_v2.glb` | Pedestal | Base de la pieza central | ✅ listo |
| `figures/balanza_v2.glb` | Balanza | Equilibrio hawkish / dovish por año | Alta |
| `figures/inflacion.glb` | Vela / termómetro | Presión inflacionaria | Alta |
| `figures/brote.glb` | Brote / árbol | Crecimiento, holgura | Media |
| `figures/acta.glb` | Manuscrito / volumen | El acta trazable | Media |
| `figures/corpus.glb` | Biblioteca | 132 reuniones del corpus | Baja |
| `figures/campana.glb` | Campana | Inicio / cierre de reunión | Baja |

## Convención de tamaño y material (para que se vea "una familia")

- **Escala:** exporta pensando en que la figura se inserta en un mundo de
  ~2–6 unidades de alto. En `js/scene/figures.js` cada figura tiene su propio
  `scale`, así que no necesitas calibrarla con precisión.
- **Materiales:** usa un solo lenguaje: **oro** (`#ffd76a`, metal, roughness
  ~0.22), **obsidiana** (`#0d0f16`, mate, roughness ~0.75), **azul dovish**
  (`#8ab4f8`). Si una figura tiene otro color, se ve "de otro proyecto".
- **Presupuesto:** **menos de 300 KB** por GLB (con Draco). Si pesa más,
  decima y comprime.
- **Pivote:** centrado y con la base en `y=0` (el código lo apoya en el suelo).
- **Luces:** el proyecto ilumina las figuras; no exportes luces ni cámaras.

## Estado actual

El sistema intenta cargar cada GLB. **Si el archivo no existe todavía**, dibuja
un **placeholder** (icosaedro + halo) y lo marca como "por modelar" en el
gabinete inferior. Así puedes dejar la escena andando y terminar las figuras
de a poco.

**Figuras ya incluidas:**

- ✅ **`figures/soporte_v2.glb`** — Pedestal escalonado sobre el que se apoya
  la estatua. **v2 (2026-12)**: mismo pedestal rematerializado en DOS
  primitivas — cuerpo `PiedraOscura` + filos `Oro` — **17 KB**, Draco,
  5.8 k triángulos. El acabado va por material en `js/scene/figures.js`
  (`finish.byMaterial`: piedra azulada al cuerpo, oro de familia a los filos;
  un `finish` único aplanaría el oro a piedra). Sustituye a `soporte.glb`
  (v1, 28 KB, 6.9 k tris; recuperable con `git show` desde la historia).
  La v1 venía de `Soporte.glb` (Meshy, 1.04 MB) vía weld → simplify
  (57.6 k → 6.9 k tris) → normales con crease 38° → Draco.
  En `js/scene/figures.js`: `scale: 0.70` + `stretchY: 1.6` (el `scale`
  normaliza la dimensión mayor → aquí es el DIÁMETRO; sin `stretchY` el disco
  se lee como chapa oscura y no como pedestal).
- ✅ **`figures/balanza_v2.glb`** — La Justicia ciega (Lady Justice con la
  balanza), el símbolo del equilibrio. **v2 (2026-12)**: misma geometría
  (38.5 k triángulos) rematerializada en DOS primitivas — figura `Piedra` +
  balanza/espada `Oro` — **153 KB**, Draco. Acabado por material en
  `js/scene/figures.js` (`finish.byMaterial`: limestone mate `#c7b9a4` a la
  piedra, oro de familia al metal). Sustituye a `balanza.glb` (v1, 177 KB,
  piedra integral; recuperable con `git show`). Origen original:
  `Meshy_AI_Blind_Justice_Statue_0831090221_generate.glb`.
  Va **apoyada sobre el pedestal** vía `standsOn: 'soporte'`: el sistema mide
  el alto real del pedestal al cargarlo y recoloca la estatua (`restack()`),
  así el alto no queda escrito a mano en dos sitios.

---

### TODO — TU TAREA (figuras Blender)
1. ✅ **Balanza** y ✅ **pedestal** ya están (ver arriba).
2. Exporta `figures/inflacion.glb` y `figures/brote.glb` con Draco y <300 KB.
3. Repite con `acta.glb`, `corpus.glb` y `campana.glb`.
4. Cuando tengas las demás, edita `js/scene/figures.js` para ajustar posición/escala
   (si una figura va sobre otra, usa `standsOn: 'idDeLaBase'`).
