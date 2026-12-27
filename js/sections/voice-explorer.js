/* voice-explorer.js — "Las voces": directorio editorial de participantes.
 *
 * Sección de scrollytelling. Vive fuera de main.js porque su única relación
 * con la escena 3D pasa por `js/core/interaction-state.js` (qué cita está
 * señalada) y por las dos funciones del panel de cita, que llegan inyectadas.
 * No importa Three.js ni conoce la cámara.
 *
 * Las dependencias se declaran en la firma de init: quien la llame tiene que
 * dárselas. Nada de leer variables de otro archivo por la puerta de atrás.
 */
import { voiceFocus, pinQuote } from '../core/interaction-state.js';
import { normalizeTopicText, topicHasTerm } from '../data/topics.js';
import { PERIOD_START, PERIOD_END } from '../core/period.js';
import { wrapQuote, corpusActor } from '../core/utils.js';


export function initVoiceExplorer({ quotes, openQuote, closeQuotePanel }) {
  const rail = document.getElementById('voiceRail');
  const meta = document.getElementById('voiceDirectoryMeta');
  const empty = document.getElementById('voiceDetailEmpty');
  const content = document.getElementById('voiceDetailContent');
  const detailName = document.getElementById('voiceDetailName');
  const detailMeta = document.getElementById('voiceDetailMeta');
  const detailSummary = document.getElementById('voiceDetailSummary');
  const detailQuote = document.getElementById('voiceDetailQuote');
  const detailCitation = document.getElementById('voiceDetailCitation');
  const detailOpen = document.getElementById('voiceDetailOpen');
  const profileOpen = document.getElementById('voiceProfileOpen');
  const profilePanel = document.getElementById('voiceProfilePanel');
  const profileClose = document.getElementById('voiceProfileClose');
  const profileTitle = document.getElementById('voiceProfileTitle');
  const profileSubtitle = document.getElementById('voiceProfileSubtitle');
  const radar = document.getElementById('voiceRadar');
  const topicList = document.getElementById('voiceTopicList');
  const evidenceQuote = document.getElementById('voiceProfileEvidenceQuote');
  const evidenceCitation = document.getElementById('voiceProfileEvidenceCitation');
  const evidenceSource = document.getElementById('voiceProfileSource');
  const exploreAct = document.getElementById('voiceProfileExploreAct');

  const detailCorpus = document.getElementById('voiceDetailCorpus');
  const detailSource = document.getElementById('voiceDetailSource');
  const profileDialog = profilePanel?.querySelector('.voice-profile-dialog');
  if (!rail || !meta || !empty || !content || !detailOpen || !profileOpen || !profilePanel || !profileDialog || !profileClose || !radar || !topicList || !evidenceQuote || !evidenceCitation || !evidenceSource || !exploreAct || !quotes.length) return;

  const getSourceYear = (q) => {
    const dateYear = String(q.date || '').match(/^(\d{4})/);
    return dateYear ? Number(dateYear[1]) : Number(q.year);
  };
  const grouped = new Map();
  quotes.forEach((q, index) => {
    /* Mismo criterio que el navegador de actas: un registro fuera del
       período real del corpus (2005–2015) no se mezcla en la muestra. Se
       contabiliza aparte y se informa en el meta del directorio. */
    const year = getSourceYear(q);
    if (!Number.isFinite(year) || year < PERIOD_START || year > PERIOD_END) {
      return;
    }
    const name = q.participant || 'Participante anónimo';
    if (!grouped.has(name)) grouped.set(name, []);
    grouped.get(name).push({ q, index, normalizedText: normalizeTopicText(q.text) });
  });

  const voices = Array.from(grouped, ([name, rows]) => {
    const profile = corpusActor(name);
    if (profile?.tipo !== 'miembro_consejo' || !profile.n) return null;
    const toneCounts = { hawkish: 0, dovish: 0, neutral: 0 };
    /* La fecha documental es la referencia temporal primaria; q.year queda
       como fallback para registros que todavía no traen date. */
    const years = rows.map(({ q }) => getSourceYear(q)).filter(Number.isFinite);
    rows.forEach(({ q }) => {
      const tone = q.label in toneCounts ? q.label : 'neutral';
      toneCounts[tone] += 1;
    });
    return {
      name,
      rows,
      count: rows.length,
      toneCounts,
      minYear: years.length ? Math.min(...years) : '—',
      maxYear: years.length ? Math.max(...years) : '—',
    };
  }).filter(Boolean).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'es'));

  const comparableMembers = voices.filter((voice) => corpusActor(voice.name)?.apta).length;
  const curatedCount = voices.reduce((total, voice) => total + voice.count, 0);
  meta.textContent = `${voices.length} consejeros con citas · ${comparableMembers} con muestra apta para comparación · ${curatedCount} citas curadas`;
  rail.innerHTML = '';
  const cards = [];
  let activeName = null;

  const toneLabels = {
    hawkish: 'hawkish (restrictiva)',
    dovish: 'dovish (expansiva)',
    neutral: 'neutral',
  };
  const fmtNum = (value) => Number(value).toLocaleString('es-CL');
  const fmtSigned = (value, digits = 2) => {
    const number = Number(value);
    if (!Number.isFinite(number)) return '—';
    return `${number >= 0 ? '+' : '−'}${Math.abs(number).toFixed(digits).replace('.', ',')}`;
  };
  const svgNS = 'http://www.w3.org/2000/svg';
  const createSvgElement = (tag, attrs = {}) => {
    const node = document.createElementNS(svgNS, tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
    return node;
  };
  const getVoiceSample = (rows) => {
    if (!rows || !rows.length) return null;
    const chronological = rows.slice().sort((a, b) => {
      const da = String(a.q.date || a.q.year || '');
      const db = String(b.q.date || b.q.year || '');
      return da.localeCompare(db) || a.index - b.index;
    });
    return chronological[Math.floor((chronological.length - 1) / 2)];
  };
  const getTopicProfile = (voice) => {
    const actor = corpusActor(voice.name);
    const topicsById = new Map((window.CORPUS?.topicos || []).map((topic) => [topic.id, topic]));
    return (actor?.perfilTematico?.ejes || []).map((axis) => {
      const components = (axis.componentes || []).map((id) => topicsById.get(id)).filter(Boolean);
      const terms = [...new Set(components.flatMap((component) => component.terminos || []))].slice(0, 5);
      const matchedRows = voice.rows.filter((row) => terms.some((term) => topicHasTerm(row.normalizedText, normalizeTopicText(term))));
      return {
        definition: { id: axis.id, short: axis.corto, label: axis.nombre },
        rows: matchedRows,
        value: Number(axis.prop || 0) * 100,
        index: axis.indiceBase100,
        components,
        terms,
        sampleSize: Number(actor?.perfilTematico?.muestra || 0),
        comparisonEligible: Boolean(actor?.perfilTematico?.aptaRadarComparativo),
      };
    });
  };

  function drawVoiceRadar(profiles, voiceName) {
    radar.innerHTML = '';
    const title = createSvgElement('title', { id: 'voiceRadarTitle' });
    title.textContent = `Énfasis temático relativo: ${voiceName}`;
    const description = createSvgElement('desc', { id: 'voiceRadarDesc' });
    description.textContent = 'Siete ejes derivados de los catorce tópicos NMF. La escala representa proporciones de temas y no califica a la persona.';
    radar.append(title, description);
    const cx = 150;
    const cy = 128;
    const radius = 82;
    const count = profiles.length;
    const angleFor = (index) => (-Math.PI / 2) + (index / count) * Math.PI * 2;
    const pointFor = (index, value, distance = radius * (value / 100)) => {
      const angle = angleFor(index);
      return [cx + Math.cos(angle) * distance, cy + Math.sin(angle) * distance];
    };
    const polygonPoints = (distance) => profiles.map((_, index) => pointFor(index, 100, distance).join(',')).join(' ');

    [0.25, 0.5, 0.75, 1].forEach((level) => {
      radar.appendChild(createSvgElement('polygon', { class: 'radar-ring', points: polygonPoints(radius * level) }));
    });
    profiles.forEach((profile, index) => {
      const [x, y] = pointFor(index, 100);
      radar.appendChild(createSvgElement('line', { class: 'radar-axis', x1: cx, y1: cy, x2: x, y2: y }));
    });
    const shape = createSvgElement('polygon', {
      class: 'radar-shape',
      points: profiles.map((profile, index) => pointFor(index, profile.value).join(',')).join(' '),
    });
    radar.appendChild(shape);
    profiles.forEach((profile, index) => {
      const [x, y] = pointFor(index, profile.value);
      radar.appendChild(createSvgElement('circle', { class: 'radar-point', cx: x, cy: y, r: 3.5 }));
      const [lx, ly] = pointFor(index, 100, radius + 23);
      const label = createSvgElement('text', {
        class: 'radar-label',
        x: lx,
        y: ly + (ly < cy ? -2 : 4),
        'text-anchor': lx < cx - 8 ? 'end' : lx > cx + 8 ? 'start' : 'middle',
      });
      label.textContent = profile.definition.short;
      radar.appendChild(label);
    });
    radar.appendChild(createSvgElement('circle', { cx, cy, r: 2, fill: 'rgba(255,255,255,0.65)' }));
    radar.setAttribute('aria-labelledby', 'voiceRadarTitle voiceRadarDesc');
    gsap.fromTo(shape, { opacity: 0, scale: 0.92, transformOrigin: `${cx}px ${cy}px` }, { opacity: 1, scale: 1, duration: 0.55, ease: 'cinematicOut' });
  }

  let profileCloseTimer = null;
  let profileReturnFocus = null;
  function setProfileEvidence(voice, rows, topicLabel = null, allowFallback = true) {
    const sample = getVoiceSample(rows) || (allowFallback ? getVoiceSample(voice.rows) : null);
    if (!sample) {
      evidenceQuote.textContent = topicLabel
        ? `La muestra curada no contiene una coincidencia léxica para «${topicLabel}»; no se presenta una cita general como si representara ese tema.`
        : 'No hay una cita atribuida en la muestra curada para esta voz.';
      evidenceCitation.textContent = '';
      evidenceSource.hidden = true;
      evidenceSource.removeAttribute('href');
      exploreAct.hidden = true;
      return;
    }
    evidenceQuote.textContent = wrapQuote(sample.q.text || 'Sin texto disponible');
    evidenceCitation.textContent = `— ${sample.q.participant || voice.name}, ${sample.q.formatted_date || sample.q.date || sample.q.year || 'fecha no especificada'}`;
    if (sample.q.source) {
      evidenceSource.href = sample.q.source;
      evidenceSource.hidden = false;
    } else {
      evidenceSource.hidden = true;
      evidenceSource.removeAttribute('href');
    }
    exploreAct.dataset.date = sample.q.date || '';
    exploreAct.dataset.participant = sample.q.participant || voice.name;
    exploreAct.dataset.quoteId = sample.q.id || '';
    exploreAct.hidden = !sample.q.date || !sample.q.id;
  }


  function renderVoiceProfile(voice, activeTopicId = null) {
    if (!voice) return;
    const profiles = getTopicProfile(voice);
    profileTitle.textContent = voice.name;
    const corpusVoice = corpusActor(voice.name);
    const sampleNote = corpusVoice?.apta
      ? ' · muestra apta para comparar'
      : ' · muestra descriptiva: bajo el mínimo de 100 intervenciones para comparar perfiles';
    profileSubtitle.textContent = `${Number(corpusVoice?.n || 0).toLocaleString('es-CL')} intervenciones en ${Number(corpusVoice?.reuniones || 0).toLocaleString('es-CL')} reuniones del corpus · muestra curada visible: ${voice.count} fragmentos${sampleNote}`;
    drawVoiceRadar(profiles, voice.name);
    topicList.innerHTML = '';
    profiles.forEach((profile) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'voice-topic-row' + (profile.definition.id === activeTopicId ? ' is-active' : '');
      row.setAttribute('aria-pressed', String(profile.definition.id === activeTopicId));
      const metric = profile.comparisonEligible
        ? `${Number(profile.index ?? 0).toFixed(0)} por cada 100 del corpus`
        : 'índice comparativo omitido: muestra menor a 100 intervenciones';
      const sourceDescription = profile.rows.length
        ? `ejemplo léxico en ${profile.rows.length} de ${voice.count} citas curadas; no es asignación NMF de esta voz`
        : 'la muestra curada no contiene una coincidencia léxica';
      row.setAttribute('aria-label', `${profile.definition.label}: ${profile.value.toFixed(1).replace('.', ',')} por ciento de los tópicos asignados del corpus completo. ${metric}. ${sourceDescription}.`);
      row.innerHTML = `
        <span class="voice-topic-row-top"><span></span><strong></strong></span>
        <span class="voice-topic-meter"><i></i></span>
        <span class="voice-topic-terms"></span>`;
      row.querySelector('.voice-topic-row-top span').textContent = profile.definition.label;
      row.querySelector('.voice-topic-row-top strong').textContent = `${profile.value.toFixed(1).replace('.', ',')}%`;
      row.querySelector('.voice-topic-meter i').style.width = `${Math.max(0, Math.min(100, profile.value))}%`;
      const comparison = profile.comparisonEligible
        ? `${Number(profile.index ?? 0).toFixed(0)} por cada 100 del corpus`
        : `muestra de ${fmtNum(profile.sampleSize)}; índice comparativo oculto (<100 intervenciones)`;
      const components = profile.components.map((component) => component.nombre).join(' · ');
      const detailDescription = profile.rows.length
        ? `ejemplo léxico en ${profile.rows.length} citas curadas`
        : 'sin coincidencia léxica en las citas curadas';
      row.querySelector('.voice-topic-terms').textContent = `${comparison} · ${components || 'componentes no disponibles'} · ${detailDescription}; no es asignación NMF de una cita.`;
      row.addEventListener('click', () => renderVoiceProfile(voice, profile.definition.id));
      topicList.appendChild(row);
    });
    const activeProfile = profiles.find((profile) => profile.definition.id === activeTopicId);
    setProfileEvidence(voice, activeTopicId ? (activeProfile?.rows || []) : voice.rows, activeProfile?.definition.label || null, !activeTopicId);
  }

  function openVoiceProfile(voice) {
    if (!voice) return;
    renderVoiceProfile(voice);
    profileReturnFocus = document.activeElement;
    profilePanel.hidden = false;
    profilePanel.setAttribute('aria-hidden', 'false');
    profilePanel.removeAttribute('inert');
    document.body.classList.add('voice-profile-modal-open');
    requestAnimationFrame(() => profilePanel.classList.add('is-open'));
    profileClose.focus({ preventScroll: true });
  }

  function closeVoiceProfile() {
    if (profilePanel.hidden) return;
    profilePanel.classList.remove('is-open');
    profilePanel.setAttribute('aria-hidden', 'true');
    profilePanel.setAttribute('inert', '');
    document.body.classList.remove('voice-profile-modal-open');
    clearTimeout(profileCloseTimer);
    profileCloseTimer = setTimeout(() => {
      profilePanel.hidden = true;
      if (profileReturnFocus && typeof profileReturnFocus.focus === 'function') {
        profileReturnFocus.focus({ preventScroll: true });
      }
      profileReturnFocus = null;
    }, 340);
  }

  const moveEvidenceToAct = (detail) => window.dispatchEvent(new CustomEvent('open-act-date', { detail }));
  const focusableInProfile = () => [...profilePanel.querySelectorAll('a[href], button:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])')]
    .filter((element) => !element.hidden && !element.closest('[hidden]') && !element.closest('[inert]')
      && (element.getClientRects().length > 0 || (window.getComputedStyle(element).display !== 'none' && window.getComputedStyle(element).visibility !== 'hidden')));
  profilePanel.setAttribute('inert', '');
  profilePanel.addEventListener('click', (event) => {
    if (event.target === profilePanel) closeVoiceProfile();
  });
  profileClose.addEventListener('click', closeVoiceProfile);
  profilePanel.querySelectorAll('[data-voice-profile-close]').forEach((element) => element.addEventListener('click', closeVoiceProfile));
  profilePanel.querySelector('.voice-profile-dialog')?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (!(event.target instanceof Element) || !event.target.matches('.voice-topic-row')) return;
    event.preventDefault();
    event.target.click();
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !profilePanel.hidden) {
      event.preventDefault();
      closeVoiceProfile();
      return;
    }
    if (event.key !== 'Tab' || profilePanel.hidden) return;
    const focusable = focusableInProfile();
    if (!focusable.length) {
      event.preventDefault();
      profileClose.focus({ preventScroll: true });
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !profilePanel.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !profilePanel.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });

  function updateDetail(voice) {
    if (!voice) {
      empty.hidden = false;
      content.hidden = true;
      voiceFocus.quoteIndex = -1;
      return;
    }

    /* La muestra se toma del centro cronológico para no convertir la tarjeta
       en un ranking ni privilegiar automáticamente la primera/última cita. */
    const sample = getVoiceSample(voice.rows);
    const toneSummary = [
      `${voice.toneCounts.hawkish} ${toneLabels.hawkish}`,
      `${voice.toneCounts.dovish} ${toneLabels.dovish}`,
      `${voice.toneCounts.neutral} neutral${voice.toneCounts.neutral === 1 ? '' : 'es'}`,
    ].join(' · ');

    empty.hidden = true;
    content.hidden = false;
    detailName.textContent = voice.name;
    detailMeta.textContent = `${voice.count} ${voice.count === 1 ? 'fragmento citado' : 'fragmentos citados'} · ${voice.minYear}–${voice.maxYear}`;
    detailSummary.textContent = `Señales detectadas en sus fragmentos citados: ${toneSummary}.`;
    detailQuote.textContent = wrapQuote(sample.q.text || 'Sin texto disponible');
    detailCitation.textContent = `— ${sample.q.participant || voice.name}, ${sample.q.formatted_date || sample.q.date || sample.q.year || 'fecha no especificada'}`;
    voiceFocus.quoteIndex = sample.index;

    /* Enlace al acta publicada: la cita vuelve a la fuente. */
    if (detailSource) {
      if (sample.q.source) {
        detailSource.hidden = false;
        detailSource.href = sample.q.source;
      } else {
        detailSource.hidden = true;
        detailSource.removeAttribute('href');
      }
    }
    /* Contexto del corpus completo (no de los fragmentos citados): cuántas intervenciones
       son de esta voz en las 132 reuniones. Es el contraste que la sección
       «Las voces» no daba: 6 fragmentos curados frente a 483 intervenciones. */
    if (detailCorpus) {
      const profile = corpusActor(voice.name);
      if (profile) {
        detailCorpus.hidden = false;
        detailCorpus.innerHTML = '';
        const strong = document.createElement('strong');
        strong.textContent = `${fmtNum(profile.n)} intervenciones en el corpus completo`;
        detailCorpus.append(
          strong,
          document.createTextNode(
            ` (${fmtNum(profile.reuniones)} ${profile.reuniones === 1 ? 'reunión' : 'reuniones'} de 132) · ` +
            `H ${fmtNum(profile.h)} / D ${fmtNum(profile.d)} / N ${fmtNum(profile.n_)} · score medio ${fmtSigned(profile.score)} (no calibrado)`
          )
        );
      } else {
        detailCorpus.hidden = true;
        detailCorpus.textContent = '';
      }
    }
  }

  function selectVoice(name) {
    activeName = activeName === name ? null : name;
    voiceFocus.participant = activeName;
    if (activeName) voiceFocus.rendered = activeName;
    cards.forEach(({ card, voice }) => {
      const selected = voice.name === activeName;
      card.setAttribute('aria-pressed', String(selected));
    });
    updateDetail(activeName ? voices.find((voice) => voice.name === activeName) : null);
    /* Si el lector estaba leyendo una cita del enjambre, una nueva selección
       no debe dejar un panel perteneciente a otra voz flotando sobre el rail. */
    if (typeof closeQuotePanel === 'function') closeQuotePanel();
  }

  profileOpen.addEventListener('click', () => {
    const voice = activeName ? voices.find((item) => item.name === activeName) : null;
    openVoiceProfile(voice);
  });

  exploreAct.addEventListener('click', () => {
    const detail = {
      date: exploreAct.dataset.date,
      participant: exploreAct.dataset.participant,
      quoteId: exploreAct.dataset.quoteId,
    };
    if (!detail.date) return;
    closeVoiceProfile();
    window.__pendingVoiceEvidence = detail;
    clearTimeout(profileCloseTimer);
    profileCloseTimer = window.setTimeout(() => {
      profilePanel.hidden = true;
      profileReturnFocus = null;
      moveEvidenceToAct(detail);
    }, 340);
  });

  voices.forEach((voice, index) => {
    /* El rol `listitem` va en un envoltorio, no en el botón: un <button>
       con role="listitem" pierde su semántica de botón y `aria-pressed` deja
       de ser válido ahí (Lighthouse: aria-allowed-attr). Así la lista sigue
       siendo lista y la tarjeta sigue siendo un botón conmutable. */
    const item = document.createElement('div');
    item.setAttribute('role', 'listitem');
    item.className = 'voice-card-item';
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'voice-card';
    card.setAttribute('aria-pressed', 'false');
    card.setAttribute('aria-label', `Seleccionar ${voice.name}: ${voice.count} ${voice.count === 1 ? 'fragmento citado' : 'fragmentos citados'} entre ${voice.minYear} y ${voice.maxYear}.`);
    card.innerHTML = `
      <span class="voice-card-index"></span>
      <span class="voice-card-name"></span>
      <span class="voice-card-meta"></span>
      <span class="voice-card-years"></span>
      <span class="voice-signal-bar" aria-hidden="true">
        <i class="hawkish"></i><i class="dovish"></i><i class="neutral"></i>
      </span>`;
    card.querySelector('.voice-card-index').textContent = String(index + 1).padStart(2, '0');
    card.querySelector('.voice-card-name').textContent = voice.name;
    card.querySelector('.voice-card-meta').textContent = `${voice.count} ${voice.count === 1 ? 'fragmento citado' : 'fragmentos citados'}`;
    card.querySelector('.voice-card-years').textContent = `${voice.minYear}–${voice.maxYear}`;
    ['hawkish', 'dovish', 'neutral'].forEach((tone) => {
      card.querySelector(`.voice-signal-bar .${tone}`).style.width = `${(voice.toneCounts[tone] / voice.count) * 100}%`;
    });
    card.addEventListener('click', () => selectVoice(voice.name));
    item.appendChild(card);
    rail.appendChild(item);
    cards.push({ card, voice });
  });

  /* Voz por defecto del directorio: Enrique Marshall Rivera. Es consejero en
     el corpus completo (483 intervenciones, 116 reuniones) y tiene fragmentos
     citados suficientes para que el retrato no quede vacío. Si el nombre no
     estuviera en la lista, queda el estado vacío de siempre. */
  const defaultVoiceName = 'Enrique Marshall Rivera';
  if (voices.some((voice) => voice.name === defaultVoiceName)) {
    selectVoice(defaultVoiceName);
  }

  detailOpen.addEventListener('click', () => {
    if (voiceFocus.quoteIndex < 0) return;
    pinQuote(voiceFocus.quoteIndex);
    openQuote(voiceFocus.quoteIndex, { x: window.innerWidth * 0.54, y: window.innerHeight * 0.62 });
  });
}
