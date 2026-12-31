// Secuencia sticky de proyectos: puerto 1:1 de projMetrics/projFrame/goProject de design/index.html.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const section = document.querySelector<HTMLElement>('[data-projects]');
const layers = section ? Array.from(section.querySelectorAll<HTMLElement>('[data-layer]')) : [];
const bars = section ? Array.from(section.querySelectorAll<HTMLElement>('[data-pbar]')) : [];
const texts = section ? Array.from(section.querySelectorAll<HTMLElement>('[data-ptext]')) : [];
const sticky = section?.querySelector<HTMLElement>('.sticky') ?? null;
const stage = section?.querySelector<HTMLElement>('[data-stage]') ?? null;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const n = layers.length;
let activeIdx = 0;
// En pantallas muy bajas la sección es una lista normal, sin secuencia (estilos en Projects.astro, [data-list]).
// Se decide con --vh (svh) y no con un @media: el alto del @media cambia cuando se esconde la barra del navegador
// y la sección saltaría de un modo a otro en medio del scroll.
let listMode = false;
function updateMode(): void {
  if (!section) return;
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;top:0;width:0;height:calc(100 * var(--vh));visibility:hidden';
  document.body.append(probe);
  const h = probe.offsetHeight || window.innerHeight;
  probe.remove();
  listMode = h <= (window.innerWidth < 768 ? 539 : 500);
  section.toggleAttribute('data-list', listMode);
}
updateMode();
// Solo se recalcula cuando hubo scroll o resize (antes del primer frame se fuerza uno)
let dirty = true;
window.addEventListener('scroll', () => { dirty = true; }, { passive: true });
window.addEventListener('resize', () => { updateMode(); dirty = true; });

// lead: scroll dentro de la sección antes de que quede fija (en móvil el título se va primero; en desktop es 0)
function metrics() {
  if (!section || !sticky) return null;
  const r = section.getBoundingClientRect();
  const lead = Math.max(0, -parseFloat(getComputedStyle(sticky).top) || 0);
  // Recorrido fijo real; no usa innerHeight, que cambia con la barra del navegador
  const total = section.offsetHeight - sticky.offsetHeight;
  return { r, lead, total, p: Math.max(0, Math.min(1, (-r.top - lead) / total)) };
}

// Cambia el texto visible con el mismo fade del diseño (520 ms)
function setActive(idx: number): void {
  texts.forEach((el, i) => el.setAttribute('data-active', String(i === idx)));
  if (!reduce) {
    texts[idx]?.animate(
      [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
      { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' },
    );
  }
  activeIdx = idx;
}

export function projectsFrame(): void {
  if (!dirty || listMode) return;
  dirty = false;
  const m = metrics();
  if (!m || m.r.top > window.innerHeight || m.r.bottom < 0) return;
  const pos = Math.max(0, Math.min(n - 1, m.p * (n - 1 + 0.6) - 0.3));
  const seg = Math.min(n - 2, Math.floor(pos)), f = pos - seg;
  let fe = clamp01((f - 0.15) / 0.7);
  fe = fe * fe * (3 - 2 * fe);
  layers.forEach((el, i) => {
    let ty = 100, sc = 1, sh = 0;
    if (i < seg) { ty = 0; sc = 0.9; sh = 0.55; }
    else if (i === seg) { ty = 0; sc = 1 - 0.1 * fe; sh = 0.55 * fe; }
    else if (i === seg + 1) { ty = (1 - fe) * 104; }
    el.style.transform = `translateY(${ty}%) scale(${sc})`;
    const shade = el.querySelector<HTMLElement>('[data-shade]');
    if (shade) shade.style.opacity = String(sh);
  });
  bars.forEach((el, i) => { el.style.transform = `scaleX(${i === 0 ? 1 : clamp01(seg + fe - (i - 1))})`; });
  if (stage) {
    const e = clamp01((window.innerHeight - m.r.top) / window.innerHeight);
    const ee = 1 - Math.pow(1 - e, 3);
    stage.style.transform = `scale(${0.86 + 0.14 * ee})`;
  }
  const idx = fe > 0.5 ? seg + 1 : seg;
  if (idx !== activeIdx) setActive(idx);
}

function goProject(i: number): void {
  const m = metrics();
  if (!m) return;
  const top = m.r.top + window.scrollY + m.lead;
  const p = (i + 0.3) / (n - 1 + 0.6);
  window.scrollTo({ top: top + Math.min(1, p) * m.total + (i === 0 ? 1 : 0), behavior: reduce ? 'auto' : 'smooth' });
}

section?.querySelectorAll<HTMLElement>('[data-go]').forEach((btn) => {
  btn.addEventListener('click', () => goProject(Number(btn.dataset.go)));
});
