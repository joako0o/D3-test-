"""Reproducción de los números Fase 3 desde los CSV vendorizados.

Equivalente a `make cotejo` del handoff, adaptado a este repo: los datos
viven en data/fase-2/ y el payload web es js/data/fase3.js (generado por
scripts/build-fase3-data.py). Aquí no se regenera el payload: se comprueba
que lo publicado coincide con lo que sale de las fuentes.
"""
from __future__ import annotations

import csv
import json
import re
import statistics
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "data" / "fase-2"
DESC = SOURCE / "resultados" / "analisis_descriptivo"


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def load_fase3() -> dict:
    source = (ROOT / "js" / "data" / "fase3.js").read_text(encoding="utf-8")
    match = re.search(r"window\.FASE3\s*=\s*(\{.*\});?\s*$", source, re.S)
    assert match, "window.FASE3 debe ser un objeto JSON"
    return json.loads(match.group(1))


def load_fase3_citas() -> dict:
    source = (ROOT / "js" / "data" / "fase3-citas.js").read_text(encoding="utf-8")
    match = re.search(r"window\.FASE3_CITAS\s*=\s*(\{.*\});?\s*$", source, re.S)
    assert match, "window.FASE3_CITAS debe ser un objeto JSON"
    return json.loads(match.group(1))


class Fase3PayloadTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.payload = load_fase3()

    def test_corr_tono_tpm_reproducible(self) -> None:
        orientacion = {
            row["meeting_id"]: float(row["tono_neto_general"])
            for row in read_csv(DESC / "orientacion_reunion.csv")
            if row["universo"] == "todas_las_intervenciones"
        }
        pares = []
        for row in read_csv(DESC / "acuerdo_consejo_por_reunion.csv"):
            mag = row["acuerdo_magnitud_pb_final"]
            if not mag:
                continue
            firmado = -abs(float(mag)) if row["acuerdo_accion"] == "bajar" else abs(float(mag))
            pares.append((orientacion[row["meeting_id"]], firmado))
        xs = [p[0] for p in pares]
        ys = [p[1] for p in pares]
        mx, my = statistics.mean(xs), statistics.mean(ys)
        corr = sum((x - mx) * (y - my) for x, y in pares) / (
            sum((x - mx) ** 2 for x in xs) * sum((y - my) ** 2 for y in ys)
        ) ** 0.5
        self.assertAlmostEqual(corr, 0.484, places=3)
        self.assertAlmostEqual(self.payload["validacion"]["corr"], corr, places=3)
        self.assertEqual(len(self.payload["reuniones"]), 132)

    def test_indice_encaja_en_menos_diez_mas_diez(self) -> None:
        indices = [r["indice"] for r in self.payload["reuniones"]]
        self.assertTrue(all(-10 <= i <= 10 for i in indices))
        self.assertAlmostEqual(max(indices), 9.8, places=1)
        self.assertAlmostEqual(min(indices), -8.6, places=1)

    def test_heatmap_inflacion_unica_direccional(self) -> None:
        maestra = {
            r["intervencion_id"]: r for r in read_csv(DESC / "tabla_maestra.csv")
        }
        conteos: dict[str, dict[str, int]] = {}
        ejes = {
            "tema_nmf_01": "actividad",
            "tema_nmf_02": "empleo",
            "tema_nmf_09": "inflacion_expectativas_meta",
            "tema_nmf_03": "externo",
            "tema_nmf_08": "externo",
            "tema_nmf_13": "externo",
            "tema_nmf_10": "tipo_cambio",
            "tema_nmf_12": "tasas",
        }
        for row in read_csv(DESC / "asignacion_topicos_modelo_nmf.csv"):
            eje = ejes.get(row["topico_modelo_1"])
            etiqueta = maestra.get(row["intervencion_id"], {}).get("etiqueta_analisis")
            if eje and etiqueta in ("hawkish", "dovish", "neutral"):
                conteos.setdefault(
                    eje, {"hawkish": 0, "dovish": 0, "neutral": 0, "total": 0}
                )
                conteos[eje][etiqueta] += 1
                conteos[eje]["total"] += 1
        crudo = conteos["inflacion_expectativas_meta"]
        tono = (crudo["hawkish"] - crudo["dovish"]) / crudo["total"]
        self.assertAlmostEqual(tono, 0.139, places=3)
        top = self.payload["heatmap"][0]
        self.assertEqual(top["eje"], "inflacion_expectativas_meta")
        self.assertAlmostEqual(top["tono"], tono, places=3)

    def test_prevalencia_natural_reproducible(self) -> None:
        evaluacion = json.loads(
            (SOURCE / "resultados_evaluacion_ciega.json").read_text(encoding="utf-8")
        )
        matriz = evaluacion["modelos"]["wc_600"]["matriz_orden_h_d_n"]
        prev = {"hawkish": 499, "dovish": 360, "neutral": 8865}
        total = sum(prev.values())
        clases = ["hawkish", "dovish", "neutral"]
        for indice, clase in ((0, "hawkish"), (1, "dovish")):
            cond = [matriz[j][indice] / sum(matriz[j]) for j in range(3)]
            natural = cond[indice] * prev[clase] / total / sum(
                cond[j] * prev[clases[j]] / total for j in range(3)
            )
            clave = "hNatural" if clase == "hawkish" else "dNatural"
            self.assertAlmostEqual(
                self.payload["prevalencia"][clave], natural, places=3
            )

    def test_citas_son_literales_del_corpus(self) -> None:
        corpus = {
            r["intervencion_id"]: r["texto"]
            for r in read_csv(SOURCE / "corpus_bcch_2005_2015.csv")
        }
        citas = load_fase3_citas()
        ids = [r["id"] for r in self.payload["reuniones"]]
        self.assertEqual(sorted(citas), sorted(ids))
        for reunion in self.payload["reuniones"]:
            # Contrato del payload partido: el núcleo no lleva citas.
            self.assertNotIn("citas", reunion)
            self.assertTrue(citas[reunion["id"]], reunion["id"])
            for cita in citas[reunion["id"]]:
                self.assertIn(cita["texto"], corpus[cita["id"]])
        for cita in self.payload["citasAncla"]:
            self.assertIn(cita["texto"], corpus[cita["id"]])
            self.assertGreater(cita["prob"], 0.7)


if __name__ == "__main__":
    unittest.main()
