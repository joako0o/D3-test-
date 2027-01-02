#!/usr/bin/env python3
"""Create js/data/fase3.js + fase3-citas.js for the Fase 3 results section.

window.FASE3 carries everything the charts/banner need; window.FASE3_CITAS
(meeting_id -> citas del explorador) goes in a second file loaded only when
the explorer approaches, because the quotes are most of the weight.

Fase 3 convierte la curva anual en una medición: ancla el tono contra la
TPM acordada por el Consejo, descompone la postura por tema, muestra la
dispersión entre consejeros y baja a una reunión concreta con citas
literales. Todo lo que la sección dibuja sale de este payload; ningún
número se escribe a mano en el HTML ni en el JS de la sección.

El payload se carga recién cuando el lector se acerca a la sección (la
portada no lo paga: ver js/sections/validation.js), así que vive en su
propio archivo y en su propia línea de presupuesto (budgets.json).

Fuentes (todas bajo data/fase-2/, ver data/fase-2/README.md):
  resultados/clasificacion_wc600_9725.csv      probs, score, acuerdo ensamble
  corpus_bcch_2005_2015.csv                    texto literal de cada fila
  resultados/analisis_descriptivo/tabla_maestra.csv
                                               etiqueta canónica + tipo_actor
  .../orientacion_reunion.csv                  tono por reunión (×40 = índice)
  .../acuerdo_consejo_por_reunion.csv          TPM acordada por reunión
  .../consejeros_por_reunion.csv               score por consejero y reunión
  .../asignacion_topicos_modelo_nmf.csv        tópico dominante por fila
  predicciones_evaluacion_ciega.csv            exactitud por unanimidad
  resultados_evaluacion_ciega.json             matriz wc_600 (prevalencia)

Regenerar:  python3 scripts/build-fase3-data.py   (o `npm run data:fase3`)
No editar js/data/fase3.js a mano: es un derivado, como corpus.js.
"""
from __future__ import annotations

import csv
import json
import re
import statistics
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "data" / "fase-2"
DESC = SOURCE / "resultados" / "analisis_descriptivo"
OUTPUT = ROOT / "js" / "data" / "fase3.js"
# Segundo payload, cargado recién al acercarse al explorador: las citas por
# reunión son la mayor parte del peso y los gráficos no las necesitan.
OUTPUT_CITAS = ROOT / "js" / "data" / "fase3-citas.js"
# Tercer payload diferido (ADR 0030): una fila compacta por intervención de
# miembro del Consejo o voz institucional para el bloque 04 en partículas.
# Sin textos: la cita literal la sirve el explorador (fase3-citas).
OUTPUT_DISPERSION = ROOT / "js" / "data" / "dispersion.js"

UNIVERSO = "todas_las_intervenciones"
INDICE_FACTOR = 40  # tono -0,214..+0,245 -> índice -8,6..+9,8 en escala -10/+10

# Los seis ejes del radar (misma definición congelada que build-web-corpus.py).
RADAR_AXES = [
    ("actividad_demanda_ciclo", "Actividad", "Actividad, demanda y ciclo"),
    ("mercado_laboral_empleo", "Empleo", "Mercado laboral y empleo"),
    ("inflacion_expectativas_meta", "Inflación", "Inflación, expectativas y meta"),
    ("entorno_externo_commodities_economias", "Externo", "Entorno externo y commodities"),
    ("tipo_cambio_real_nominal", "Tipo de cambio", "Tipo de cambio real y nominal"),
    ("tasas_interes_plazos", "Tasas", "Tasas de interés y plazos"),
]
RADAR_COMPONENTS = {
    "actividad_demanda_ciclo": ["tema_nmf_01"],
    "mercado_laboral_empleo": ["tema_nmf_02"],
    "inflacion_expectativas_meta": ["tema_nmf_09"],
    "entorno_externo_commodities_economias": ["tema_nmf_03", "tema_nmf_08", "tema_nmf_13"],
    "tipo_cambio_real_nominal": ["tema_nmf_10"],
    "tasas_interes_plazos": ["tema_nmf_12"],
}
TOPIC_TO_AXIS = {t: a for a, temas in RADAR_COMPONENTS.items() for t in temas}

ACTA_URL = (
    "https://www.bcentral.cl/areas/politica-monetaria/"
    "reunion-de-politica-monetaria-rpm#{meeting}"
)

# Una cita «rationale» es una oración literal que menciona la acción de
# política (subir/bajar/mantener) o su motivo (inflación, tasa, estímulo):
# el inicio del texto suele ser boilerplate de sesión y no dice nada.
KEYWORDS = (
    "subir", "bajar", "mantener", "inflac", "tasa de politica",
    "reducir", "aumentar", "contraer", "expandir", "estimulo",
    "holgura", "presion inflacionaria",
)


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def num(value: str, default: float | None = None) -> float | None:
    if value is None or value == "":
        return default
    try:
        return float(value)
    except ValueError:
        return default


def r(value: float | None, digits: int = 4) -> float | None:
    return None if value is None else round(value, digits)


def sin_tildes(texto: str) -> str:
    descompuesto = unicodedata.normalize("NFD", texto.lower())
    return "".join(c for c in descompuesto if not unicodedata.combining(c))


def oraciones(texto: str) -> list[str]:
    """Oraciones literales: cortes tras . ! ? seguidos de espacio/mayúscula."""
    partes = re.split(r"(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ“\"])", texto.strip())
    return [p.strip() for p in partes if p.strip()]


def mejor_oracion(texto: str, preferidas: tuple[str, ...] = (),
                  requerida: str | None = None,
                  exige: tuple[str, ...] = (),
                  exige_alguna: tuple[str, ...] = ()) -> str | None:
    """La oración con keyword de política; prefiere las de `preferidas`.

    `requerida` exige una keyword concreta (p. ej. «mantener» para el ancla
    neutral): sin esa exigencia ganan frases de trámite que solo nombran la
    inflación de pasada («ofrece la palabra para comentarios sobre…»).
    """
    candidatas = [
        s for s in oraciones(texto) if 35 <= len(s) <= 300
    ]
    if requerida:
        candidatas = [
            s for s in candidatas if requerida in sin_tildes(s)
        ]
    if exige:
        candidatas = [
            s for s in candidatas
            if all(k in sin_tildes(s) for k in exige)
        ]
    if exige_alguna:
        candidatas = [
            s for s in candidatas
            if any(k in sin_tildes(s) for k in exige_alguna)
        ]
    if not candidatas:
        return None

    def puntaje(oracion: str) -> tuple[int, int]:
        plano = sin_tildes(oracion)
        kw = sum(1 for k in KEYWORDS if k in plano)
        pref = sum(1 for k in preferidas if k in plano)
        return (pref, kw)

    mejor_puntaje = max(puntaje(s) for s in candidatas)
    if mejor_puntaje[1] <= 0:
        return None
    # Entre las de mejor puntaje, la más corta: menos bytes en el payload y
    # lectura más directa en móvil. Nunca se trunca: la oración va literal.
    return min(
        (s for s in candidatas if puntaje(s) == mejor_puntaje), key=len
    )


def correlacion(xs: list[float], ys: list[float]) -> float:
    mx, my = statistics.mean(xs), statistics.mean(ys)
    num_ = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    den = (sum((x - mx) ** 2 for x in xs) * sum((y - my) ** 2 for y in ys)) ** 0.5
    return num_ / den if den else 0.0


def shift_tres_vs_tres(valores: list[float]) -> list[float | None]:
    """Media de las últimas 3 reuniones menos la de las 3 previas.

    Es la definición del cotejo: con >|0,08| marca los giros (2009-02
    dovish -0,182; 2015-12 hawkish +0,121) sin decidir por una sola reunión.
    """
    salida: list[float | None] = [None] * len(valores)
    for i in range(5, len(valores)):
        salida[i] = statistics.mean(valores[i - 2 : i + 1]) - statistics.mean(
            valores[i - 5 : i - 2]
        )
    return salida


def main() -> None:
    clasificacion = {
        row["intervencion_id"]: row
        for row in read_csv(SOURCE / "resultados" / "clasificacion_wc600_9725.csv")
    }
    corpus = {
        row["intervencion_id"]: row
        for row in read_csv(SOURCE / "corpus_bcch_2005_2015.csv")
    }
    maestra = {
        row["intervencion_id"]: row for row in read_csv(DESC / "tabla_maestra.csv")
    }

    # ── Reuniones: tono, acuerdo TPM, consejo institucional, dispersión ──
    orientacion = [
        row
        for row in read_csv(DESC / "orientacion_reunion.csv")
        if row["universo"] == UNIVERSO
    ]
    orientacion.sort(key=lambda row: row["fecha"])
    tonos = [float(row["tono_neto_general"]) for row in orientacion]
    shifts = shift_tres_vs_tres(tonos)
    acuerdo = {
        row["meeting_id"]: row for row in read_csv(DESC / "acuerdo_consejo_por_reunion.csv")
    }

    consejo_scores: dict[str, list[float]] = defaultdict(list)
    for row in maestra.values():
        if row["tipo_actor"] == "consejo_institucional" and row["score_hd_continuo"]:
            consejo_scores[row["meeting_id"]].append(float(row["score_hd_continuo"]))

    consejero_scores: dict[str, list[float]] = defaultdict(list)
    for row in read_csv(DESC / "consejeros_por_reunion.csv"):
        if row["universo"] == UNIVERSO and row["score"]:
            consejero_scores[row["meeting_id"]].append(float(row["score"]))

    filas_por_reunion: dict[str, list[str]] = defaultdict(list)
    for intervencion_id, row in clasificacion.items():
        filas_por_reunion[row["meeting_id"]].append(intervencion_id)

    def cita_de(intervencion_id: str, lado: str,
                preferidas: tuple[str, ...] = (),
                requerida: str | None = None,
                exige: tuple[str, ...] = (),
                exige_alguna: tuple[str, ...] = ()) -> dict | None:
        fila = clasificacion.get(intervencion_id)
        texto = corpus.get(intervencion_id, {}).get("texto", "")
        oracion = mejor_oracion(
            texto, preferidas, requerida, exige, exige_alguna
        )
        if fila is None or oracion is None:
            return None
        probs = {
            "h": float(fila["prob_h_no_calibrada"]),
            "d": float(fila["prob_d_no_calibrada"]),
            "n": float(fila["prob_n_no_calibrada"]),
        }
        return {
            "id": intervencion_id,
            "actor": corpus[intervencion_id]["actor"],
            "texto": oracion,
            "etiqueta": lado,
            "prob": r(probs[lado], 3),
            "score": r(num(fila["score_hd_continuo"], 0.0), 3),
            "acuerdo": fila["acuerdo_miembros"],
        }

    def dos_citas(meeting_id: str) -> list[dict]:
        ids = filas_por_reunion.get(meeting_id, [])

        def mejor(prop: str, lado: str) -> dict | None:
            ordenadas = sorted(
                ids, key=lambda i: float(clasificacion[i][prop]), reverse=True
            )
            for intervencion_id in ordenadas:
                cita = cita_de(intervencion_id, lado)
                if cita is not None:
                    return cita
            return None

        elegidas = [c for c in (mejor("prob_h_no_calibrada", "h"),
                                 mejor("prob_d_no_calibrada", "d")) if c]
        if len(elegidas) == 2 and elegidas[0]["id"] == elegidas[1]["id"]:
            elegidas = elegidas[:1]
        return elegidas

    reuniones: list[dict] = []
    citas_por_reunion: dict[str, list[dict]] = {}
    spreads: list[float] = []
    for idx, row in enumerate(orientacion):
        meeting_id = row["meeting_id"]
        tono = tonos[idx]
        ac = acuerdo.get(meeting_id, {})
        accion = (ac.get("acuerdo_accion") or "").strip()
        mag = num(ac.get("acuerdo_magnitud_pb_final") or "")
        mag_firmada = None
        if mag is not None:
            mag_firmada = -abs(mag) if accion == "bajar" else abs(mag)
        ids = filas_por_reunion.get(meeting_id, [])
        desacuerdo = (
            sum(1 for i in ids if clasificacion[i]["acuerdo_miembros"] != "unanime")
            / len(ids)
            if ids
            else 0.0
        )
        prob_baja = (
            sum(
                1
                for i in ids
                if max(
                    float(clasificacion[i]["prob_h_no_calibrada"]),
                    float(clasificacion[i]["prob_d_no_calibrada"]),
                    float(clasificacion[i]["prob_n_no_calibrada"]),
                )
                < 0.5
            )
            / len(ids)
            if ids
            else 0.0
        )
        c_scores = consejo_scores.get(meeting_id, [])
        v_scores = consejero_scores.get(meeting_id, [])
        if len(v_scores) > 1:
            spreads.append(max(v_scores) - min(v_scores))
        reuniones.append(
            {
                "id": meeting_id,
                "fecha": row["fecha"],
                "anio": int(row["anio"]),
                "tono": r(tono),
                "indice": r(tono * INDICE_FACTOR, 1),
                "shift3": r(shifts[idx], 3),
                "accion": accion or None,
                "magPb": r(mag_firmada, 0) if mag_firmada is not None else None,
                "tpm": r(num(ac.get("acuerdo_tpm_objetivo") or ""), 2),
                "n": int(num(row["n_intervenciones"], 0)),
                "h": int(num(row["n_hawkish"], 0)),
                "d": int(num(row["n_dovish"], 0)),
                "n_": int(num(row["n_neutral"], 0)),
                "consejo": (
                    {"score": r(statistics.mean(c_scores), 3), "n": len(c_scores)}
                    if c_scores
                    else None
                ),
                "consejeros": (
                    {
                        "min": r(min(v_scores), 3),
                        "max": r(max(v_scores), 3),
                        "media": r(statistics.mean(v_scores), 3),
                        "n": len(v_scores),
                    }
                    if v_scores
                    else None
                ),
                "desacuerdo": r(desacuerdo, 3),
                "probBaja": r(prob_baja, 3),
            }
        )
        citas_por_reunion[meeting_id] = dos_citas(meeting_id)

    pares = [
        (reun["tono"], reun["magPb"])
        for reun in reuniones
        if reun["tono"] is not None and reun["magPb"] is not None
    ]
    corr = correlacion([p[0] for p in pares], [p[1] for p in pares])
    por_accion: dict[str, dict[str, float]] = {}
    for accion in ("subir", "bajar", "mantener"):
        valores = [
            reun["tono"]
            for reun in reuniones
            if reun["accion"] == accion and reun["magPb"] is not None
        ]
        if valores:
            por_accion[accion] = {
                "tono": r(statistics.mean(valores), 3),
                "n": len(valores),
            }

    # ── Heatmap stance × tema: tópico dominante mapeado a los 6 ejes ─────
    conteos: dict[str, Counter] = defaultdict(Counter)
    for row in read_csv(DESC / "asignacion_topicos_modelo_nmf.csv"):
        etiqueta = maestra.get(row["intervencion_id"], {}).get("etiqueta_analisis", "")
        eje = TOPIC_TO_AXIS.get(row["topico_modelo_1"])
        if eje and etiqueta in ("hawkish", "dovish", "neutral"):
            conteos[eje][etiqueta] += 1
    ejes_por_id = {eje: (corto, nombre) for eje, corto, nombre in RADAR_AXES}
    heatmap: list[dict] = []
    for eje, conteo in conteos.items():
        total = sum(conteo.values())
        corto, nombre = ejes_por_id[eje]
        heatmap.append(
            {
                "eje": eje,
                "corto": corto,
                "nombre": nombre,
                "n": total,
                "h": r(conteo["hawkish"] / total * 100, 1),
                "d": r(conteo["dovish"] / total * 100, 1),
                "n_": r(conteo["neutral"] / total * 100, 1),
                "tono": r((conteo["hawkish"] - conteo["dovish"]) / total, 3),
            }
        )
    heatmap.sort(key=lambda fila: fila["tono"], reverse=True)

    # ── Citas ancla del bloque 2 (personas, no el comunicado institucional) ─
    def ancla(lado_pred: str, prop: str, lado: str,
              preferidas: tuple[str, ...], ventana: tuple[str, str] | None = None,
              ids_usados: set[str] | None = None,
              requerida: str | None = None,
              exige: tuple[str, ...] = (),
              exige_alguna: tuple[str, ...] = (),
              actores_usados: set[str] | None = None,
              solo_consejeros: bool = False) -> dict | None:
        candidatas = []
        for intervencion_id, fila in clasificacion.items():
            if fila["prediccion_v3"] != lado_pred:
                continue
            if ids_usados and intervencion_id in ids_usados:
                continue
            if solo_consejeros and maestra.get(
                intervencion_id, {}
            ).get("tipo_actor") != "miembro_consejo":
                continue
            actor = corpus.get(intervencion_id, {}).get("actor", "")
            if not actor or actor.startswith("Consejo del Banco"):
                continue
            if actores_usados and actor in actores_usados:
                continue
            if ventana and not (ventana[0] <= fila["fecha"] <= ventana[1]):
                continue
            candidatas.append(intervencion_id)
        candidatas.sort(
            key=lambda i: float(clasificacion[i][prop]), reverse=True
        )
        # Sin corte: el ancla neutral con «mantener» + «tasa» no está entre
        # las 3.000 prob_n más altas (esos son boilerplate de sesión).
        for intervencion_id in candidatas:
            cita = cita_de(
                intervencion_id, lado, preferidas, requerida, exige,
                exige_alguna,
            )
            if cita is None:
                continue
            fila = clasificacion[intervencion_id]
            cita.update(
                {
                    "fecha": fila["fecha"],
                    "meeting": fila["meeting_id"],
                    "fuente": ACTA_URL.format(meeting=fila["meeting_id"]),
                }
            )
            return cita
        return None

    usados: set[str] = set()
    actores_usados: set[str] = set()
    citas_ancla: list[dict] = []
    for args, kwargs in (
        (("hawkish", "prob_h_no_calibrada", "h",
          ("inflac", "subir", "aumentar"), None), {}),
        (("dovish", "prob_d_no_calibrada", "d", ("bajar", "reducir", "crisis"),
          ("2008-10-01", "2009-06-30")), {}),
        # Neutral de verdad y en voz de consejero: «su voto es por mantener
        # la TPM en su actual nivel» (no «mantener el presupuesto» ni el
        # parte de decisiones ajenas del staff).
        (("neutral", "prob_n_no_calibrada", "n",
          ("voto es por mantener", "mantener la tpm", "mantener la tasa",
           "mantener"), None),
         {"exige_alguna": ("mantener la tpm", "mantener la tasa",
                           "mantener las tasas"),
          "solo_consejeros": True}),
    ):
        cita = ancla(*args, ids_usados=usados, actores_usados=actores_usados,
                     **kwargs)
        if cita:
            citas_ancla.append(cita)
            usados.add(cita["id"])
            actores_usados.add(cita["actor"])

    # ── Prevalencia e incertidumbre (bloque 6) ─────────────────────────────
    ruta_evaluacion = SOURCE / "resultados_evaluacion_ciega.json"
    evaluacion = json.loads(ruta_evaluacion.read_text(encoding="utf-8"))
    wc = evaluacion["modelos"]["wc_600"]
    matriz = wc["matriz_orden_h_d_n"]  # filas: real H/D/N; columnas: predicha
    resumen = corpus  # alias legible abajo; la prevalencia sale de CORPUS via resumen.json
    prevalencia_natural = {"hawkish": 499, "dovish": 360, "neutral": 8865}
    total_prev = sum(prevalencia_natural.values())
    clases = ["hawkish", "dovish", "neutral"]

    def precision_natural(indice: int, clase: str) -> float:
        cond = [matriz[j][indice] / sum(matriz[j]) for j in range(3)]
        denominador = sum(
            cond[j] * prevalencia_natural[clases[j]] / total_prev for j in range(3)
        )
        return cond[indice] * prevalencia_natural[clase] / total_prev / denominador

    gold = {
        r["intervencion_id"]: r
        for r in read_csv(SOURCE / "predicciones_evaluacion_ciega.csv")
        if r["incluir_evaluacion"] == "true"
    }

    def exactitud_unanimidad(unanime: bool) -> float:
        filas = [
            gid
            for gid in gold
            if (clasificacion.get(gid, {}).get("acuerdo_miembros") == "unanime")
            == unanime
            and gid in clasificacion
        ]
        aciertos = sum(
            1
            for gid in filas
            if clasificacion[gid]["prediccion_v3"] == gold[gid]["etiqueta_v3"]
        )
        return aciertos / len(filas) if filas else 0.0

    prob_baja_total = sum(
        1
        for fila in clasificacion.values()
        if max(
            float(fila["prob_h_no_calibrada"]),
            float(fila["prob_d_no_calibrada"]),
            float(fila["prob_n_no_calibrada"]),
        )
        < 0.5
    )

    payload = {
        "fuente": (
            "window.FASE3 — generado por scripts/build-fase3-data.py desde "
            "data/fase-2 (FASE_2). No editar a mano."
        ),
        "validacion": {
            "corr": r(corr, 3),
            "nPares": len(pares),
            "porAccion": por_accion,
            "tonoMin": r(min(tonos)),
            "tonoMax": r(max(tonos)),
        },
        "dispersion": {
            "spreadMedio": r(statistics.mean(spreads), 3) if spreads else None,
            "spreadMax": r(max(spreads), 3) if spreads else None,
            "nReuniones": len(spreads),
        },
        "reuniones": reuniones,
        "heatmap": heatmap,
        "citasAncla": citas_ancla,
        "prevalencia": {
            "hGold": r(wc["por_clase"]["hawkish"]["precision"], 3),
            "hNatural": r(precision_natural(0, "hawkish"), 3),
            "dGold": r(wc["por_clase"]["dovish"]["precision"], 3),
            "dNatural": r(precision_natural(1, "dovish"), 3),
            # Baseline de diccionario del cotejo Fase 3 (misma evaluación ciega).
            "diccionario": 0.548,
            "wc600": r(wc["accuracy"], 3),
            "unanime": r(exactitud_unanimidad(True), 3),
            "desacuerdo": r(exactitud_unanimidad(False), 3),
            "probBajaN": prob_baja_total,
            "probBajaPct": r(prob_baja_total / len(clasificacion) * 100, 1),
        },
    }

    # ── Dispersión en partículas (bloque 04, ADR 0030) ─────────────────
    # Universo del bloque: miembros del Consejo + voz institucional, con
    # etiqueta canónica y score. Formato: fechas/ids por reunión (índice
    # de fila), actores [nombre, cargo] e filas [reunion, actor, tipo,
    # etiqueta, score×1000]; tipo 1 = voz institucional, etiqueta
    # 0 neutral · 1 hawkish · 2 dovish (espejo del orden del demo).
    etiqueta_idx = {"neutral": 0, "hawkish": 1, "dovish": 2}
    seleccion = [
        fila
        for fila in maestra.values()
        if fila["tipo_actor"] in ("miembro_consejo", "consejo_institucional")
        and fila["etiqueta_analisis"] in etiqueta_idx
        and fila["score_hd_continuo"]
    ]
    seleccion.sort(
        key=lambda fila: (
            fila["fecha"],
            int(fila["orden_habla"] or 0),
            fila["intervencion_id"],
        )
    )
    fechas_dispersion: list[str] = []
    ids_dispersion: list[str] = []
    reunion_idx: dict[str, int] = {}
    actores_dispersion: list[list[str]] = []
    actor_idx: dict[str, int] = {}
    filas_dispersion: list[list[int]] = []
    for fila in seleccion:
        meeting = fila["meeting_id"]
        if meeting not in reunion_idx:
            reunion_idx[meeting] = len(fechas_dispersion)
            fechas_dispersion.append(fila["fecha"])
            ids_dispersion.append(meeting)
        actor = fila["actor"]
        if actor not in actor_idx:
            actor_idx[actor] = len(actores_dispersion)
            actores_dispersion.append([actor, fila["cargo"]])
        filas_dispersion.append(
            [
                reunion_idx[meeting],
                actor_idx[actor],
                1 if fila["tipo_actor"] == "consejo_institucional" else 0,
                etiqueta_idx[fila["etiqueta_analisis"]],
                round(float(fila["score_hd_continuo"]) * 1000),
            ]
        )
    payload_dispersion = {
        "fechas": fechas_dispersion,
        "ids": ids_dispersion,
        "actores": actores_dispersion,
        "filas": filas_dispersion,
    }

    OUTPUT.write_text(
        "/* Generated by scripts/build-fase3-data.py from data/fase-2. */\n"
        "/* Run `python3 scripts/build-fase3-data.py` to regenerate; do not edit. */\n"
        f"window.FASE3 = {json.dumps(payload, ensure_ascii=False, separators=(',', ':'))};\n",
        encoding="utf-8",
    )
    OUTPUT_CITAS.write_text(
        "/* Generated by scripts/build-fase3-data.py from data/fase-2. */\n"
        "/* Run `python3 scripts/build-fase3-data.py` to regenerate; do not edit. */\n"
        "window.FASE3_CITAS = "
        f"{json.dumps(citas_por_reunion, ensure_ascii=False, separators=(',', ':'))};\n",
        encoding="utf-8",
    )
    OUTPUT_DISPERSION.write_text(
        "/* Generated by scripts/build-fase3-data.py from data/fase-2. */\n"
        "/* Run `python3 scripts/build-fase3-data.py` to regenerate; do not edit. */\n"
        "window.FASE3_DISP = "
        f"{json.dumps(payload_dispersion, ensure_ascii=False, separators=(',', ':'))};\n",
        encoding="utf-8",
    )
    print(f"Escrito {OUTPUT} · {OUTPUT.stat().st_size / 1024:.1f} KiB")
    print(f"Escrito {OUTPUT_CITAS} · {OUTPUT_CITAS.stat().st_size / 1024:.1f} KiB")
    print(
        f"Escrito {OUTPUT_DISPERSION} · {OUTPUT_DISPERSION.stat().st_size / 1024:.1f} KiB"
        f" · partículas {len(filas_dispersion)} · actores {len(actores_dispersion)}"
        f" · reuniones {len(fechas_dispersion)}"
    )
    print(
        f"  reuniones {len(reuniones)} · corr {corr:.3f} (n={len(pares)}) · "
        f"heatmap {len(heatmap)} ejes · citas ancla {len(citas_ancla)}"
    )
    inflacion = next(
        f for f in heatmap if f["eje"] == "inflacion_expectativas_meta"
    )
    print(f"  inflación: H {inflacion['h']}% D {inflacion['d']}% tono {inflacion['tono']}")
    print(f"  prevalencia H {payload['prevalencia']['hGold']}->{payload['prevalencia']['hNatural']} "
          f"D {payload['prevalencia']['dGold']}->{payload['prevalencia']['dNatural']}")


if __name__ == "__main__":
    main()
