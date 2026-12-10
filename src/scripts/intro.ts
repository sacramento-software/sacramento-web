// Intro animada de la primera visita: puerto 1:1 de introFrame/finishIntro de design/index.html.
import { setStyle, n3 } from './dom';

const root = document.documentElement;
const q = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

let t0 = 0;
let finished = true;
let overlay: HTMLElement | null = null;
let mark: HTMLElement | null = null;
let glow: HTMLElement | null = null;
let word: HTMLElement | null = null;
let beam: HTMLElement | null = null;
let onDone: () => void = () => {};

/** Prepara la intro si el <head> la activó. Devuelve true si va a correr. */
export function initIntro(onFinish: () => void): boolean {
  if (!root.classList.contains('intro-on')) return false;
  overlay = q('[data-intro]');
  mark = q('[data-intro-mark]');
  glow = q('[data-intro-glow]');
  word = q('[data-intro-word]');
  beam = q('[data-intro-beam]');
  if (!overlay || !mark || !glow || !word || !beam) { root.classList.remove('intro-on'); return false; }
  onDone = onFinish;
  t0 = performance.now();
  finished = false;
  // Saltar: adelanta la línea de tiempo al inicio de la revelación final (click en el overlay, que incluye el botón)
  overlay.addEventListener('click', () => { const el = performance.now() - t0; if (el < 2300) t0 = performance.now() - 2300; });
  return true;
}

/** true mientras la intro tapa el hero por completo (antes de la revelación final): no hace falta animar el faro */
export function introCovering(now: number): boolean {
  return !finished && now - t0 < 2300;
}

export function introFrame(now: number): void {
  if (finished || !overlay || !mark || !glow || !word || !beam) return;
  const t = now - t0;
  const m = easeOut(clamp01(t / 600));
  setStyle(mark, 'opacity', n3(m));
  setStyle(mark, 'transform', `translateY(${n3((1 - m) * 18, 2)}px)`);
  const g = clamp01((t - 450) / 600);
  const flick = t < 950 ? (Math.sin(t * 0.07) > 0.2 ? 1 : 0.45) : 1;
  setStyle(glow, 'opacity', n3(g * flick));
  setStyle(word, 'opacity', n3(easeOut(clamp01((t - 700) / 600))));
  const r = mark.getBoundingClientRect();
  const lx = r.left + r.width * 0.51, ly = r.top + r.height * 0.305;
  const R = Math.hypot(window.innerWidth, window.innerHeight);
  const H = 2 * R * Math.tan((5 * Math.PI) / 180);
  // Tamaño fijo y posición por transform (translate + rotate sobre el centro = mismo resultado que left/top + rotate), sin invalidar layout
  setStyle(beam, 'width', n3(2 * R, 1) + 'px'); setStyle(beam, 'height', n3(H, 1) + 'px');
  setStyle(beam, 'opacity', n3(clamp01((t - 1000) / 260)));
  setStyle(beam, 'transform', `translate(${n3(lx - R, 1)}px,${n3(ly - H / 2, 1)}px) rotate(${n3(-12 + 372 * easeInOut(clamp01((t - 1000) / 1700)), 2)}deg)`);
  if (t > 2300) {
    const k = Math.pow(clamp01((t - 2300) / 850), 2.2), rad = k * (R + 120);
    const mask = `radial-gradient(circle at ${lx}px ${ly}px, transparent ${rad}px, #000 ${rad + 90}px)`;
    overlay.style.webkitMaskImage = mask;
    overlay.style.maskImage = mask;
  }
  if (t > 3200) finishIntro();
}

export function finishIntro(): void {
  if (finished) return;
  finished = true;
  try { localStorage.setItem('ss-intro-seen', '1'); } catch { /* sin storage */ }
  root.classList.remove('intro-on'); // libera el scroll, oculta el overlay y arranca la entrada del hero
  onDone();
}
