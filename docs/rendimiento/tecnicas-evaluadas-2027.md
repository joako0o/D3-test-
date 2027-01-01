# Técnicas de rendimiento evaluadas (2027-01-01)

Investigación de recursos, foros y técnicas recientes que pudieran mejorar el
rendimiento general de la pieza. Fuentes: foro de three.js y de GSAP, docs
oficiales de Lenis y de three (guía de migración), Khronos/glTF y benchmarks
publicados. Regla de la casa (ADR 0010, ADR 0014): **nada entra sin medición
local**; por eso cada técnica trae su medición en este repo o queda como
ensayo futuro con puerta de medición.

## El cuello sigue siendo el mismo

El perfil `npm run startup` no cambió de diagnóstico tras el ADR 0014: el
hilo principal lo ocupan tres.js (`getUniforms` 45,6 % del tiempo del hilo,
más `Zt`/`Qw`) y el enlace de programas de shader. El precalentado único
cuesta 5,7 s en frío / 3,5 s en caliente en el arnés SwiftShader (en GPU real
es mucho menos, pero es el mismo orden relativo). Todo lo demás es menor.

## 1. `compileAsync` — adoptado (ADR 0015): neutro en el arnés, ganancia esperada en GPU real

three r160 ya trae `renderer.compileAsync()` (verificado en el build
vendorizado). Pasa el enlace de programas al driver en segundo plano
(`KHR_parallel_shader_compile`), liberando el hilo principal. Es un mecanismo
distinto del solape síncrono que el ADR 0014 midió y descartó (precalentar
en paralelo a la construcción de la puerta empeoró la cortina: 13,0 s vs
11,8 s en secuencia).

⚠️ **Riesgo documentado:** en r188, `compileAsync()` puede resolver *antes*
de que los programas terminen de enlazar si hay un render durante la espera
y se alternan luces entre tanto; el primer render real paga un stall de
117–292 ms [1](https://github.com/mrdoob/three.js/issues/36169). Nuestro
precalentado alterna estados de luces: el ensayo debe (a) mantener el conteo
de luces fijo durante la espera (intensidad 0, no visibilidad), (b) no
renderizar entre la llamada y el `await`, y (c) comprobar
`renderer.info.programs` sin programas pendientes antes de levantar la
cortina. El fix de ese issue viajó a dev (r189) [2](https://github.com/mrdoob/three.js/pull/36159);
en r160 hay que medirlo, no asumirlo.

**Resultado del ensayo:** implementado y medido (detalle en el ADR 0015).
El arnés SwiftShader **no expone** la extensión, así que midió la ruta de
degradación síncrona: neutra (cortina 17,2/11,7 s vs 18,0/13,0 s de base;
precalentado −5 % en ambas corridas, dentro del ruido ±30 %; cero errores).
Se adoptó porque la ruta asíncrona quedó verificada en el código vendorizado
(los enlaces de los tres estados corren en paralelo en el driver y el bucle
`getUniforms()` los recoge; sin extensión el comportamiento es idéntico al
anterior por construcción) y porque las dos defensas contra el riesgo de
arriba van incorporadas: renders pausados durante la espera y preparación
verificada sobre `renderer.info.programs`, no sobre la promesa. Queda como
validación pendiente correr `npm run startup` en una GPU real.

**Puerta de medición (original del ensayo):** prototipo en rama aparte; se
queda solo si la cortina en caliente baja ≥10 % sin stall en el primer
render tras la espera (arnés `startup` + contador de programas). Si no, se
descarta y queda registrado aquí. La puerta no pudo resolverse en el arnés
por la extensión ausente; la decisión y su evidencia están en el ADR 0015.

## 2. Subir three r160 → actual — proyecto separado, no parche

Beneficios relevantes para *esta* escena:

- **Fix de variantes de programas no iluminados.** Los materiales sin luces
  (Points, Basic, Depth, Normal…) recibían parámetros de luz/sombra/fog no
  usados y se partían en variantes duplicadas al cambiar el estado de luces:
  la matriz era 48 programas; el fix la deja en 8 (83 % menos)
  [1](https://github.com/mrdoob/three.js/pull/36052). Nuestra puerta de
  partículas y los materiales básicos pagan exactamente esa matriz en cada
  estado de luces del precalentado.
- **KHR_meshopt_compression** como alternativa a EXT_ desde r183
  [2](https://gamedevskills.org/web-engines/threejs-gltf-loading/) (solo
  importa si algún día se adopta meshopt; hoy no, ver §3).
- Arreglos posteriores de `compileAsync` (el de arriba y otros).

Costos y riesgos, verificados contra nuestro código:

- Desde r171 el build se parte en `three.module.js` + `three.core.js`; hay
  que revendor con ambos archivos. Un caso real r160→r187 reporta
  +160 KB gzip en su app y screenshots píxel-idénticas en su escena
  [1](https://github.com/ipb0mb3r/golfgame/pull/84).
- `THREE.Clock` quedó obsoleto en r183 (warning; el reemplazo es
  `THREE.Timer`): tenemos **1 uso**, no bloqueante
  [1](https://github.com/ipb0mb3r/golfgame/pull/84).
- Sin `PCFSoftShadowMap` (retirado en r182, 0 usos) y sin `useLegacyLights`
  (retirado en r165, 0 usos): los dos riesgos clásicos no aplican.
- Los cambios de iluminación/color acumulados entre r165 y r188 exigen
  re-ajuste de luces y diff visual obligatorio antes de fusionar.

**Veredicto:** vale la pena como **PR propio**, con arnés de diff visual,
sin mezclarlo con otros cambios. No es un parche de una tarde.

## 3. meshopt en vez de Draco — medido y descartado hoy

La literatura es favorable al *decodificado*: meshopt decodifica 25–39× más
rápido que Draco en modelos grandes [3](https://github.com/KhronosGroup/glTF/pull/1830),
y tras brotli los tamaños sobre el cable quedan comparables, con punto de
cruce ≈6,4 Mbit/s [1](https://cstsolution.com/blog/gltf-draco-meshopt/).
Pero **medido aquí** (conversión con `gltf-transform meshopt`):

| GLB | Draco (actual) | meshopt | Δ raw | Δ gzip |
|---|---|---|---|---|
| `puerta-v7b-fix.glb` | 1.276 KiB | 1.811 KiB | +42 % | +4 % |
| `monedav7-draco.glb` | 354 KiB | 520 KiB | +47 % | +21 % |

Draco comprime esta geometría notablemente mejor, y GitHub Pages sirve gzip
(sin brotli), el escenario que menos favorece a meshopt. Además el
decodificado Draco ya corre en worker (fuera del hilo principal), así que la
ventaja de velocidad de meshopt no ataca ningún cuello medido; y soltar el
decoder Draco (~246 KB raw precargados) no compensan los +535/+162 KiB de
GLB. **Revisar solo si:** la geometría crece mucho, el hosting gana brotli,
o se re-exportan los modelos por otro motivo.

## 4. KTX2/Basis — descartado por escala

Las texturas de la puerta ya son WebP compactas: 5 mapas, 706 KiB en total
(oro color/rough y piedra a 1536²; farol a 1024²). El payload del transcodor
Basis y el pipeline de conversión no se compensan a esta escala; el cuello
medido no es memoria de GPU sino compilación y descarga.

## 5. Subsetting de fuentes — medido y descartado

Subsetting latin-ext con `pyftsubset` (la técnica estándar ahorra 60–90 %
en fuentes completas [5](https://websolutionmaster.com/blog/what-is-font-subsetting)).
**Medido aquí:** Newsreader variable 136→127 KiB, itálica 66→62 KiB, Source
Sans 3 29→29 KiB. Nuestras fuentes ya son builds latinos ajustados; el
ahorro total sería ~13 KiB. Cerrado.

## 6. Lenis + GSAP — ya estamos en el patrón oficial

La integración recomendada por Lenis es exactamente la nuestra: un solo
loop con `gsap.ticker` (segundos→ms), `lenis.on('scroll',
ScrollTrigger.update)` y `gsap.ticker.lagSmoothing(0)`
[1](https://github.com/darkroomengineering/lenis), y nuestros 12
`scrub: true` + 1 `scrub: 0.55` siguen la guía de GSAP (nada de sumar
suavizado propio sobre Lenis). Único detalle: no enlazamos la CSS
recomendada de Lenis (`lenis.css`). Impacto de rendimiento nulo; solo
robustez del bloqueo de scroll. Opcional.

## Higiene (no es rendimiento)

- `Puerta_bcch_v3.glb` (283 KiB) no se referencia en ningún HTML/JS: es un
  huérfano. Candidato a borrado en un commit de limpieza.
- Si algún día se re-exporta la puerta: `oro_rough` a 1536² es el mapa con
  menos detalle visible; a 1024² ahorraría ~70 KiB.

## No reintentado (ya medido)

Solape síncrono precalentado ∥ construcción (ADR 0014), precalentar a un
canvas offscreen (variante de color incorrecta), fusionar los pases
internos de estados de luces (regresión en `perf`), reescribir en
Rust/WASM (el tiempo está en three + driver + Draco, no en código propio).

## Orden propuesto

1. ~~**Ensayo `compileAsync`**~~ **Hecho y adoptado** (ADR 0015): neutro en
   el arnés sin extensión; pendiente de validación en GPU real con
   `npm run startup`.
2. **Upgrade de three** como PR propio con diff visual: recoge el fix de
   variantes (48→8) y los arreglos de `compileAsync`.
3. **Nada más por ahora.** meshopt, KTX2 y fuentes quedan cerrados con
   medición; se reabren solo si cambia el contexto (re-export, brotli).
