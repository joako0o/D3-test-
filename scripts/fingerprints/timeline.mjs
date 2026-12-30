/* Huella de la línea de tiempo (SVG + ScrollTriggers): tamaño del svg, tags,
   ticks, path, etiquetas, textos y rangos de los triggers. Uso:
   node scripts/fingerprints/timeline.mjs [salida.json] */
import fs from 'node:fs';
import { launchChromium, openSite, sleep } from '../lib/chromium.mjs';
const OUT = process.argv[2] || '.shots/fp-timeline.json';
const { browser, page, errors } = await launchChromium({ width: 1440, height: 900 });
await openSite(page, 'http://127.0.0.1:8000', { settleMs: 9000 });
/* Ir a Resultados para que buildTimeline() corra (ScrollTrigger once). */
await page.evaluate(() => {
  const el = document.getElementById('stageResults');
  const y = el.getBoundingClientRect().top + window.scrollY + el.offsetHeight / 2 - 450;
  if (window.lenis?.scrollTo) window.lenis.scrollTo(y, { immediate: true, force: true });
  window.scrollTo(0, y);
  if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.update();
});
await sleep(4000);
/* Refresh explícito tras asentar animaciones: el start de un trigger depende
   de la posición del título, y si se mide a mitad del fromTo cambia 8 px. */
await page.evaluate(() => {
  if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
});
await sleep(900);
const fp = await page.evaluate(() => {
  const c = document.getElementById('timelineContainer');
  const svg = c.querySelector('svg');
  const all = [...c.querySelectorAll('*')];
  const byTag = {};
  all.forEach((el) => {
    byTag[el.tagName] = (byTag[el.tagName] || 0) + 1;
  });
  const byClass = {};
  all.forEach((el) => {
    (el.getAttribute('class') || '')
      .split(/\s+/)
      .filter(Boolean)
      .forEach((k) => {
        byClass[k] = (byClass[k] || 0) + 1;
      });
  });
  const path = svg?.querySelector('path');
  return {
    hasSvg: !!svg,
    width: svg?.getAttribute('width'),
    height: svg?.getAttribute('height'),
    viewBox: svg?.getAttribute('viewBox'),
    role: svg?.getAttribute('role'),
    ariaLabel: svg?.getAttribute('aria-label'),
    ariaDescribedBy: svg?.getAttribute('aria-describedby'),
    byTag,
    byClass,
    pathD: path?.getAttribute('d') || null,
    pathDLength: path?.getAttribute('d')?.length || 0,
    totalLength: path ? Number(path.getTotalLength().toFixed(3)) : null,
    circles: [...c.querySelectorAll('circle')].map((el) => ({
      cx: el.getAttribute('cx'),
      cy: el.getAttribute('cy'),
      r: el.getAttribute('r'),
      label: el.getAttribute('aria-label'),
      role: el.getAttribute('role'),
      tabindex: el.getAttribute('tabindex'),
    })),
    texts: [...c.querySelectorAll('text')].map((el) => el.textContent),
    lines: [...c.querySelectorAll('line')].map((el) => ({
      x1: el.getAttribute('x1'),
      x2: el.getAttribute('x2'),
      y1: el.getAttribute('y1'),
      y2: el.getAttribute('y2'),
      stroke: el.style.stroke,
    })),
    ticks: c.querySelectorAll('.tick').length,
    gradientStops: [...c.querySelectorAll('linearGradient stop')].map((el) => [
      el.getAttribute('offset'),
      el.getAttribute('stop-color'),
    ]),
    noteText: document.getElementById('timelineNote')?.textContent?.slice(0, 120) || null,
    noteHtmlLength: document.getElementById('timelineNote')?.innerHTML.length || 0,
    selected: document.getElementById('timelineSelectedYear')?.textContent,
    summary: document.getElementById('timelineSelectedSummary')?.textContent,
    composition: document.getElementById('timelineCompositionText')?.textContent,
    share: document.getElementById('timelineShareSummary')?.textContent,
    bars: ['timelineHawkish', 'timelineDovish', 'timelineNeutral'].map(
      (id) => document.getElementById(id)?.style.width
    ),
    selectOptions: [...(document.getElementById('timelineYearSelect')?.options || [])].map((o) => o.value),
    pinMinHeight: document.querySelector('.timeline-pin-wrapper')?.style.minHeight,
    detailDescribedBy: document.getElementById('timelineDetail')?.getAttribute('aria-describedby'),
    triggers: (typeof ScrollTrigger !== 'undefined' ? ScrollTrigger.getAll() : []).map((t) => [
      t.trigger?.id || t.trigger?.className || '',
      Math.round(t.start),
      Math.round(t.end),
      !!t.pin,
    ]),
    layout: (() => {
      const sels = [
        '#stageResults',
        '[data-timeline-title]',
        '#timelineNote',
        '#timelineContainer',
        '.timeline-next',
        '#timelineDetail',
        '.timeline-pin-wrapper',
        '#stageTimeline',
      ];
      return sels.map((sel) => {
        const el = document.querySelector(sel);
        if (!el) return [sel, null];
        const r = el.getBoundingClientRect();
        return [
          sel,
          {
            top: Number((r.top + window.scrollY).toFixed(1)),
            h: Number(r.height.toFixed(1)),
            w: Number(r.width.toFixed(1)),
          },
        ];
      });
    })(),
  };
});
fs.writeFileSync(OUT, JSON.stringify(fp, null, 2));
console.log(
  'svg',
  fp.width,
  fp.height,
  fp.viewBox,
  '· tags',
  JSON.stringify(fp.byTag),
  '· círculos',
  fp.circles.length,
  '· textos',
  fp.texts.length,
  '· líneas',
  fp.lines.length,
  '· ticks',
  fp.ticks
);
console.log('errores', [...new Set(errors)]);
await browser.close();
