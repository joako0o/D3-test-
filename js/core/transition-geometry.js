export const getQuadraticPoint = (t, start, control, end) => {
  const progress = Math.max(0, Math.min(1, t));
  const inverse = 1 - progress;
  return {
    x: inverse * inverse * start.x + 2 * inverse * progress * control.x + progress * progress * end.x,
    y: inverse * inverse * start.y + 2 * inverse * progress * control.y + progress * progress * end.y,
  };
};

export const getQuadraticPoint3D = (t, start, control, end) => {
  const progress = Math.max(0, Math.min(1, t));
  const inverse = 1 - progress;
  return {
    x: inverse * inverse * start.x + 2 * inverse * progress * control.x + progress * progress * end.x,
    y: inverse * inverse * start.y + 2 * inverse * progress * control.y + progress * progress * end.y,
    z: inverse * inverse * start.z + 2 * inverse * progress * control.z + progress * progress * end.z,
  };
};
export const getBridgeReveal = (progress) => {
  const value = Math.max(0, Math.min(1, progress));
  const reveal = (start, end) => {
    const phase = Math.max(0, Math.min(1, (value - start) / (end - start)));
    return phase * phase * (3 - 2 * phase);
  };
  return {
    header: reveal(0.16, 0.52),
    evidence: reveal(0.58, 0.74) * (1 - reveal(0.82, 0.94)),
    camera: reveal(0.12, 0.52) * (1 - reveal(0.82, 0.98)),
    zoom: reveal(0.22, 0.5) * (1 - reveal(0.84, 0.96)),
    /* Solo la subida del zoom, sin la bajada: la bajada la decide methodT en main.js
       para que el zoom del puente no se aleje y vuelva a acercarse al entrar al Método. */
    zoomIn: reveal(0.22, 0.5),
  };
};

export const getHeraldPathProgress = (bridgeProgress) => {
  const normalized = Math.max(0, Math.min(1, bridgeProgress / 0.9));
  return normalized * normalized * (3 - 2 * normalized);
};

/* Los acompañantes terminan ANTES de que entre el titular del Método (0,90):
   así la última chispa se apaga cuando la estatua ya llegó a la balanza, y
   no quedan partículas moviéndose cuando aparece el texto. */
export const getCompanionProgress = (bridgeProgress) => Math.max(0, Math.min(1, bridgeProgress / 0.86));

const smoothstep = (edge0, edge1, value) => {
  const t = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

export const getDoorwaySwarmPhase = (crossProgress) => {
  const value = Math.max(0, Math.min(1, crossProgress));
  const gather = smoothstep(0.04, 0.22, value);
  const release = smoothstep(0.82, 0.98, value);
  const transit = smoothstep(0.28, 0.44, value);
  const transitRelease = smoothstep(0.9, 0.995, value);
  return {
    gather,
    transit,
    release,
    escort: gather * (1 - release),
    leadMix: transit * (1 - transitRelease),
  };
};

export const getDoorwaySwarmLead = (crossProgress, roomSwarmProgress, leadOut, transitLead, roomLead) => {
  const baseLead = leadOut + (roomLead - leadOut) * Math.max(0, Math.min(1, roomSwarmProgress));
  const transitMix = getDoorwaySwarmPhase(crossProgress).leadMix;
  return baseLead + (transitLead - baseLead) * transitMix;
};

/* Scroll intervals are normalized to the owning 250vh doorway trigger.
   Gather overlaps the leaf-opening beat; escort holds through the camera
   passage; release begins only after the threshold is behind the reader. */
export const getDoorwayFunnelMix = (crossProgress, escort) => {
  const value = Math.max(0, Math.min(1, crossProgress));
  const envelope = smoothstep(0.12, 0.28, value) * (1 - smoothstep(0.86, 0.98, value));
  return Math.max(0, Math.min(1, escort)) * envelope;
};

export const getOrbitOffset = (progress, out = {}) => {
  const value = Math.max(0, Math.min(1, progress));
  const smoothstep = (edge0, edge1, x) => {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };
  const orbitIn = smoothstep(0.25, 0.3, value);
  const orbitOut = 1 - smoothstep(0.46, 0.52, value);
  const envelope = orbitIn * orbitOut;
  if (envelope < 1e-6) {
    out.x = 0;
    out.y = 0;
    out.z = 0;
    return out;
  }
  const angle = ((value - 0.25) / 0.25) * Math.PI * 2;
  out.x = Math.sin(angle) * 0.34 * envelope;
  out.y = Math.sin(angle * 0.5) * 0.1 * envelope;
  out.z = (Math.cos(angle) - 1) * 0.22 * envelope;
  return out;
};

export const getCameraOrbitOffset = (progress, out = {}) => {
  const value = Math.max(0, Math.min(1, progress));
  const smoothstep = (edge0, edge1, x) => {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };
  const weight = smoothstep(0.2, 0.42, value) * (1 - smoothstep(0.72, 0.94, value));
  if (weight < 1e-6) {
    out.x = 0;
    out.y = 0;
    out.weight = 0;
    return out;
  }
  const angle = ((value - 0.2) / 0.74) * Math.PI;
  out.x = Math.sin(angle) * 0.28 * weight;
  out.y = (1 - Math.cos(angle)) * 0.12 * weight;
  out.weight = weight;
  return out;
};

export const getCompanionOffset = (progress, companionIndex, out = {}) => {
  const value = Math.max(0, Math.min(1, progress));
  const index = companionIndex === 1 ? 1 : 0;
  const side = index === 0 ? -1 : 1;
  const smoothstep = (edge0, edge1, x) => {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };
  /* Mirrored seats blend inward gradually; one shared phase drives both,
     keeping their formation symmetric on forward and reverse scroll. */
  const join = smoothstep(0.34, 0.56, value);
  const orbit = smoothstep(0.52, 0.58, value) * (1 - smoothstep(0.78, 0.86, value));
  const angle = ((value - 0.52) / 0.34) * Math.PI * 2 + index * Math.PI;
  const fadeOut = 1 - smoothstep(0.95, 1, value);

  out.x = side * (0.7 + (0.2 - 0.7) * join) + Math.cos(angle) * 0.16 * orbit;
  out.y = -side * (0.42 + (0.08 - 0.42) * join) + Math.sin(angle) * 0.13 * orbit;
  out.z = -0.24 + 0.18 * join + Math.cos(angle) * 0.06 * orbit;
  out.opacity = join * fadeOut;
  return out;
};


export const getTrailProgress = (progress, offset, direction) => {
  const signedOffset = direction < 0 ? Math.abs(offset) : -Math.abs(offset);
  return Math.max(0, Math.min(1, progress + signedOffset));
};

export const getViewportTarget = (rect, fallback) => {
  if (!rect || rect.width <= 0 || rect.height <= 0) return fallback;
  return { x: (rect.left + rect.right) * 0.5, y: (rect.top + rect.bottom) * 0.5 };
};
