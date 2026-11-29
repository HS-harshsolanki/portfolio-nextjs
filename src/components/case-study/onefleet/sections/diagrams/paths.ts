/** Hand-drawn geometry for the hierarchy ladder. Seeded, so server and client always agree. */

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function jit(seed: number, amp: number) {
  const r = mulberry32(seed);
  return () => (r() * 2 - 1) * amp;
}
const f = (n: number) => Math.round(n * 10) / 10;

/** A slightly wobbly rectangle: four quadratic edges, corners overshoot a touch. */
export function roughRect(x: number, y: number, w: number, h: number, seed: number, amp = 1.6): string {
  const j = jit(seed, amp);
  const P = (px: number, py: number) => [f(px + j()), f(py + j())] as const;
  const a = P(x, y);
  const b = P(x + w, y);
  const c = P(x + w, y + h);
  const d = P(x, y + h);
  const mid = (p: readonly number[], q: readonly number[]) => `${f((p[0] + q[0]) / 2 + j())} ${f((p[1] + q[1]) / 2 + j())}`;
  return `M${a[0]} ${a[1]} Q${mid(a, b)} ${b[0]} ${b[1]} Q${mid(b, c)} ${c[0]} ${c[1]} Q${mid(c, d)} ${d[0]} ${d[1]} Q${mid(d, a)} ${a[0]} ${a[1]} Z`;
}

/** Elbow arrow: down from (x1,y1) to y2, then right to (x2,y2), with a small open arrowhead. */
export function roughArrow(x1: number, y1: number, x2: number, y2: number, seed: number): { shaft: string; head: string } {
  const j = jit(seed, 1.3);
  const cx = f(x1 + j());
  const shaft = `M${f(x1)} ${f(y1)} Q${cx} ${f((y1 + y2) / 2 + j())} ${cx} ${f(y2 - 14)} Q${f(x1 + 2 + j())} ${f(y2 + j())} ${f(x1 + 16)} ${f(y2 + j())} L${f(x2 - 12)} ${f(y2 + j())}`;
  const head = `M${f(x2 - 20 + j())} ${f(y2 - 7 + j())} L${f(x2 - 9)} ${f(y2)} L${f(x2 - 20 + j())} ${f(y2 + 7 + j())}`;
  return { shaft, head };
}

/** Staircase geometry in a 650 x 316 viewBox. */
export const LADDER_W = 650;
export const LADDER_H = 316;
export const BOX_W = 118;
export const BOX_H = 54;
const STEP_X = 133;
const STEP_Y = 62;
export const boxPos = (i: number) => ({ x: 6 + i * STEP_X, y: 6 + i * STEP_Y });

export const boxPaths = [0, 1, 2, 3, 4].map((i) => {
  const { x, y } = boxPos(i);
  return {
    main: roughRect(x, y, BOX_W, BOX_H, 100 + i),
    second: roughRect(x, y, BOX_W, BOX_H, 200 + i, 2.4),
    cx: x + BOX_W / 2,
    cy: y + BOX_H / 2 + 8,
  };
});

export const arrowPaths = [0, 1, 2, 3].map((i) => {
  const a = boxPos(i);
  const b = boxPos(i + 1);
  return roughArrow(a.x + BOX_W / 2, a.y + BOX_H, b.x, b.y + BOX_H / 2, 300 + i);
});
