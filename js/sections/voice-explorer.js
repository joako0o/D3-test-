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
import { tr, fmtInt, dec, isEN, quoteDateLabel, onLanguageChange } from '../core/i18n.js';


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
  /* Las citas van literales en español en ambos idiomas: marcadas con
     lang="es" para que el lector de pantalla use voz en español (WCAG 3.1.2). */
  detailQuote?.setAttribute('lang', 'es');
  const detailOpen = document.getElementById('voiceDetailOpen');
  const profileOpen = document.getElementById('voiceProfileOpen');
  const profilePanel = document.getElementById('voiceProfilePanel');
  const profileClose = document.getElementById('voiceProfileClose');
  const profileTitle = document.getElementById('voiceProfileTitle');
  const profileSubtitle = document.getElementById('voiceProfileSubtitle');
  const topicList = document.getElementById('voiceTopicList');
  const topicOther = document.getElementById('voiceTopicOther');
  const evidenceQuote = document.getElementById('voiceProfileEvidenceQuote');
  evidenceQuote?.setAttribute('lang', 'es');
  const evidenceCitation = document.getElementById('voiceProfileEvidenceCitation');
  const evidenceSource = /** @type {HTMLAnchorElement|null} */ (document.getElementById('voiceProfileSource'));

  const detailCorpus = document.getElementById('voiceDetailCorpus');
  const detailSource = /** @type {HTMLAnchorElement|null} */ (document.getElementById('voiceDetailSource'));
  const profileDialog = profilePanel?.querySelector('.voice-profile-dialog');
  if (!rail || !meta || !empty || !content || !detailOpen || !profileOpen || !profilePanel || !profileDialog || !profileClose || !topicList || !topicOther || !evidenceQuote || !evidenceCitation || !evidenceSource || !quotes.length) return;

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
    const name = q.participant || tr('Participante anónimo');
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
  meta.textContent = tr('{voices} consejeros con citas · {comparable} con muestra apta para comparación · {curated} citas curadas', {
    voices: voices.length,
    comparable: comparableMembers,
    curated: curatedCount,
  });
  rail.innerHTML = '';
  const cards = [];
  let activeName = null;

  const toneLabels = {
    hawkish: tr('hawkish (restrictiva)'),
    dovish: tr('dovish (expansiva)'),
    neutral: 'neutral',
  };
  /* «fragmento citado» con su plural, reusable en meta, tarjeta y aria-label. */
  const fragWord = (count) => (count === 1 ? tr('fragmento citado') : tr('fragmentos citados'));
  const fmtNum = (value) => fmtInt(value);
  const fmtSigned = (value, digits = 2) => {
    const number = Number(value);
    if (!Number.isFinite(number)) return '—';
    return `${number >= 0 ? '+' : '−'}${dec(Math.abs(number), digits)}`;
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
      row.setAttribute('aria-label', tr('{label}: {value} por ciento de la mezcla en los seis ejes seleccionados; referencia del corpus {share} por ciento.', {
        label: tr(profile.definition.label),
        value: dec(profile.value, 1),
        share: dec(profile.corpusShare, 1),
      }));

      const header = document.createElement('span');
      header.className = 'voice-topic-row-top';
      const label = document.createElement('span');
      label.textContent = tr(profile.definition.label);
      const value = document.createElement('strong');
      value.textContent = `${dec(profile.value, 1)} %`;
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
        ? tr('Índice base 100 {index}', { index: Number(profile.index ?? 0).toFixed(0) })
        : tr('Muestra NMF descriptiva {n}; índice comparativo omitido', { n: fmtNum(profile.sampleSize) });
      detail.textContent = tr('{comparison} · referencia corpus {share} %', {
        comparison,
        share: dec(profile.corpusShare, 1),
      });
      row.append(header, track, detail);
      row.addEventListener('click', () => {
        topicList.querySelectorAll('.voice-topic-row').forEach((item) => {
          const active = item === row;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', String(active));
        });
        setProfileEvidence(voiceContext, profile.rows, tr(profile.definition.label), false);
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
    summary.textContent = `${tr('Otros componentes')} · ${components.length} · ${dec(total, 1)} ${tr('% de los 14 tópicos')}`;
    section.appendChild(summary);

    const caution = document.createElement('p');
    caution.className = 'voice-topic-other-note';
    caution.textContent = tr('FASE_2 excluye estos componentes de la comparación de especialización: reúnen estructura documental, decisiones comunes y un tema financiero mixto. Se muestran para transparencia y no se suman como un solo eje.');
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
      heading.textContent = tr(component.nombre);
      const value = document.createElement('strong');
      const componentShare = Number(component.proporcionSobre14 || 0) * 100;
      value.textContent = `${dec(componentShare, 1)} %`;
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
  let profileVoiceName = null;
  let profileReturnFocus = null;
  function setProfileEvidence(voice, rows, topicLabel = null, allowFallback = true) {
    const sample = getVoiceSample(rows) || (allowFallback ? getVoiceSample(voice.rows) : null);
    if (!sample) {
      evidenceQuote.textContent = topicLabel
        ? tr('La muestra curada no contiene una coincidencia léxica para «{topic}»; no se presenta una cita general como si representara ese tema.', { topic: topicLabel })
        : tr('No hay una cita atribuida en la muestra curada para esta voz.');
      evidenceCitation.textContent = '';
      evidenceSource.hidden = true;
      evidenceSource.removeAttribute('href');
      return;
    }
    evidenceQuote.textContent = wrapQuote(sample.q.text || tr('Sin texto disponible'));
    evidenceCitation.textContent = `— ${sample.q.participant || voice.name}, ${quoteDateLabel(sample.q) || sample.q.year || tr('fecha no especificada')}`;
    if (sample.q.source) {
      evidenceSource.href = sample.q.source;
      evidenceSource.hidden = false;
    } else {
      evidenceSource.hidden = true;
      evidenceSource.removeAttribute('href');
    }
  }


  function renderVoiceProfile(voice, activeTopicId = null) {
    if (!voice) return;
    const profiles = getTopicProfile(voice);
    const corpusVoice = corpusActor(voice.name);
    profileTitle.textContent = voice.name;
    const sampleNote = corpusVoice?.apta
      ? tr(' · muestra NMF apta para comparar')
      : tr(' · muestra NMF descriptiva: bajo el mínimo de 100 intervenciones NMF para comparar perfiles');
    profileSubtitle.textContent = tr('{n} filas H/D/N en {m} reuniones del corpus analizable · muestra curada visible: {count} fragmentos{sampleNote}', {
      n: fmtInt(Number(corpusVoice?.n || 0)),
      m: fmtInt(Number(corpusVoice?.reuniones || 0)),
      count: voice.count,
      sampleNote,
    });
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
    setProfileEvidence(voice, selectedProfile?.rows || voice.rows, selectedProfile ? tr(selectedProfile.definition.label) : null, !selectedProfile);
  }

  function openVoiceProfile(voice) {
    if (!voice) return;
    renderVoiceProfile(voice);
    profileVoiceName = voice.name;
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

  const focusableInProfile = () => [...profilePanel.querySelectorAll('a[href], button:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])')]
    .map((element) => /** @type {HTMLElement} */ (element))
    .filter((element) => !element.hidden && !element.closest('[hidden]') && !element.closest('[inert]')
      && (element.getClientRects().length > 0 || (window.getComputedStyle(element).display !== 'none' && window.getComputedStyle(element).visibility !== 'hidden')));
  profilePanel.setAttribute('inert', '');
  profilePanel.addEventListener('click', (event) => {
    if (event.target === profilePanel) closeVoiceProfile();
  });
  profileClose.addEventListener('click', closeVoiceProfile);
  profilePanel.querySelectorAll('[data-voice-profile-close]').forEach((element) => element.addEventListener('click', closeVoiceProfile));
  /** @type {HTMLElement|null} */
  const profileDialogEl = profilePanel.querySelector('.voice-profile-dialog');
  profileDialogEl?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (!(event.target instanceof HTMLElement) || !event.target.matches('.voice-topic-row')) return;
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
      `${voice.toneCounts.neutral} neutral${voice.toneCounts.neutral === 1 ? '' : isEN ? 's' : 'es'}`,
    ].join(' · ');

    empty.hidden = true;
    content.hidden = false;
    detailName.textContent = voice.name;
    detailMeta.textContent = `${voice.count} ${fragWord(voice.count)} · ${voice.minYear}–${voice.maxYear}`;
    detailSummary.textContent = tr('Señales detectadas en sus fragmentos citados: {tones}.', { tones: toneSummary });
    detailQuote.textContent = wrapQuote(sample.q.text || tr('Sin texto disponible'));
    detailCitation.textContent = `— ${sample.q.participant || voice.name}, ${quoteDateLabel(sample.q) || sample.q.year || tr('fecha no especificada')}`;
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
        strong.textContent = tr('{n} filas H/D/N en el corpus analizable', { n: fmtNum(profile.n) });
        detailCorpus.append(
          strong,
          document.createTextNode(
            ' ' + tr('({m} {meetings} de 132) · H {h} / D {d} / N {n} · score medio {score} (no calibrado)', {
              m: fmtNum(profile.reuniones),
              meetings: profile.reuniones === 1 ? tr('reunión') : tr('reuniones'),
              h: fmtNum(profile.h),
              d: fmtNum(profile.d),
              n: fmtNum(profile.n_),
              score: fmtSigned(profile.score),
            })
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
    card.setAttribute('aria-label', tr('Seleccionar {name}: {count} {frag} entre {min} y {max}.', {
      name: voice.name,
      count: voice.count,
      frag: fragWord(voice.count),
      min: voice.minYear,
      max: voice.maxYear,
    }));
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
    card.querySelector('.voice-card-meta').textContent = `${voice.count} ${fragWord(voice.count)}`;
    card.querySelector('.voice-card-years').textContent = `${voice.minYear}–${voice.maxYear}`;
    ['hawkish', 'dovish', 'neutral'].forEach((tone) => {
      /** @type {HTMLElement} */ (card.querySelector(`.voice-signal-bar .${tone}`)).style.width =
        `${(voice.toneCounts[tone] / voice.count) * 100}%`;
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

  /* Intercambio de idioma en caliente: se repintan meta, tarjetas, detalle y
     el perfil si está abierto, conservando la voz y el eje seleccionados. */
  onLanguageChange(() => {
    toneLabels.hawkish = tr('hawkish (restrictiva)');
    toneLabels.dovish = tr('dovish (expansiva)');
    toneLabels.neutral = 'neutral';
    meta.textContent = tr('{voices} consejeros con citas · {comparable} con muestra apta para comparación · {curated} citas curadas', {
      voices: voices.length,
      comparable: comparableMembers,
      curated: curatedCount,
    });
    cards.forEach(({ card, voice }) => {
      card.setAttribute('aria-label', tr('Seleccionar {name}: {count} {frag} entre {min} y {max}.', {
        name: voice.name,
        count: voice.count,
        frag: fragWord(voice.count),
        min: voice.minYear,
        max: voice.maxYear,
      }));
      const metaEl = card.querySelector('.voice-card-meta');
      if (metaEl) metaEl.textContent = `${voice.count} ${fragWord(voice.count)}`;
    });
    updateDetail(activeName ? voices.find((voice) => voice.name === activeName) : null);
    if (!profilePanel.hidden && profileVoiceName) {
      const voice = voices.find((item) => item.name === profileVoiceName);
      if (voice) {
        const activeIndex = [...topicList.querySelectorAll('.voice-topic-row')]
          .findIndex((row) => row.classList.contains('is-active'));
        const activeTopicId = activeIndex >= 0
          ? getTopicProfile(voice)[activeIndex]?.definition.id
          : null;
        renderVoiceProfile(voice, activeTopicId);
      }
    }
  });
}
