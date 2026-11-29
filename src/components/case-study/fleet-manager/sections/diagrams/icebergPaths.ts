/** Hand-drawn geometry for the iceberg dive. Seeded, so server and client always agree. */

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

/** Seeded jitter generator: call the returned fn for a value in [-amp, amp]. */
export function jit(seed: number, amp: number) {
  const r = mulberry32(seed);
  return () => (r() * 2 - 1) * amp;
}

type Pt = readonly [number, number];
const f = (n: number) => Math.round(n * 10) / 10;

function poly(points: readonly Pt[], seed: number, amp: number, close = false) {
  const j = jit(seed, amp);
  const d = points.map(([x, y], i) => `${i ? "L" : "M"}${f(x + j())} ${f(y + j())}`).join(" ");
  return close ? `${d} Z` : d;
}

/** Berg coordinate space is 340 x 600. Waterline strip centre is y = 124. */
export const BERG_W = 340;
export const BERG_H = 600;
export const TIP_H = 104;
export const STRIP_H = 40;
export const ROW_H = 76;

const PEAK: Pt[] = [[56, 124], [82, 92], [96, 98], [136, 38], [176, 6], [192, 30], [212, 32], [246, 76], [264, 52], [284, 82], [304, 124]];
const BODY: Pt[] = [[56, 124], [20, 168], [20, 262], [38, 292], [38, 400], [90, 480], [90, 532], [170, 596], [250, 520], [250, 470], [282, 420], [282, 330], [326, 262], [326, 168], [304, 124]];

export const bergPeakD = poly(PEAK, 11, 1.1, true);
export const bergBodyD = poly(BODY, 23, 1.1, true);

/** Inner facet lines, echoing the plate. */
const FACETS: Pt[][] = [
  [[96, 98], [100, 112]],
  [[136, 38], [104, 86], [84, 118]],
  [[264, 52], [250, 72], [262, 96]],
  [[38, 292], [74, 258], [118, 258]],
  [[262, 262], [284, 262], [304, 292]],
  [[90, 480], [112, 500], [136, 500]],
  [[250, 470], [210, 470], [190, 450]],
  [[282, 420], [262, 436]],
  [[130, 540], [170, 520]],
];
export const bergFacetDs = FACETS.map((p, i) => poly(p, 40 + i, 0.8));

/** Wavy waterline, viewBox 0 0 1000 40, centre line y = 20. */
export function waveD(width: number, seed: number) {
  const j = jit(seed, 1.6);
  const step = 20;
  let d = `M0 ${f(20 + j())}`;
  for (let x = 0; x < width; x += step) {
    d += ` Q${f(x + step / 2 + j())} ${f(31 + j())} ${f(x + step)} ${f(20 + j())}`;
  }
  return d;
}

/** Leader line in a 100 x 12 box, stretched to its container. */
export function leaderLineD(seed: number) {
  const j = jit(seed, 0.9);
  return `M0 ${f(6 + j())} Q25 ${f(6 + j())} 50 ${f(6 + j())} T100 ${f(6 + j())}`;
}

/** Leader end positions as a percentage of the berg column, read from the plate (x of 1300, berg starts at 700). */
const END_X = [985, 1003, 932, 1048, 982, 1026, 992];
export const LEADER_END_PCT = END_X.map((x) => Math.round(((x - 700) / 540) * 1000) / 10);

/* ───────────── glyphs: 40 x 40, 2px stroke, ink (tip is vermilion) ───────────── */

export const GLYPHS: string[][] = [
  // tip: person at a desk with a monitor
  ["M3 34 H37", "M7 34 V27 H21 V17 H7 V27", "M14 27 V31", "M29 9 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0", "M32 15 V25 Q32 28 29 28", "M32 18 L24 21", "M30 28 V34"],
  // lack of convenience: clock hanging from a bracket
  ["M6 5 H32", "M10 5 V10", "M28 5 V10", "M7 25 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0", "M19 25 V18", "M19 25 L24 28", "M19 14 V16"],
  // information access barrier: page with a padlock
  ["M8 4 H24 L30 10 V21", "M8 4 V35 H20", "M24 4 V10 H30", "M12 13 H20", "M12 18 H25", "M12 23 H17", "M22 27 H36 V37 H22 Z", "M25 27 V24 A4 4 0 0 1 33 24 V27"],
  // support reliance: headset with a mic
  ["M7 24 V19 A13 13 0 0 1 33 19 V24", "M5 21 H10 V30 H5 Z", "M30 21 H35 V30 H30 Z", "M32 30 V34 Q32 36 28 36 H24", "M20 36 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0"],
  // usability issues: cracked phone with spark ticks
  ["M12 3 H28 Q30 3 30 5 V35 Q30 37 28 37 H12 Q10 37 10 35 V5 Q10 3 12 3 Z", "M10 18 L16 15 L21 21 L25 14 L30 19", "M18 33 H22", "M3 12 L6 14", "M3 27 L6 25", "M37 12 L34 14", "M37 27 L34 25"],
  // unmet expectations: bell with a circled X
  ["M7 31 H27", "M9 31 Q11 27 11 21 Q11 13 18 13 Q25 13 25 21 Q25 27 27 31", "M15 34 Q18 37 21 34", "M18 13 V10", "M23 10 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0", "M27 7 L33 13", "M33 7 L27 13"],
  // limited value perception: chest with three rays
  ["M5 20 Q5 12 20 12 Q35 12 35 20", "M5 20 H35 V35 H5 Z", "M5 27 H35", "M18 20 H22 V25 H18 Z", "M20 3 V7", "M11 6 L13 9", "M29 6 L27 9"],
];
