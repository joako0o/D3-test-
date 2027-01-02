# Referencia de scripts

<!-- GENERADO por scripts/build-docs.mjs. No editar a mano: `npm run docs`. -->

Hay 45 scripts en `package.json`. La columna "qué hace" sale de la
cabecera del archivo que ejecuta cada uno; si aparece "—" es que el comando no
apunta a un archivo propio (una herramienta externa) y conviene documentarlo aquí.

| Script | Comando | Qué hace |
| --- | --- | --- |
| `build:css` | `node scripts/build-css.mjs` | junta los 21 archivos de css/ en uno solo y lo minifica. |
| `build:js` | `node scripts/build-js.mjs` | bundlea el JS propio + three.js con tree-shaking, y minifica. |
| `prestart` | `npm run build:css && npm run build:js` | regenera CSS y JS antes de arrancar. |
| `predev` | `npm run build:css && npm run build:js` | regenera CSS y JS antes de arrancar. |
| `start` | `python3 scripts/serve.py 8000` | Servidor estático de desarrollo SIN caché. |
| `dev` | `python3 scripts/serve.py 8000` | Servidor estático de desarrollo SIN caché. |
| `check` | `node scripts/build-css.mjs --check && node scripts/build-js.mjs --check && node tools/smoke-test.mjs` | junta los 21 archivos de css/ en uno solo y lo minifica. · bundlea el JS propio + three.js con tree-shaking, y minifica. · arranca el sitio entero fuera del navegador y avisa si algo revienta. |
| `verify` | `npm run lint && npm run format:check && npm run types && npm run deps && npm run cpd && npm run knip && npm run health && npm run size && npm run docs -- --check` | todo lo automático que no necesita navegador, en orden. |
| `types` | `tsc -p tsconfig.json` | TypeScript en modo checkJs sobre js/core, js/sections y js/scene. |
| `deps` | `depcruise js scripts tools --config .dependency-cruiser.cjs` | reglas de arquitectura: ciclos, capas, legacy, vendor. |
| `cpd` | `jscpd --config .jscpd.json` | duplicación con techo (jscpd). |
| `knip` | `node tools/knip.mjs` | corre knip con el parser en modo compatible. |
| `health` | `node scripts/check-code-health.mjs` | el tamaño de las funciones, con trinquete. |
| `docs` | `node scripts/build-docs.mjs` | la referencia que no se escribe a mano. |
| `size` | `node scripts/check-size.mjs` | el peso de lo que se publica, con techo y código de salida. |
| `data:fase3` | `python3 scripts/build-fase3-data.py && npm run build:js` | Create js/data/fase3.js + fase3-citas.js for the Fase 3 results section. |
| `test:data` | `python3 -m unittest discover -s tests -p 'test_*.py'` | — |
| `test` | `npm run test:data && node --test tests/*.test.mjs` | datos (unittest) + unidad (node:test). |
| `test:browser` | `node --test tests/*.browser.mjs` | pruebas que necesitan navegador real (Puppeteer). |
| `shots` | `node scripts/screenshots/capture.mjs` | galería de capturas reales del sitio, con WebGL. |
| `hero:check` | `node scripts/screenshots/hero-check.mjs` | ¿aguanta la portada en pantallas que no son la tuya? |
| `impostors` | `node scripts/build-impostors.mjs` | genera los sprites "impostor" del prototipo 2.5D |
| `perf` | `node scripts/perf/measure.mjs` | ¿qué cuesta mover esta página? |
| `startup` | `node scripts/perf/startup.mjs` | ¿qué bloquea el hilo principal mientras la página ARRANCA? |
| `perf:early` | `node scripts/perf/early-scroll.mjs` | ¿por qué se arrastra el PRINCIPIO de la página? |
| `perf:ambient` | `node scripts/perf/ambient-parity.mjs` | ¿el halo dorado se ve IGUAL después del cambio? |
| `perf:ambient-shot` | `node scripts/perf/ambient-shot.mjs` | una foto del halo en el hero, para mirarlo con los ojos. |
| `perf:willchange` | `node scripts/perf/ambient-willchange.mjs` | ¿la clase `is-fading` se queda pegada? |
| `perf:mint` | `node scripts/perf/mint-curtain.mjs` | ¿GIRA la acuñación mientras la cortina está arriba? |
| `lh` | `node scripts/perf/lighthouse.mjs` | el puntaje de Lighthouse, medido aquí y con nombre y apellido. |
| `lint` | `eslint .` | ESLint sobre el código propio (errores reales, no estilo). |
| `format:check` | `prettier --check .` | Prettier sobre scripts/, tools/ y JSON (no toca js/ ni css/). |
| `format` | `prettier --write .` | reescribe con Prettier lo que revisa format:check. |
| `fp:dom` | `node scripts/fingerprints/dom.mjs` | — |
| `fp:timeline` | `node scripts/fingerprints/timeline.mjs` | — |
| `fp:door` | `node scripts/fingerprints/door-geometry.mjs` | — |
| `fp:door-state` | `node scripts/fingerprints/door-state.mjs` | — |
| `fp:door-glb` | `node scripts/fingerprints/bcch-door.mjs` | — |
| `fp:compare` | `node scripts/fingerprints/compare.mjs` | — |
| `perf:resources` | `node scripts/perf/resource-timing.mjs` | — |
| `perf:fluidity` | `node scripts/perf/scroll-fluidity.mjs` | — |
| `perf:timeline-build` | `node scripts/perf/timeline-build.mjs` | cuánto bloquea el hilo la construcción del gráfico. |
| `glb:optimize` | `node scripts/optimize-glb.mjs` | adelgaza las TEXTURAS de un GLB sin tocar su geometría. |
| `perf:preloads` | `node scripts/perf/preload-audit.mjs` | ¿el navegador reutiliza los <link rel=preload>, o el |
| `perf:split` | `node scripts/perf/main-thread-split.mjs` | ¿el hilo principal se va en WebGL (software) o en |

## Orden recomendado antes de subir

```bash
npm run verify     # lint + tipos + arquitectura + duplicación + muerto + tamaño + presupuesto
npm run check      # build de CSS/JS al día + humo en jsdom
npm test           # datos + unidad + navegador (este último, aparte: npm run test:browser)
```

Los tres tienen que pasar. `verify` es rápido (segundos) y no necesita navegador;
`check` y `test` son la red que sí ejecuta el sitio.
