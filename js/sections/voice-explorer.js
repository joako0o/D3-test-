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
  const topicList = document.getElementById('voiceTopicList');
  const topicOther = document.getElementById('voiceTopicOther');
  const evidenceQuote = document.getElementById('voiceProfileEvidenceQuote');
  const evidenceCitation = document.getElementById('voiceProfileEvidenceCitation');
  const evidenceSource = document.getElementById('voiceProfileSource');
  const exploreAct = document.getElementById('voiceProfileExploreAct');

  const detailCorpus = document.getElementById('voiceDetailCorpus');
  const detailSource = document.getElementById('voiceDetailSource');
  const profileDialog = profilePanel?.querySelector('.voice-profile-dialog');
  if (!rail || !meta || !empty || !content || !detailOpen || !profileOpen || !profilePanel || !profileDialog || !profileClose || !topicList || !topicOther || !evidenceQuote || !evidenceCitation || !evidenceSource || !exploreAct || !quotes.length) return;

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
        corpusShare: Number(axis.proporcionCorpus || 0) * 100,
        index: axis.indiceBase100,
        components,
        terms,
        sampleSize: Number(actor?.perfilTematico?.muestra || 0),
        comparisonEligible: Boolean(actor?.perfilTematico?.aptaRadarComparativo),
      };
    });
  };

  const renderTopicBars = (profiles, voiceContext, voiceCount) => {
    topicList.innerHTML = '';
    profiles.forEach((profile) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'voice-topic-row';
      row.setAttribute('aria-pressed', 'false');
      row.setAttribute('aria-label', `${profile.definition.label}: ${profile.value.toFixed(1).replace('.', ',')} por ciento de la mezcla en los seis ejes seleccionados; referencia del corpus ${profile.corpusShare.toFixed(1).replace('.', ',')} por ciento.`);

      const header = document.createElement('span');
      header.className = 'voice-topic-row-top';
      const label = document.createElement('span');
      label.textContent = profile.definition.label;
      const value = document.createElement('strong');
      value.textContent = `${profile.value.toFixed(1).replace('.', ',')} %`;
      header.append(label, value);

      const track = document.createElement('span');
      track.className = 'voice-topic-track';
      track.setAttribute('aria-hidden', 'true');
      const bar = document.createElement('i');
      bar.className = 'voice-topic-bar';
      bar.style.width = `${Math.max(0, Math.min(100, profile.value))}%`;
      const marker = document.createElement('i');
      marker.className = 'voice-topic-reference';
      marker.style.left = `${Math.max(0, Math.min(100, profile.corpusShare))}%`;
      track.append(bar, marker);

      const detail = document.createElement('span');
      detail.className = 'voice-topic-terms';
      const comparison = profile.comparisonEligible
        ? `Índice base 100 ${Number(profile.index ?? 0).toFixed(0)}`
        : `Muestra NMF descriptiva ${fmtNum(profile.sampleSize)}; índice comparativo omitido`;
      detail.textContent = `${comparison} · referencia corpus ${profile.corpusShare.toFixed(1).replace('.', ',')} %`;
      row.append(header, track, detail);
      row.addEventListener('click', () => {
        topicList.querySelectorAll('.voice-topic-row').forEach((item) => {
          const active = item === row;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        setProfileEvidence(voiceContext, profile.rows, profile.definition.label, false);
      });
      topicList.appendChild(row);
    });
  };

  const renderOtherTopics = (actor) => {
    topicOther.innerHTML = '';
    const components = actor?.perfilTematico?.otrosComponentes || [];
    const section = document.createElement('details');
    section.className = 'voice-topic-other-details';
    const summary = document.createElement('summary');
    const total = Number(actor?.perfilTematico?.otrosProp || 0) * 100;
    summary.textContent = `Otros componentes · ${components.length} · ${total.toFixed(1).replace('.', ',')} % de los 14 tópicos`;
    section.appendChild(summary);

    const caution = document.createElement('p');
    caution.className = 'voice-topic-other-note';
    caution.textContent = 'FASE_2 excluye estos componentes de la comparación de especialización: reúnen estructura documental, decisiones comunes y un tema financiero mixto. Se muestran para transparencia y no se suman como un solo eje.';
    section.appendChild(caution);

    const list = document.createElement('ul');
    list.className = 'voice-topic-other-list';
    components.forEach((component) => {
      const item = document.createElement('li');
      item.dataset.topicComponent = component.id;
      const row = document.createElement('span');
      row.className = 'voice-topic-other-row';
      const heading = document.createElement('span');
      heading.className = 'voice-topic-other-heading';
      heading.textContent = component.nombre;
      const value = document.createElement('strong');
      const componentShare = Number(component.proporcionSobre14 || 0) * 100;
      value.textContent = `${componentShare.toFixed(1).replace('.', ',')} %`;
      heading.appendChild(value);
      const track = document.createElement('span');
      track.className = 'voice-topic-other-track';
      track.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('i');
      fill.style.width = `${Math.min(100, Math.max(0, componentShare))}%`;
      track.appendChild(fill);
      row.append(heading, track);
      item.appendChild(row);
      list.appendChild(item);
    });
    section.appendChild(list);
    topicOther.appendChild(section);
    return section;
  };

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
    const corpusVoice = corpusActor(voice.name);
    profileTitle.textContent = voice.name;
    const sampleNote = corpusVoice?.apta
      ? ' · muestra NMF apta para comparar'
      : ' · muestra NMF descriptiva: bajo el mínimo de 100 intervenciones NMF para comparar perfiles';
    profileSubtitle.textContent = `${Number(corpusVoice?.n || 0).toLocaleString('es-CL')} filas H/D/N en ${Number(corpusVoice?.reuniones || 0).toLocaleString('es-CL')} reuniones del corpus analizable · muestra curada visible: ${voice.count} fragmentos${sampleNote}`;
    renderTopicBars(profiles, voice, voice.count);
    const residualDisclosure = renderOtherTopics(corpusVoice);
    const selectedProfile = profiles.find((profile) => profile.definition.id === activeTopicId);
    if (selectedProfile) {
      const selectedRow = topicList.querySelectorAll('.voice-topic-row')[profiles.indexOf(selectedProfile)];
      selectedRow?.classList.add('is-active');
      selectedRow?.setAttribute('aria-pressed', 'true');
    } else {
      topicList.querySelector('.voice-topic-row')?.setAttribute('tabindex', '0');
    }
    residualDisclosure?.querySelector('summary')?.setAttribute('tabindex', '0');
    setProfileEvidence(voice, selectedProfile?.rows || voice.rows, selectedProfile?.definition.label || null, !selectedProfile);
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
    /* Contexto del corpus H/D/N analizable (no de los fragmentos citados):
       cuántas filas son de esta voz en las 132 reuniones. Es el contraste que
       la sección «Las voces» no daba entre citas curadas y corpus completo. */
    if (detailCorpus) {
      const profile = corpusActor(voice.name);
      if (profile) {
        detailCorpus.hidden = false;
        detailCorpus.innerHTML = '';
        const strong = document.createElement('strong');
        strong.textContent = `${fmtNum(profile.n)} filas H/D/N en el corpus analizable`;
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
    if (!detail.date || !detail.quoteId) return;
    closeVoiceProfile();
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
     el corpus analizable (483 filas H/D/N, 116 reuniones) y tiene fragmentos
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
