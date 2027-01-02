# 0028 — Híbrido vertical con entrada lateral; el paso 04 fluye en portátiles bajos

- Fecha: 2027-01-02
- Estado: aceptada (evaluación de texto y desplazamiento 01→04; enmienda
  a 0024 en alcance del corte por altura y a 0026 en la entrada)

## Contexto

A petición del autor se evaluaron a la vez dos cosas: la cantidad de
texto de los pasos 01–04 y si el desplazamiento entre ellos debería ser
lateral en vez de vertical.

Auditoría de texto sobre el HTML (rótulo, titular, párrafos, grillas y
nota al pie): 108 / 141 / 158 / 179 palabras por paso; texto corrido
57 / 92 / 96 / 37, con el aviso del paso 04 sumando 94 palabras (el
53 % de ese paso). A 180 palabras/minuto son ≈36 / 47 / 53 / 60 s de
lectura si se lee todo. Como los paneles son sticky (ADR 0024), el
ritmo lo pone el scroll y nadie es apurado: la cantidad no es el
problema, el ajuste vertical del paso 04 sí. Medido en navegador
(cuerpo `.pipe-body` en reposo sticky):

| Viewport | 01 | 02 | 03 | 04 |
|---|---|---|---|---|
| 1280×720 | 566px, cabe | 607px, cabe | 610px, cabe | 711px, pie a 736 > 720 |
| 1024×720 | cabe | cabe | cabe | 768px, pie a 794 |
| 1024×768 | cabe | cabe | cabe | pie a 793 > 768 |
| 901×700 | cabe | 702px, pie a 727 | cabe | 796px, pie a 822 |

El corte a flujo vigente (≤620px de alto, ADR 0024) no cubre los
portátiles reales de 720–768px, y el paso 04 quedaba con el pie bajo
el pliegue aunque el lector se detuviera.

Un demo local con los textos y cuadros reales (`preview/lateral-demo.html`,
no producción) comparó el vertical actual contra un pin horizontal
01→04 movido por el scroll vertical. El lateral se siente como caminar
frente a los cuadros, pero reintroduce el pin horizontal que el ADR
0024 abandonó, obliga a una segunda mecánica de fallback a flujo para
el paso 04 (un panel fijo de 100svh recorta igual), y deja el texto en
movimiento durante ~1 pantalla de scroll por panel: solo se lee en
reposo.

## Decisión

El autor delegó la elección («elige tú, lo que recomiendes»). Se adopta
el híbrido recomendado, refinado con las mediciones:

1. **El scroll sigue vertical y aislado.** Cada paso se fija y el
   siguiente lo cubre (ADR 0024 intacto). Sin pin horizontal y sin JS
   nuevo: solo CSS.
2. **Entrada lateral de los contenidos** (`view()`, como el zoom de
   ADR 0026): la pintura entra desde su lado de la sala (±36px según
   la columna del zigzag, `entry 0% → 100%`) y el cuerpo en
   contraparte (∓20px), terminando antes (`entry 0% → 70%`) para que
   el texto se lea primero. Solo en dos columnas (>900px) y sin
   `prefers-reduced-motion`; en móvil no hay lateral (queda el zoom de
   la pintura, como hasta ahora). El gesto de sala queda donde
   importa —la llegada de cada cuadro— sin scroll horizontal.
3. **Compactación de altura útil en portátiles** (mismo criterio que
   las Voces en `28-height-fixes.css`): a ≤840px de alto y >900px de
   ancho se achican paddings del panel, márgenes, `line-height` de los
   párrafos (1.75 → 1.6), grillas y el aviso (14px, 1.55). Ningún
   texto cambia.
4. **Salida a flujo acotada al paso 04:** solo
   `[data-pipe-step="4"]` vuelve a flujo a ≤700px de alto, o a ≤780px
   en anchos de escritorio angostos (901–1100px). El resto conserva
   el aislamiento: los pasos 01–03 caben en los portátiles medidos y
   apagarlos a ≤760px lo perdería sin necesidad —y aun así no
   cubriría el 1024×768, donde el 04 desborda con 768px de alto—.
   Los cortes generales de ADR 0024 (≤900px de ancho, ≤620px de
   alto: todos fluyen) no cambian.

Medición posterior al cambio (reposo sticky, cuerpo y pie):

| Viewport | Resultado |
|---|---|
| 1280×720 | Los cuatro sticky; el 04 mide 635px, pie a 678 |
| 1024×720 | 01–03 sticky y caben; el 04 fluye (673px, no recorta) |
| 1024×768 | Los cuatro caben; el 04 sticky con pie a 721 |
| 901×700 | 01–03 sticky y caben; el 04 fluye (725px, no recorta) |
| 1350×940 | Entrada lateral verificada a mitad de camino (marco +18px, opacidad 0,50; texto −6px, opacidad 0,71 — el texto va por delante); en reposo, identidad y opacidad 1 en los cuatro pasos |

## Consecuencias

- El recorrido 01→04 es vertical y aislado, con llegada lateral de
  cada binomio cuadro/texto; la dirección coincide con el vuelo que
  el trío heraldo hará entre esquinas en el overlay diferido (fuera
  de este ADR: los paneles opacos ocultan el canvas 3D, así que el
  trío seguirá necesitando su capa 2D).
- Ningún caveat se recortó: el aviso del 04 conserva soportes
  234/44/21, Macro-F1, la salvedad gold v2/v3 y el test cerrado tras
  su apertura. La cantidad de texto se resolvió por ajuste, no por
  poda.
- En portátiles bajos el paso 04 se lee en flujo (deliberado, mismo
  criterio que la Validación de ADR 0025); los otros tres pasos
  conservan el aislamiento donde caben.
- Sin soporte de `animation-timeline: view()` no hay entrada ni zoom:
  el estado final es el estático, mismo criterio que ADR 0026. Al
  revertir el scroll, las entradas se rebobinan igual que el zoom.
- Costo: solo CSS (sin JS ni HTML salvo el cache-bust del bundle);
  los presupuestos de tamaño se verifican en `npm run verify`.
