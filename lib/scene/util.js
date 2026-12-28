export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = (t) => t * t * (3 - 2 * t);
export const sstep = (a, b, x) => ease(clamp((x - a) / (b - a), 0, 1));
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/* cut from public/Floating Lotus Petal Collection.png */
export const PETALS = Array.from({ length: 16 }, (_, i) => `/petal-lotus-${i + 1}.webp`);

/* write a style only when its value has changed */
const last = new Map();
export function put(el, k, v) {
  let m = last.get(el);
  if (!m) last.set(el, (m = {}));
  if (m[k] === v) return;
  m[k] = v;
  el.style.setProperty(k, v);
}
