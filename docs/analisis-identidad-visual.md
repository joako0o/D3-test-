# Análisis de identidad visual (2026-12-28)

> Nota de trabajo. Diagnóstico pedido por el usuario sobre la personalidad
> visual del proyecto. **Aún no se implementa nada de esto**: queda como
> referencia para una fase posterior. Estado al guardarlo: PR #58 abierto,
> tipografía Newsreader + Source Sans 3 ya migrada.

## Veredicto

El proyecto **tiene identidad, pero está mal distribuida**: concentrada en
la entrada (ceremonia del archivo) y diluida en las secciones internas.

- **El hero es irrepetible**: puerta del banco en 3D + moneda RPM
  acuñándose + faroles de bronce + cortina «abrir el archivo». Núcleo de
  identidad real: numismática + archivo + ceremonia teatral (actos, pluma
  como cursor).
- **Las secciones internas hablan el idioma genérico del «premium web»**:
  navy oscuro + serif dorada + tarjetas de vidrio con borde fino +
  numerales fantasma en outline + campo de partículas = la piel de Stripe
  Press / banca privada / plantillas premiadas. Sin el hero, la sección 03
  podría ser un fintech o un whitepaper de IA.
- **Ironía del pulido reciente**: se ha refinado la ejecución de un idioma
  visual que no es propio. La identidad no viene de más pulido, sino de
  decisiones radicales repetidas con disciplina.

## Aprendizaje de los referentes

Los sitios memorables (The Pudding, Reuters Graphics) dejan que **el dato
sea el diseño**: cada pieza tiene un gesto visual que nace de su contenido
y no se puede transplantar. Fuentes:

- https://www.maglr.com/blog/best-scrollytelling-examples
- https://pudding.cool/process/how-to-make-dope-shit-part-3/

El equivalente propio, hoy desaprovechado: **las actas reales** — folios y
fechas («Acta RPM-2015-11-12 · score −0,002»), intervenciones atribuidas,
codebook, 45 citas curadas. Aparecen solo como nota al pie pequeña.

## Las tres palancas (de mayor a menor impacto)

1. **El expediente como sistema**: fichas de catálogo en vez de tarjetas de
   vidrio; cada afirmación con su folio de acta visible como marca; sellos
   de archivo; papel/tinta en vez de vidrio; un acento disciplinado de rojo
   estampilla o azul tinta que rompa el cliché navy+oro. La pluma-cursor
   cobra sentido completo: anota el archivo.
2. **La moneda como motivo recurrente**: hoy aparece una vez y desaparece.
   Sello divisor entre actos, marca de agua, numeración.
3. **Retícula editorial con carácter**: menos simetría de tarjetas
   centradas; asimetría de documento, marginalia, numerales de acto
   integrados al layout (no fantasmales).

## Restricciones vigentes que condicionan la ejecución

- Máximo 2 familias tipográficas (Newsreader + Source Sans 3 ya cumplen).
- Nada de efectos «no premium»: fades sobrios, piezas enteras, sin giros
  ni desenfoques; transiciones de escena secuenciadas, no superpuestas.
- Cursor: pluma constante vía CSS nativo, jamás capa JS ni `cursor:none`.
- Cortina de carga (puerta+moneda) aprobada: no tocar salvo pedido.

## Estado

El usuario revisó el análisis y respondió: «aún no hagamos nada, pero
guárdate este análisis porque luego seguiremos con esto; antes
solucionaremos unas cosas». Pendiente de retomar cuando él lo indique;
la dirección (expediente / numismática / retícula / sistema completo)
quedó sin decidir.
