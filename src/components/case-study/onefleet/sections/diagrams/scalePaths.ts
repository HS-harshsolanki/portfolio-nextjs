/** Hand-drawn geometry for the scale field. Seeded (mulberry32), so server and client always agree. */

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

export const W = 1000;
export const H = 420;
export const COLS = 10;
export const ROWS = 10;
export const DOTS = COLS * ROWS;
export const TRACK_X0 = 22;
export const TRACK_X1 = 962;
export const TRACK_Y = 372;
/** x of the handle for n dots (n in 0..100). */
export const handleX = (n: number) => TRACK_X0 + (n / DOTS) * (TRACK_X1 - TRACK_X0);

/** Wobbly closed ring, smoothed through edge midpoints. */
function ringPath(cx: number, cy: number, r: number, seed: number) {
  const j = jit(seed, 1);
  const n = 8;
  const pts: [number, number][] = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + j() * 0.12;
    const rr = r + j() * 1.3;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  let d = `M${f(m0[0])} ${f(m0[1])}`;
  for (let k = 0; k < n; k++) {
    const p = pts[k];
    const m = mid(p, pts[(k + 1) % n]);
    d += ` Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`;
  }
  return d + " Z";
}

export interface Dot {
  /** Fill order: column by column, so the handle's left edge matches the fill edge. */
  i: number;
  ring: string;
  blob: string;
}
export const DOT_LIST: Dot[] = Array.from({ length: DOTS }, (_, i) => {
  const c = Math.floor(i / ROWS);
  const r = i % ROWS;
  const cx = 66 + c * 92.5;
  const cy = 36 + r * 30;
  return { i, ring: ringPath(cx, cy, 13.5, 100 + i), blob: ringPath(cx, cy, 13.5, 400 + i) };
});

function poly(points: readonly (readonly [number, number])[], seed: number, amp: number, close = false) {
  const j = jit(seed, amp);
  const d = points.map(([x, y], i) => `${i ? "L" : "M"}${f(x + j())} ${f(y + j())}`).join(" ");
  return close ? `${d} Z` : d;
}

/** Frame around the grid. */
export const FRAME_D = poly([[10, 8], [330, 7], [660, 9], [990, 8], [991, 170], [990, 338], [660, 339], [330, 338], [10, 339], [9, 170]], 7, 1.6, true);
export const FRAME_D2 = poly([[12, 10], [500, 9], [988, 11], [989, 337], [500, 336], [12, 338]], 8, 2.2, true);
/** Track the handle slides along. */
export const TRACK_D = poly([[TRACK_X0, TRACK_Y], [250, TRACK_Y], [500, TRACK_Y], [750, TRACK_Y], [TRACK_X1, TRACK_Y]], 11, 1.4);
export const TRACK_D2 = poly([[TRACK_X0 + 6, TRACK_Y + 3], [500, TRACK_Y + 2], [TRACK_X1 - 4, TRACK_Y + 3]], 12, 1.2);
/** Ticks at 0, 25, 50, 75, 100 dots-percent. */
export const TICKS_D = [0, 25, 50, 75, 100].map((p, k) => poly([[handleX(p), TRACK_Y - 9], [handleX(p), TRACK_Y + 9]], 20 + k, 0.8)).join(" ");

/** Vermilion bracket handle, drawn around x = 0 so it can be translated. Serifs point left, toward the filled dots. */
export const HANDLE_D = poly([[-14, 10], [-1, 11], [1, 80], [0, 200], [-1, 330], [1, 372], [0, 390], [-14, 389]], 31, 1.2);
