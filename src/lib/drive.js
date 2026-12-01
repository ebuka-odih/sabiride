import { prefersReducedMotion } from './motion.js';

export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Moves `el` to `dist` along an SVG path, rotated to face the direction of travel. */
export function placeAlong(path, el, dist) {
  const total = path.getTotalLength();
  const d = Math.max(0, Math.min(total, dist));
  const p = path.getPointAtLength(d);
  const ahead = path.getPointAtLength(Math.min(total, d + 1.5));
  const behind = path.getPointAtLength(Math.max(0, d - 1.5));
  const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * (180 / Math.PI);
  el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) rotate(${angle}deg)`;
  return d;
}

/** Animates `place(dist)` from one distance to another; resolves on arrival or abort. */
export function driveBetween(from, to, ms, signal, place, onTick) {
  return new Promise((resolve) => {
    if (prefersReducedMotion()) { place(to); onTick?.(1); resolve(); return; }
    const t0 = performance.now();
    const frame = (now) => {
      if (signal.aborted) { resolve(); return; }
      const t = Math.min(1, (now - t0) / ms);
      place(from + (to - from) * easeInOut(t));
      onTick?.(t);
      if (t < 1) requestAnimationFrame(frame); else resolve();
    };
    requestAnimationFrame(frame);
  });
}

/** Same as placeAlong, for an SVG <g> inside the path's own <svg> (stays aligned when the SVG scales). */
export function placeAlongSvg(path, g, dist) {
  const total = path.getTotalLength();
  const d = Math.max(0, Math.min(total, dist));
  const p = path.getPointAtLength(d);
  const ahead = path.getPointAtLength(Math.min(total, d + 1.5));
  const behind = path.getPointAtLength(Math.max(0, d - 1.5));
  const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * (180 / Math.PI);
  g.setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${angle.toFixed(1)})`);
  return d;
}
