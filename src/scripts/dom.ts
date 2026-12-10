// Escritura de estilos con caché: si el valor no cambió no se toca el DOM.
// Evita invalidar estilo/layout/raster en cada frame cuando el resultado visual es el mismo.
const cache = new WeakMap<HTMLElement, Record<string, string>>();

export function setStyle(el: HTMLElement, prop: string, value: string): void {
  let c = cache.get(el);
  if (!c) { c = {}; cache.set(el, c); }
  if (c[prop] === value) return;
  c[prop] = value;
  (el.style as unknown as Record<string, string>)[prop] = value;
}

/** Número con decimales fijos (3 por defecto): estabiliza valores que convergen de forma asintótica */
export const n3 = (x: number, d = 3): string => x.toFixed(d);
