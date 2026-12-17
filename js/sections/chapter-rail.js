/* chapter-rail.js — el índice discreto de capítulos (columna derecha).
 *
 * Una barra con siete destinos fijos (La reunión → Cierre). Aparece cuando la
 * lectura sale de la portada y se queda: es la salida de emergencia que pide
 * cualquier scrollytelling largo (si te pierdes, sabes dónde estás y puedes
 * saltar). En móvil se convierte en una tira inferior con scroll horizontal.
 *
 * Accesibilidad: los enlaces son anclas reales (`href="#stage…"`), el capítulo
 * activo se marca con `aria-current="location"`. El foco del teclado salta a la
 * sección destino (la sección tiene `tabindex="-1"` puesto desde aquí, no en el
 * HTML, para no contaminar el outline de la página).
 *
 * Se enciende con `hidden = false` cuando la primera sección numerada entra en
 * pantalla; antes el índice no tiene sentido porque no hay nada que señalar.
 */
export function initChapterRail({ lenis } = {}) {
  const rail = document.getElementById('chapterRail');
  if (!rail) return;

  const links = Array.from(rail.querySelectorAll('[data-chapter]'));
  if (!links.length) return;

  rail.hidden = false;

  const entries = links
    .map((link) => {
      const id = link.dataset.chapter;
      const section = document.getElementById(id);
      if (!section) return null;
      section.setAttribute('tabindex', '-1');
      link.addEventListener('click', (event) => {
        /* El salto lo hace Lenis (scroll suave, respeta reduced-motion por su
           duración 0) cuando existe; si no, el ancla nativa del navegador. El
           foco del teclado va a la sección para que el siguiente Tab siga ahí. */
        event.preventDefault();
        if (lenis && typeof lenis.scrollTo === 'function') {
          lenis.scrollTo(section, { offset: -8 });
        } else {
          section.scrollIntoView({ behavior: 'auto' });
        }
        section.focus({ preventScroll: true });
      });
      return { link, section };
    })
    .filter(Boolean);

  if (!entries.length) return;

  const list = rail.querySelector('.chapter-rail-list');
  const setActive = (id) => {
    links.forEach((link) => {
      const active = link.dataset.chapter === id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
      /* En móvil la tira hace scroll horizontal y el capítulo activo puede
         quedar fuera de vista: se desplaza la lista (no la página) para
         mantenerlo visible. `list.scrollLeft` se calcula a mano porque
         `scrollIntoView` arrastraría también el documento. */
      if (active && list && list.scrollWidth > list.clientWidth) {
        const linkLeft = link.offsetLeft - list.offsetLeft;
        const max = list.scrollWidth - list.clientWidth;
        const target = Math.max(0, Math.min(max, linkLeft - (list.clientWidth - link.offsetWidth) / 2));
        if (Math.abs(list.scrollLeft - target) > 4) list.scrollLeft = target;
      }
    });
  };

  const visibleSections = new Set();
  const updateVisibility = () => {
    rail.classList.toggle('is-visible', visibleSections.size > 0);
  };

  const observer = new IntersectionObserver(
    (records) => {
      records.forEach((record) => {
        if (record.isIntersecting) visibleSections.add(record.target.id);
        else visibleSections.delete(record.target.id);
      });
      updateVisibility();

      /* El capítulo activo es la sección más visible de las que cruzan la
         franja central. `entries` viene en orden de creación (~orden del DOM),
         así que sirve de desempate estable. Si ningún capítulo cruza la franja
         (entre dos secciones) se conserva el último activo. */
      const visible = records.filter((record) => record.isIntersecting);
      if (!visible.length) return;
      const best = visible.slice().sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      setActive(best.target.id);
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: [0, 0.25, 0.5, 0.75, 1],
    }
  );

  entries.forEach(({ section }) => observer.observe(section));
  setActive(entries[0].link.dataset.chapter);
}
