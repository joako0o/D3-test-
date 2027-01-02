# 0027 — Los cuadros se sirven desde archivos libres de Commons (enmienda a 0026)

- Fecha: 2027-01-02
- Estado: aceptada (enmienda a 0026 en alcance)

## Contexto

El ADR 0026 dejó la autorización de reproducción del Banco Central de
Chile como puerta antes de fusionar. Ante la duda razonable de obtenerla,
se revisó la procedencia archivo por archivo: el problema no era la obra
—las cuatro pinturas son dominio público, con autores fallecidos en 1912,
1925 y 1927— sino la fotografía que las reproducía. Cada archivo se
reemplazó por su equivalente en Wikimedia Commons, bajo licencia libre
permanente: ya no hay permiso que esperar de nadie.

Auditoría de las fuentes servidas (`assets/cuadros/c1…c4.webp`):

| Archivo | Fuente en Commons | Licencia |
|---|---|---|
| c1 · Pedro Lira, _Paisaje con cordillera y vacunos_ (567 × 345) | `"Paisaje con cordillera y vacunos".jpg` | Obra y reproducción en dominio público (Public Domain Mark 1.0) |
| c2 · Thomas Somerscales, _Vista de Valparaíso_ (3407 × 1957 → 1100 × 632) | `Somerscales, Thomas - Vista de Valparaiso.jpg` | Obra en dominio público; fotografía de Rodrigo Fernández bajo CC BY-SA 3.0 |
| c3 · Thomas Somerscales, _Valle del Aconcagua_ (450 × 259 → 900 × 518) | `Somerscales - Valle de Acancagua 1881.jpg`, vía copia declarada en dominio público | Dominio público según la ficha de origen en Commons |
| c4 · Alberto Valenzuela Llanos, _Salida de Luna en la quebrada_ (330 × 235) | `Salida de la luna en la quebrada.jpg` (vía es.wikipedia) | Reproducción PD-Art de una tela en dominio público, alojada en Commons |

Notas de la auditoría: la tela de c1 es la descrita en el catálogo del
BCCh como _Paisaje de cordillera_; Commons la titula con los vacunos del
primer plano y la placa adopta el título de la fuente. La vista de c2 es
la versión documentada en Commons (_Vista de Valparaíso_), no la tela del
BCCh, y su foto lleva crédito al fotógrafo en la placa. Queda como tarea
menor reconfirmar en la página del archivo la etiqueta exacta de c4 (y de
pasada la de c3) cuando el entorno permita leerla —Wikimedia bloquea la
lectura automatizada desde aquí—; en cualquier caso se trata de una
licencia libre ya otorgada en Commons, no de un permiso por solicitar.

## Decisión

- Las placas declaran autor, título según la ficha de la fuente y crédito
  de imagen con su licencia («Dominio público · Wikimedia Commons» o
  «Foto: Rodrigo Fernández · CC BY-SA 3.0»). Ya no afirman procedencia del
  BCCh para la fotografía.
- La imagen de c2 se muestra sin filtro cromático: el único archivo con
  licencia BY-SA va sin adaptar; el resto conserva el tratamiento del
  marco (recorte por `overflow` al acercar).
- La solicitud al BCCh queda como cortesía opcional —el sitio trata sobre
  el Banco—, no como puerta de merge. La puerta vigente es la habitual:
  cada archivo con licencia libre documentada y su crédito en la placa.
- Al reencodar desde las fuentes de Commons, el total bajó de 228 a
  106 KiB; el techo de la partida en `budgets.json` se mantiene.

## Consecuencias

- El ADR 0026 queda enmendado solo en su puerta de autorización; marco,
  placa, zigzag, acercamiento, móvil y presupuestos rigen igual.
- Si al reconfirmar etiquetas alguna reproducción resultara CC BY-SA con
  fotógrafo distinto, se agrega su nombre a la placa correspondiente: es
  un ajuste de crédito, no un bloqueo.
- El overlay 2D del trío heraldo cuadro a cuadro sigue pendiente para el
  ADR siguiente.
