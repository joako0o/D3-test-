/* fase3.test.mjs — contrato del payload de validación y helpers puros.
 *
 * Los números duros (corr 0,484, inflación +0,139, prevalencia) se reproducen
 * desde los CSV en tests/test_fase3.py; aquí se comprueba lo que recibe el
 * navegador y la lógica pura del explorador (índice ×40, flag de incertidumbre).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  INDEX_FACTOR,
  SHIFT_THRESHOLD,
  toIndex,
  meetingUncertainty,
  meetingRankLabel,
  formatEs,
} from '../js/sections/validation.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relative) => fs.readFileSync(path.join(ROOT, relative), 'utf8');
const loadFase3 = () => {
  const source = read('js/data/fase3.js');
  const match = source.match(/window\.FASE3\s*=\s*(\{[\s\S]*\});?\s*$/);
  assert.ok(match, 'window.FASE3 debe ser un objeto JSON');
  return JSON.parse(match[1]);
};
const loadFase3Citas = () => {
  const source = read('js/data/fase3-citas.js');
  const match = source.match(/window\.FASE3_CITAS\s*=\s*(\{[\s\S]*\});?\s*$/);
  assert.ok(match, 'window.FASE3_CITAS debe ser un objeto JSON');
  return JSON.parse(match[1]);
};

test('toIndex escala el tono a -10/+10 con el factor del cotejo (×40)', () => {
  assert.equal(INDEX_FACTOR, 40);
  assert.equal(toIndex(0.2449), 9.8);
  assert.equal(toIndex(-0.2143), -8.6);
  assert.equal(toIndex(0), 0);
  assert.equal(toIndex(null), null);
  assert.equal(toIndex(undefined), null);
});

test('meetingUncertainty marca desacuerdo del ensamble o prob < 0,5', () => {
  assert.deepEqual(meetingUncertainty({ desacuerdo: 0.02, citas: [{ prob: 0.9 }] }), {
    incierto: false,
    desacuerdo: false,
    probBaja: false,
  });
  assert.equal(meetingUncertainty({ desacuerdo: 0.2, citas: [] }).incierto, true);
  assert.equal(meetingUncertainty({ desacuerdo: 0, citas: [{ prob: 0.4 }] }).incierto, true);
  assert.equal(meetingUncertainty({}).incierto, false);
  assert.equal(meetingUncertainty(null).incierto, false);
  /* Payload partido: las citas llegan por el segundo argumento (FASE3_CITAS),
     no dentro de la fila núcleo. */
  assert.equal(meetingUncertainty({ desacuerdo: 0 }, [{ prob: 0.4 }]).probBaja, true);
  assert.equal(meetingUncertainty({ desacuerdo: 0 }, []).incierto, false);
  assert.equal(meetingUncertainty({ desacuerdo: 0 }, undefined).incierto, false);
});

test('meetingRankLabel nombra el puesto hawkish/dovish sin inventar superlativos', () => {
  const reuniones = [
    { id: 'A', indice: 9 },
    { id: 'B', indice: 3 },
    { id: 'C', indice: -2 },
    { id: 'D', indice: -8 },
  ];
  assert.match(meetingRankLabel(reuniones[0], reuniones), /más hawkish de las 4/);
  assert.match(meetingRankLabel(reuniones[3], reuniones), /más dovish de las 4/);
  assert.match(meetingRankLabel(reuniones[1], reuniones), /intermedia \(puesto 2 de 4/);
  assert.equal(meetingRankLabel(null, reuniones), '');
  assert.equal(meetingRankLabel(reuniones[0], []), '');
});

test('formatEs usa coma decimal y signo menos tipográfico', () => {
  assert.equal(formatEs(0.484), '0,484');
  assert.equal(formatEs(-0.182), '−0,182');
  assert.equal(formatEs('x'), '—');
});

test('el payload trae las 132 reuniones con índice ×40 y TPM acordada', () => {
  const data = loadFase3();
  assert.equal(data.reuniones.length, 132);
  for (const reunion of data.reuniones) {
    assert.ok(Math.abs(reunion.indice - reunion.tono * 40) < 0.15, reunion.id);
    assert.ok(reunion.accion, reunion.id);
  }
  assert.ok(Math.abs(data.validacion.corr - 0.484) < 0.002);
  assert.equal(data.validacion.nPares, 131);
});

test('los giros 2009 y 2015 aparecen con el shift 3-vs-3 del cotejo', () => {
  assert.ok(SHIFT_THRESHOLD > 0);
  const data = loadFase3();
  const byId = new Map(data.reuniones.map((r) => [r.id, r]));
  assert.ok(Math.abs(byId.get('RPM-2009-02-12').shift3 - -0.182) < 0.01);
  assert.ok(Math.abs(byId.get('RPM-2015-03-19').shift3 - 0.121) < 0.01);
});

test('el heatmap ordena la inflación primera y casi única direccional', () => {
  const data = loadFase3();
  assert.equal(data.heatmap.length, 6);
  const [top, ...resto] = data.heatmap;
  assert.equal(top.eje, 'inflacion_expectativas_meta');
  assert.ok(Math.abs(top.tono - 0.139) < 0.002);
  assert.ok(Math.abs(top.h - 20.4) < 0.1 && Math.abs(top.d - 6.5) < 0.1);
  for (const row of resto) assert.ok(Math.abs(row.tono) < 0.02, row.eje);
});

test('prevalencia, citas ancla y explorador cumplen el contrato mínimo', () => {
  const data = loadFase3();
  assert.ok(Math.abs(data.prevalencia.hNatural - 0.416) < 0.01);
  assert.ok(Math.abs(data.prevalencia.dNatural - 0.347) < 0.01);
  assert.equal(data.citasAncla.length, 3);
  for (const cita of data.citasAncla) {
    assert.ok(cita.texto.length > 35 && cita.actor && cita.fuente.includes('bcentral'));
    assert.ok(cita.prob > 0.7, cita.actor);
  }
  /* Contrato del payload partido: el núcleo no lleva citas por reunión; el
     segundo payload cubre las 132 reuniones con al menos una cita. */
  for (const reunion of data.reuniones) {
    assert.ok(!('citas' in reunion), `${reunion.id}: el núcleo no debe llevar citas`);
  }
  const citas = loadFase3Citas();
  assert.equal(Object.keys(citas).length, 132);
  const sinCitas = data.reuniones.filter((r) => (citas[r.id] || []).length === 0);
  assert.equal(sinCitas.length, 0, 'toda reunión debe traer al menos una cita');
  for (const reunion of data.reuniones) {
    for (const cita of citas[reunion.id]) {
      assert.ok(
        /subir|bajar|mantener|inflac|tasa|reducir|aumentar|holgura|contraer|expandir|estimulo/i.test(
          cita.texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        ),
        `${reunion.id}: cita sin keyword de política`
      );
    }
  }
});
