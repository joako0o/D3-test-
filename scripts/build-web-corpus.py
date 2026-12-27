#!/usr/bin/env python3
"""Create js/data/corpus.js (window.CORPUS) from the vendored FASE_2 results.

Nota: la procedencia se describe en data/fase-2/README.md y en la
documentación interna. Las URLs de la interfaz identifican el commit
vendorizado; no equivalen a una validación externa de los enlaces BCCh.

The browser must not download the 19 MB of data/fase-2: this script extracts
only the aggregates the page actually reads, rounded and renamed, and writes a
single classic script (`window.CORPUS`, same pattern as `window.QUOTES`).

Everything here is DERIVED from data/fase-2 (upstream FASE_2). Do not edit the
generated file; rerun:

    python3 scripts/build-web-corpus.py

Sources (all under data/fase-2/):
  resultados/analisis_descriptivo/resumen.json
  resultados/resumen_clasificacion.json
  vendor-manifest.json
  resultados/analisis_descriptivo/orientacion_anio.csv
  resultados/analisis_descriptivo/orientacion_reunion.csv
  resultados/analisis_descriptivo/orientacion_actor.csv
  resultados/analisis_descriptivo/radar_tematico_actores.csv
  resultados/analisis_descriptivo/topicos_modelo_nmf.csv
  resultados/analisis_descriptivo/topicos_modelo_por_actor.csv
  actores_metadata.csv
"""
from __future__ import annotations

import csv
import json
from pathlib import Path
from typing import TypedDict

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "data" / "fase-2"
DESCRIPTIVO = SOURCE / "resultados" / "analisis_descriptivo"
OUTPUT = ROOT / "js" / "data" / "corpus.js"

# Orden y rótulos cortos de los seis ejes del radar (definición congelada en
# resultados/analisis_descriptivo/radar_tematico_metodo.json).
RADAR_AXES = [
    ("actividad_demanda_ciclo", "Actividad", "Actividad, demanda y ciclo"),
    ("mercado_laboral_empleo", "Empleo", "Mercado laboral y empleo"),
    ("inflacion_expectativas_meta", "Inflación", "Inflación, expectativas y meta"),
    ("entorno_externo_commodities_economias", "Externo", "Entorno externo y commodities"),
    ("tipo_cambio_real_nominal", "Tipo de cambio", "Tipo de cambio real y nominal"),
    ("tasas_interes_plazos", "Tasas", "Tasas de interés y plazos"),
]
UNIVERSO = "todas_las_intervenciones"
RADAR_COMPONENTS = {
    "actividad_demanda_ciclo": ["tema_nmf_01"],
    "mercado_laboral_empleo": ["tema_nmf_02"],
    "inflacion_expectativas_meta": ["tema_nmf_09"],
    "entorno_externo_commodities_economias": ["tema_nmf_03", "tema_nmf_08", "tema_nmf_13"],
    "tipo_cambio_real_nominal": ["tema_nmf_10"],
    "tasas_interes_plazos": ["tema_nmf_12"],
}
OTHER_AXIS = ("otros_temas", "Otros", "Otros temas del acta")


class TopicMeta(TypedDict):
    nombre: str
    tipo: str
    confianza: str
    peso: float
    terminos: list[str]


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


def main() -> None:
    resumen = json.loads((DESCRIPTIVO / "resumen.json").read_text(encoding="utf-8"))
    clasificacion = json.loads(
        (SOURCE / "resultados" / "resumen_clasificacion.json").read_text(encoding="utf-8")
    )
    vendor = json.loads((SOURCE / "vendor-manifest.json").read_text(encoding="utf-8"))
    topic_rows = read_csv(DESCRIPTIVO / "topicos_modelo_nmf.csv")
    topic_meta: dict[str, TopicMeta] = {
        row["topico_modelo"]: {
            "nombre": row["nombre_auditado"],
            "tipo": row["tipo_componente"],
            "confianza": row["confianza_nombre"],
            "peso": float(num(row["peso_medio_corpus"], 0.0) if num(row["peso_medio_corpus"], 0.0) is not None else 0.0),
            "terminos": [term.strip() for term in row["terminos_top20"].split("|")[:5]],
        }
        for row in topic_rows
    }
    all_topics = set(topic_meta)
    selected_topics = {topic for topics in RADAR_COMPONENTS.values() for topic in topics}
    residual_topics = sorted(all_topics - selected_topics)
    profile_axes = [
        {"id": axis, "corto": short, "nombre": label}
        for axis, short, label in RADAR_AXES
    ] + [{"id": OTHER_AXIS[0], "corto": OTHER_AXIS[1], "nombre": OTHER_AXIS[2]}]
    corpus_topic_total = sum(float(meta["peso"]) for meta in topic_meta.values())
    corpus_axis_share = {
        axis: sum(float(topic_meta[topic]["peso"]) for topic in topics) / corpus_topic_total
        for axis, topics in RADAR_COMPONENTS.items()
    }
    corpus_axis_share[OTHER_AXIS[0]] = sum(float(topic_meta[topic]["peso"]) for topic in residual_topics) / corpus_topic_total

    anios = []
    for row in read_csv(DESCRIPTIVO / "orientacion_anio.csv"):
        if row["universo"] != UNIVERSO:
            continue
        anios.append(
            {
                "anio": int(row["anio"]),
                "n": int(num(row["n_intervenciones"], 0)),
                "h": int(num(row["n_hawkish"], 0)),
                "d": int(num(row["n_dovish"], 0)),
                "n_": int(num(row["n_neutral"], 0)),
                "tono": r(num(row["tono_neto_general"])),
                "score": r(num(row["score_hd_continuo_medio"])),
                "reuniones": int(num(row["n_reuniones"], 0)),
            }
        )

    reuniones = []
    for row in read_csv(DESCRIPTIVO / "orientacion_reunion.csv"):
        if row["universo"] != UNIVERSO:
            continue
        reuniones.append(
            {
                "id": row["meeting_id"],
                "fecha": row["fecha"],
                "anio": int(row["anio"]),
                "n": int(num(row["n_intervenciones"], 0)),
                "h": int(num(row["n_hawkish"], 0)),
                "d": int(num(row["n_dovish"], 0)),
                "n_": int(num(row["n_neutral"], 0)),
                "tono": r(num(row["tono_neto_general"])),
                "score": r(num(row["score_hd_continuo_medio"])),
            }
        )

    """El radar de FASE_2 es por (tipo_actor, actor): 61 perfiles para 55
    personas (una persona puede haber sido, por ejemplo, gerente y luego
    consejero). La página habla de personas (así vienen los nombres en
    quotes.js), así que cada persona recibe UN perfil: el elegible para el
    radar si lo tiene (miembro_consejo con ≥100 intervenciones), y si no, el
    de más intervenciones. El campo `perfil` deja explícito cuál se usó."""
    perfiles: dict[str, dict[str, dict[str, dict[str, str]]]] = {}
    for row in read_csv(DESCRIPTIVO / "radar_tematico_actores.csv"):
        perfiles.setdefault(row["actor"], {}).setdefault(row["tipo_actor"], {})[row["eje_radar"]] = row

    def choose_profile(ejes_por_tipo: dict[str, dict[str, dict[str, str]]]):
        candidates = []
        for tipo, ejes in ejes_por_tipo.items():
            primero = next(iter(ejes.values()))
            apta = primero["muestra_apta_radar"] == "True"
            n = int(num(primero["n_intervenciones"], 0))
            candidates.append((apta, n, tipo, ejes))
        candidates.sort(key=lambda item: (item[0], item[1]), reverse=True)
        return candidates[0] if candidates else (False, 0, "sin_radar", {})

    temas_por_actor: dict[str, list[dict[str, object]]] = {}
    for row in read_csv(DESCRIPTIVO / "topicos_modelo_por_actor.csv"):
        temas_por_actor.setdefault(row["actor"], []).append(
            {
                "topico": row["topico_modelo"],
                "peso": r(num(row["peso_medio"])),
                "n": int(num(row["n_dominante"], 0)),
                "ranking": int(num(row["ranking"], 0)),
            }
        )
    for lista in temas_por_actor.values():
        lista.sort(key=lambda item: item["ranking"])

    meta_por_actor = {row["actor"]: row for row in read_csv(SOURCE / "actores_metadata.csv")}

    actores = []
    for row in read_csv(DESCRIPTIVO / "orientacion_actor.csv"):
        if row["universo"] != UNIVERSO:
            continue
        actor = row["actor"]
        apta, n_perfil, tipo_perfil, radar_rows = choose_profile(perfiles.get(actor, {}))
        temas = temas_por_actor.get(actor, [])
        topic_weights: dict[str, float] = {}
        for item in temas:
            topic_id = item.get("topico")
            weight = item.get("peso")
            if isinstance(topic_id, str) and isinstance(weight, (int, float)):
                topic_weights[topic_id] = float(weight)
        actor_total = sum(topic_weights.values())
        thematic_axes = []
        for axis in RADAR_AXES:
            axis_id = axis[0]
            source_axis = radar_rows.get(axis_id)
            components = RADAR_COMPONENTS.get(axis_id, [])
            thematic_axes.append({
                "id": axis_id,
                "corto": axis[1],
                "nombre": axis[2],
                "prop": r(num(source_axis["proporcion_seis_ejes"], 0.0) if source_axis else 0.0),
                "proporcionCorpus": r(num(source_axis["proporcion_corpus"], 0.0) if source_axis else 0.0),
                "indiceBase100": r(num(source_axis["indice_especializacion_base100"]) if source_axis else None, 1)
                if apta else None,
                "componentes": components,
            })
        other_components = [
            {
                "id": topic_id,
                "nombre": topic_meta[topic_id]["nombre"],
                "tipo": topic_meta[topic_id]["tipo"],
                "confianza": topic_meta[topic_id]["confianza"],
                "proporcionSobre14": r(topic_weights.get(topic_id, 0.0) / actor_total)
                if actor_total else 0.0,
            }
            for topic_id in residual_topics
        ]
        thematic_profile = {
            "muestra": n_perfil,
            "minimoComparativo": 100,
            "aptaRadarComparativo": apta,
            "ejes": thematic_axes,
            "otrosProp": r(sum(topic_weights.get(topic_id, 0.0) for topic_id in residual_topics) / actor_total)
            if actor_total else 0.0,
            "otrosComponentes": other_components,
        }
        radar = []
        for key, _short, _long in RADAR_AXES:
            eje = radar_rows.get(key)
            if not eje:
                continue
            radar.append(
                {
                    "eje": key,
                    "prop": r(num(eje["proporcion_seis_ejes"])),
                    "indice": r(num(eje["indice_especializacion_base100"]), 1),
                    "rango": r(num(eje["puntaje_fifa_percentil_0_100"]), 1) if apta else None,
                }
            )
        meta = meta_por_actor.get(actor, {})
        actores.append(
            {
                "actor": actor,
                "tipo": tipo_perfil,
                "cargo": meta.get("cargos_observados", "") or "",
                "n": int(num(row["n_intervenciones"], 0)),
                "h": int(num(row["n_hawkish"], 0)),
                "d": int(num(row["n_dovish"], 0)),
                "n_": int(num(row["n_neutral"], 0)),
                "balance": r(num(row["balance_direccional"])),
                "score": r(num(row["score_hd_continuo_medio"])),
                "reuniones": int(num(row["n_reuniones"], 0)),
                "apta": apta,
                "perfil": {"tipo": tipo_perfil, "n": n_perfil},
                "radar": radar,
                "temas": temas,
                "perfilTematico": thematic_profile,
            }
        )
    actores.sort(key=lambda item: (-float(item["n"]), str(item["actor"])))

    topicos = [
        {
            "id": topic_id,
            **meta,
            "peso": r(float(meta["peso"])),
        }
        for topic_id, meta in topic_meta.items()
    ]

    payload = {
        "fuente": "actas RPM, Banco Central de Chile (2005-2015)",
        "universo": UNIVERSO,
        "fuenteCommit": vendor["source"]["commit"],
        "etiquetas": {
            "referencia": "tabla_maestra.etiqueta_analisis",
            "prediccionCruda": "clasificacion.prediccion_v3",
            "relevancia": "tabla_maestra.relevancia_analisis",
            "relevanciaCruda": "clasificacion.pred_relevancia_v3",
            "noDecidible": "no_puedo_decidir",
        },
        "resumen": {
            "filas": resumen["filas"],
            "filasValidas": resumen["filas_validas"],
            "relevantes": resumen["relevantes"],
            "irrelevantes": resumen["irrelevantes"],
            "relevantesAnalizables": resumen["relevantes_analizables"],
            "irrelevantesAnalizables": resumen["filas_validas"] - resumen["relevantes_analizables"],
            "noDecidibles": resumen["no_decidibles"],
            "reuniones": resumen["reuniones"],
            "actores": resumen["actores"],
            "hawkish": resumen["distribucion_etiqueta_analisis"]["hawkish"],
            "dovish": resumen["distribucion_etiqueta_analisis"]["dovish"],
            "neutral": resumen["distribucion_etiqueta_analisis"]["neutral"],
            "topicosNmf": resumen["topicos_modelo_nmf"],
            "topicosHumanos": resumen["topicos_humanos"],
            "actoresAptosRadar": resumen["actores_aptos_radar"],
            "procedencia": resumen["procedencia"],
            "kSeleccionado": resumen["segmentacion_k_seleccionado"],
        },
        "prediccionV3": {
            "filas": clasificacion["filas"],
            "hawkish": clasificacion["distribucion"]["hawkish"],
            "dovish": clasificacion["distribucion"]["dovish"],
            "neutral": clasificacion["distribucion"]["neutral"],
            "relevantes": clasificacion["relevancia_modelo"]["relevante"],
            "irrelevantes": clasificacion["relevancia_modelo"]["irrelevante"],
        },
        "advertencias": [
            "Las actas son registros institucionales, no transcripciones estenográficas.",
            "H/D/N del resumen usa la tabla maestra: etiquetas validadas de entrenamiento/evaluación y predicciones solo para inferencia; una fila no decidible queda fuera.",
            "pred_relevancia_v3 es la salida del modelo; relevancia_analisis reemplaza ese valor con etiquetas humanas en entrenamiento y evaluación.",
            "H/D/N describe evidencia textual, no identidad política permanente.",
            "Los nombres NMF son glosas auditadas posteriores al modelo.",
            "El radar mide énfasis relativo, no habilidad. Entre nueve consejeros sin empates, un puesto vale 12,5 puntos gráficos, no porcentuales.",
            "Asociación y secuencia no demuestran influencia ni causalidad.",
            "Los índices históricos incluyen intervenciones irrelevantes y mezclan predicciones del modelo con etiquetas humanas; el score no está calibrado.",
        ],
        "radarEjes": [
            {"id": key, "corto": short, "nombre": long}
            for key, short, long in RADAR_AXES
        ],
        "perfilTematicoEjes": profile_axes,
        "anios": anios,
        "reuniones": reuniones,
        "topicos": topicos,
        "actores": actores,
    }

    OUTPUT.write_text(
        f"/* Generated from data/fase-2 (FASE_2 @ {vendor['source']['commit'][:7]}) by scripts/build-web-corpus.py. */\n"
        "/* Run `python3 scripts/build-web-corpus.py` to regenerate; do not edit manually. */\n"
        f"window.CORPUS = {json.dumps(payload, ensure_ascii=False, separators=(',', ':'))};\n",
        encoding="utf-8",
    )
    print(f"Escrito {OUTPUT} · {OUTPUT.stat().st_size / 1024:.1f} KiB")
    print(f"  años {len(anios)} · reuniones {len(reuniones)} · actores {len(actores)} · tópicos {len(topicos)}")
    print(f"  actores aptos radar: {sum(1 for a in actores if a['apta'])}")


if __name__ == "__main__":
    main()
