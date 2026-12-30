# Método: qué se mide, con qué, y qué NO se puede afirmar

Este documento existe para que un número de este repo se pueda leer sin
contexto oral. Si una afirmación de rendimiento no se puede reproducir con un
comando de aquí, no es una medición: es una impresión.

---

## 1. Los dos mundos: campo y laboratorio

| | Campo (real) | Laboratorio |
|---|---|---|
| Qué es | visitas reales de personas con sus dispositivos y redes | una carga simulada en condiciones controladas |
| De dónde sale | Chrome UX Report, Search Console, RUM propio | Lighthouse, Chrome DevTools, WebPageTest |
| Para qué sirve | decidir **qué** arreglar y confirmar que funcionó | diagnosticar **por qué** y probar antes de publicar |
| Qué lo evalúa | Google, al percentil 75, móvil y escritorio por separado | nadie: es un diagnóstico |

**Consecuencia:** un 100 de Lighthouse no garantiza Core Web Vitals en verde, y
un 70 no significa que la página se sienta mal. Google usa **campo**.

### Umbrales vigentes (2026)

| Métrica | Bien | Necesita mejorar | Mal |
|---|---:|---:|---:|
| LCP | ≤ 2,5 s | 2,5–4,0 s | > 4,0 s |
| INP | ≤ 200 ms | 200–500 ms | > 500 ms |
| CLS | ≤ 0,1 | 0,1–0,25 | > 0,25 |

INP sustituyó a FID en marzo de 2024: mide el ciclo completo de la interacción
(retraso de entrada + procesamiento + pintado), no solo el arranque.

---

## 2. Qué mide cada comando de este repo

| Comando | Qué responde | Necesita |
|---|---|---|
| `npm run lh` | LCP, TBT, CLS, FCP, SI y las auditorías que restan, contra el sitio | `npm start` |
| `npm run perf` | frames (p50/p95/máx), tareas largas, scripting/style/layout, reflujos forzados, perfil de CPU, draw calls | `npm start` |
| `npm run startup` | qué bloquea el hilo mientras la página arranca | `npm start` |
| `npm run perf:early` | coste del tramo inicial apagando un sospechoso cada vez | `npm start` |
| `npm run perf:ambient`, `perf:willchange`, `perf:mint` | que una optimización concreta no cambió lo que se ve ni dejó una capa de GPU retenida | `npm start` |
| `npm run size` | peso de lo publicado, con techo | nada |
| `npm run health` | tamaño de funciones, con trinquete | nada |
| `npm run cpd` | duplicación | nada |
| `npm run deps` | ciclos y violaciones de capas | nada |

Los cuatro últimos son **puertas** (salen con código 1); los demás son
**diagnósticos** (imprimen y no bloquean).

---

## 3. Lo que este entorno NO puede afirmar

1. **FPS absolutos.** El Chromium del sandbox pinta con SwiftShader (software):
   el raster cuesta mucho más que en una GPU real. Los frames se informan, no
   se citan como si fueran de producción.
2. **El puntaje de Lighthouse como número final.** Es un **suelo**. Lo que sí se
   transfiere es el diagnóstico: qué archivo pesa, qué bloquea el render, qué
   elemento es el LCP.
3. **Datos de campo.** Sin dominio público no hay CrUX ni Search Console. Los
   umbrales de arriba son la referencia, no una medición de esta pieza.
4. **Brotli.** `npm run size` comprime con gzip; GitHub Pages sirve brotli para
   texto, así que el peso real en la red es **menor** que el del presupuesto.

---

## 4. Cómo se añade una medición nueva

1. **Un comando, un número.** Si el script imprime diez cosas y ninguna tiene
   nombre, no sirve para comparar.
2. **Antes y después, mismo entorno.** Se cambia una cosa por vez y se guardan
   los JSON (`--json=.shots/…`).
3. **El umbral vive en un archivo**, no dentro del script (ver
   `budgets.json` y `code-health-baseline.json`).
4. **El script documenta qué NO mide.** Es la mitad del valor: evita que alguien
   cite el número para algo que no significa.
5. **Si es una puerta, entra en `npm run verify`** y en
   `docs/ci-github-actions.yml`.

---

## 5. Trampas que ya costaron una medición

- Medir con la caché caliente y comparar con la fría.
- Comparar dos corridas de Lighthouse sin fijar CPU y red (por defecto, móvil
  simulado ×4 de CPU).
- Leer los contadores de `renderer.info` antes del `render()`: informan del
  frame anterior.
- Confundir "no hay reflujos propios en el perfil" con "no hay reflujos".
- Optimizar una función que no aparece en el perfil de CPU.
- Cambiar tres cosas y atribuirle el resultado a la que gusta.
