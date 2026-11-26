import { rng } from "../art/rough";

// ─── Copy + facts (facts from src/data/experience.ts; lines marked DRAFT are invented opinion) ───
export const COPY = {
  eyebrow: "About",
  headline: "Here’s the route.", // DRAFT
  aside: "(you asked to ride it)", // DRAFT
  meta: "13 years · 5 employers · 6 markets",
  thread: "This is Thread. It follows the line so you don’t have to.", // DRAFT
  hint: "Scroll, or drag Thread along the line.", // DRAFT
  hintMobile: "Scroll. Thread follows the line.", // DRAFT
  dragMe: "Drag me",
  resume: "The long version (PDF)",
  resumeHref: "/HarshSolanki_Resume.pdf",
  linkedin: "https://www.linkedin.com/in/harshsolanki-hs/",
  email: "mailto:harsh.solanki17@gmail.com",
};

export interface Station {
  id: string;
  years: string;
  name: string;
  role: string;
  line: string;
}

export const STATIONS: Station[] = [
  { id: "dehradun", years: "The start", name: "Dehradun", role: "Where the line begins", line: "Start of the line. Nothing complicated yet." }, // DRAFT line
  { id: "cognizant", years: "2014–2017", name: "Cognizant", role: "UX Designer · Singapore Government services", line: "Public services: everyone is a user, nobody reads the manual." }, // DRAFT line
  { id: "infosys", years: "2017–2018", name: "Infosys", role: "Senior UX Designer", line: "Ten thousand field engineers and one very busy screen." }, // DRAFT line
  { id: "fis", years: "2018–2019", name: "FIS", role: "Senior UX Designer · Commercial loan origination", line: "Banking, where every field has a regulator." }, // DRAFT line
  { id: "nice", years: "2019–2022", name: "NICE", role: "Specialist Product Designer · Contact centres (CXone)", line: "A million users, most of them mid-call." }, // DRAFT line
  { id: "bp", years: "2022–Now", name: "bp", role: "Design Lead, EU Fleet · Pune", line: "Six European markets, one interaction model." }, // DRAFT line
  { id: "fork", years: "Next stop", name: "London / EU", role: "The line forks here", line: "Open to Design Director, Principal and Lead roles." },
];
export const LAST_STATION = STATIONS.length - 1;

export interface Tag {
  id: string;
  name: string;
  short: string;
  glyph: "music" | "badminton" | "cricket" | "travel" | "lang";
  note: string;
  station: number; // hangs off this station
  x: number;
  y: number;
}

export const TAGS: Tag[] = [
  { id: "lang", name: "English + Hindi", short: "EN + HI", glyph: "lang", station: 0, x: 80, y: 292, note: "समझ (samajh): to really get it. The word I keep." }, // DRAFT
  { id: "music", name: "Music", short: "Music", glyph: "music", station: 1, x: 280, y: 420, note: "The only brief with no stakeholder review." }, // DRAFT
  { id: "cricket", name: "Cricket", short: "Cricket", glyph: "cricket", station: 2, x: 480, y: 292, note: "Patience, and strong opinions about the opening pair." }, // DRAFT
  { id: "badminton", name: "Badminton", short: "Badminton", glyph: "badminton", station: 3, x: 680, y: 420, note: "Fast feedback, no steering committee." }, // DRAFT
  { id: "travel", name: "Airports", short: "Airports", glyph: "travel", station: 4, x: 870, y: 292, note: "Free wayfinding critiques, on every layover." }, // DRAFT
];

// ─── Geometry (viewBox 1200 x 620) ───
export const VB = { w: 1200, h: 690 };
type P = [number, number];
export const STATION_PTS: P[] = [
  [80, 440],
  [280, 310],
  [480, 440],
  [680, 310],
  [870, 440],
  [1010, 310],
  [1090, 382], // the fork
];
const START: P = [22, 474];
const WP: P[] = [START, ...STATION_PTS];

interface Seg {
  c1: P;
  c2: P;
  p: P;
}

const f = (n: number) => Number(n.toFixed(1));

// Catmull-Rom through the waypoints, converted to cubic beziers, with a little
// deterministic hand-wobble on the controls.
function routeSegs(seed: number, amp: number, off: P): Seg[] {
  const R = rng(seed);
  const j = () => (R() - 0.5) * 2 * amp;
  const pts = WP.map((p) => [p[0] + off[0], p[1] + off[1]] as P);
  const n = pts.length;
  const out: Seg[] = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(n - 1, i + 2)];
    out.push({
      c1: [p1[0] + (p2[0] - p0[0]) / 5.5 + j(), p1[1] + (p2[1] - p0[1]) / 5.5 + j()],
      c2: [p2[0] - (p3[0] - p1[0]) / 5.5 + j(), p2[1] - (p3[1] - p1[1]) / 5.5 + j()],
      p: p2,
    });
  }
  return out;
}

const toD = (start: P, segs: Seg[]) =>
  `M ${f(start[0])} ${f(start[1])} ` +
  segs.map((s) => `C ${f(s.c1[0])} ${f(s.c1[1])} ${f(s.c2[0])} ${f(s.c2[1])} ${f(s.p[0])} ${f(s.p[1])}`).join(" ");

const MAIN = routeSegs(5, 2.2, [0, 0]);
export const ROUTE_D = toD(START, MAIN);
// a second, thinner pass a hair off the first: the "ink doubling" used on the cards
const ALT = routeSegs(17, 3, [1.6, 2]);
export const ROUTE_D2 = toD([START[0] + 1.6, START[1] + 2], ALT);

// The tangle: same structure as the route (so the numbers can be mixed). Smooth
// (Catmull-Rom) through zig-zag points with exaggerated tangents, so it loops like
// a scribble instead of kinking.
function tangleSegs(): { start: P; segs: Seg[] } {
  const R = rng(23);
  const pts: P[] = WP.map((_, j) => [
    60 + (j / (WP.length - 1)) * 980 + (R() - 0.5) * 110,
    (j % 2 ? 250 : 470) + (R() - 0.5) * 150,
  ]);
  const n = pts.length;
  const K = 3;
  const tan = (j: number): P => {
    const a = pts[Math.max(0, j - 1)];
    const b = pts[Math.min(n - 1, j + 1)];
    return [((b[0] - a[0]) / 5.5) * K, ((b[1] - a[1]) / 5.5) * K];
  };
  const segs: Seg[] = [];
  for (let i = 0; i < n - 1; i++) {
    const t1 = tan(i);
    const t2 = tan(i + 1);
    segs.push({
      c1: [pts[i][0] + t1[0], pts[i][1] + t1[1]],
      c2: [pts[i + 1][0] - t2[0], pts[i + 1][1] - t2[1]],
      p: pts[i + 1],
    });
  }
  return { start: pts[0], segs };
}
const TANGLE = tangleSegs();
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const mixP = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

/** q 0 = the tangle, q 1 = the route. The pull runs along the line, left to right. */
export function morphD(q: number): string {
  const kp = (j: number) => easeOut(clamp01((q - j * 0.06) / 0.55));
  const start = mixP(TANGLE.start, START, kp(0));
  const segs = MAIN.map((m, i) => {
    const t = TANGLE.segs[i];
    return {
      c1: mixP(t.c1, m.c1, kp(i)),
      c2: mixP(t.c2, m.c2, kp(i + 1)),
      p: mixP(t.p, m.p, kp(i + 1)),
    };
  });
  return toD(start, segs);
}

export const FORK_PT = STATION_PTS[STATION_PTS.length - 1];
export const BRANCH_LONDON = `M ${FORK_PT[0]} ${FORK_PT[1]} C 1122 372 1146 348 1165 322`;
export const BRANCH_EU = `M ${FORK_PT[0]} ${FORK_PT[1]} C 1122 392 1146 418 1165 446`;

// ─── Pin timeline: scroll progress <-> position along the route ───
export const PULL_END = 0.13; // tangle -> route
const P_FIRST = 0.15; // Thread arrives at the first station
const P_FORK = 0.93; // Thread arrives at the fork
const DWELL = 0.042;

export interface Timeline {
  pIn: number[];
  tOut: number[];
  pMid: number[]; // scroll progress that parks Thread on each station
}

export function buildTimeline(fracs: number[]): Timeline {
  const n = fracs.length;
  const total = Math.max(1e-6, fracs[n - 1] - fracs[0]);
  const span = P_FORK - P_FIRST - DWELL * (n - 1);
  const pIn = [0];
  const tOut = [fracs[0]];
  const pMid: number[] = [];
  let p = P_FIRST;
  for (let i = 0; i < n; i++) {
    pIn.push(p);
    tOut.push(fracs[i]);
    if (i < n - 1) {
      pMid.push(p + (i < n - 1 ? DWELL / 2 : 0));
      pIn.push(p + DWELL);
      tOut.push(fracs[i]);
      p += DWELL + (span * (fracs[i + 1] - fracs[i])) / total;
    } else {
      pMid.push(Math.min(0.99, P_FORK + 0.045));
    }
  }
  pIn.push(1);
  tOut.push(1);
  return { pIn, tOut, pMid };
}

/** piecewise-linear lookup (xs ascending) */
export function lerpTable(x: number, xs: number[], ys: number[]): number {
  if (x <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) {
    if (x <= xs[i]) {
      const d = xs[i] - xs[i - 1];
      return d <= 1e-9 ? ys[i] : ys[i - 1] + ((ys[i] - ys[i - 1]) * (x - xs[i - 1])) / d;
    }
  }
  return ys[ys.length - 1];
}

/** Rough fractions along the route before it has been measured in the browser. */
export const FALLBACK_FRACS = [0.0, 0.17, 0.35, 0.52, 0.7, 0.88, 1];

/** Two short arms for an arrowhead at (x,y) pointing along (dx,dy). */
export function arrowArms(x: number, y: number, dx: number, dy: number, len = 15): string {
  const n = Math.hypot(dx, dy) || 1;
  const ux = dx / n;
  const uy = dy / n;
  const arm = (a: number) => {
    const c = Math.cos(a);
    const sn = Math.sin(a);
    return `M ${f(x - len * (ux * c - uy * sn))} ${f(y - len * (ux * sn + uy * c))} L ${f(x)} ${f(y)}`;
  };
  return `${arm(0.55)} ${arm(-0.55)}`;
}
