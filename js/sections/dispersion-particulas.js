/* dispersion-particulas.js — Bloque 04 de Validación estilo Hamilton (ADR 0030).
 *
 * Un mismo universo de partículas que muta entre cinco formaciones, como
 * los capítulos de Hamilton: la nube sin orden → por fecha y score → por
 * consejero (columnas) → por etiqueta (tres estratos, neutrales en fantasma)
 * → la banda agregada de siempre sobre la nube. El recorrido se reproduce
 * solo una vez al entrar en pantalla (como la formación del Acto V) y los
 * botones permiten revisitar cada formación en libertad. Pasar el cursor
 * identifica la intervención y un botón salta a su reunión en el explorador,
 * donde viven las citas literales (el payload no trae textos).
 *
 * Muestra determinista: 1 de cada 3 intervenciones en orden de palabra
 * (×1/×2/×4 extra en pantallas angostas, como la formación), para que las
 * formaciones se lean como formas y no como mancha. Es un script clásico
 * diferido que registra window.FASE3_DISP_PARTICULAS; solo viaja al
 * acercarse a Resultados, junto con js/data/dispersion.min.js.
 */
(function () {
  'use strict';

  const RGB = ['203,210,224', '255,215,106', '138,180,248']; // neutral, hawkish, dovish
  /* opacidades por formación: lo no invocado va en fantasma (Hamilton). */
  const ALFA = [
    { n: 0.5, h: 0.9, d: 0.9 },
    { n: 0.55, h: 0.92, d: 0.92 },
    { n: 0.55, h: 0.92, d: 0.92 },
    { n: 0.15, h: 0.95, d: 0.95 },
    { n: 0.32, h: 0.95, d: 0.95 },
  ];
  const T0 = Date.UTC(2005, 0, 1);
  const T1 = Date.UTC(2015, 11, 31);
  const PASO_MUESTRA = 3;
  const FRACC_BANDA = [0.5, 0.2, 0.8]; // por etiqueta: neutral al medio, hawkish arriba, dovish abajo

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function fechaMs(iso) {
    const p = String(iso).split('-');
    return Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function nombreCorto(nombre) {
    if (/banco/i.test(String(nombre || ''))) return 'Banco Central';
    const resto = String(nombre || '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(1);
    return resto.length ? resto.slice(0, 2).join(' ') : nombre || '';
  }

  /* Columnas: miembros por score medio descendente; institucionales al final. */
  function columnasDeActores(e) {
    const sum = new Map();
    const cnt = new Map();
    const inst = new Set();
    e.visibles.forEach((fi) => {
      const f = e.datos.filas[fi];
      sum.set(f[1], (sum.get(f[1]) || 0) + f[4] / 1000);
      cnt.set(f[1], (cnt.get(f[1]) || 0) + 1);
      if (f[2] === 1) inst.add(f[1]);
    });
    const todos = [...cnt.keys()];
    const miembros = todos
      .filter((a) => !inst.has(a))
      .sort((a, b) => sum.get(b) / cnt.get(b) - sum.get(a) / cnt.get(a));
    e.actoresOrden = miembros.concat(todos.filter((a) => inst.has(a)));
    e.colDeActor = new Array(e.datos.actores.length).fill(0);
    e.actoresOrden.forEach((a, c) => {
      e.colDeActor[a] = c;
    });
    e.ncols = Math.max(1, e.actoresOrden.length);
  }

  /* Posiciones objetivo de las cinco formaciones para el ancho actual. */
  function layout(e) {
    const w = e.cont.clientWidth || 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    e.canvas.width = Math.round(w * dpr);
    e.canvas.height = Math.round(e.alto * dpr);
    e.canvas.style.height = e.alto + 'px';
    const ctx = e.canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    e.ctx = ctx;
    const mL = 52;
    const mR = 14;
    const mT = 14;
    const mB = 30;
    const pw = w - mL - mR;
    const ph = e.alto - mT - mB;
    e.geom = { w, pw, ph, mL, mT };
    const colW = pw / e.ncols;
    for (let k = 0; k < e.n; k++) {
      const f = e.datos.filas[e.visibles[k]];
      const score = clamp(f[4] / 1000, -1, 1);
      const fx = clamp((e.fechasMs[f[0]] - T0) / (T1 - T0), 0, 1);
      const yScore = mT + (1 - (score + 1) / 2) * ph;
      const xFecha = mL + fx * pw;
      const pone = (s, x, y) => {
        e.pos[s][k * 2] = x;
        e.pos[s][k * 2 + 1] = y;
      };
      pone(0, mL + e.randX[k] * pw, mT + e.randY[k] * ph);
      pone(1, xFecha, yScore);
      pone(2, mL + (e.colDeActor[f[1]] + 0.5) * colW + e.jitX[k] * Math.max(0, colW / 2 - 5), yScore);
      pone(3, xFecha, mT + FRACC_BANDA[f[3]] * ph + e.jitY[k] * ph * 0.045);
      pone(4, xFecha, yScore);
    }
  }

  function pintarBandas(e, fuerte) {
    const { ctx, geom } = e;
    const pts = [];
    for (const r of e.cfg.reuniones || []) {
      if (!r.consejeros || !r.consejo) continue;
      const x = geom.mL + clamp((fechaMs(r.fecha) - T0) / (T1 - T0), 0, 1) * geom.pw;
      const y = (v) => geom.mT + (1 - (clamp(v, -1, 1) + 1) / 2) * geom.ph;
      pts.push({ x, yMin: y(r.consejeros.min), yMax: y(r.consejeros.max), yCon: y(r.consejo.score) });
    }
    if (!pts.length) return;
    ctx.beginPath();
    pts.forEach((b, i) => (i ? ctx.lineTo(b.x, b.yMin) : ctx.moveTo(b.x, b.yMin)));
    for (let j = pts.length - 1; j >= 0; j--) ctx.lineTo(pts[j].x, pts[j].yMax);
    ctx.closePath();
    ctx.fillStyle = `rgba(138,180,248,${fuerte ? 0.18 : 0.1})`;
    ctx.fill();
    ctx.beginPath();
    pts.forEach((b, i) => (i ? ctx.lineTo(b.x, b.yCon) : ctx.moveTo(b.x, b.yCon)));
    ctx.strokeStyle = `rgba(255,215,106,${fuerte ? 0.85 : 0.5})`;
    ctx.lineWidth = fuerte ? 2 : 1.3;
    ctx.stroke();
  }

  function ejes(e) {
    const { ctx, geom } = e;
    const { pw, ph, mL, mT } = geom;
    const cfg = e.cfg;
    const st = e.estadoIdx;
    ctx.lineWidth = 1;
    if (st === 3) {
      [1, 0, 2].forEach((et, bi) => {
        const y = mT + FRACC_BANDA[et] * ph;
        ctx.beginPath();
        ctx.moveTo(mL, y);
        ctx.lineTo(mL + pw, y);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.stroke();
        ctx.fillStyle = 'rgba(232,236,245,0.9)';
        ctx.textAlign = 'right';
        ctx.font = '10px system-ui, sans-serif';
        ctx.fillText(cfg.textos.etiquetas[et], mL - 8, y + 4);
      });
      ctx.font = '11px system-ui, sans-serif';
    } else if (st !== 0) {
      [-1, -0.5, 0, 0.5, 1].forEach((v) => {
        const y = mT + (1 - (v + 1) / 2) * ph;
        ctx.beginPath();
        ctx.moveTo(mL, y);
        ctx.lineTo(mL + pw, y);
        ctx.setLineDash(v === 0 ? [4, 4] : []);
        ctx.strokeStyle = v === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.07)';
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(200,207,220,0.8)';
        ctx.textAlign = 'right';
        ctx.fillText(cfg.textos.ejeY(v), mL - 8, y + 4);
      });
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(200,207,220,0.8)';
    if (st === 2) {
      ctx.font = '10px system-ui, sans-serif';
      const colW = pw / e.ncols;
      const salto = pw < 520 ? 3 : 1;
      e.actoresOrden.forEach((a, c) => {
        if (c % salto) return;
        const filaY = e.alto - (c % 2 ? 22 : 10);
        ctx.fillText(nombreCorto((e.datos.actores[a] || [''])[0]), mL + (c + 0.5) * colW, filaY);
      });
      ctx.font = '11px system-ui, sans-serif';
    } else if (st !== 0) {
      for (let yr = 2005; yr <= 2015; yr += 2) {
        ctx.fillText(String(yr), mL + ((Date.UTC(yr, 6, 1) - T0) / (T1 - T0)) * pw, e.alto - 10);
      }
    }
  }

  function frame(e) {
    const { ctx, geom } = e;
    if (!ctx || !geom) return;
    ctx.clearRect(0, 0, geom.w, e.alto);
    ejes(e);
    if (e.estadoIdx === 1 || e.estadoIdx === 4) pintarBandas(e, e.estadoIdx === 4);
    const radio = clamp(geom.w / 700, 1.8, 2.6);
    const alfaArr = [e.alfa.n, e.alfa.h, e.alfa.d];
    for (let c = 0; c < 3; c++) {
      ctx.fillStyle = `rgba(${RGB[c]},${alfaArr[c]})`;
      ctx.beginPath();
      for (let k = 0; k < e.n; k++) {
        const f = e.datos.filas[e.visibles[k]];
        if (f[2] === 1 || f[3] !== c) continue;
        ctx.moveTo(e.cx[k] + radio, e.cy[k]);
        ctx.arc(e.cx[k], e.cy[k], radio, 0, 6.2832);
      }
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,215,106,0.95)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let k = 0; k < e.n; k++) {
      if (e.datos.filas[e.visibles[k]][2] !== 1) continue;
      ctx.moveTo(e.cx[k] + radio + 1.1, e.cy[k]);
      ctx.arc(e.cx[k], e.cy[k], radio + 1.1, 0, 6.2832);
    }
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,215,106,0.95)';
    ctx.beginPath();
    for (let k = 0; k < e.n; k++) {
      if (e.datos.filas[e.visibles[k]][2] !== 1) continue;
      ctx.moveTo(e.cx[k] + 0.9, e.cy[k]);
      ctx.arc(e.cx[k], e.cy[k], 0.9, 0, 6.2832);
    }
    ctx.fill();
    if (e.hover >= 0) {
      ctx.beginPath();
      ctx.arc(e.cx[e.hover], e.cy[e.hover], radio + 5, 0, 6.2832);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  }

  function snap(e, idx) {
    const p = e.pos[idx];
    for (let k = 0; k < e.n; k++) {
      e.cx[k] = p[k * 2];
      e.cy[k] = p[k * 2 + 1];
    }
    e.alfa = { ...ALFA[idx] };
    e.estadoIdx = idx;
  }

  function setEstadoUI(e, idx) {
    e.chips.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
      btn.style.opacity = i === idx ? '1' : '0.55';
    });
    e.captionEl.textContent = String(e.cfg.textos.captions[idx] || '')
      .replace('{n}', String(e.n))
      .replace('{total}', String(e.total))
      .replace('{cada}', String(e.cada));
  }

  function morphTo(e, idx, dur, done) {
    e.token += 1;
    const tk = e.token;
    e.timers.forEach(clearTimeout);
    e.timers = [];
    if (e.raf) cancelAnimationFrame(e.raf);
    setEstadoUI(e, idx);
    e.estadoIdx = idx;
    if (e.reducido) {
      snap(e, idx);
      e.animando = false;
      frame(e);
      if (done) done();
      return;
    }
    const desdeX = Float32Array.from(e.cx);
    const desdeY = Float32Array.from(e.cy);
    const alfa0 = { ...e.alfa };
    const alfa1 = ALFA[idx];
    const p = e.pos[idx];
    e.animando = true;
    const t0 = performance.now();
    const paso = (now) => {
      if (tk !== e.token) return;
      const t = clamp((now - t0) / dur, 0, 1);
      for (let k = 0; k < e.n; k++) {
        const pr = clamp((t - e.retraso[k]) / 0.55, 0, 1);
        const ez = 1 - Math.pow(1 - pr, 3);
        e.cx[k] = desdeX[k] + (p[k * 2] - desdeX[k]) * ez;
        e.cy[k] = desdeY[k] + (p[k * 2 + 1] - desdeY[k]) * ez;
      }
      e.alfa.n = alfa0.n + (alfa1.n - alfa0.n) * t;
      e.alfa.h = alfa0.h + (alfa1.h - alfa0.h) * t;
      e.alfa.d = alfa0.d + (alfa1.d - alfa0.d) * t;
      frame(e);
      if (t < 1) {
        e.raf = requestAnimationFrame(paso);
      } else {
        e.animando = false;
        snap(e, idx);
        frame(e);
        if (done) done();
      }
    };
    e.raf = requestAnimationFrame(paso);
  }

  function tras(e, ms, fn) {
    const tk = e.token;
    e.timers.push(
      setTimeout(() => {
        if (tk === e.token) fn();
      }, ms),
    );
  }

  function secuencia(e) {
    tras(e, 1000, () =>
      morphTo(e, 1, 1500, () =>
        tras(e, 1700, () =>
          morphTo(e, 2, 1500, () =>
            tras(e, 1900, () =>
              morphTo(e, 3, 1500, () => tras(e, 1900, () => morphTo(e, 4, 1500))),
            ),
          ),
        ),
      ),
    );
  }

  function cancelarTodo(e) {
    e.token += 1;
    e.timers.forEach(clearTimeout);
    e.timers = [];
    if (e.raf) cancelAnimationFrame(e.raf);
    e.animando = false;
    if (e.io) {
      e.io.disconnect();
      e.io = null;
    }
    if (e.observer) {
      e.observer.disconnect();
      e.observer = null;
    }
  }

  function mostrarTarjeta(e, k) {
    const cfg = e.cfg;
    const f = e.datos.filas[e.visibles[k]];
    const actor = e.datos.actores[f[1]] || ['', ''];
    const scoreTxt = (f[4] / 1000).toFixed(3).replace('.', cfg.decSep || ',').replace('-', '−');
    const tarjeta = e.tarjeta;
    tarjeta.replaceChildren();
    const quien = document.createElement('div');
    quien.className = 'dispersion-card-title';
    quien.style.fontWeight = '700';
    quien.textContent = actor[0];
    if (f[2] === 1) {
      const sello = document.createElement('span');
      sello.className = 'dispersion-card-badge';
      sello.textContent = cfg.textos.institucional;
      quien.append(' ', sello);
    }
    const meta = document.createElement('div');
    meta.className = 'dispersion-card-meta';
    meta.textContent = actor[1] + ' · ' + cfg.textos.fecha(e.datos.fechas[f[0]]);
    const linea = document.createElement('div');
    linea.textContent = cfg.textos.scoreLinea(cfg.textos.etiquetas[f[3]], scoreTxt);
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'dispersion-card-btn';
    boton.textContent = cfg.textos.verReunion;
    boton.addEventListener('click', () => {
      if (cfg.alElegir) cfg.alElegir(e.datos.ids[f[0]]);
    });
    tarjeta.append(quien, meta, linea, boton);
    tarjeta.hidden = false;
    const cw = tarjeta.offsetWidth;
    const ch = tarjeta.offsetHeight;
    let x = e.cx[k] + 14;
    let y = e.cy[k] - ch - 12;
    if (x + cw > e.geom.w - 8) x = e.cx[k] - cw - 14;
    if (y < 8) y = e.cy[k] + 16;
    tarjeta.style.left = Math.max(8, x) + 'px';
    tarjeta.style.top = Math.max(8, y) + 'px';
  }

  function elegir(e, ev) {
    if (e.animando) return;
    const rect = e.canvas.getBoundingClientRect();
    const mx = ev.clientX - rect.left;
    const my = ev.clientY - rect.top;
    let mejor = -1;
    let bd = 144;
    for (let k = 0; k < e.n; k++) {
      const dx = e.cx[k] - mx;
      const dy = e.cy[k] - my;
      const dd = dx * dx + dy * dy;
      if (dd < bd) {
        bd = dd;
        mejor = k;
      }
    }
    e.hover = mejor;
    if (mejor >= 0) mostrarTarjeta(e, mejor);
    else e.tarjeta.hidden = true;
    e.canvas.style.cursor = mejor >= 0 ? 'pointer' : '';
    frame(e);
  }

  function crearDOM(e) {
    const bar = document.createElement('div');
    bar.className = 'dispersion-bar';
    e.chips = e.cfg.textos.chips.map((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dispersion-card-btn dispersion-chip';
      btn.textContent = label;
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', () => {
        e.interactuado = true;
        if (e.io) {
          e.io.disconnect();
          e.io = null;
        }
        morphTo(e, idx, 1400);
      });
      bar.append(btn);
      return btn;
    });
    const replay = document.createElement('button');
    replay.type = 'button';
    replay.className = 'dispersion-card-btn dispersion-chip';
    replay.textContent = e.cfg.textos.replay;
    replay.style.opacity = '0.8';
    replay.addEventListener('click', () => {
      e.interactuado = true;
      cancelarTodo(e);
      if (e.reducido) {
        snap(e, 4);
        setEstadoUI(e, 4);
      } else {
        snap(e, 0);
        setEstadoUI(e, 0);
        secuencia(e);
      }
      frame(e);
    });
    bar.append(replay);
    const caption = document.createElement('p');
    caption.className = 'dispersion-caption';
    e.captionEl = caption;
    const stage = document.createElement('div');
    stage.className = 'dispersion-stage';
    stage.append(e.canvas, e.tarjeta);
    e.cont.append(bar, caption, stage);
  }

  /**
   * Dibuja (o redibuja) la nube dentro del contenedor.
   * @param {any} cfg ver validation.js (dibujarDispersionParticulas).
   * @returns {{cada:number,n:number,total:number}|0} muestra aplicada o 0 si no pudo dibujar.
   */
  function dibujar(cfg) {
    const cont = cfg.contenedor;
    const datos = cfg.datos;
    if (!cont || !datos || !datos.filas || !datos.filas.length) return 0;
    const previo = cont._dispParticulas;
    const idxPrevio = previo ? previo.estadoIdx : null;
    if (previo && previo.cancelar) previo.cancelar();
    cont.replaceChildren();

    const canvas = document.createElement('canvas');
    canvas.className = 'dispersion-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const tarjeta = document.createElement('div');
    tarjeta.className = 'dispersion-card';
    tarjeta.hidden = true;

    const ancho = cont.clientWidth || 320;
    const strideResp = ancho >= 760 ? 1 : ancho >= 520 ? 2 : 4;
    const paso = PASO_MUESTRA * strideResp;
    const visibles = [];
    for (let i = 0; i < datos.filas.length; i += paso) visibles.push(i);
    const n = visibles.length;
    const rng = mulberry32(20270102);
    const randX = new Float32Array(n);
    const randY = new Float32Array(n);
    const jitX = new Float32Array(n);
    const jitY = new Float32Array(n);
    const retraso = new Float32Array(n);
    const fechasMs = datos.fechas.map(fechaMs);
    const maxReunion = Math.max(1, datos.fechas.length - 1);
    for (let k = 0; k < n; k++) {
      randX[k] = rng();
      randY[k] = rng();
      jitX[k] = rng() * 2 - 1;
      jitY[k] = rng() * 2 - 1;
      retraso[k] = (datos.filas[visibles[k]][0] / maxReunion) * 0.45;
    }

    const e = {
      cfg,
      datos,
      cont,
      canvas,
      tarjeta,
      visibles,
      n,
      total: datos.filas.length,
      cada: paso,
      fechasMs,
      randX,
      randY,
      jitX,
      jitY,
      retraso,
      cx: new Float32Array(n),
      cy: new Float32Array(n),
      pos: [0, 1, 2, 3, 4].map(() => new Float32Array(n * 2)),
      alfa: { ...ALFA[4] },
      estadoIdx: 4,
      animando: false,
      token: 0,
      timers: [],
      raf: null,
      io: null,
      observer: null,
      interactuado: false,
      hover: -1,
      fijado: false,
      reducido: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      alto: window.innerHeight < 620 ? 232 : 300,
      geom: null,
      ctx: null,
      chips: [],
      captionEl: null,
      actoresOrden: [],
      colDeActor: [],
      ncols: 1,
    };
    columnasDeActores(e);
    crearDOM(e);
    layout(e);

    canvas.addEventListener('pointermove', (ev) => {
      if (!e.fijado) elegir(e, ev);
    });
    canvas.addEventListener('pointerdown', (ev) => {
      e.fijado = true;
      elegir(e, ev);
    });
    canvas.addEventListener('pointerleave', () => {
      if (e.fijado) return;
      e.hover = -1;
      tarjeta.hidden = true;
      frame(e);
    });
    tarjeta.addEventListener('pointerenter', () => {
      e.fijado = true;
    });
    tarjeta.addEventListener('pointerleave', () => {
      e.fijado = false;
      e.hover = -1;
      tarjeta.hidden = true;
      frame(e);
    });

    if (typeof ResizeObserver !== 'undefined') {
      e.observer = new ResizeObserver(() => {
        if (e.animando) return;
        layout(e);
        snap(e, e.estadoIdx);
        frame(e);
      });
      e.observer.observe(cont);
    }

    const animar = cfg.animar && !e.reducido;
    if (animar) {
      snap(e, 0);
      setEstadoUI(e, 0);
      frame(e);
      if (typeof IntersectionObserver !== 'undefined') {
        e.io = new IntersectionObserver(
          (ents) => {
            if (ents.some((x) => x.isIntersecting)) {
              if (e.io) e.io.disconnect();
              e.io = null;
              if (!e.interactuado) secuencia(e);
            }
          },
          { threshold: 0.35 },
        );
        e.io.observe(canvas);
      } else {
        secuencia(e);
      }
    } else {
      const idx = idxPrevio == null ? 4 : idxPrevio;
      snap(e, idx);
      setEstadoUI(e, idx);
      frame(e);
    }

    cont._dispParticulas = {
      get estadoIdx() {
        return e.estadoIdx;
      },
      cancelar: () => cancelarTodo(e),
      observer: e.observer,
    };
    return { cada: paso, n, total: datos.filas.length };
  }

  (/** @type {any} */ (window)).FASE3_DISP_PARTICULAS = { dibujar: dibujar };
})();
