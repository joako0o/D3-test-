# 0009 — Las texturas de los GLB se ajustan al tamaño en que se ven

- **Estado:** aceptada
- **Fecha:** 2026-12-30
- **Ámbito:** `puerta-v7b-fix.glb`, `monedav7-draco.glb`,
  `scripts/optimize-glb.mjs`, `budgets.json`

## Contexto

`npm run perf:resources` y el desglose del contenedor dejaron el reparto del peso
donde se ve: los GLB son el 60 % de lo que se publica (2.888,7 KiB), y dentro de
ellos **casi todo son texturas**, no geometría.

| Archivo | Total | Texturas | Geometría |
|---|---:|---:|---:|
| `puerta-v7b-fix.glb` | 1.745 KB | 1.178 KB (5 WebP: 3 de 2048²) | ~559 KB (Draco, 217.558 tris) |
| `monedav7-draco.glb` | 696 KB | 470 KB (3 WebP de 2048²) | ~226 KB (Draco, 81.216 tris) |

Las tres texturas de la puerta de 2048² se aplican a un pórtico que en la
portada ocupa ~700–900 px CSS de ancho, y el sitio limita el DPR a 1,25: el
render nunca pasa de ~1.125 px de ancho para la puerta. La moneda, que es el
objeto más grande del hero, mide ~200 px. En los dos casos las texturas venían
con 2–5× más píxeles de los que la pantalla puede mostrar.

## Decisión

Un script propio, `scripts/optimize-glb.mjs` (`npm run glb:optimize`), que:

- reescribe **solo los bytes de las imágenes**: decodifica el WebP, lo reduce a
  `--max` px de lado y lo vuelve a codificar en WebP con `--quality`;
- **no toca** geometría, materiales, nodos, extensiones ni nombres: los
  bufferViews de malla se copian byte a byte y se recalculan los offsets y la
  alineación de 4 bytes del contenedor;
- si una imagen ya cabe en `--max`, la deja intacta (recomprimir sin reducir
  solo añade pérdida generacional).

Tamaños elegidos, con la pérdida medida como PSNR de la textura reescalada de
vuelta a su tamaño original (no como RMSE de una captura, que en esta página no
resuelve: el hero tiene ±7 % de ruido entre dos corridas del mismo binario):

| Textura | 1536 px | 1024 px | 512 px | Elegido |
|---|---:|---:|---:|---|
| puerta · oro_color | 31,8 dB | 28,1 dB | — | **1536** |
| puerta · oro_rough | 38,9 dB | 35,5 dB | — | **1536** |
| puerta · piedra_color | 31,1 dB | 27,1 dB | — | **1536** |
| moneda · acabado | 45,6 dB | 43,6 dB | 40,4 dB | **1024** |
| moneda · Color_Oro | 45,3 dB | 43,1 dB | 38,7 dB | **1024** |
| moneda · relieve_oro | 36,2 dB | 32,7 dB | 27,7 dB | **1024** |

Criterio: por encima de 40 dB es indistinguible; 30–40 dB es "no se nota a
tamaño de uso"; por debajo de 30 dB empieza a verse en zonas planas. La puerta
se queda en 1536 porque a 1024 sus mapas de color caen a 27–28 dB, y la moneda
en 1024 porque a 512 su relieve cae a 27,7 dB.

## Resultado

| Archivo | Antes | Después | − |
|---|---:|---:|---:|
| `puerta-v7b-fix.glb` | 1.745 KB | 1.276 KB | 27 % |
| `monedav7-draco.glb` | 696 KB | 354 KB | 49 % |
| GLB publicados (`npm run size`) | 2.888,7 KiB | **2.078,5 KiB** | 28 % |

Presupuestos (ADR 0005) bajados con el recurso: GLB de la moneda 700 → 390 KiB,
GLB publicados 2960 → 2200 KiB.

## Verificación

- `npm run fp:door-glb`: **idéntica** antes y después — 8 mallas, 217.584
  triángulos, mismos hashes de posiciones e índices, mismos materiales. Prueba
  de que solo cambiaron bytes de imagen.
- `npm run fp:dom`: idéntica (instantánea final).
- Comparación visual A/B con la moneda congelada (`window.__coinHold`): la
  comparación lado a lado no muestra diferencia de relieve, letras ni piedra.
- PSNR por textura, tabla de arriba.
- `npm test` 67/67 y `npm run verify` en verde.

## Consecuencias

- Los dos GLB que se publican caben en la mitad, sin tocar el modelo: la
  geometría sigue siendo la del artista, con Draco.
- El trabajo se puede repetir: `node scripts/optimize-glb.mjs entrada.glb
  salida.glb --max=… --quality=… --dry` enseña la proyección antes de escribir.
- Lo que NO se hace aquí: `gltf-transform` con cuantización de geometría. Eso
  cambia posiciones y normales, y con ellas el rayado de las aristas y el
  sombreado; exigiría tolerancias de comparación en vez de igualdad, y las
  texturas ya daban el 68 % del ahorro sin ese riesgo.
