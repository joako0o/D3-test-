import { wrapQuote } from '../core/utils.js';

export const getSourceUrl = (source) => {
  if (!source) return '';
  try {
    const url = new URL(source);
    return url.protocol === 'https:' && url.hostname === 'www.bcentral.cl' ? url.href : '';
  } catch {
    return '';
  }
};

const formatEvidenceDate = (date) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || ''))) return 'Fecha no especificada';
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return 'Fecha no especificada';
  return new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(parsed);
};

export const renderCompactMeetingEvidence = (documentRef, quote) => {
  const date = quote?.formatted_date || formatEvidenceDate(quote?.date);
  const fields = {
    activeMeetingDate: quote ? date : '—',
    activeMeetingMeta: quote ? 'Acta de Reunión de Política Monetaria' : '',
    activeMeetingQuote: quote?.text ? wrapQuote(quote.text) : 'Selecciona una intervención atribuida en el perfil para ver su acta.',
    activeMeetingCitation: quote ? `— ${quote.participant || 'Participante no identificado'}, ${date}` : '',
  };
  for (const [id, value] of Object.entries(fields)) {
    const element = documentRef.getElementById(id);
    if (element) element.textContent = value;
  }
  const sourceLink = documentRef.getElementById('activeActSourceLink');
  const sourceUrl = getSourceUrl(quote?.source);
  if (!sourceLink) return;
  sourceLink.hidden = !sourceUrl;
  if (sourceUrl) sourceLink.href = sourceUrl;
  else sourceLink.removeAttribute('href');
};

export function revealSelectedAct(list, button, axis = 'vertical') {
  if (axis === 'horizontal') {
    const listBox = list.getBoundingClientRect();
    const buttonBox = button.getBoundingClientRect();
    if (buttonBox.left < listBox.left) list.scrollLeft += buttonBox.left - listBox.left;
    else if (buttonBox.right > listBox.right) list.scrollLeft += buttonBox.right - listBox.right;
    return;
  }
  const listBox = list.getBoundingClientRect();
  const buttonBox = button.getBoundingClientRect();
  if (buttonBox.top < listBox.top) list.scrollTop += buttonBox.top - listBox.top;
  else if (buttonBox.bottom > listBox.bottom) list.scrollTop += buttonBox.bottom - listBox.bottom;
}

export function initActBrowser({ quotes = [], windowRef = window } = {}) {
  const documentRef = windowRef.document;
  if (!documentRef.getElementById('activeMeetingEvidence')) return;

  const renderRequestedEvidence = (detail = {}) => {
    const quote = detail.quoteId
      ? quotes.find((item) => item.id === detail.quoteId)
      : quotes.find((item) => item.date === detail.date
        && (!detail.participant || item.participant === detail.participant));
    const exactMatch = quote && (!detail.date || quote.date === detail.date);
    renderCompactMeetingEvidence(documentRef, exactMatch ? quote : null);
    windowRef.__pendingVoiceEvidence = null;
  };

  const pendingEvidence = windowRef.__pendingVoiceEvidence;
  const selectedParticipant = documentRef.getElementById('voiceDetailName')?.textContent.trim();
  const initialQuote = pendingEvidence?.quoteId
    ? quotes.find((item) => item.id === pendingEvidence.quoteId)
    : quotes.find((item) => item.participant === selectedParticipant && getSourceUrl(item.source))
      || quotes.find((item) => getSourceUrl(item.source));
  renderCompactMeetingEvidence(documentRef, initialQuote || null);
  if (pendingEvidence) renderRequestedEvidence(pendingEvidence);
  windowRef.addEventListener('open-act-date', (event) => renderRequestedEvidence(event.detail));
}
