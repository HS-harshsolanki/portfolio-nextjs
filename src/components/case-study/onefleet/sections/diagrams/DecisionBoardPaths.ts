/** Hand-drawn geometry for the decision board. Seeded, so server and client always agree. */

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
const f = (n: number) => Math.round(n * 10) / 10;

type Pt = readonly [number, number];

/** Board coordinate space. Chips are HTML positioned from these numbers; arcs and lane outlines are drawn in SVG. */
export const BW = 660;
export const BOX_W = 84;
export const CHIP_X0 = 124;
export const CHIP_W = 172;
export const CHIP_H = 44;
export const CHIP_GAP = 8;
export const ROW_P = 54;
export const LANE_PAD = 10;
export const LANE_GAP = 44;

export type LaneId = "Search" | "Filter" | "Context" | "View";
/** Rows of control numbers per lane. Order is chosen so each linked pair sits one lane gap apart. */
export const LANE_ROWS: Record<LaneId, number[][]> = {
  Search: [[1, 5, 6], [4, 2, 3]],
  Filter: [[11, 13, 14], [12, 8, 9], [10, 15]],
  Context: [[7]],
  View: [[17, 18, 19], [16, 20]],
};
export const LANE_ORDER: LaneId[] = ["Search", "Filter", "Context", "View"];

const laneH = (rows: number) => LANE_PAD * 2 + (rows - 1) * ROW_P + CHIP_H;
export const LANES = (() => {
  let y = 0;
  return LANE_ORDER.map((id) => {
    const h = laneH(LANE_ROWS[id].length);
    const out = { id, y, h };
    y += h + LANE_GAP;
    return out;
  });
})();
export const BH = LANES[LANES.length - 1].y + LANES[LANES.length - 1].h;

/** Top-left of a chip by control number. */
export const CHIP_POS: Record<number, { x: number; y: number; lane: LaneId }> = {};
for (const lane of LANES) {
  LANE_ROWS[lane.id].forEach((row, r) =>
    row.forEach((n, c) => {
      CHIP_POS[n] = { x: CHIP_X0 + c * (CHIP_W + CHIP_GAP), y: lane.y + LANE_PAD + r * ROW_P, lane: lane.id };
    }),
  );
}
const top = (n: number): Pt => [CHIP_POS[n].x + CHIP_W / 2, CHIP_POS[n].y];
const bottom = (n: number): Pt => [CHIP_POS[n].x + CHIP_W / 2, CHIP_POS[n].y + CHIP_H];
const left = (n: number): Pt => [CHIP_POS[n].x, CHIP_POS[n].y + CHIP_H / 2];
const laneBox = (id: LaneId) => LANES.find((l) => l.id === id)!;

/** Wobbly quadratic from a to b with a control point; sampled and jittered like a pen line. */
function pen(a: Pt, c: Pt, b: Pt, seed: number, amp = 1.1, n = 16) {
  const r = mulberry32(seed);
  const j = () => (r() * 2 - 1) * amp;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    const x = u * u * a[0] + 2 * u * t * c[0] + t * t * b[0];
    const y = u * u * a[1] + 2 * u * t * c[1] + t * t * b[1];
    const edge = i === 0 || i === n ? 0 : 1;
    d += `${i ? "L" : "M"}${f(x + j() * edge)} ${f(y + j() * edge)} `;
  }
  return d.trim();
}
/** Two short strokes forming an arrowhead at `end`, pointing away from `from`. */
function head(from: Pt, end: Pt, seed: number) {
  const r = mulberry32(seed);
  const a = Math.atan2(end[1] - from[1], end[0] - from[0]);
  const L = 9;
  const w = (s: number) => `${f(end[0] - L * Math.cos(a + s * 0.5) + (r() - 0.5))} ${f(end[1] - L * Math.sin(a + s * 0.5) + (r() - 0.5))}`;
  return `M${w(1)} L${f(end[0])} ${f(end[1])} L${w(-1)}`;
}

export interface Arc {
  /** Matches COMBINES[i].id */
  id: string;
  d: string;
  /** Second, fainter pass. */
  d2: string;
  head?: string;
  dash?: string;
  /** The ONE vermilion element. */
  verm?: boolean;
  label?: { x: number; y: number; text: string; anchor?: "start" | "end" };
}

const mid = (a: Pt, b: Pt, dx: number, dy = 0): Pt => [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy];

const fb = laneBox("Filter");
const sb = laneBox("Search");
const siteB: [Pt, Pt] = [bottom(3), top(14)];
const cardB: [Pt, Pt] = [bottom(2), top(13)];
const hdrB: [Pt, Pt] = [bottom(10), top(7)];
const prodStart = left(4);
const prodEnd: Pt = [BOX_W + 2, fb.y + fb.h / 2 + 24];
const refStart = left(11);
const refEnd: Pt = [BOX_W + 2, sb.y + sb.h / 2 - 24];
const vA = top(17);
const vB = top(19);

export const ARCS: Arc[] = [
  {
    id: "bought",
    d: pen(siteB[0], mid(...siteB, 16), siteB[1], 11),
    d2: pen(siteB[0], mid(...siteB, 11), siteB[1], 12, 1.4),
  },
  {
    id: "cards",
    d: pen(cardB[0], mid(...cardB, -16), cardB[1], 21),
    d2: pen(cardB[0], mid(...cardB, -11), cardB[1], 22, 1.4),
  },
  {
    id: "header",
    d: pen(hdrB[0], mid(...hdrB, 18), hdrB[1], 31),
    d2: pen(hdrB[0], mid(...hdrB, 13), hdrB[1], 32, 1.4),
    verm: true,
    label: { x: hdrB[0][0] + 30, y: (hdrB[0][1] + hdrB[1][1]) / 2 + 5, text: "rename: Switch account" },
  },
  {
    id: "products",
    d: pen(prodStart, [BOX_W + 12, (prodStart[1] + prodEnd[1]) / 2 - 20], prodEnd, 41),
    d2: pen(prodStart, [BOX_W + 17, (prodStart[1] + prodEnd[1]) / 2 - 20], prodEnd, 42, 1.4),
    head: head([BOX_W + 12, (prodStart[1] + prodEnd[1]) / 2 + 30], prodEnd, 43),
  },
  {
    id: "refs",
    d: pen(refStart, [BOX_W + 26, (refStart[1] + refEnd[1]) / 2 + 20], refEnd, 51),
    d2: pen(refStart, [BOX_W + 31, (refStart[1] + refEnd[1]) / 2 + 20], refEnd, 52, 1.4),
    head: head([BOX_W + 26, (refStart[1] + refEnd[1]) / 2 - 30], refEnd, 53),
  },
  {
    id: "view",
    d: pen(vA, [(vA[0] + vB[0]) / 2, vA[1] - 46], vB, 61),
    d2: pen(vA, [(vA[0] + vB[0]) / 2, vA[1] - 40], vB, 62, 1.4),
    dash: "6 6",
    label: { x: (vA[0] + vB[0]) / 2, y: vA[1] - 28, text: "optional" },
  },
];

/** Rough rectangle outline for a lane's chip area. */
export function laneOutline(i: number): string {
  const l = LANES[i];
  const x0 = CHIP_X0 - 8;
  const x1 = BW - 2;
  const y0 = l.y + 1;
  const y1 = l.y + l.h - 1;
  const r = mulberry32(100 + i);
  const j = () => (r() - 0.5) * 3;
  const seg = (a: Pt, b: Pt) => {
    const m: Pt = [(a[0] + b[0]) / 2 + j(), (a[1] + b[1]) / 2 + j()];
    return `L${f(m[0])} ${f(m[1])} L${f(b[0] + j())} ${f(b[1] + j())}`;
  };
  return `M${f(x0 + j())} ${f(y0 + j())} ${seg([x0, y0], [x1, y0])} ${seg([x1, y0], [x1, y1])} ${seg([x1, y1], [x0, y1])} ${seg([x0, y1], [x0, y0])}`;
}
