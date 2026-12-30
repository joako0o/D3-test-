# 0007 — Refactors verificados con huellas, no con píxeles

- **Estado:** aceptada
- **Fecha:** 2026-12-30
- **Ámbito:** `scripts/fingerprints/`, `npm run fp:*`, refactor de las seis
  funciones por encima del techo

## Contexto

Había seis funciones por encima del techo de 120 líneas
(`updateDoor` 383, `initTimeline` 357, `buildCentralBankDoor` 305,
`buildOpenableBcchDoor` 282, `buildTimeline` 255, `makeBcchMesh` 128). Partirlas
es mecánico; lo que no es mecánico es **demostrar que no cambió nada**.

La primera idea —comparar capturas con `npm run shots`— no sirve como gate:
las capturas de este proyecto no son deterministas byte a byte ni en el mismo
commit. Medido el 2026-12-30 en este entorno (SwiftShader, 1600×900), dos
corridas idénticas de `npm run shots -- --only=hero,stageRoom` dieron PNG con
md5 distintos, y su diferencia normalizada (RMSE) fue:

| Par comparado | RMSE normalizado |
|---|---:|
| hero ↔ hero (dos corridas del MISMO código) | 0,0935 |
| stageRoom ↔ stageRoom (idem) | 0,0208 |
| hero antes ↔ hero después | 0,1173 |
| stageRoom antes ↔ después | 0,0588 |

Es decir: el "ruido" entre dos corridas del mismo binario (hasta 9 %) es del
mismo orden que cualquier cambio real, y el umbral que separaría ambos casos no
existe. Un gate por píxeles habría dado falsos positivos y, peor, falsos
negativos: un refactor que rompe el estado de un material puede cambiar menos
píxeles que el ruido del rasterizador.

## Decisión

Cada refactor se valida con una **huella determinista**: un JSON con el estado
que el código produce, capturado antes y después, comparado campo por campo con
`npm run fp:compare`. Si los JSON son iguales, el refactor es equivalente; si
difieren, la herramienta dice exactamente en qué campo.

| Huella | Comando | Qué fija | Tamaño medido |
|---|---|---|---|
| DOM + escena | `npm run fp:dom` | 795 elementos, 37 ScrollTriggers, canvas 1440×900, alturas de sección, `draws` por sección | 1 archivo |
| Línea de tiempo | `npm run fp:timeline` | svg 1060×320, `{g:17, path:3, line:143, text:24, circle:13, title:11}`, 10 ticks, `d` del path, `getTotalLength`, 11 etiquetas, textos, `minHeight` del pin, rangos de los 37 triggers, layout de la sección | 1 archivo |
| Puerta procedural | `npm run fp:door` | 18 mallas (2 instanciadas, 456 instancias), 11.616 vértices, 38.232 índices, hash FNV-1a de posiciones e índices por malla, caja, materiales | Node, sin navegador |
| Estado de la puerta | `npm run fp:door-state` | en 7 posiciones de scroll: transformación y escala del grupo, visibilidad, 28 materiales (color, opacidad, `envMapIntensity`, `metalness`, `roughness`, emisivo, `bumpScale`), 15 luces, niebla, ángulos de pivote, cámara | navegador |
| Puerta GLB v6 | `npm run fp:door-glb` | 8 mallas, 217.584 triángulos, hash de posiciones/índices, materiales, `userData.bcchDoor` | navegador |

Reglas de uso:

- **`draws` se ignora** en la comparación (`--ignore=draws`, por defecto). Cuenta
  draw calls por ventana de tiempo y el número de frames de esa ventana cambia
  con la carga del rasterizador: en el hero medí 18 y 108 en dos corridas del
  mismo código. Todo lo demás es determinista.
- Las huellas se capturan **antes** de tocar el código, en el mismo servidor y
  el mismo día. `.shots/` está en `.gitignore`: son líneas base locales, no
  artefactos versionados.
- Un refactor solo se declara terminado cuando `fp:compare` dice "idénticas" en
  las huellas que cubren lo que tocó, `npm run verify` está en verde y `npm test`
  sigue en 67/67.

## Caso que justificó la regla del refresh explícito

Comparando la línea de tiempo antes/después, un trigger salió desplazado 8 px
(`timelineTitle`: −677 → −685). No era el refactor: la captura "antes" se había
tomado a mitad del `gsap.fromTo` del título (`y: 20 → 0`), así que el
`getBoundingClientRect` estaba 8 px más abajo y `ScrollTrigger` midió esa
posición. Con `ScrollTrigger.refresh()` explícito y 900 ms de asentamiento —lo
que hace ya `fp:timeline`— las dos versiones dan −685 y el layout coincide en
los 12 campos.

Lección: una huella mide el estado **asentado**; cualquier animación en curso
mete ruido de la misma forma que el rasterizador en los píxeles.

## Consecuencias

- Los refactors dejan de ser actos de fe: hay un antes, un después y un diff.
- La técnica sirve también para trabajar sobre `js/main.js`, que queda fuera de
  `tsc` (ver 0006): `fp:door-state` cubre el estado que `updateDoor` produce
  frame a frame, que es justo lo que ningún tipo puede comprobar.
- Se paga en tiempo: cada huella de navegador tarda 40–120 s. A cambio, la
  única alternativa era revisar 383 líneas de matemática de materiales a ojo.
