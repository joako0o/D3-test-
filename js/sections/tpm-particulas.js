/* tpm-particulas.js — Bloque 01 (tono contra TPM) estilo Hamilton (ADR 0031).
 *
 * Las partículas del fondo empiezan a formar el gráfico: un mismo universo
 * de sets (intervenciones de un actor en una reunión, 781 nodos persistentes
 * derivados del payload de dispersión) que la física de d3 asienta —con la
 * velocidad conservada entre formaciones— y que tras asentarse mutan de
 * círculo a píldora, con la longitud proporcional al volumen del set, como
 * en Hamilton. Formaciones: el fondo (nube con carga, más brillos
 * temporales que se apagan al formarse) → en el tiempo (fecha × índice) →
 * por decisión (subir/mantener/bajar) → tono × magnitud firmada, con los
 * triángulos, anillos y anotaciones del gráfico actual dibujados en la fase
 * de píldora. El recorrido se reproduce una vez al entrar en pantalla y los
 * botones permiten revisitarlo; el cursor identifica cada set (canvas
 * oculto de colores únicos, Hamilton) recién cuando el movimiento termina.
 * Script clásico diferido: registra window.FASE3_TPM_PARTICULAS y usa el
 * d3 ya cargado por validation.js; sin d3 no dibuja (vuelve el SVG).
 */
(function () {
  'use strict';

  const RGB = ['203,210,224', '255,215,106', '138,180,248']; // neutral, hawkish, dovish
  const ACCION_FILL = { subir: '#ffd76a', mantener: '#cfd6e4', bajar: '#8ab4f8' };
  const COL_ACCION = { bajar: 0.16, mantener: 0.5, subir: 0.84 };
  const T0 = Date.UTC(2005, 0, 1);
  const T1 = Date.UTC(2015, 11, 31);
  const ANOTACIONES = [
    { id: 'RPM-2009-02-12', dx: 10, dy: -34, i: 0 },
    { id: 'RPM-2015-03-19', dx: -12, dy: -36, i: 1 },
  ];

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

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  /* Sets actor×reunión desde las filas del payload (universo persistente). */
  function construirSets(e) {
    const porId = new Map(e.cfg.reuniones.map((r) => [r.id, r]));
    const grupos = new Map();
    for (const f of e.datos.filas) {
      const clave = f[0] * 32 + f[1];
      let s = grupos.get(clave);
      if (!s) {
        s = {
          mi: f[0],
          ai: f[1],
          inst: f[2] === 1,
          reu: porId.get(e.datos.ids[f[0]]),
          n: 0,
          suma: 0,
          cuenta: [0, 0, 0],
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          fx: 0,
          fy: 0,
          sel: true,
        };
        grupos.set(clave, s);
      }
      s.n += 1;
      s.suma += f[4] / 1000;
      s.cuenta[f[3]] += 1;
    }
    e.nodes = [...grupos.values()];
    for (const s of e.nodes) {
      s.dom = s.cuenta[1] > s.cuenta[0] && s.cuenta[1] >= s.cuenta[2] ? 1 : s.cuenta[2] > s.cuenta[0] ? 2 : 0;
      s.media = s.suma / s.n;
      s.rFull = Math.min(7, 1.7 + Math.sqrt(s.n) * 1.15);
      s.rPill = Math.max(1.9, s.rFull * 0.52);
      s.len = 6 + s.n * 2.3;
      s.fill = RGB[s.dom];
    }
  }

  function layout(e) {
    const w = e.cont.clientWidth || 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    e.dpr = dpr;
    e.canvas.width = Math.round(w * dpr);
    e.canvas.height = Math.round(e.alto * dpr);
    e.canvas.style.height = e.alto + 'px';
    e.hidden.width = e.canvas.width;
    e.hidden.height = e.canvas.height;
    const ctx = e.canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    e.ctx = ctx;
    const mL = 54;
    const mR = 14;
    const mT = 14;
    const mB = 30;
    e.geom = { w, pw: w - mL - mR, ph: e.alto - mT - mB, mL, mT };
  }

  function indY(e, v) {
    return e.geom.mT + (1 - (clamp(v, -10, 10) + 10) / 20) * e.geom.ph;
  }

  function magX(e, v) {
    return e.geom.mL + clamp((v + 260) / 320, 0, 1) * e.geom.pw;
  }

  function foco(e, idx, s) {
    const { mL, mT, pw, ph } = e.geom;
    if (idx === 0) return [mL + s.randX * pw, mT + s.randY * ph];
    const y = indY(e, s.reu ? s.reu.indice : 0);
    if (idx === 1) {
      const fx = clamp((e.fechasMs[s.mi] - T0) / (T1 - T0), 0, 1);
      return [mL + fx * pw + s.jitX * 7, y + s.jitY * 5];
    }
    if (idx === 2) {
      const c = COL_ACCION[s.reu ? s.reu.accion : 'mantener'] || 0.5;
      return [mL + c * pw + s.jitX * pw * 0.09, y + s.jitY * 5];
    }
    const mag = s.reu && s.reu.magPb != null ? s.reu.magPb : 0;
    return [magX(e, mag) + s.jitX * 22, y + s.jitY * 8];
  }

  function ejes(e) {
    const { ctx, geom } = e;
    const cfg = e.cfg;
    const st = e.estadoIdx;
    ctx.lineWidth = 1;
    ctx.font = '11px system-ui, sans-serif';
    if (st === 0) return;
    [-10, -5, 0, 5, 10].forEach((v) => {
      const y = indY(e, v);
      ctx.beginPath();
      ctx.moveTo(geom.mL, y);
      ctx.lineTo(geom.mL + geom.pw, y);
      ctx.setLineDash(v === 0 ? [4, 4] : []);
      ctx.strokeStyle = v === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.06)';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(200,207,220,0.8)';
      ctx.textAlign = 'right';
      ctx.fillText(cfg.textos.ejeY(v), geom.mL - 8, y + 4);
    });
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(200,207,220,0.8)';
    if (st === 1) {
      for (let yr = 2005; yr <= 2015; yr += 2) {
        ctx.fillText(String(yr), geom.mL + ((Date.UTC(yr, 6, 1) - T0) / (T1 - T0)) * geom.pw, e.alto - 10);
      }
    } else if (st === 2) {
      ['bajar', 'mantener', 'subir'].forEach((a) => {
        ctx.fillText(cfg.textos.acciones[a] || a, geom.mL + COL_ACCION[a] * geom.pw, e.alto - 10);
      });
    } else {
      ctx.beginPath();
      ctx.moveTo(magX(e, 0), geom.mT);
      ctx.lineTo(magX(e, 0), geom.mT + geom.ph);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.stroke();
      ctx.setLineDash([]);
      [-250, -200, -150, -100, -50, 0, 50].forEach((v) => {
        ctx.fillText(cfg.textos.ejeX(v), magX(e, v), e.alto - 10);
      });
    }
  }

  /* Dibujos del gráfico actual que aparecen con la píldora (fase de glifo). */
  function overlay(e, t) {
    const { ctx, geom } = e;
    const cfg = e.cfg;
    if (e.estadoIdx === 1) {
      ctx.beginPath();
      e.cfg.reuniones.forEach((r, i) => {
        const x = geom.mL + clamp((fechaMs(r.fecha) - T0) / (T1 - T0), 0, 1) * geom.pw;
        const y = indY(e, r.indice);
        if (i) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      });
      ctx.strokeStyle = `rgba(255,215,106,${0.45 * t})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      return;
    }
    if (e.estadoIdx !== 3) return;
    for (const r of e.cfg.reuniones) {
      if (!r.accion) continue;
      const cx = magX(e, r.magPb || 0);
      const cy = indY(e, r.indice);
      const rad = 3 + Math.min(5, Math.abs(r.magPb || 0) / 60);
      ctx.fillStyle = ACCION_FILL[r.accion];
      ctx.globalAlpha = t;
      ctx.beginPath();
      if (r.accion === 'subir') {
        ctx.moveTo(cx, cy - rad);
        ctx.lineTo(cx + rad, cy + rad);
        ctx.lineTo(cx - rad, cy + rad);
      } else if (r.accion === 'bajar') {
        ctx.moveTo(cx, cy + rad);
        ctx.lineTo(cx + rad, cy - rad);
        ctx.lineTo(cx - rad, cy - rad);
      } else {
        ctx.rect(cx - 5, cy - 1.4, 10, 2.8);
      }
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      if (Math.abs(Number(r.shift3 || 0)) >= 0.08) {
        ctx.beginPath();
        ctx.arc(cx, cy, 6.5, 0, 6.2832);
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = `rgba(255,255,255,${0.45 * t})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    ctx.font = '600 12px system-ui, sans-serif';
    for (const an of ANOTACIONES) {
      const r = e.cfg.reuniones.find((x) => x.id === an.id);
      if (!r) continue;
      const cx = magX(e, r.magPb || 0);
      const cy = indY(e, r.indice);
      const ly = clamp(cy + an.dy, 14, e.alto - 34);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, ly + 4);
      ctx.strokeStyle = `rgba(232,236,245,${0.4 * t})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.strokeStyle = `rgba(10,14,26,${0.9 * t})`;
      ctx.lineWidth = 3.5;
      ctx.lineJoin = 'round';
      ctx.textAlign = an.dx > 0 ? 'left' : 'right';
      ctx.strokeText(cfg.textos.anotaciones[an.i], cx + an.dx, ly);
      ctx.fillStyle = `rgba(232,236,245,${t})`;
      ctx.fillText(cfg.textos.anotaciones[an.i], cx + an.dx, ly);
    }
  }

  function frameCircles(e) {
    const { ctx, geom } = e;
    if (!ctx || !geom) return;
    ctx.clearRect(0, 0, geom.w, e.alto);
    ejes(e);
    if (e.sparkle > 0.02) {
      ctx.fillStyle = `rgba(207,214,228,${0.75 * e.sparkle})`;
      for (const p of e.sparkles) {
        ctx.beginPath();
        ctx.arc(geom.mL + p.fx * geom.pw, geom.mT + p.fy * geom.ph, p.r, 0, 6.2832);
        ctx.fill();
      }
    }
    for (const s of e.nodes) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.rFull, 0, 6.2832);
      ctx.fillStyle = `rgba(${s.fill},0.92)`;
      ctx.fill();
      if (s.inst) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.rFull + 1.1, 0, 6.2832);
        ctx.strokeStyle = 'rgba(255,215,106,0.9)';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
    }
  }

  function largo(e, s) {
    if (e.estadoIdx !== 3) return s.len;
    return s.len * 0.62 * clamp(e.geom.pw / 940, 0.55, 1);
  }

  function framePills(e, t) {
    const { ctx, geom } = e;
    if (!ctx || !geom) return;
    ctx.clearRect(0, 0, geom.w, e.alto);
    ejes(e);
    if (e.estadoIdx === 1) overlay(e, t);
    for (const s of e.nodes) {
      const len = largo(e, s);
      const x1 = lerp(s.x, s.fx - len / 2, t);
      const x2 = lerp(s.x, s.fx + len / 2, t);
      const y1 = lerp(s.y - s.rFull, s.fy - s.rPill, t);
      const y2 = lerp(s.y + s.rFull, s.fy + s.rPill, t);
      const rad = lerp(s.rFull, s.rPill, t);
      const op = lerp(1, s.sel ? 0.95 : 0.15, t);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y1);
      ctx.arc(x2, y1 + rad, rad, -Math.PI / 2, Math.PI / 2, false);
      ctx.lineTo(x1, y2);
      ctx.arc(x1, y2 - rad, rad, Math.PI / 2, -Math.PI / 2, false);
      ctx.closePath();
      ctx.fillStyle = `rgba(${s.fill},${op})`;
      ctx.fill();
      if (s.inst) {
        ctx.beginPath();
        ctx.ellipse((x1 + x2) / 2, (y1 + y2) / 2, (x2 - x1) / 2 + 1.5, rad + 1.5, 0, 0, 6.2832);
        ctx.strokeStyle = `rgba(255,215,106,${op})`;
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
    }
    if (e.estadoIdx === 3) overlay(e, t);
    if (t >= 1 && e.hover >= 0 && e.nodes[e.hover]) {
      const s = e.nodes[e.hover];
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(s.fx, s.fy, largo(e, s) / 2 + 4, s.rPill + 4, 0, 0, 6.2832);
      ctx.stroke();
    }
  }

  function frame(e) {
    if (e.fase === 'circulos') frameCircles(e);
    else framePills(e, e.fase === 'final' ? 1 : e.glifoT);
  }

  function pintarPicking(e) {
    const hctx = e.hidden.getContext('2d');
    hctx.setTransform(e.dpr, 0, 0, e.dpr, 0, 0);
    hctx.clearRect(0, 0, e.geom.w, e.alto);
    e.nodes.forEach((s, i) => {
      const v = i + 1;
      hctx.fillStyle = `rgb(${v & 255},${(v >> 8) & 255},${(v >> 16) & 255})`;
      hctx.fillRect(s.fx - largo(e, s) / 2 - 6, s.fy - s.rPill - 4, largo(e, s) + 12, s.rPill * 2 + 8);
    });
  }

  function faseGlifo(e) {
    const done = e._done;
    e._done = null;
    if (e.estadoIdx === 0) {
      e.fase = 'circulos';
      e.glifoT = 0;
      frame(e);
      pintarPicking(e);
      e.ocupado = false;
      if (done) done();
      return;
    }
    if (e.reducido) {
      e.fase = 'final';
      e.glifoT = 1;
      frame(e);
      pintarPicking(e);
      e.ocupado = false;
      if (done) done();
      return;
    }
    const t0 = performance.now();
    const tk = e.token;
    const paso = (now) => {
      if (tk !== e.token) return;
      e.glifoT = clamp((now - t0) / 300, 0, 1);
      e.fase = 'glifo';
      frame(e);
      if (e.glifoT < 1) {
        e.raf = requestAnimationFrame(paso);
      } else {
        e.fase = 'final';
        frame(e);
        pintarPicking(e);
        e.ocupado = false;
        if (done) done();
      }
    };
    e.raf = requestAnimationFrame(paso);
  }

  function morphTo(e, idx, done) {
    const d3 = e.d3;
    e.token += 1;
    const tk = e.token;
    e._tk = tk;
    e.timers.forEach(clearTimeout);
    e.timers = [];
    if (e.raf) cancelAnimationFrame(e.raf);
    if (e.sim) e.sim.stop();
    e._done = done || null;
    e.estadoIdx = idx;
    e.fase = 'circulos';
    e.ocupado = true;
    e.hover = -1;
    e.tarjeta.hidden = true;
    setEstadoUI(e, idx);
    for (const s of e.nodes) {
      const f = foco(e, idx, s);
      s.fx = f[0];
      s.fy = f[1];
      s.sel = idx === 3 ? s.reu && s.reu.magPb != null : true;
    }
    if (idx === 0) e.sparkle = 1;
    if (e.reducido) {
      for (const s of e.nodes) {
        s.x = s.fx;
        s.y = s.fy;
        s.vx = 0;
        s.vy = 0;
      }
      faseGlifo(e);
      return;
    }
    if (!e.sim) {
      e.sim = d3
        .forceSimulation(e.nodes)
        .on('tick', () => {
          if (e._tk !== e.token) return;
          if (e.estadoIdx >= 1) e.sparkle *= 0.94;
          frameCircles(e);
        })
        .on('end', () => {
          if (e._tk !== e.token) return;
          faseGlifo(e);
        })
        .stop();
    }
    e.sim
      .force('x', d3.forceX().x((d) => d.fx).strength(0.14))
      .force('y', d3.forceY().y((d) => d.fy).strength(0.14))
      .force('collide', d3.forceCollide().radius((d) => d.rFull + 1.5))
      .force('charge', idx === 0 ? d3.forceManyBody().strength(-22) : null)
      .alphaMin(idx === 0 ? 0.03 : 0.16)
      .alpha(1)
      .restart();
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
    tras(e, 1100, () =>
      morphTo(e, 1, () =>
        tras(e, 1700, () => morphTo(e, 2, () => tras(e, 1900, () => morphTo(e, 3)))),
      ),
    );
  }

  function cancelarTodo(e) {
    e.token += 1;
    e.timers.forEach(clearTimeout);
    e.timers = [];
    if (e.raf) cancelAnimationFrame(e.raf);
    if (e.sim) e.sim.stop();
    e.ocupado = false;
    if (e.io) {
      e.io.disconnect();
      e.io = null;
    }
    if (e.observer) {
      e.observer.disconnect();
      e.observer = null;
    }
  }

  function setEstadoUI(e, idx) {
    e.chips.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
      btn.style.opacity = i === idx ? '1' : '0.55';
    });
    e.captionEl.textContent = String(e.cfg.textos.captions[idx] || '');
  }

  function mostrarTarjeta(e, s) {
    const cfg = e.cfg;
    const actor = e.datos.actores[s.ai] || ['', ''];
    const scoreTxt = s.media.toFixed(3).replace('.', cfg.decSep || ',').replace('-', '−');
    const tarjeta = e.tarjeta;
    tarjeta.replaceChildren();
    const quien = document.createElement('div');
    quien.className = 'dispersion-card-title';
    quien.style.fontWeight = '700';
    quien.textContent = actor[0];
    if (s.inst) {
      const sello = document.createElement('span');
      sello.className = 'dispersion-card-badge';
      sello.textContent = cfg.textos.institucional;
      quien.append(' ', sello);
    }
    const meta = document.createElement('div');
    meta.className = 'dispersion-card-meta';
    meta.textContent = actor[1] + ' · ' + cfg.textos.fecha(s.reu ? s.reu.fecha : e.datos.fechas[s.mi]);
    const l1 = document.createElement('div');
    l1.textContent = cfg.textos.setLinea(cfg.textos.etiquetas[s.dom], scoreTxt, String(s.n));
    const l2 = document.createElement('div');
    l2.textContent = s.reu ? cfg.textos.accionDe(s.reu) : '';
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'dispersion-card-btn';
    boton.textContent = cfg.textos.verReunion;
    boton.addEventListener('click', () => {
      if (cfg.alElegir && s.reu) cfg.alElegir(s.reu.id);
    });
    tarjeta.append(quien, meta, l1, l2, boton);
    tarjeta.hidden = false;
    const cw = tarjeta.offsetWidth;
    const ch = tarjeta.offsetHeight;
    let x = s.fx + 14;
    let y = s.fy - ch - 12;
    if (x + cw > e.geom.w - 8) x = s.fx - cw - 14;
    if (y < 8) y = s.fy + 16;
    tarjeta.style.left = Math.max(8, x) + 'px';
    tarjeta.style.top = Math.max(8, y) + 'px';
  }

  function elegir(e, ev) {
    if (e.ocupado) return;
    const rect = e.canvas.getBoundingClientRect();
    const mx = Math.round((ev.clientX - rect.left) * e.dpr);
    const my = Math.round((ev.clientY - rect.top) * e.dpr);
    if (mx < 0 || my < 0 || mx >= e.hidden.width || my >= e.hidden.height) return;
    const col = e.hidden.getContext('2d').getImageData(mx, my, 1, 1).data;
    const idx = ((col[2] << 16) | (col[1] << 8) | col[0]) - 1;
    const s = idx >= 0 && idx < e.nodes.length ? e.nodes[idx] : null;
    e.hover = s ? idx : -1;
    if (s) mostrarTarjeta(e, s);
    else e.tarjeta.hidden = true;
    e.canvas.style.cursor = s ? 'pointer' : '';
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
        morphTo(e, idx);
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
        morphTo(e, 3);
      } else {
        e.estadoIdx = 0;
        e.fase = 'circulos';
        e.sparkle = 1;
        for (const s of e.nodes) {
          const f = foco(e, 0, s);
          s.fx = f[0];
          s.fy = f[1];
        }
        setEstadoUI(e, 0);
        frame(e);
        secuencia(e);
      }
    });
    bar.append(replay);
    const caption = document.createElement('p');
    caption.className = 'dispersion-caption';
    e.captionEl = caption;
    const stage = document.createElement('div');
    stage.className = 'dispersion-stage';
    stage.append(e.canvas, e.tarjeta, e.hidden);
    e.cont.append(bar, caption, stage);
  }

  /**
   * Dibuja (o redibuja) el bloque 01 dentro del contenedor.
   * @param {any} cfg ver validation.js (dibujarTpmParticulas).
   * @returns {{sets:number}|0} sets dibujados o 0 si no pudo (sin d3, sin datos).
   */
  function dibujar(cfg) {
    const cont = cfg.contenedor;
    const datos = cfg.datos;
    const d3 = cfg.d3 || (typeof window !== 'undefined' ? window.d3 : null);
    if (!cont || !datos || !datos.filas || !datos.filas.length || !d3 || !cfg.reuniones || !cfg.reuniones.length)
      return 0;
    const previo = cont._tpmParticulas;
    const idxPrevio = previo ? previo.estadoIdx : null;
    if (previo && previo.cancelar) previo.cancelar();
    cont.replaceChildren();

    const canvas = document.createElement('canvas');
    canvas.className = 'dispersion-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const hidden = document.createElement('canvas');
    hidden.style.display = 'none';
    const tarjeta = document.createElement('div');
    tarjeta.className = 'dispersion-card';
    tarjeta.hidden = true;

    const e = {
      cfg,
      datos,
      d3,
      cont,
      canvas,
      hidden,
      tarjeta,
      nodes: [],
      sparkles: [],
      sparkle: 1,
      fechasMs: datos.fechas.map(fechaMs),
      estadoIdx: 3,
      fase: 'final',
      glifoT: 1,
      ocupado: false,
      token: 0,
      timers: [],
      raf: null,
      sim: null,
      io: null,
      observer: null,
      interactuado: false,
      hover: -1,
      fijado: false,
      reducido: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      alto: window.innerHeight < 620 ? 240 : 300,
      geom: null,
      ctx: null,
      dpr: 1,
      chips: [],
      captionEl: null,
      _done: null,
      _tk: 0,
    };
    construirSets(e);
    if (!e.nodes.length) return 0;
    crearDOM(e);
    layout(e);

    const rng = mulberry32(20270102);
    for (const s of e.nodes) {
      s.randX = rng();
      s.randY = rng();
      s.jitX = rng() * 2 - 1;
      s.jitY = rng() * 2 - 1;
      s.x = e.geom.mL + s.randX * e.geom.pw;
      s.y = e.geom.mT + s.randY * e.geom.ph;
    }
    for (let i = 0; i < 360; i++) {
      e.sparkles.push({ fx: rng(), fy: rng(), r: 0.7 + rng() * 1.1 });
    }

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
        if (e.ocupado) return;
        layout(e);
        for (const s of e.nodes) {
          const f = foco(e, e.estadoIdx, s);
          s.fx = f[0];
          s.fy = f[1];
          s.x = s.fx;
          s.y = s.fy;
        }
        e.fase = 'final';
        frame(e);
        pintarPicking(e);
      });
      e.observer.observe(cont);
    }

    const animar = cfg.animar && !e.reducido;
    if (animar) {
      e.estadoIdx = 0;
      e.fase = 'circulos';
      for (const s of e.nodes) {
        const f = foco(e, 0, s);
        s.fx = f[0];
        s.fy = f[1];
        s.sel = true;
      }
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
      const idx = idxPrevio == null ? 3 : idxPrevio;
      const eraReducido = e.reducido;
      e.reducido = true;
      morphTo(e, idx);
      e.reducido = eraReducido;
    }

    cont._tpmParticulas = {
      get estadoIdx() {
        return e.estadoIdx;
      },
      cancelar: () => cancelarTodo(e),
      observer: e.observer,
    };
    return { sets: e.nodes.length };
  }

  (/** @type {any} */ (window)).FASE3_TPM_PARTICULAS = { dibujar: dibujar };
})();
