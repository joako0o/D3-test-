/**
 * figures.js — Sistema de "figuras" (dioramas) para la Sala de Deliberaciones.
 *
 * Cada dato importante del proyecto puede tener su propio objeto 3D modelado
 * en Blender. Si el .glb aún no existe, se dibuja un placeholder (icosaedro +
 * halo) y se marca como "por modelar" en el gabinete inferior. Así la escena
 * queda andando y las figuras se agregan de a poco sin romper nada.
 *
 * TUS TAREAS (en `figures/README.md`): modelar en Blender y subir cada .glb
 * con Draco, <300 KB, material oro/obsidiana/azul.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
/* Misma URL (query incluida) que en main.js: con specifiers distintos el
   navegador instancia DOS módulos config.js con valores distintos. La z de
   la pieza central sale de aquí para no tenerla escrita en dos sitios. */
import { ROOM_FIGURE_Z } from '../core/config.js';
import { tr, onLanguageChange } from '../core/i18n.js';

const FIGURE_DEFS = [
  {
    /* SOPORTE (pedestal escalonado) — la peana sobre la que se apoya la
       estatua. Es la pieza que ancla la composición de La Sala: sin base, la
       figura "flotaba" sobre el navy y el bloque de texto quedaba encima.
       Origen: `Soporte.glb` (Meshy, 1.04 MB) → `figures/soporte.glb`
       (28 KB, Draco, 6.9 k triángulos, normales con crease 38°).
       v2 (2026-12): mismo pedestal rematerializado en DOS primitivas
       (`PiedraOscura` + `Oro`, 16 KB, 5.8 k tris) — el acabado va por
       material (`finish.byMaterial`) para no aplanar el oro a piedra. */
    id: 'soporte',
    label: 'Pedestal',
    subtitle: 'Base de la pieza central',
    glb: 'figures/soporte_v2.glb',
    available: true,
    x: 0, y: 0, z: ROOM_FIGURE_Z,
    /* `scale` normaliza por la dimensión mayor: aquí es el DIÁMETRO.
       0.70 de diámetro → 0.159 de alto (el GLB es un disco escalonado).
       `stretchY` estira SOLO el alto después de normalizar: el disco original
       es demasiado plano y a tamaño de pantalla se leía como una chapa oscura
       detrás del texto en vez de como un pedestal. 1.6 → 0.254 de alto, y el
       diámetro se recortó a 0.70 para que no compita con la estatua
       (una peana ancha y baja parecía una torta; alta y esbelta, un pedestal). */
    scale: 0.70,
    stretchY: 1.6,
    color: 0x9aa6bd,
    /* Piedra oscura azulada para el cuerpo (contrasta con la caliza de la
       estatua sin competir con el oro del hero) y oro de familia para el
       filo — v2 trae ambos materiales en el mismo mesh. */
    finish: { byMaterial: {
      PiedraOscura: { metalness: 0.05, roughness: 0.7, color: 0x424c63 },
      Oro: { metalness: 0.9, roughness: 0.24, color: 0xffd76a },
    } },
  },
  {
    id: 'balanza',
    label: 'Balanza',
    subtitle: 'Equilibrio hawkish / dovish',
    glb: 'figures/balanza_v2.glb',
    available: true,
    /* Centro y al FONDO de la La Sala (pieza central, tipo museo).
       La z sale de `ROOM_FIGURE_Z` (config.js), que viaja con la cámara
       (ROOM_Z): si la sala se mueve, la estatua se mueve sola y mantiene
       los 4,3 de distancia al encuadre. Queda detrás de la nube de
       partículas (que se despeja al cruzar) y la luz de acento la ilumina
       desde el frente.
       `standsOn: 'soporte'` → el sistema la apoya sobre la cara superior del
       pedestal en cuanto ambos GLB terminan de cargar (ver `restack`), así el
       alto del pedestal no queda escrito a mano en dos sitios. */
    x: 0, y: 0, z: ROOM_FIGURE_Z,
    standsOn: 'soporte',
    /* La balanza sale hacia un lado y la espada hacia el otro: centrada por
       bounding box, la peana quedaba corrida sobre el pedestal. Se centra por
       la huella. */
    centerOn: 'base',
    /* La figura completa debe respirar entre el borde superior y el copy
       de La Sala: 1.00 conserva presencia de retablo sin cortar la cabeza
       en portátiles bajos. */
    scale: 1.00,
    color: 0xffd76a,
    /* Acabado PIEDRA mate (limestone) para la figura + ORO de familia para
       los platillos: v2 trae ambos materiales (`Piedra` + `Oro`) en el mismo
       mesh. La piedra no compite con la moneda dorada del hero; el oro de
       la balanza dialoga con ella. `applyModel` respeta estos valores por
       material (ver abajo en model.traverse). */
    finish: { byMaterial: {
      Piedra: { metalness: 0.0, roughness: 0.82, color: 0xc7b9a4 },
      Oro: { metalness: 0.9, roughness: 0.24, color: 0xffd76a },
    } },
  },
  {
    id: 'inflacion',
    label: 'Vela de precios',
    subtitle: 'Presión inflacionaria',
    glb: 'figures/inflacion.glb',
    available: false,
    x: -4.8, y: 0, z: -3.2,
    scale: 1.0,
    color: 0xff8a5c,
  },
  {
    id: 'brote',
    label: 'Brote',
    subtitle: 'Crecimiento y holgura',
    glb: 'figures/brote.glb',
    available: false,
    x: 4.8, y: 0, z: -3.2,
    scale: 1.0,
    color: 0x8ab4f8,
  },
  {
    id: 'acta',
    label: 'Acta',
    subtitle: 'Fuente trazable',
    glb: 'figures/acta.glb',
    available: false,
    x: 0, y: 0, z: -6.4,
    scale: 0.9,
    color: 0xcfd6e4,
  },
  {
    id: 'corpus',
    label: 'Corpus',
    subtitle: '132 reuniones de referencia',
    glb: 'figures/corpus.glb',
    available: false,
    x: -4.6, y: 0, z: -5.6,
    scale: 0.8,
    color: 0xcfd6e4,
  },
  {
    id: 'campana',
    label: 'Campana',
    subtitle: 'Inicio y cierre de sesión',
    glb: 'figures/campana.glb',
    available: false,
    x: 4.6, y: 0, z: -5.6,
    scale: 0.8,
    color: 0xffd76a,
  },
];

/**
 * Crea todos los grupos de figuras y devuelve un objeto para actualizarlas.
 * Se invoca con `scene` ya construida.
 */
export function initFigureSystem(scene, { onReady = null, debug = false, dracoLoader = null } = {}) {
  const figures = new Map();
  const group = new THREE.Group();
  group.name = 'dioramas';
  scene.add(group);

  /* Se comparte el decodificador Draco de main.js (un worker y una descarga
     del wasm para todos los GLB). Solo se crea uno propio si nadie lo pasa
     (p. ej. una prueba aislada del módulo). */
  const draco = dracoLoader || (() => { const d = new DRACOLoader(); d.setDecoderPath('js/vendor/draco/'); return d; })();
  const loader = new GLTFLoader();
  loader.setDRACOLoader(draco);

  const placeholderMat = new THREE.MeshStandardMaterial({
    color: 0x8a93a6,
    metalness: 0.55,
    roughness: 0.35,
    transparent: true,
    opacity: 0.6,
  });
  const placeholderWire = new THREE.MeshBasicMaterial({
    color: 0xffd76a,
    wireframe: true,
    transparent: true,
    opacity: 0.22,
  });
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xffd76a,
    transparent: true,
    opacity: 0.08,
    side: THREE.DoubleSide,
  });

  /**
   * Centro de la HUELLA (no de la silueta).
   *
   * `applyModel` centraba por bounding box, y eso funciona con objetos
   * simétricos. La Justicia no lo es: extiende la balanza hacia un lado y la
   * espada hacia el otro, así que el centro de la caja NO coincide con el de
   * la peana del modelo — sobre el pedestal la figura quedaba corrida ~16% del
   * radio (reportado a ojo, confirmado midiendo: +0.055 en x, −0.053 en z).
   *
   * Se mide la nube de vértices del `slab` inferior del modelo (su base) y se
   * devuelve el punto medio de los percentiles 5–95 en x/z: es robusto a la
   * punta de la espada, que también toca el suelo pero es un puñado de
   * vértices, y a cualquier vértice suelto.
   */
  function footprintCenter(model, slab = 0.06) {
    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model);
    const cut = box.min.y + (box.max.y - box.min.y) * slab;
    const xs = [];
    const zs = [];
    const v = new THREE.Vector3();
    model.traverse((obj) => {
      const pos = obj.isMesh ? obj.geometry?.attributes?.position : null;
      if (!pos) return;
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld);
        if (v.y <= cut) { xs.push(v.x); zs.push(v.z); }
      }
    });
    if (xs.length < 8) return null;
    const midRange = (values) => {
      values.sort((a, b) => a - b);
      const lo = values[Math.floor(values.length * 0.05)];
      const hi = values[Math.min(values.length - 1, Math.floor(values.length * 0.95))];
      return (lo + hi) / 2;
    };
    return { x: midRange(xs), z: midRange(zs) };
  }

  function makePlaceholder(def) {
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.20, 0), placeholderMat);
    mesh.material = placeholderMat.clone();
    mesh.userData = { ...def, pending: true };
    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(0.27, 1), placeholderWire);
    const halo = new THREE.Mesh(new THREE.RingGeometry(0.31, 0.38, 32), haloMat.clone());
    halo.rotation.x = -Math.PI / 2;
    mesh.add(wire);
    mesh.add(halo);
    return mesh;
  }

  function findCabinet() {
    return document.getElementById('figureCabinet');
  }

  FIGURE_DEFS.forEach((def) => {
    if (!debug && !def.available) return;

    const root = new THREE.Group();
    root.name = `figure--${def.id}`;
    root.position.set(def.x, def.y, def.z);
    root.visible = true;
    group.add(root);

    const record = {
      def,
      root,
      model: null,
      status: 'searching',
    };
    figures.set(def.id, record);

    const applyModel = (gltf) => {
      const model = gltf.scene;
      model.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const maxSize = Math.max(size.x, size.y, size.z) || 1;
      const s = def.scale / maxSize;
      model.scale.setScalar(s);
      /* `stretchY` (opcional) estira el alto sin tocar la planta: sirve para
         que una peana muy plana gane presencia sin volver a exportar el GLB. */
      if (def.stretchY) model.scale.y *= def.stretchY;
      box.setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      /* `centerOn: 'base'` centra por la HUELLA en vez de por la caja: es lo
         que hay que usar cuando el objeto tiene brazos/atributos que sobresalen
         de un lado (ver `footprintCenter`). */
      let offsetX = center.x;
      let offsetZ = center.z;
      if (def.centerOn === 'base') {
        const footprint = footprintCenter(model, def.footprintSlab ?? 0.06);
        if (footprint) {
          offsetX = footprint.x;
          offsetZ = footprint.z;
        }
      }
      model.position.x -= offsetX;
      model.position.z -= offsetZ;
      model.position.y -= box.min.y;
      /* Alto REAL ya escalado: lo usa `restack()` para apoyar una figura
         sobre otra (la estatua sobre el pedestal) sin números mágicos. */
      box.setFromObject(model);
      record.height = box.max.y - box.min.y;
      model.traverse((obj) => {
        if (!obj.isMesh || !obj.material) return;
        const mats = (Array.isArray(obj.material) ? obj.material : [obj.material]).filter(Boolean);
        mats.forEach((m) => {
          /* El acabado puede ser UNO para toda la figura (`finish: {...}`)
             o POR MATERIAL (`finish.byMaterial: { NombreGLB: {...} }`): las
             v2 traen piedra y oro como primitivas del mismo mesh y un
             acabado único aplanaría el oro a piedra. El lookup usa el nombre
             de material del GLB; sin match cae al metal por defecto de la
             familia, conservando el color propio del material. */
          const defFinish = def.finish;
          const finish = defFinish?.byMaterial ? defFinish.byMaterial[m.name] : defFinish;
          const metalness = finish?.metalness ?? 0.82;
          const roughness = finish?.roughness ?? 0.24;
          if ('metalness' in m) m.metalness = metalness;
          if ('roughness' in m) m.roughness = roughness;
          m.color = m.color || new THREE.Color();
          if (finish?.color != null) {
            m.color.set(finish.color);
          } else if (obj.name.toLowerCase().includes('gold') || obj.name.toLowerCase().includes('oro')
            || (m.name || '').toLowerCase().includes('gold') || (m.name || '').toLowerCase().includes('oro')) {
            m.color.set(0xffd76a);
          } else if (obj.name.toLowerCase().includes('blue') || obj.name.toLowerCase().includes('azul')) {
            m.color.set(0x8ab4f8);
          }
          m.needsUpdate = true;
        });
      });
      root.clear();
      root.add(model);
      record.model = model;
      record.status = 'loaded';
      restack();
      markCabinet(def, 'ready');
      onReady?.(record);
    };

    const showPlaceholder = () => {
      record.status = 'pending';
      const ph = makePlaceholder(def);
      root.add(ph);
      record.placeholder = ph;
      markCabinet(def, 'pending');
      onReady?.(record);
    };

    /* No hacer HEAD a GLBs ausentes: cada 404 ensucia consola y red.
       Solo se carga si `available: true`. Los placeholders y el gabinete
       quedan reservados al modo ?debug. */
    if (def.available) {
      if (debug) markCabinet(def, 'searching');
      loader.loadAsync(def.glb).then(applyModel).catch(() => {
        if (debug) showPlaceholder();
      });
    } else if (debug) {
      showPlaceholder();
    }
  });

  /* Apila figuras: `standsOn: 'otraFigura'` apoya el modelo sobre la cara
     superior de esa figura. Se llama cada vez que un GLB termina de cargar,
     así el orden de descarga no importa (si el pedestal llega después, la
     estatua se recoloca sola). */
  function restack() {
    figures.forEach((record) => {
      const base = record.def.standsOn ? figures.get(record.def.standsOn) : null;
      if (!base) return;
      const baseHeight = base.height ?? 0;
      record.root.position.y = (record.def.y ?? 0) + (base.def.y ?? 0) + baseHeight;
    });
  }

  function markCabinet(def, status) {
    const cabinet = findCabinet();
    if (!cabinet) return;
    /** @type {HTMLElement|null} */
    let row = cabinet.querySelector(`[data-figure="${def.id}"]`);
    if (!row) {
      row = document.createElement('div');
      row.className = 'figure-row';
      row.dataset.figure = def.id;
      row.innerHTML =
        `<span class="figure-row-dot"></span>` +
        `<span class="figure-row-name">${tr(def.label)}</span>` +
        `<span class="figure-row-status">…</span>`;
      cabinet.appendChild(row);
    }
    const statusEl = row.querySelector('.figure-row-status');
    if (statusEl) {
      if (status === 'ready') {
        row.classList.add('is-ready');
        statusEl.textContent = tr('listo');
      } else if (status === 'pending') {
        row.classList.add('is-pending');
        statusEl.textContent = tr('por modelar');
      } else {
        row.classList.add('is-searching');
        statusEl.textContent = tr('buscando…');
      }
    }
  }

  /* Intercambio de idioma en caliente: el gabinete repinta nombre y estado
     con el idioma vigente (la escena 3D no se toca). */
  onLanguageChange(() => {
    const cabinet = findCabinet();
    if (!cabinet) return;
    FIGURE_DEFS.forEach((def) => {
      const row = cabinet.querySelector(`[data-figure="${def.id}"]`);
      if (!row) return;
      const nameEl = row.querySelector('.figure-row-name');
      if (nameEl) nameEl.textContent = tr(def.label);
      const statusEl = row.querySelector('.figure-row-status');
      if (!statusEl) return;
      if (row.classList.contains('is-ready')) statusEl.textContent = tr('listo');
      else if (row.classList.contains('is-pending')) statusEl.textContent = tr('por modelar');
      else statusEl.textContent = tr('buscando…');
    });
  });

  return { group, figures, defs: FIGURE_DEFS, restack };
}
