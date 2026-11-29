/** Seeded hand-drawn path helpers for the Users section. Same seed, same wobble, server and client. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n: number) => Math.round(n * 10) / 10;

/** Smooth wobbly path through points. */
export function wobPath(pts: [number, number][], seed: number, jitter = 1.1): string {
  const r = rng(seed);
  const p = pts.map(([x, y]) => [x + (r() - 0.5) * 2 * jitter, y + (r() - 0.5) * 2 * jitter] as const);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2;
    const my = (p[i][1] + p[i + 1][1]) / 2;
    d += ` Q${f(p[i][0])} ${f(p[i][1])} ${f(mx)} ${f(my)}`;
  }
  const l = p[p.length - 1];
  return d + ` L${f(l[0])} ${f(l[1])}`;
}

/** Wobbly closed-ish loop around a centre. */
export function wobLoop(cx: number, cy: number, rx: number, ry: number, seed: number): string {
  const r = rng(seed);
  const n = 10;
  const pts: [number, number][] = [];
  for (let i = 0; i <= n + 2; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const k = 1 + (r() - 0.5) * 0.14 + i * 0.006;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return wobPath(pts, seed + 1, 0.4);
}

/** Curly brace down the left edge, `h` tall, drawn in a 22 wide box. */
export const braceD = (h: number, seed: number) =>
  wobPath(
    [
      [18, 3],
      [9, 7],
      [9, h / 2 - 12],
      [3, h / 2],
      [9, h / 2 + 12],
      [9, h - 7],
      [18, h - 3],
    ],
    seed,
    0.7
  );

/** Short arrow, 30 x 16: shaft then head. */
export const arrowShaftD = (seed: number) => wobPath([[2, 8], [10, 7], [20, 9], [27, 8]], seed, 0.6);
export const arrowHeadD = (seed: number) => wobPath([[21, 2], [27, 8], [21, 14]], seed, 0.4);

/** Zigzag clash scribble in a 56 x 40 box. */
export const clashD = (seed: number) => wobPath([[6, 8], [20, 32], [28, 8], [40, 32], [50, 10]], seed, 0.8);

/** Underline wobble, width w. */
export const underD = (w: number, seed: number) => wobPath([[2, 4], [w * 0.3, 6], [w * 0.65, 3], [w - 2, 5]], seed, 0.8);
