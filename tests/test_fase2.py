"""Contrato de datos de FASE_2 y de la capa que consume el navegador.

Las pruebas usan solamente la biblioteca estándar: no reinstalan ni ejecutan el
modelo. Verifican que la copia vendorizada, la tabla maestra, los agregadores y
las citas digan lo mismo sobre IDs, etiquetas, relevancia y denominadores.
"""
from __future__ import annotations

import csv
import hashlib
import json
import re
import unittest
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "fase-2"
DESCRIPTIVO = DATA / "resultados" / "analisis_descriptivo"
COMMIT = "9848cc75412b5ab06ab75f0c0b23fa7e4e3c5bea"
LABELS = {"hawkish", "dovish", "neutral"}
UNDECIDABLE_ID = "RPM-2010-02-11:2918:1"
OFFICIAL_SOURCE = (
    "https://www.bcentral.cl/areas/politica-monetaria/"
    "reunion-de-politica-monetaria-rpm#"
)


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def read_js_value(path: Path, variable: str):
    text = path.read_text(encoding="utf-8")
    match = re.search(
        rf"window\.{re.escape(variable)}\s*=\s*([\s\S]*?);?\s*$", text
    )
    if not match:
        raise AssertionError(f"No se encontró window.{variable} en {path}")
    return json.loads(match.group(1))


def normalized_text(value: str) -> str:
    return " ".join((value or "").split())


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


class Fase2DataContract(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.manifest = json.loads((DATA / "vendor-manifest.json").read_text(encoding="utf-8"))
        cls.corpus = read_csv(DATA / "corpus_bcch_2005_2015.csv")
        cls.classification = read_csv(DATA / "resultados" / "clasificacion_wc600_9725.csv")
        cls.master = read_csv(DESCRIPTIVO / "tabla_maestra.csv")
        cls.train = read_csv(DATA / "entrenamiento_wc600.csv")
        cls.gold = read_csv(DATA / "evaluacion_ciega_gold.csv")
        cls.summary = json.loads((DESCRIPTIVO / "resumen.json").read_text(encoding="utf-8"))
        cls.classification_summary = json.loads(
            (DATA / "resultados" / "resumen_clasificacion.json").read_text(encoding="utf-8")
        )
        cls.corpus_by_id = {row["intervencion_id"]: row for row in cls.corpus}
        cls.classification_by_id = {row["intervencion_id"]: row for row in cls.classification}
        cls.master_by_id = {row["intervencion_id"]: row for row in cls.master}
        cls.train_by_id = {row["intervencion_id"]: row for row in cls.train}
        cls.gold_by_id = {row["intervencion_id"]: row for row in cls.gold}
        cls.valid = [row for row in cls.master if row["etiqueta_analisis"] in LABELS]

    def test_vendor_manifest_checks_every_copied_file(self) -> None:
        self.assertEqual(self.manifest["source"]["commit"], COMMIT)
        self.assertEqual(self.manifest["source"]["repository"], "https://github.com/joako0o/FASE_2")
        required = {
            "corpus_bcch_2005_2015.csv",
            "entrenamiento_wc600.csv",
            "evaluacion_ciega_gold.csv",
            "resultados/clasificacion_wc600_9725.csv",
            "resultados/resumen_clasificacion.json",
            "resultados/analisis_descriptivo/tabla_maestra.csv",
            "resultados/analisis_descriptivo/resumen.json",
            "docs/CODEBOOK.md",
        }
        self.assertTrue(required.issubset(self.manifest["files"]))
        for relative, entry in self.manifest["files"].items():
            path = DATA / relative
            self.assertTrue(path.is_file(), f"Falta archivo vendorizado: {relative}")
            self.assertEqual(path.stat().st_size, entry["bytes"], relative)
            self.assertEqual(sha256(path), entry["sha256"], relative)

        patches = self.manifest.get("local_patches", {})
        self.assertIn("docs/METODOLOGIA_Y_BENCHMARK.md", patches)
        for relative, patch in patches.items():
            self.assertIn(relative, self.manifest["files"])
            self.assertRegex(patch["upstream_sha256"], r"^[0-9a-f]{64}$")
            self.assertNotEqual(
                self.manifest["files"][relative]["sha256"],
                patch["upstream_sha256"],
                relative,
            )

    def test_vendor_docs_relative_links_resolve(self) -> None:
        for document in (DATA / "docs").glob("*.md"):
            text = document.read_text(encoding="utf-8")
            for target in re.findall(r"\[[^]]+\]\(([^)]+)\)", text):
                if "://" in target or target.startswith("#"):
                    continue
                relative = target.split("#", 1)[0]
                self.assertTrue(
                    (document.parent / relative).exists(),
                    f"Enlace roto en {document.relative_to(ROOT)}: {target}",
                )

    def test_ids_are_unique_and_the_master_join_preserves_raw_fields(self) -> None:
        for name, rows in (
            ("corpus", self.corpus),
            ("clasificación", self.classification),
            ("tabla maestra", self.master),
            ("entrenamiento", self.train),
            ("gold", self.gold),
        ):
            ids = [row["intervencion_id"] for row in rows]
            self.assertEqual(len(ids), len(set(ids)), f"IDs duplicados en {name}")
        self.assertEqual(set(self.corpus_by_id), set(self.classification_by_id))
        self.assertEqual(set(self.corpus_by_id), set(self.master_by_id))
        self.assertEqual(len(self.master), 9725)
        self.assertFalse(set(self.train_by_id) & set(self.gold_by_id))
        for intervention_id, row in self.master_by_id.items():
            raw = self.classification_by_id[intervention_id]
            for field in (
                "meeting_id",
                "actor",
                "anio",
                "flag_texto_danado",
                "prediccion_v3",
                "pred_relevancia_v3",
            ):
                self.assertEqual(row[field], raw[field], f"{intervention_id}: {field}")

    def test_master_labels_and_relevance_follow_the_documented_rule(self) -> None:
        mismatches = []
        for intervention_id, row in self.master_by_id.items():
            raw = self.classification_by_id[intervention_id]
            if intervention_id in self.train_by_id:
                expected_label = self.train_by_id[intervention_id]["etiqueta_v3"]
                expected_label_source = "etiqueta_validada_entrenamiento"
                expected_relevance = self.train_by_id[intervention_id]["relevancia_v3"]
                expected_relevance_source = "etiqueta_validada_entrenamiento"
            elif intervention_id in self.gold_by_id:
                gold = self.gold_by_id[intervention_id]
                expected_relevance = gold["es_relevante_v3"]
                expected_relevance_source = "gold_evaluacion_ciega"
                if gold["incluir_evaluacion"] == "true":
                    expected_label = gold["etiqueta_v3"]
                    expected_label_source = "gold_evaluacion_ciega"
                else:
                    expected_label = "no_puedo_decidir"
                    expected_label_source = "gold_no_decidible"
            else:
                expected_label = raw["prediccion_v3"]
                expected_label_source = "prediccion_wc600"
                expected_relevance = raw["pred_relevancia_v3"]
                expected_relevance_source = "prediccion_wc600"
            actual = (
                row["etiqueta_analisis"],
                row["procedencia_etiqueta"],
                row["relevancia_analisis"],
                row["procedencia_relevancia"],
            )
            expected = (
                expected_label,
                expected_label_source,
                expected_relevance,
                expected_relevance_source,
            )
            if actual != expected:
                mismatches.append((intervention_id, actual, expected))
        self.assertEqual(mismatches[:10], [], f"Regla de etiquetas no reproducida: {mismatches[:10]}")

    def test_raw_and_master_distributions_have_explicit_denominators(self) -> None:
        raw_counts = Counter(row["prediccion_v3"] for row in self.classification)
        master_counts = Counter(row["etiqueta_analisis"] for row in self.valid)
        self.assertEqual(raw_counts, Counter({"neutral": 8832, "hawkish": 513, "dovish": 380}))
        self.assertEqual(master_counts, Counter({"neutral": 8865, "hawkish": 499, "dovish": 360}))
        self.assertEqual(len(self.classification), 9725)
        self.assertEqual(len(self.valid), 9724)
        self.assertEqual(
            [row["intervencion_id"] for row in self.master if row["etiqueta_analisis"] not in LABELS],
            [UNDECIDABLE_ID],
        )
        self.assertEqual(self.classification_summary["distribucion"], dict(raw_counts))
        self.assertEqual(self.classification_summary["relevancia_modelo"], {"relevante": 7806, "irrelevante": 1919})
        expected_summary = {
            "filas": 9725,
            "filas_validas": 9724,
            "no_decidibles": 1,
            "relevantes": 7814,
            "irrelevantes": 1911,
            "relevantes_analizables": 7813,
            "distribucion_etiqueta_analisis": dict(master_counts),
            "reuniones": 132,
            "actores": 55,
        }
        for key, expected in expected_summary.items():
            self.assertEqual(self.summary[key], expected, key)
        self.assertEqual(
            self.summary["relevantes_analizables"] + self.summary["irrelevantes"],
            self.summary["filas_validas"],
        )
        self.assertEqual(
            self.summary["relevantes"] - self.summary["relevantes_analizables"],
            self.summary["no_decidibles"],
        )

    def test_orientation_tables_reproduce_every_group_and_universe(self) -> None:
        dimensions = {
            "orientacion_anio.csv": ("anio",),
            "orientacion_reunion.csv": ("meeting_id", "fecha", "anio"),
            "orientacion_actor.csv": ("actor",),
            "orientacion_actor_anio.csv": ("tipo_actor", "actor", "anio"),
        }
        universes = {
            "todas_las_intervenciones": self.valid,
            "intervenciones_relevantes": [
                row for row in self.valid if row["relevancia_analisis"] == "1"
            ],
        }
        for filename, keys in dimensions.items():
            rows = read_csv(DESCRIPTIVO / filename)
            for universe, source in universes.items():
                actual_rows = [row for row in rows if row["universo"] == universe]
                actual = {tuple(row[key] for key in keys): row for row in actual_rows}
                self.assertEqual(len(actual), len(actual_rows), f"Claves duplicadas: {filename}")
                expected: dict[tuple[str, ...], Counter] = {}
                for row in source:
                    key = tuple(row[key] for key in keys)
                    expected.setdefault(key, Counter())[row["etiqueta_analisis"]] += 1
                self.assertEqual(set(actual), set(expected), f"Grupos distintos: {filename}/{universe}")
                for key, counts in expected.items():
                    row = actual[key]
                    total = sum(counts.values())
                    self.assertEqual(int(float(row["n_intervenciones"])), total, f"{filename}/{key}")
                    for label, column in (
                        ("hawkish", "n_hawkish"),
                        ("dovish", "n_dovish"),
                        ("neutral", "n_neutral"),
                    ):
                        self.assertEqual(int(float(row[column])), counts[label], f"{filename}/{key}/{label}")

        annual = {
            row["anio"]: row
            for row in read_csv(DESCRIPTIVO / "orientacion_anio.csv")
            if row["universo"] == "todas_las_intervenciones"
        }
        self.assertEqual(int(float(annual["2010"]["n_intervenciones"])), 1149)
        meetings = {
            row["meeting_id"]: row
            for row in read_csv(DESCRIPTIVO / "orientacion_reunion.csv")
            if row["universo"] == "todas_las_intervenciones"
        }
        self.assertEqual(
            int(float(meetings["RPM-2010-02-11"]["n_intervenciones"])), 133
        )

    def test_relevance_difference_is_human_overrides_not_damaged_text(self) -> None:
        changes = [
            row
            for row in self.master
            if row["pred_relevancia_v3"] != row["relevancia_analisis"]
        ]
        self.assertEqual(len(changes), 10)
        self.assertEqual(
            Counter((row["pred_relevancia_v3"], row["relevancia_analisis"]) for row in changes),
            Counter({("0", "1"): 9, ("1", "0"): 1}),
        )
        self.assertTrue(all(row["flag_texto_danado"] == "False" for row in changes))
        damaged_irrelevant = [
            row
            for row in self.master
            if row["flag_texto_danado"] == "True" and row["pred_relevancia_v3"] == "0"
        ]
        self.assertEqual(len(damaged_irrelevant), 8)
        self.assertTrue(all(row["relevancia_analisis"] == "0" for row in damaged_irrelevant))

    def test_browser_payload_mirrors_summary_and_valid_denominators(self) -> None:
        payload = read_js_value(ROOT / "js" / "data" / "corpus.js", "CORPUS")
        summary = payload["resumen"]
        self.assertEqual(payload["fuenteCommit"], COMMIT)
        self.assertEqual(payload["etiquetas"]["referencia"], "tabla_maestra.etiqueta_analisis")
        for browser_key, source_key in (
            ("filas", "filas"),
            ("filasValidas", "filas_validas"),
            ("noDecidibles", "no_decidibles"),
            ("relevantes", "relevantes"),
            ("irrelevantes", "irrelevantes"),
            ("relevantesAnalizables", "relevantes_analizables"),
        ):
            self.assertEqual(summary[browser_key], self.summary[source_key], browser_key)
        self.assertEqual(
            summary["irrelevantesAnalizables"],
            self.summary["filas_validas"] - self.summary["relevantes_analizables"],
        )
        self.assertEqual(payload["prediccionV3"]["hawkish"], 513)
        self.assertEqual(payload["prediccionV3"]["dovish"], 380)
        self.assertEqual(payload["prediccionV3"]["neutral"], 8832)
        self.assertEqual(payload["prediccionV3"]["relevantes"], 7806)
        self.assertEqual(payload["prediccionV3"]["irrelevantes"], 1919)
        for collection in ("anios", "reuniones", "actores"):
            self.assertEqual(sum(row["n"] for row in payload[collection]), 9724, collection)
            for row in payload[collection]:
                self.assertEqual(row["h"] + row["d"] + row["n_"], row["n"], collection)
        self.assertEqual(next(row for row in payload["anios"] if row["anio"] == 2010)["n"], 1149)
        self.assertEqual(
            next(row for row in payload["reuniones"] if row["id"] == "RPM-2010-02-11")["n"],
            133,
        )

    def test_browser_actor_profiles_match_vendored_master_and_radar(self) -> None:
        payload = read_js_value(ROOT / "js" / "data" / "corpus.js", "CORPUS")
        radar = read_csv(DESCRIPTIVO / "radar_tematico_actores.csv")
        for actor in payload["actores"]:
            name = actor["actor"]
            master_rows = [row for row in self.master if row["actor"] == name]
            self.assertTrue(master_rows, f"Actor sin filas en la tabla maestra: {name}")
            profile = actor["perfil"]
            self.assertIn(
                profile["tipo"],
                {row["tipo_actor"] for row in master_rows},
                f"Tipo de perfil no coincide con la tabla maestra: {name}",
            )
            self.assertEqual(actor["tipo"], profile["tipo"], f"Perfil inconsistente: {name}")
            self.assertEqual(
                profile["n"],
                sum(
                    row["tipo_actor"] == profile["tipo"]
                    and row["etiqueta_analisis"] in LABELS
                    for row in master_rows
                ),
                f"Muestra del perfil no coincide con la tabla maestra: {name}",
            )
            selected = [
                row
                for row in radar
                if row["actor"] == name
                and row["tipo_actor"] == profile["tipo"]
                and int(float(row["n_intervenciones"])) == profile["n"]
            ]
            self.assertEqual(len(selected), 6, f"Radar vendorizado incompleto: {name}")
            self.assertEqual(
                actor["perfilTematico"]["muestra"],
                profile["n"],
                f"Muestra NMF distinta del perfil: {name}",
            )
            for item in actor["radar"]:
                source = next(row for row in selected if row["eje_radar"] == item["eje"])
                self.assertEqual(
                    item["prop"],
                    round(float(source["proporcion_seis_ejes"]), 4),
                    f"{name}/{item['eje']}",
                )

    def test_quotes_are_traceable_to_master_and_corpus(self) -> None:
        quotes = read_js_value(ROOT / "js" / "data" / "quotes.js", "QUOTES")
        self.assertEqual(len(quotes), 99)
        for quote in quotes:
            intervention_id = quote["id"]
            self.assertIn(intervention_id, self.master_by_id)
            master = self.master_by_id[intervention_id]
            self.assertEqual(quote["label"], master["etiqueta_analisis"], intervention_id)
            self.assertEqual(quote["participant"], master["actor"], intervention_id)
            self.assertEqual(quote["meeting_id"], master["meeting_id"], intervention_id)
            self.assertEqual(quote["source"], OFFICIAL_SOURCE + master["meeting_id"], intervention_id)
            self.assertIn(
                normalized_text(quote["text"]),
                normalized_text(self.corpus_by_id[intervention_id]["texto"]),
                intervention_id,
            )


if __name__ == "__main__":
    unittest.main()
