"use client";

import { createContext, useContext, useId, type ReactNode } from "react";
import { motion } from "framer-motion";
import { rng } from "./rough";

// ---------------------------------------------------------------------------
// Shared kit for "The Desk, Plate 01": palette, stroke grammar, hand-irregular
// path generators (deterministic), the draw-on context and the hatch/shade
// helpers. Everything is expressed in plate user units.
// ---------------------------------------------------------------------------

export const INK = "#252222";
export const G1 = "#6E6A66";
export const G2 = "#B9B5AC";
export const PAPER = "#F7F7EF";
export const DESK = "#EFEEE3";
export const TINT = "#ECEADF";
export const VERM = "#E4572E";

/** The only three stroke weights on the plate (plus 2px vermilion accents). */
export const W = { h: 0.75, c: 1.25, a: 2 } as const;
export const EASE = [0.25, 0.1, 0.25, 1] as const;
const NS = "non-scaling-stroke";

export type Pt = [number, number];

const f = (n: number) => String(Math.round(n * 10) / 10);

// ---------------------------------------------------------------------------
// Path generators
// ---------------------------------------------------------------------------
function jit(seed: number, amp: number) {
  const R = rng(seed);
  return () => (R() - 0.5) * 2 * amp;
}

/** A slightly bowed straight stroke. */
export function line(x1: number, y1: number, x2: number, y2: number, seed = 1, amp = 0.45): string {
  const j = jit(seed, amp);
  const mx = (x1 + x2) / 2 + j();
  const my = (y1 + y2) / 2 + j();
  return `M${f(x1)} ${f(y1)}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`;
}

/** Jittered polyline. */
export function poly(pts: Pt[], seed = 1, amp = 0.35, closed = false): string {
  const j = jit(seed, amp);
  return (
    pts.map(([x, y], i) => `${i ? "L" : "M"}${f(x + j())} ${f(y + j())}`).join("") + (closed ? "Z" : "")
  );
}

/** Catmull-Rom through points -> cubic beziers. */
export function smooth(pts: Pt[], o: { closed?: boolean; seed?: number; amp?: number } = {}): string {
  const { closed = false, seed = 1, amp = 0 } = o;
  const j = jit(seed, amp);
  const p = pts.map(([x, y]) => [x + (amp ? j() : 0), y + (amp ? j() : 0)] as Pt);
  const n = p.length;
  const get = (i: number): Pt => (closed ? p[((i % n) + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = get(i - 1);
    const p1 = get(i);
    const p2 = get(i + 1);
    const p3 = get(i + 2);
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return closed ? d + "Z" : d;
}

/** Points on an ellipse, optionally rotated, from angle `a0` for `sweep` degrees. */
export function ellPts(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  o: { rot?: number; a0?: number; sweep?: number; step?: number; seed?: number; amp?: number } = {},
): Pt[] {
  const { rot = 0, a0 = -100, sweep = 360, step = 20, seed = 1, amp = 0 } = o;
  const j = jit(seed, amp);
  const n = Math.max(2, Math.round(sweep / step));
  const cr = Math.cos((rot * Math.PI) / 180);
  const sr = Math.sin((rot * Math.PI) / 180);
  const out: Pt[] = [];
  for (let k = 0; k <= n; k++) {
    const a = ((a0 + (sweep * k) / n) * Math.PI) / 180;
    const x = Math.cos(a) * (rx + (amp ? j() : 0));
    const y = Math.sin(a) * (ry + (amp ? j() : 0));
    out.push([cx + x * cr - y * sr, cy + x * sr + y * cr]);
  }
  return out;
}

/** An ink ellipse drawn by hand: starts and finishes with a small overshoot. */
export function ell(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  o: { rot?: number; a0?: number; sweep?: number; step?: number; seed?: number; amp?: number } = {},
): string {
  return smooth(ellPts(cx, cy, rx, ry, { sweep: 372, amp: 0.45, ...o }));
}

/** A closed ellipse (fills / hatch clips). */
export function ellClosed(cx: number, cy: number, rx: number, ry: number, rot = 0, seed = 1, amp = 0.3): string {
  const pts = ellPts(cx, cy, rx, ry, { rot, sweep: 360, step: 24, seed, amp });
  pts.pop();
  return smooth(pts, { closed: true });
}

/** Circular arc as a smooth stroke. */
export function arc(cx: number, cy: number, r: number, a0: number, a1: number, seed = 1, amp = 0.2): string {
  const sweep = a1 - a0;
  return smooth(ellPts(cx, cy, r, r, { a0, sweep, step: Math.max(8, Math.abs(sweep) / 3), seed, amp }));
}

/** Rectangle drawn as four strokes whose corners cross (draftsman's overshoot). */
export function box(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  o: { seed?: number; over?: number; amp?: number; skip?: string } = {},
): string {
  const { seed = 1, over = 2.5, amp = 0.35, skip = "" } = o;
  const j = jit(seed, amp);
  const s: string[] = [];
  const q = (ax: number, ay: number, bx: number, by: number) =>
    `M${f(ax + j())} ${f(ay + j())}Q${f((ax + bx) / 2 + j())} ${f((ay + by) / 2 + j())} ${f(bx + j())} ${f(by + j())}`;
  if (!skip.includes("t")) s.push(q(x0 - over, y0, x1 + over, y0));
  if (!skip.includes("r")) s.push(q(x1, y0 - over, x1, y1 + over));
  if (!skip.includes("b")) s.push(q(x1 + over, y1, x0 - over, y1));
  if (!skip.includes("l")) s.push(q(x0, y1 + over, x0, y0 - over));
  return s.join("");
}

export const rectD = (x0: number, y0: number, x1: number, y1: number) =>
  `M${f(x0)} ${f(y0)}H${f(x1)}V${f(y1)}H${f(x0)}Z`;

/** Rounded rectangle (closed) with tiny irregularity. */
export function rrect(x0: number, y0: number, x1: number, y1: number, r: number): string {
  return `M${f(x0 + r)} ${f(y0)}H${f(x1 - r)}Q${f(x1)} ${f(y0)} ${f(x1)} ${f(y0 + r)}V${f(y1 - r)}Q${f(x1)} ${f(y1)} ${f(x1 - r)} ${f(y1)}H${f(x0 + r)}Q${f(x0)} ${f(y1)} ${f(x0)} ${f(y1 - r)}V${f(y0 + r)}Q${f(x0)} ${f(y0)} ${f(x0 + r)} ${f(y0)}Z`;
}

/** Capsule (finger / loop) between two points. */
export function capsule(a: Pt, b: Pt, w: number, seed = 1, amp = 0.25): string {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L;
  const uy = dy / L;
  const nx = -uy;
  const ny = ux;
  const r = w / 2;
  const pts: Pt[] = [];
  for (let k = 0; k <= 4; k++) {
    const t = -Math.PI / 2 + (k / 4) * Math.PI;
    pts.push([b[0] + ux * r * Math.cos(t) + nx * r * Math.sin(t), b[1] + uy * r * Math.cos(t) + ny * r * Math.sin(t)]);
  }
  for (let k = 0; k <= 4; k++) {
    const t = Math.PI / 2 + (k / 4) * Math.PI;
    pts.push([a[0] + ux * r * Math.cos(t) + nx * r * Math.sin(t), a[1] + uy * r * Math.cos(t) + ny * r * Math.sin(t)]);
  }
  return smooth(pts, { closed: true, seed, amp });
}

/**
 * 45deg hatch ("/" strokes) across a box. Lines satisfy x + y = c; pitch is the
 * perpendicular spacing. `span` keeps only part of the c-range, `cmax`/`cmin`
 * cap it absolutely (used for triangles).
 */
export function hatch(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  o: { pitch?: number; seed?: number; span?: [number, number]; cmin?: number; cmax?: number; amp?: number } = {},
): string {
  const { pitch = 4, seed = 1, span = [0, 1], amp = 0.35 } = o;
  const j = jit(seed, amp);
  const step = pitch * Math.SQRT2;
  const c0 = x0 + y0;
  const c1 = x1 + y1;
  const lo = Math.max(o.cmin ?? -Infinity, c0 + (c1 - c0) * span[0]);
  const hi = Math.min(o.cmax ?? Infinity, c0 + (c1 - c0) * span[1]);
  let d = "";
  for (let c = lo + step / 2; c < hi; c += step) {
    const cc = c + j();
    const xa = Math.max(x0, cc - y1);
    const xb = Math.min(x1, cc - y0);
    if (xb - xa < 1.2) continue;
    d += `M${f(xa - 0.3 + j() * 0.5)} ${f(cc - xa + 0.3)}L${f(xb + 0.3 + j() * 0.5)} ${f(cc - xb - 0.3)}`;
  }
  return d;
}

// ---------------------------------------------------------------------------
// Draw-on context
// ---------------------------------------------------------------------------
export interface DrawState {
  play: boolean;
  reduced: boolean;
  settled: boolean;
  /** user units per CSS px (used for strokes that cannot use non-scaling-stroke) */
  u: number;
  delay: number;
}
export const DrawCtx = createContext<DrawState>({ play: true, reduced: true, settled: true, u: 1, delay: 0 });

type StrokeProps = {
  d: string;
  w?: number;
  c?: string;
  fill?: string;
  opacity?: number;
  dash?: string;
};

/** Plain fine stroke (hatching, interior lines, leaders). Never animated. */
export function P({ d, w = W.h, c = G1, fill = "none", opacity, dash }: StrokeProps) {
  return (
    <path
      d={d}
      fill={fill}
      stroke={c}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash}
      opacity={opacity}
      vectorEffect={NS}
    />
  );
}

/** Object contour: draws on (pathLength) during the entrance, then settles to a non-scaling stroke. */
export function Ink({ d, w = W.c, c = INK, fill = "none", opacity }: StrokeProps) {
  const { play, reduced, settled, u, delay } = useContext(DrawCtx);
  if (reduced || settled) {
    return (
      <path
        d={d}
        fill={fill}
        stroke={c}
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={opacity}
        vectorEffect={NS}
      />
    );
  }
  return (
    <motion.path
      d={d}
      fill={fill}
      stroke={c}
      strokeWidth={w * u}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={opacity}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: play ? 1 : 0 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    />
  );
}

/** Fill only (occludes what is underneath). */
export function Fill({ d, c = PAPER }: { d: string; c?: string }) {
  return <path d={d} fill={c} stroke="none" />;
}

/** Hatching and other detail that fades in after its contour has been drawn. */
export function Fade({ children, after = 0.7 }: { children: ReactNode; after?: number }) {
  const { play, reduced, settled, delay } = useContext(DrawCtx);
  if (reduced || settled) return <g>{children}</g>;
  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: play ? 1 : 0 }}
      transition={{ duration: 0.3, delay: delay + after, ease: EASE }}
    >
      {children}
    </motion.g>
  );
}

// ---------------------------------------------------------------------------
// Cast-shadow hatching, clipped to the contour offset by (dx, dy)
// ---------------------------------------------------------------------------
export function Shade({
  d,
  dx = 4,
  dy = 5,
  rot = 0,
  r,
  seed = 1,
  pitch = 4,
  span = [0, 1],
  evenodd = false,
  cmin,
  cmax,
}: {
  d: string;
  dx?: number;
  dy?: number;
  rot?: number;
  r: number;
  seed?: number;
  pitch?: number;
  span?: [number, number];
  evenodd?: boolean;
  cmin?: number;
  cmax?: number;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <Fade>
      <clipPath id={`sh${id}`}>
        <path d={d} transform={`translate(${dx} ${dy}) rotate(${rot})`} clipRule={evenodd ? "evenodd" : "nonzero"} />
      </clipPath>
      <g clipPath={`url(#sh${id})`}>
        <P d={hatch(-r, -r, r + dx, r + dy, { pitch, seed, span, cmin, cmax })} c={G2} />
      </g>
    </Fade>
  );
}

/** Places an object at (x, y), rotated by `rot`, with its hatched shadow in the un-rotated frame. */
export function Placed({
  x,
  y,
  rot = 0,
  shade,
  children,
}: {
  x: number;
  y: number;
  rot?: number;
  shade?: Omit<Parameters<typeof Shade>[0], "rot">;
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {shade && <Shade {...shade} rot={rot} />}
      <g transform={`rotate(${rot})`}>{children}</g>
    </g>
  );
}

export const SERIF = "var(--font-lora), Georgia, 'Times New Roman', serif";
export const SANS = "var(--font-lato), system-ui, sans-serif";
export const DEVA = "'Noto Serif Devanagari', 'Kohinoor Devanagari', 'Devanagari Sangam MN', serif";

/** Tiny printed text that belongs to an object. */
export function Txt({
  x,
  y,
  size,
  children,
  family = SANS,
  weight = 400,
  fill = G1,
  anchor = "start",
  spacing = 0,
  italic = false,
  opacity,
}: {
  x: number;
  y: number;
  size: number;
  children: ReactNode;
  family?: string;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  spacing?: number;
  italic?: boolean;
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontFamily={family}
      fontWeight={weight}
      fontStyle={italic ? "italic" : "normal"}
      fill={fill}
      textAnchor={anchor}
      letterSpacing={spacing}
      opacity={opacity}
      aria-hidden="true"
    >
      {children}
    </text>
  );
}
