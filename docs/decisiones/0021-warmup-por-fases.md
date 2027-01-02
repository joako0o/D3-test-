# 0021 — Warmup por fases: el hero antes de la cortina, el resto detrás

## Contexto

La cortina esperaba un único pase de precalentado con el elenco completo
(ADR 0014). Medido con marcas temporales en el arnés de arranque (raster por
software, 1350×940): ese pase era el 57% del tiempo hasta levantar la
cortina (9.6 s de 16.8 s), y el subconjunto visible en el hero —moneda y
puerta, con sus estados de luces— solo ~42% de él.

## Decisión

El pase que destraba la cortina calienta por fases:

- `markStagePrimed` encola como raíces la moneda y `doorModelGroup` (las
  raíces tempranas ya encoladas —p. ej. figuras si su aviso llegó antes—
  quedan en la misma tanda). Los waiters se resuelven con ese drenaje,
  como antes.
- Tras levantar la cortina, el `finally` de `manager.onLoad` encola el pase
  completo (`warmUpScene()` sin raíz), que corre cediendo el hilo programa
  a programa con el render sostenido durante los pases: el lector scrollea
  sobre el DOM con el fondo 3D congelado por tramos, en vez de esperar todo
  tapado.
- Red de seguridad: si el lift de los 30 s levantó antes del primed, el
  pase completo se encola al drenar la cadena del hero (guarda `curtainUp`
  en `markStagePrimed`).

Revertir es volver a encolar el pase completo en `markStagePrimed` (un solo
punto).

## Medición

- Antes: `primed→curtain` 9860 ms, cortina a 16805 ms.
- Con la sonda equivalente a esta implementación: `primed→curtain`
  7111 ms, cortina a 14005 ms (**−17%**). Levantar tras el pase básico del
  hero (sin su pase de estados de luz de la puerta) llegaría a ~10.9 s
  (−35%) a costa de estados fríos al cambiar las luces: no se tomó.
- PMREM medido en la misma sonda: 260 ms (1.5%) — hornear el environment no
  vale la pena. El build de la puerta (~3 s tras `onLoad` en este entorno)
  ya se midió en su momento: solapar se midió peor y sigue sin solaparse.
- Los absolutos son de SwiftShader (compilación en CPU); en GPU real el
  pase completo es de ~1–3 s y la proporción se mantiene. Pendiente
  histórico: correr `npm run startup` en la GPU débil real.

## Límites y consecuencias

- Si el lector baja rápido a La Sala durante el pase completo post-cortina,
  el fondo 3D se congela por tramos (render hold por pases). Mitigación
  futura evaluable: el puente impostor del ADR 0020 (la animación sigue en
  2D mientras WebGL termina detrás; exige alinear la cámara de generación
  con el lockup real y resolver el traspaso).
- Las figuras pueden entrar en la tanda del hero si su aviso llegó antes
  del primed (medido: ~2.8 s de esa tanda en el entorno de medición).
  Inofensivo y hasta útil si el lector baja pronto; excluirlas de la
  primera tanda es la optimización siguiente si se quiere recuperar ese
  tiempo.
- Los estados de luz del hero se calientan igual que antes (el pase por
  raíz cubre los estados (b), (a) y (a2)); el estado (c) de figuras lo
  cubren su pase `onReady` y el completo.
