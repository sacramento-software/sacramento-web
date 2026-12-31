// Haz del faro del hero: puerto 1:1 de heroFrame y del seguimiento del puntero de design/index.html.
// Gira solo (barrido) y sigue al mouse o al dedo. Bajo 640px el haz tiene largo y desenfoque fijos (más liviano).
import { setStyle, n3 } from './dom';

const BEAM_SPEED_S = 7; // beamSpeed del diseño
const FOLLOW_MS = 2500; // cuánto sigue apuntando al último punto antes de volver al barrido
const TOUCH_RELEASE_MS = 900; // ídem, al soltar el dedo
const small = matchMedia('(max-width:639px)');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const hero = document.querySelector<HTMLElement>('[data-hero]');
const lamp = document.querySelector<HTMLElement>('[data-hero-lamp]');
const beam = document.querySelector<HTMLElement>('[data-hero-beam]');
const glow = document.querySelector<HTMLElement>('[data-hero-glow]');
const words = hero ? Array.from(hero.querySelectorAll<HTMLElement>('[data-word]')) : [];
const lits = words.map((w) => w.querySelector<HTMLElement>('[data-lit]'));

let pointer: { x: number; y: number; t: number } | null = null;
let t0 = performance.now();
let beamAng: number | null = null;
let beamBoost = 0;
let beamReach = 0;

// Con reduced-motion no se sigue al mouse: el haz queda en su posición de barrido
if (!reduce) {
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'touch') pointer = { x: e.clientX, y: e.clientY, t: performance.now() };
  }, { passive: true });
  document.addEventListener('mouseout', (e) => { if (!e.relatedTarget) pointer = null; });
  // Dedo: eventos touch (no pointer) porque siguen llegando mientras la página se desplaza; passive no frena el scroll
  const onTouch = (e: TouchEvent) => {
    const f = e.touches[0];
    if (f) pointer = { x: f.clientX, y: f.clientY, t: performance.now() };
  };
  const onRelease = () => { if (pointer) pointer.t = performance.now() - FOLLOW_MS + TOUCH_RELEASE_MS; };
  window.addEventListener('touchstart', onTouch, { passive: true });
  window.addEventListener('touchmove', onTouch, { passive: true });
  window.addEventListener('touchend', onRelease, { passive: true });
  window.addEventListener('touchcancel', onRelease, { passive: true });
}

/** Reinicia la fase del barrido (se llama al terminar la intro) */
export function resetBeamClock(): void { t0 = performance.now(); }

const wrap = (a: number) => ((a % 360) + 540) % 360 - 180;
const rad2deg = 180 / Math.PI;

export function heroFrame(now: number): void {
  if (!hero || !lamp || !beam || !words.length) return;
  const mobile = small.matches;
  const hr = hero.getBoundingClientRect();
  if (hr.bottom < 0) return;
  const lr = lamp.getBoundingClientRect();
  const lx = lr.left - hr.left, ly = lr.top - hr.top;
  const angs: number[] = [], dists: number[] = [];
  let mn = 999, mx = -999;
  for (const w of words) {
    const r = w.getBoundingClientRect();
    const wx = r.left + r.width / 2 - hr.left, wy = r.top + r.height / 2 - hr.top;
    const a = Math.atan2(-(wy - ly), -(wx - lx)) * rad2deg;
    angs.push(a); mn = Math.min(mn, a); mx = Math.max(mx, a);
    dists.push(Math.hypot(wx - lx, wy - ly) - r.width / 2);
  }
  const period = BEAM_SPEED_S * 1000, mid = (mn + mx) / 2, amp = (mx - mn) / 2 + 6;
  const tt = reduce ? 0 : now - t0;
  const sweep = mid + amp * Math.cos((2 * Math.PI * tt) / period);
  const ptr = pointer;
  const follow = !!ptr && now - ptr.t < FOLLOW_MS && ptr.y < hr.bottom;
  let target = sweep, dist = 0;
  if (follow && ptr) {
    const px = ptr.x - hr.left, py = ptr.y - hr.top;
    target = Math.atan2(-(py - ly), -(px - lx)) * rad2deg;
    dist = Math.hypot(px - lx, py - ly);
  }
  if (beamAng == null) beamAng = target;
  // Sigue rápido al mouse; al quedar quieto vuelve suave al barrido automático
  beamAng = wrap(beamAng + wrap(target - beamAng) * (follow ? 0.14 : 0.04));
  beamBoost += ((follow ? 1 : 0) - beamBoost) * 0.08;
  const th = beamAng;
  // Alcance: barrido = hasta el borde; siguiendo = hasta el puntero (suavizado)
  const Rfull = Math.max(700, lx + 120), b = beamBoost;
  if (follow) beamReach = dist;
  const reach = Math.max(60, beamReach || Rfull);
  // En móvil el largo no cambia: redimensionar un elemento desenfocado en cada frame es caro
  const R = mobile ? Rfull : Rfull + (reach - Rfull) * b;
  const H = 2 * R * Math.tan(((7 - 1.5 * b) * Math.PI) / 180);
  // Intensidad: más lejos el puntero = haz más intenso; cerca = tenue
  let far = Math.max(0, Math.min(1, (reach - 60) / (mobile ? 320 : 640)));
  far = far * far * (3 - 2 * far);
  // level: 1 = barrido normal; siguiendo va de 0.1 (puntero pegado al faro) a 1 (lejos)
  const level = 1 + ((0.1 + 0.9 * far) - 1) * b;
  setStyle(beam, 'opacity', n3(level));
  // En modo claro no se aclara al seguir el mouse: un haz más brillante se pierde contra el fondo celeste
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const boostLight = dark ? 0.7 * far * b : 0;
  setStyle(beam, 'filter', mobile ? 'blur(4px)' : `blur(${n3(5 - 2 * b)}px) brightness(${n3(1 + boostLight)})`);
  // La lámpara del faro también se atenúa cuando el puntero está cerca
  if (glow) setStyle(glow, 'opacity', n3(1 + ((0.25 + 0.75 * far) - 1) * b));
  setStyle(beam, 'width', n3(R, 1) + 'px'); setStyle(beam, 'height', n3(H, 1) + 'px');
  // Posición por transform (translate + rotate sobre su origen 100% 50%, equivalente a left/top + rotate): no invalida layout
  setStyle(beam, 'transform', `translate(${n3(lx - R, 1)}px,${n3(ly - H / 2, 1)}px) rotate(${n3(th, 2)}deg)`);
  // Solo se iluminan las palabras que el haz alcanza
  lits.forEach((lit, i) => {
    if (!lit) return;
    let k = Math.max(0, 1 - Math.abs(wrap(th - angs[i])) / 6.5);
    k = k * k * (3 - 2 * k);
    k *= Math.max(0, Math.min(1, (R - dists[i]) / 80)) * Math.min(1, level + 0.2);
    setStyle(lit, 'opacity', n3(k));
  });
}
