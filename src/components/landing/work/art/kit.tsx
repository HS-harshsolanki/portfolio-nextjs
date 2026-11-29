"use client";

import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import { motion } from "framer-motion";
import { roughLine, roughRect } from "../../art/rough";

// Drawing kit for CaseArt. Same vocabulary as StepArt (ink strokes on cream, hatch shadows,
// one vermilion accent); copied here because the art kit is read-only for this section.

export const INK = "#252222";
export const ACC = "#E4572E";
export const PAPER = "#F7F7EF";
export const SW = 3.2;
export const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];
export const FONT = "var(--font-lato), sans-serif";
export const BOX: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };

export const ReducedCtx = createContext(false);
export const HatchCtx = createContext("");
export const useStatic = () => useContext(ReducedCtx);

// Every drawing delay/duration is compressed so a scene settles within about a second.
export const T = 0.5;
export const LabelScaleCtx = createContext(1);
export const spring = (delay: number, bounce = 0.2, duration = 0.5) => ({ type: "spring" as const, duration, bounce, delay });

export function Fade({ delay = 0, dur = 0.45, x = 0, y = 0, s = 1, o = 1, children }: { delay?: number; dur?: number; x?: number; y?: number; s?: number; o?: number; children: ReactNode }) {
  const reduced = useStatic();
  return (
    <motion.g
      initial={reduced ? false : { opacity: 0, x, y, scale: s }}
      animate={{ opacity: o, x: 0, y: 0, scale: 1 }}
      transition={{ duration: dur * 0.8, delay: delay * T, ease: EASE }}
      style={BOX}
    >
      {children}
    </motion.g>
  );
}

export function Ink({ d, delay = 0, dur = 0.5, w = SW, o = 1, color = INK, dash }: { d: string; delay?: number; dur?: number; w?: number; o?: number; color?: string; dash?: string }) {
  const reduced = useStatic();
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash}
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: o }}
      transition={{ duration: dur * 0.75, delay: delay * T, ease: EASE }}
    />
  );
}

export function Txt({ x, y, size = 11, anchor = "start", fill = INK, halo = true, delay = 0, children }: { x: number; y: number; size?: number; anchor?: "start" | "middle" | "end"; fill?: string; halo?: boolean; delay?: number; children: ReactNode }) {
  return (
    <Fade delay={delay} dur={0.35}>
      <text
        x={x}
        y={y}
        textAnchor={anchor}
        dominantBaseline="central"
        fontWeight={900}
        fontSize={size}
        letterSpacing="0.08em"
        fill={fill}
        stroke={halo ? PAPER : undefined}
        strokeWidth={halo ? 4 : undefined}
        paintOrder={halo ? "stroke" : undefined}
        style={{ fontFamily: FONT }}
      >
        {children}
      </text>
    </Fade>
  );
}

// A rough rounded box with the second "doubling" pass, optional fill and hatch shadow.
export function Rect({ x, y, w, h, seed, r = 6, d = 0, fill = PAPER, color = INK, sw = 3, hatch, dur = 0.55, o = 1 }: { x: number; y: number; w: number; h: number; seed: number; r?: number; d?: number; fill?: string; color?: string; sw?: number; hatch?: boolean; dur?: number; o?: number }) {
  const hid = useContext(HatchCtx);
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      {hatch && hid && (
        <Fade delay={d}>
          <rect x={4} y={4} width={w} height={h} rx={r} fill={`url(#${hid})`} />
        </Fade>
      )}
      {fill !== "none" && (
        <Fade delay={d}>
          <path d={roughRect(w, h, seed, 1.4, r)} fill={fill} stroke="none" />
        </Fade>
      )}
      <Ink d={roughRect(w, h, seed, 1.4, r)} delay={d} dur={dur} w={sw} color={color} />
      {fill !== INK && <Ink d={roughRect(w, h, seed + 40, 2.2, r)} delay={d + 0.05} dur={dur} w={1} o={0.35} color={color} />}
    </g>
  );
}

// A secondary rule line (1.8 at 0.55), the "text" of the doodle UI.
export function Ln({ x1, y1, x2, y2, seed, d = 0, w = 2.4, o = 0.7, color = INK, dur = 0.4 }: { x1: number; y1: number; x2: number; y2: number; seed: number; d?: number; w?: number; o?: number; color?: string; dur?: number }) {
  return <Ink d={roughLine(x1, y1, x2, y2, seed, 1)} delay={d} dur={dur} w={w} o={o} color={color} />;
}

export function Dot({ cx, cy, r = 4.5, fill = INK, stroke, d = 0 }: { cx: number; cy: number; r?: number; fill?: string; stroke?: string; d?: number }) {
  const reduced = useStatic();
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? 2 : 0}
      initial={reduced ? false : { opacity: 0, scale: 0.3 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={reduced ? { duration: 0 } : { ...spring(d * T, 0.3, 0.4), opacity: { duration: 0.2, delay: d * T } }}
      style={BOX}
    />
  );
}

// An arrowhead at (x,y) pointing along `deg` (0 = right, 90 = down).
export function Head({ x, y, deg, d = 0, color = INK, o = 0.8, w = 2 }: { x: number; y: number; deg: number; d?: number; color?: string; o?: number; w?: number }) {
  const a = (deg * Math.PI) / 180;
  const p = (da: number) => `${(x - Math.cos(a + da) * 8).toFixed(1)} ${(y - Math.sin(a + da) * 8).toFixed(1)}`;
  return <Ink d={`M${p(0.5)} L${x} ${y} L${p(-0.5)}`} delay={d} dur={0.25} w={w} o={o} color={color} />;
}

// Little person: circle head plus shoulders arc (from the StepArt ripple), scalable.
export function Person({ x, y, s = 1, fill = PAPER, d = 0, o = 1 }: { x: number; y: number; s?: number; fill?: string; d?: number; o?: number }) {
  const sh = `M${x - 6.5 * s} ${y + 8 * s} Q${x - 6.5 * s} ${y + 1.5 * s} ${x} ${y + 1.5 * s} Q${x + 6.5 * s} ${y + 1.5 * s} ${x + 6.5 * s} ${y + 8 * s} Z`;
  return (
    <Fade delay={d} y={5} dur={0.35}>
      <g fill={fill} stroke={INK} strokeWidth={1.9} strokeLinejoin="round" opacity={o}>
        <circle cx={x} cy={y - 4.5 * s} r={3.8 * s} />
        <path d={sh} />
      </g>
    </Fade>
  );
}
