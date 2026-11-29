"use client";

import { useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import { roughEllipse, roughLine, roughRect, roughStrike } from "../../art/rough";
import { ACC, BOX, LabelScaleCtx, T, HatchCtx, Dot, EASE, Fade, Head, INK, Ink, Ln, PAPER, ReducedCtx, Rect, Txt } from "./kit";

// One hand-inked scene per case, drawn on a 480x400 sheet. The essential drawing sits inside the
// central 480x300 band (y 50..350) so a wide card can crop the top and bottom without losing it;
// the bleed above and below carries the dot/bar motif from the impact numbers. The base scene
// persists; each lens (the call / who I brought along / what changed) inks a strip underneath it.
// Exactly one vermilion object is visible in any lens state.

export type CaseId = 0 | 1 | 2 | 3 | 4;
export type Lens = 0 | 1 | 2;

export const ART_LABELS: Record<CaseId, string> = {
  0: "Four separate product boxes converging onto one shared bpCore foundation, inside a single platform frame.",
  1: "One restriction profile card with arrows to eight fuel cards, a preview of its effect, and one card flagged as an exception.",
  2: "Three portrait phones, the centre one showing three answers: how much is left, what to do, what was bought, with a fleet manager beside them.",
  3: "A seven-stage method loop feeding a kit of buttons, a toggle, chips and tokens: the Helix method into the bpCore components.",
  4: "An owner and a buyer connected through a consent lock, a house and a phone, with the broker crossed out.",
};

const Lbl = ({ children, size = 11, ...p }: { x: number; y: number; size?: number; anchor?: "start" | "middle" | "end"; fill?: string; halo?: boolean; delay?: number; children: ReactNode }) => {
  const k = useContext(LabelScaleCtx);
  return (
    <Txt size={Math.round(size * 1.08 * k * 10) / 10} {...p}>
      {children}
    </Txt>
  );
};

const rule = (x: number, y: number, ws: number[], seed: number, d = 0.2, gap = 11, o = 0.7) =>
  ws.map((w, i) => <Ln key={i} x1={x} y1={y + i * gap} x2={x + w} y2={y + i * gap} seed={seed + i} d={d + i * 0.06} o={o} />);

// A filled shape with no outline (paper, or the accent), recoloured through style so it can ease.
function Fill({ d, fill = PAPER, delay = 0, tx = 0, ty = 0, o = 1 }: { d: string; fill?: string; delay?: number; tx?: number; ty?: number; o?: number }) {
  return (
    <Fade delay={delay}>
      <path d={d} transform={`translate(${tx} ${ty})`} style={{ fill, transition: "fill .3s" }} stroke="none" opacity={o} />
    </Fade>
  );
}

function Num({ x, y, n, d = 0, fill = PAPER }: { x: number; y: number; n: number; d?: number; fill?: string }) {
  return (
    <g>
      <Dot cx={x} cy={y} r={10.5} fill={fill} stroke={INK} d={d} />
      <Lbl x={x} y={y + 0.5} anchor="middle" size={10.5} halo={false} fill={fill === INK ? PAPER : INK} delay={d + 0.1}>{n}</Lbl>
    </g>
  );
}

function Toggle({ x, y, on, seed, d = 0, w = 36, h = 18 }: { x: number; y: number; on?: boolean; seed: number; d?: number; w?: number; h?: number }) {
  return (
    <g>
      <Rect x={x} y={y} w={w} h={h} seed={seed} r={h / 2} fill={on ? INK : PAPER} d={d} sw={2.2} />
      <Dot cx={on ? x + w - h / 2 - 1 : x + h / 2 + 1} cy={y + h / 2} r={h / 2 - 4} fill={on ? PAPER : INK} d={d + 0.2} />
    </g>
  );
}

// A little person (head, shoulders, hatch shade). `y` is the head centre.
function Figure({ x, y, s = 1, d = 0, vest, phone }: { x: number; y: number; s?: number; d?: number; vest?: boolean; phone?: boolean }) {
  const hid = useContext(HatchCtx);
  const r = 8 * s;
  const body = `M${x - 16 * s} ${y + 46 * s} Q${x - 16 * s} ${y + 14 * s} ${x} ${y + 14 * s} Q${x + 16 * s} ${y + 14 * s} ${x + 16 * s} ${y + 46 * s} Z`;
  return (
    <g>
      {hid && <Fill d={body} fill={`url(#${hid})`} tx={3} ty={3} delay={d} />}
      <Fill d={body} delay={d} />
      <Fill d={`M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`} delay={d} />
      <Ink d={body} delay={d} dur={0.5} w={2.6} />
      <Ink d={`M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`} delay={d + 0.1} dur={0.45} w={2.6} />
      <Ink d={`M${x - 5 * s} ${y + 14.5 * s} Q${x} ${y + 21 * s} ${x + 5 * s} ${y + 14.5 * s}`} delay={d + 0.3} dur={0.3} w={1.8} o={0.7} />
      {vest && (
        <>
          <Ink d={roughLine(x - 9 * s, y + 24 * s, x - 9 * s, y + 46 * s, 5, 0.8)} delay={d + 0.4} dur={0.3} w={1.8} o={0.7} />
          <Ink d={roughLine(x + 9 * s, y + 24 * s, x + 9 * s, y + 46 * s, 6, 0.8)} delay={d + 0.45} dur={0.3} w={1.8} o={0.7} />
        </>
      )}
      {phone && (
        <>
          <Ink d={`M${x + 12 * s} ${y + 30 * s} Q${x + 22 * s} ${y + 34 * s} ${x + 24 * s} ${y + 22 * s}`} delay={d + 0.4} dur={0.3} w={2.2} />
          <Rect x={x + 18 * s} y={y + 6 * s} w={14 * s} h={22 * s} seed={77} r={3} d={d + 0.5} sw={2} />
        </>
      )}
    </g>
  );
}

// Dot/bar motif from the impact numbers: a quiet dotted line in the bleed above and a bar line below.
function Bleed() {
  return (
    <g>
      {Array.from({ length: 19 }).map((_, i) => (
        <Dot key={i} cx={30 + i * 24.5} cy={24} r={i % 6 === 0 ? 3.2 : 2} d={0.05 + i * 0.02} fill={INK} />
      ))}
      <g opacity={0.3}>
        <Ln x1={30} y1={376} x2={170} y2={376} seed={901} d={0.2} w={2.2} o={1} />
        <Ln x1={190} y1={376} x2={310} y2={376} seed={902} d={0.3} w={2.2} o={1} />
        <Ln x1={330} y1={376} x2={450} y2={376} seed={903} d={0.4} w={2.2} o={1} />
      </g>
    </g>
  );
}

const Present = ({ lens, children }: { lens: Lens; children: ReactNode }) => (
  <AnimatePresence>
    <motion.g key={lens} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
      {children}
    </motion.g>
  </AnimatePresence>
);

const tick = (x: number, y: number) => `M${x} ${y} L${x + 7} ${y + 8} L${x + 22} ${y - 12}`;

// Every scene carries exactly ONE vermilion object in its base drawing; the three lens strips below
// the scene are ink only, so the accent never doubles up.
const pinPath = (cx: number, cy: number, s: number) => `M${cx} ${cy + 12 * s} L${cx - 7 * s} ${cy} A${7 * s} ${7 * s} 0 1 1 ${cx + 7 * s} ${cy} Z`;
const lockShackle = (x: number, y: number) => `M${x} ${y} v-9 a10 10 0 0 1 20 0 v9`;
const ring = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

// ─────────────────────────── 01 OneFleet ───────────────────────────
const PRODUCTS = ["CARDS", "BILLING", "USERS", "SITES"];
const TILT = [-1.8, 1.4, -1.1, 1.7];

function Glyph01({ i, x, y }: { i: number; x: number; y: number }) {
  const g = (d: string) => <Ink d={d} delay={0.4 + i * 0.1} w={2.2} />;
  return (
    <g transform={`translate(${x} ${y})`}>
      {i === 0 && g("M2 4 H26 V22 H2 Z M2 10 H26 M6 17 H12")}
      {i === 1 && g("M5 2 H21 V24 H5 Z M9 9 H17 M9 14 H17 M9 19 H14")}
      {i === 2 && g("M13 2 a5 5 0 1 0 0.01 0 M3 24 Q3 13 13 13 Q23 13 23 24")}
      {i === 3 && g("M13 25 L5 12 A9 9 0 1 1 21 12 Z M13 8 a2.6 2.6 0 1 0 0.01 0")}
    </g>
  );
}

// The distinct little interface inside each product box (x, y = card top-left; card is 100 x 118).
function ProductUi({ i, x, y }: { i: number; x: number; y: number }) {
  const d = 0.5 + i * 0.12;
  if (i === 0)
    return (
      <g>
        <Rect x={x + 16} y={y + 42} w={78} h={44} seed={301} r={6} d={d} sw={2.2} hatch />
        <Rect x={x + 8} y={y + 48} w={78} h={44} seed={302} r={6} d={d + 0.1} sw={2.4} />
        <Rect x={x + 16} y={y + 56} w={20} h={14} seed={303} r={3} d={d + 0.2} sw={1.8} />
        <Ln x1={x + 16} y1={y + 80} x2={x + 70} y2={y + 80} seed={304} d={d + 0.3} w={2.2} />
        <Dot cx={x + 72} cy={y + 62} r={3.4} d={d + 0.3} />
        <Ln x1={x + 10} y1={y + 104} x2={x + 62} y2={y + 104} seed={305} d={d + 0.35} w={2} o={0.45} />
      </g>
    );
  if (i === 1)
    return (
      <g>
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <Ln x1={x + 10} y1={y + 48 + k * 14} x2={x + 52} y2={y + 48 + k * 14} seed={310 + k} d={d + k * 0.07} w={2.4} />
            <Ln x1={x + 66} y1={y + 48 + k * 14} x2={x + 90} y2={y + 48 + k * 14} seed={315 + k} d={d + k * 0.07} w={3} o={0.9} />
          </g>
        ))}
        <Ln x1={x + 10} y1={y + 90} x2={x + 90} y2={y + 90} seed={320} d={d + 0.3} w={1.8} o={0.55} />
        <Rect x={x + 54} y={y + 95} w={36} h={16} seed={321} r={8} fill={INK} d={d + 0.35} sw={2} />
        <Ln x1={x + 10} y1={y + 103} x2={x + 38} y2={y + 103} seed={322} d={d + 0.4} w={2} o={0.45} />
      </g>
    );
  if (i === 2)
    return (
      <g>
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <Dot cx={x + 18} cy={y + 52 + k * 20} r={6} fill={PAPER} stroke={INK} d={d + k * 0.08} />
            <Ln x1={x + 31} y1={y + 49 + k * 20} x2={x + 66} y2={y + 49 + k * 20} seed={330 + k} d={d + k * 0.08} w={2.4} />
            <Ln x1={x + 31} y1={y + 58 + k * 20} x2={x + 52} y2={y + 58 + k * 20} seed={335 + k} d={d + k * 0.08} w={1.8} o={0.45} />
            <Rect x={x + 72} y={y + 46 + k * 20} w={18} h={11} seed={340 + k} r={5.5} fill={k === 1 ? INK : PAPER} d={d + k * 0.08} sw={1.8} />
          </g>
        ))}
        <Ln x1={x + 10} y1={y + 108} x2={x + 56} y2={y + 108} seed={345} d={d + 0.4} w={2} o={0.45} />
      </g>
    );
  return (
    <g>
      <Rect x={x + 10} y={y + 42} w={80} h={54} seed={350} r={6} d={d} sw={2.2} hatch />
      <Ln x1={x + 10} y1={y + 62} x2={x + 90} y2={y + 62} seed={351} d={d + 0.1} w={1.8} o={0.5} />
      <Ln x1={x + 10} y1={y + 80} x2={x + 90} y2={y + 80} seed={352} d={d + 0.12} w={1.8} o={0.5} />
      <Ln x1={x + 36} y1={y + 42} x2={x + 36} y2={y + 96} seed={353} d={d + 0.14} w={1.8} o={0.5} />
      <Ln x1={x + 64} y1={y + 42} x2={x + 64} y2={y + 96} seed={354} d={d + 0.16} w={1.8} o={0.5} />
      <Fill d={pinPath(x + 50, y + 58, 1.1)} delay={d + 0.3} />
      <Ink d={pinPath(x + 50, y + 58, 1.1)} delay={d + 0.3} dur={0.45} w={2.2} />
      <Dot cx={x + 50} cy={y + 58} r={2.4} d={d + 0.5} />
      <Ln x1={x + 10} y1={y + 106} x2={x + 60} y2={y + 106} seed={355} d={d + 0.4} w={2} o={0.45} />
    </g>
  );
}

function Art01({ lens }: { lens: Lens }) {
  const layer = roughRect(424, 34, 61, 1.4, 8);
  return (
    <g>
      {/* one platform frame */}
      <Rect x={16} y={64} w={448} h={236} seed={63} r={14} fill="none" sw={3.2} dur={0.8} />
      <Rect x={34} y={52} w={132} h={22} seed={64} r={11} fill={INK} sw={2.2} d={0.2} />
      <Lbl x={100} y={63.5} anchor="middle" size={10.5} fill={PAPER} halo={false} delay={0.4}>ONE PLATFORM</Lbl>

      {/* four separate vertical products, each its own little interface */}
      {PRODUCTS.map((p, i) => {
        const x = 28 + i * 108;
        const y = 80;
        return (
          <g key={p}>
            <g transform={`rotate(${TILT[i]} ${x + 50} ${y + 59})`}>
              <Rect x={x} y={y} w={100} h={118} seed={11 + i * 7} r={8} hatch d={0.15 + i * 0.12} sw={2.4} />
              <Glyph01 i={i} x={x + 8} y={y + 8} />
              <Lbl x={x + 42} y={y + 22} size={10.5} delay={0.6 + i * 0.1}>{p}</Lbl>
              <ProductUi i={i} x={x} y={y} />
            </g>
            <Ln x1={x + 50} y1={y + 124} x2={x + 50} y2={y + 134} seed={120 + i} d={1 + i * 0.08} w={2.4} o={0.9} />
            <Head x={x + 50} y={y + 138} deg={90} d={1.15 + i * 0.08} o={0.9} w={2.4} />
          </g>
        );
      })}

      {/* the shared foundation: the bpCore layer (the accent) over a night FOUNDATION bar */}
      <g transform="translate(28 222)">
        <Fill d={layer} />
        <Fill d={layer} fill={ACC} delay={0.9} />
        <Ink d={layer} delay={0.9} dur={0.5} w={2.6} />
        <Ink d={roughRect(424, 34, 101, 2.2, 8)} delay={0.95} dur={0.5} w={1} o={0.35} />
      </g>
      <Lbl x={42} y={239} size={12} halo={false} delay={1.2}>bpCore</Lbl>
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <Rect key={k} x={124 + k * 54} y={229} w={46} h={20} seed={140 + k} r={5} d={1.2 + k * 0.06} sw={2.2} />
      ))}
      <Rect x={28} y={266} w={424} h={26} seed={62} r={8} fill={INK} d={1.3} sw={2.4} />
      <Lbl x={240} y={279.5} anchor="middle" size={11} fill={PAPER} halo={false} delay={1.6}>FOUNDATION</Lbl>
      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k}>
          <Dot cx={46 + k * 14} cy={279} r={2.6} fill={PAPER} d={1.7 + k * 0.05} />
          <Dot cx={434 - k * 14} cy={279} r={2.6} fill={PAPER} d={1.7 + k * 0.05} />
        </g>
      ))}

      {/* lens strip */}
      <Present lens={lens}>
        {lens === 0 && (
          <>
            <Num x={52} y={324} n={1} d={0.2} fill={INK} />
            <Lbl x={70} y={324} size={10.5} delay={0.35}>BUILD THE FOUNDATION</Lbl>
            <Ink d={roughLine(236, 324, 262, 324, 3, 1)} delay={0.6} w={2} o={0.8} />
            <Head x={264} y={324} deg={0} d={0.8} o={0.8} />
            <Num x={290} y={324} n={2} d={0.7} />
            <Lbl x={308} y={324} size={10.5} delay={0.85}>THEN THE SCREENS</Lbl>
          </>
        )}
        {lens === 1 && (
          <>
            {[0, 1, 2, 3, 4].map((k) => (
              <g key={k}>
                <Fill d={ring(53 + k * 22, 322, 7)} delay={0.1 + k * 0.07} />
                <Ink d={ring(53 + k * 22, 322, 7)} delay={0.1 + k * 0.07} dur={0.3} w={2} />
              </g>
            ))}
            <Lbl x={46} y={342} size={10} delay={0.5}>5 TO 12 DESIGNERS</Lbl>
            <Ink d={roughLine(172, 322, 202, 322, 4, 1)} delay={0.6} w={2} o={0.8} />
            <Head x={204} y={322} deg={0} d={0.8} o={0.8} />
            {[0, 1, 2, 3].map((k) => (
              <Rect key={k} x={216 + k * 64} y={310} w={58} h={24} seed={70 + k} r={12} fill={k === 3 ? INK : PAPER} d={0.6 + k * 0.1} sw={2.2} />
            ))}
            <Lbl x={340} y={344} anchor="middle" size={10} delay={1}>ROADMAP, CO-AUTHORED</Lbl>
          </>
        )}
        {lens === 2 && (
          <>
            <Lbl x={40} y={314} size={10.5} delay={0.1}>BEFORE</Lbl>
            <Rect x={112} y={305} w={290} h={18} seed={81} r={9} d={0.15} sw={2.2} />
            <Lbl x={40} y={336} size={10.5} delay={0.4}>AFTER</Lbl>
            <Rect x={112} y={327} w={188} h={18} seed={82} r={9} fill={INK} d={0.45} sw={2.2} />
            <Ink d={tick(418, 328)} delay={0.9} dur={0.4} w={3.4} />
          </>
        )}
      </Present>
    </g>
  );
}

// ─────────────────────────── 02 Restriction profiles ───────────────────────────
const CARD_X = [232, 346];
const CARD_Y = [62, 122, 182, 242];

function FuelCard({ x, y, i, exception }: { x: number; y: number; i: number; exception?: boolean }) {
  const d = 0.35 + i * 0.07;
  return (
    <g>
      <Rect x={x} y={y} w={104} h={52} seed={140 + i} r={7} d={d} sw={exception ? 3.2 : 2.4} hatch={i % 3 === 0} />
      <Rect x={x + 10} y={y + 10} w={22} h={15} seed={170 + i} r={3} d={d + 0.1} sw={1.8} />
      <Dot cx={x + 88} cy={y + 17} r={3.6} d={d + 0.2} />
      <Ln x1={x + 10} y1={y + 36} x2={x + 70} y2={y + 36} seed={150 + i} d={d + 0.2} w={2.4} />
      <Ln x1={x + 10} y1={y + 44} x2={x + 42} y2={y + 44} seed={190 + i} d={d + 0.3} o={0.45} w={2} />
    </g>
  );
}

function Art02({ lens }: { lens: Lens }) {
  return (
    <g>
      {/* the one profile card */}
      <Rect x={20} y={62} w={176} h={152} seed={21} r={12} hatch sw={2.6} />
      <Rect x={32} y={74} w={88} h={20} seed={25} r={10} fill={INK} d={0.25} sw={2.2} />
      <Lbl x={76} y={84.5} anchor="middle" size={10.5} fill={PAPER} halo={false} delay={0.5}>PROFILE</Lbl>
      <Ln x1={32} y1={110} x2={150} y2={110} seed={118} d={0.5} w={3.2} o={0.95} />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <Ln x1={32} y1={140 + k * 24} x2={112 - (k === 1 ? 16 : 0)} y2={140 + k * 24} seed={120 + k} d={0.6 + k * 0.12} w={2.6} o={0.8} />
          <Toggle x={146} y={131 + k * 24} on={k !== 1} seed={30 + k} d={0.7 + k * 0.12} w={36} h={18} />
        </g>
      ))}
      <Ln x1={32} y1={124} x2={92} y2={124} seed={134} d={0.55} w={1.8} o={0.45} />

      {/* preview of the effect, one exception flagged */}
      <Rect x={20} y={226} w={176} h={68} seed={22} r={10} d={0.8} sw={2.4} />
      <Lbl x={32} y={241} size={10} delay={1}>PREVIEW</Lbl>
      {Array.from({ length: 8 }).map((_, k) =>
        k === 5 ? (
          <Dot key={k} cx={40 + k * 18.5} cy={266} r={5} fill={PAPER} stroke={INK} d={1.1 + k * 0.05} />
        ) : (
          <Dot key={k} cx={40 + k * 18.5} cy={266} r={5} d={1.1 + k * 0.05} />
        )
      )}
      <Ln x1={32} y1={282} x2={140} y2={282} seed={136} d={1.5} w={2} o={0.45} />

      {/* the bus: one rule set, many cards */}
      <Ink d={roughLine(198, 138, 214, 138, 8, 0.8)} delay={0.6} w={2.6} o={0.9} />
      <Ink d={roughLine(214, 88, 214, 268, 9, 1.2)} delay={0.7} dur={0.6} w={2.6} o={0.9} />
      {CARD_Y.map((y, r) => (
        <g key={r}>
          <Ink d={roughLine(214, y + 26, 228, y + 26, 40 + r, 0.5)} delay={0.9 + r * 0.1} w={2.2} o={0.85} />
          <Head x={230} y={y + 26} deg={0} d={1.1 + r * 0.1} o={0.85} w={2.2} />
          <Ink d={roughLine(337, y + 26, 343, y + 26, 50 + r, 0.4)} delay={1.2 + r * 0.1} w={2.2} o={0.7} />
        </g>
      ))}
      {CARD_Y.map((y, r) => CARD_X.map((x, c) => <FuelCard key={`${r}${c}`} x={x} y={y} i={r * 2 + c} exception={r === 2 && c === 1} />))}
      {/* the one exception flag (the accent) */}
      <Fill d={ring(446, 182, 12)} fill={ACC} delay={1.4} />
      <Ink d={ring(446, 182, 12)} delay={1.4} dur={0.4} w={2.4} />
      <Lbl x={446} y={182.5} anchor="middle" size={14} halo={false} delay={1.7}>!</Lbl>

      <Present lens={lens}>
        {lens === 0 && (
          <>
            <Ink d={roughEllipse(76, 110, 54, 12, 5, 0.06, 3)} delay={0.4} dur={0.7} w={2.6} />
            <Lbl x={240} y={324} anchor="middle" size={10.5} delay={0.5}>ONE RULE SET, EIGHT CARDS, ONE LABELLED EXCEPTION</Lbl>
            <Ln x1={70} y1={340} x2={410} y2={340} seed={300} d={0.8} w={2} o={0.35} />
          </>
        )}
        {lens === 1 && (
          <>
            <Rect x={40} y={304} w={170} h={19} seed={31} r={6} d={0.1} sw={2.2} />
            <Lbl x={125} y={314} anchor="middle" size={10} delay={0.3}>GROUP</Lbl>
            <Ink d="M118 327 L125 333 L132 327" delay={0.5} dur={0.3} w={2} />
            <Rect x={60} y={335} w={130} h={19} seed={32} r={6} d={0.4} sw={2.2} />
            <Lbl x={125} y={345} anchor="middle" size={10} delay={0.6}>ACCOUNT</Lbl>
            <Lbl x={290} y={320} size={10.5} delay={0.8}>OPEN ITEM:</Lbl>
            <Lbl x={290} y={338} size={10.5} delay={0.85}>SYNC BEHAVIOUR</Lbl>
            <Ink d={roughLine(284, 340, 200, 345, 9, 1.4)} delay={1} dur={0.4} w={2.6} />
            <Head x={198} y={345} deg={170} d={1.3} o={1} w={2.6} />
          </>
        )}
        {lens === 2 && (
          <>
            {["PROFILES", "ASSIGN", "SYNC"].map((t, k) => (
              <g key={t}>
                <Rect x={36 + k * 128} y={308} w={118} h={28} seed={40 + k} r={7} d={0.1 + k * 0.2} sw={2.2} />
                <motion.rect x={39 + k * 128} y={311} width={112} height={22} rx={5} fill={INK} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.4, delay: (0.3 + k * 0.25) * T, ease: EASE }} style={{ ...BOX, transformOrigin: "left center" }} />
                <Lbl x={95 + k * 128} y={322.5} anchor="middle" size={10} fill={PAPER} halo={false} delay={0.6 + k * 0.25}>{t}</Lbl>
              </g>
            ))}
            <Ink d={tick(430, 324)} delay={1.2} dur={0.4} w={3.6} />
          </>
        )}
      </Present>
    </g>
  );
}

// ─────────────────────────── 03 OneFleet mobile ───────────────────────────
function Phone({ cx, cy, w, h, rot, seed, hatch, d = 0.1, children }: { cx: number; cy: number; w: number; h: number; rot: number; seed: number; hatch?: boolean; d?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) translate(${-w / 2} ${-h / 2})`}>
      <Rect x={0} y={0} w={w} h={h} seed={seed} r={14} hatch={hatch} d={d} sw={2.4} />
      <Rect x={w / 2 - 17} y={8} w={34} h={9} seed={seed + 1} r={4.5} fill={INK} d={d + 0.2} sw={1.6} />
      {children}
    </g>
  );
}

function Art03({ lens }: { lens: Lens }) {
  return (
    <g>
      {/* left phone: a transactions list */}
      <Phone cx={84} cy={182} w={114} h={198} rot={-7} seed={51} d={0.15}>
        <Ln x1={14} y1={36} x2={58} y2={36} seed={170} d={0.5} w={3} o={0.9} />
        <Dot cx={98} cy={36} r={5} fill={PAPER} stroke={INK} d={0.55} />
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <Dot cx={20} cy={64 + k * 31} r={7} fill={PAPER} stroke={INK} d={0.6 + k * 0.1} />
            <Ln x1={34} y1={61 + k * 31} x2={68} y2={61 + k * 31} seed={175 + k} d={0.7 + k * 0.1} w={2.4} o={0.85} />
            <Ln x1={34} y1={71 + k * 31} x2={54} y2={71 + k * 31} seed={180 + k} d={0.8 + k * 0.1} w={1.8} o={0.45} />
            <Ln x1={78} y1={64 + k * 31} x2={98} y2={64 + k * 31} seed={185 + k} d={0.8 + k * 0.1} w={3} o={0.9} />
          </g>
        ))}
        <Ln x1={14} y1={184} x2={100} y2={184} seed={188} d={1.1} w={1.8} o={0.4} />
      </Phone>

      {/* right phone: a spend chart */}
      <Phone cx={352} cy={182} w={114} h={198} rot={7} seed={52} d={0.3}>
        <Ln x1={14} y1={36} x2={52} y2={36} seed={190} d={0.6} w={3} o={0.9} />
        <Ln x1={14} y1={52} x2={40} y2={52} seed={191} d={0.65} w={2} o={0.45} />
        {[36, 54, 42, 70, 50].map((bh, k) => (
          <Rect key={k} x={14 + k * 18} y={136 - bh} w={13} h={bh} seed={195 + k} r={3} d={0.7 + k * 0.08} sw={2} fill={k === 3 ? INK : PAPER} hatch={k !== 3} />
        ))}
        <Ln x1={12} y1={138} x2={102} y2={138} seed={200} d={0.9} w={2} o={0.6} />
        <Ln x1={14} y1={154} x2={74} y2={154} seed={201} d={1} w={2.4} o={0.75} />
        <Ln x1={14} y1={166} x2={48} y2={166} seed={202} d={1.05} w={1.8} o={0.45} />
        <Dot cx={90} cy={160} r={5} d={1.1} />
      </Phone>

      {/* centre phone: the home screen answers three questions */}
      <Phone cx={218} cy={172} w={138} h={236} rot={0} seed={53} hatch d={0.3}>
        <Ln x1={14} y1={34} x2={66} y2={34} seed={210} d={0.7} w={3.2} o={0.9} />
        <Dot cx={118} cy={34} r={7} fill={PAPER} stroke={INK} d={0.8} />
        {["LEFT", "DO", "BOUGHT"].map((t, i) => {
          const y = 48 + i * 56;
          return (
            <g key={t}>
              <Rect x={9} y={y} w={120} h={50} seed={220 + i} r={7} d={0.8 + i * 0.15} sw={2.2} />
              <Lbl x={18} y={y + 11} size={9} halo={false} delay={1 + i * 0.15}>{t}</Lbl>
              {i === 0 && (
                <>
                  <Rect x={18} y={y + 24} w={102} h={14} seed={230} r={7} d={1.1} sw={2} />
                  <motion.rect x={21} y={y + 27} width={64} height={8} rx={4} fill={INK} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.4, delay: 1.3 * T, ease: EASE }} style={{ ...BOX, transformOrigin: "left center" }} />
                  <Ln x1={86} y1={y + 11} x2={118} y2={y + 11} seed={236} d={1.2} w={3.2} o={0.9} />
                </>
              )}
              {i === 1 && (
                <>
                  <Rect x={18} y={y + 22} w={52} h={18} seed={231} r={9} fill={ACC} d={1.3} sw={2.2} />
                  <Ln x1={28} y1={y + 31} x2={60} y2={y + 31} seed={237} d={1.5} w={2.4} o={1} color={INK} />
                  <Rect x={76} y={y + 22} w={44} h={18} seed={232} r={9} d={1.4} sw={2.2} />
                </>
              )}
              {i === 2 && (
                <>
                  <Ln x1={18} y1={y + 28} x2={76} y2={y + 28} seed={233} d={1.5} w={2.4} o={0.8} />
                  <Ln x1={18} y1={y + 38} x2={46} y2={y + 38} seed={234} d={1.55} w={1.8} o={0.45} />
                  <Ln x1={90} y1={y + 32} x2={118} y2={y + 32} seed={235} d={1.6} w={3.4} o={0.9} />
                </>
              )}
            </g>
          );
        })}
        {[0, 1, 2, 3].map((k) => (
          <Dot key={k} cx={40 + k * 20} cy={222} r={k === 0 ? 3.6 : 2.8} d={1.7 + k * 0.05} />
        ))}
      </Phone>

      {/* the fleet manager, phone in hand */}
      <Figure x={440} y={176} s={1.2} d={0.9} vest phone />
      <Ln x1={406} y1={252} x2={474} y2={252} seed={240} d={1.2} w={2.4} o={0.5} />
      <Ln x1={414} y1={260} x2={452} y2={260} seed={241} d={1.3} w={1.8} o={0.3} />

      <Present lens={lens}>
        {lens === 0 && (
          <>
            <Ink d={roughEllipse(218, 104, 66, 24, 5, 0.06, 3)} delay={0.6} dur={0.7} w={2.8} />
            <Num x={52} y={324} n={1} d={0.2} />
            <Lbl x={68} y={324} size={9.5} delay={0.4}>HOW MUCH IS LEFT</Lbl>
            <Num x={198} y={324} n={2} d={0.3} />
            <Lbl x={214} y={324} size={9.5} delay={0.5}>WHAT CAN I DO</Lbl>
            <Num x={334} y={324} n={3} d={0.4} />
            <Lbl x={350} y={324} size={9.5} delay={0.6}>WHAT WAS BOUGHT</Lbl>
          </>
        )}
        {lens === 1 && (
          <>
            {Array.from({ length: 7 }).map((_, k) => (
              <Dot key={k} cx={46 + k * 18} cy={320} r={4.6} d={0.1 + k * 0.07} />
            ))}
            <Lbl x={40} y={340} size={10} delay={0.6}>7 FLEET MANAGERS</Lbl>
            <Ink d={roughLine(176, 320, 262, 320, 3, 1)} delay={0.7} w={2.8} />
            <Head x={264} y={320} deg={0} d={1} o={1} w={2.8} />
            {[0, 1, 2].map((k) => (
              <g key={k}>
                <Rect x={284 + k * 48} y={306} w={36} h={28} seed={250 + k} r={8} d={0.5 + k * 0.12} sw={2.2} />
                <Ln x1={292 + k * 48} y1={320} x2={312 + k * 48} y2={320} seed={255 + k} d={0.8 + k * 0.1} w={2.4} />
              </g>
            ))}
            <Lbl x={284} y={346} size={10} delay={1.1}>3 APPS REVIEWED</Lbl>
          </>
        )}
        {lens === 2 && (
          <>
            {[0, 1, 2, 3, 4].map((k) => (
              <g key={k}>
                <Rect x={30 + k * 82} y={308} w={74} h={26} seed={260 + k} r={13} d={0.1 + k * 0.1} sw={2.2} fill={k === 4 ? INK : PAPER} />
                {k < 4 && <Ln x1={44 + k * 82} y1={321} x2={84 + k * 82} y2={321} seed={265 + k} d={0.3 + k * 0.1} />}
                {k === 4 && <Lbl x={395} y={321.5} anchor="middle" size={10} fill={PAPER} halo={false} delay={0.8}>READY</Lbl>}
              </g>
            ))}
            <Ink d={tick(446, 326)} delay={0.9} dur={0.4} w={3.4} />
            <Lbl x={40} y={346} size={10} delay={1}>5 MUST-HAVE DOMAINS</Lbl>
          </>
        )}
      </Present>
    </g>
  );
}

// ─────────────────────────── 04 Helix and bpCore ───────────────────────────
function Art04({ lens, reduced }: { lens: Lens; reduced: boolean }) {
  const N = 7;
  const CX = 108;
  const CY = 174;
  const R = 76;
  const pos = (k: number): [number, number] => {
    const a = ((-90 + (360 / N) * k) * Math.PI) / 180;
    return [CX + Math.cos(a) * R, CY + Math.sin(a) * R];
  };
  return (
    <g>
      {/* the method: a seven-stage loop */}
      <Fade delay={0.1}>
        <circle cx={CX} cy={CY} r={R - 14} fill={`url(#${useContext(HatchCtx)})`} opacity={0.5} />
      </Fade>
      {Array.from({ length: N }).map((_, k) => {
        const [x, y] = pos(k);
        const [x2, y2] = pos((k + 1) % N);
        const dx = x2 - x, dy = y2 - y, len = Math.hypot(dx, dy);
        const ux = dx / len, uy = dy / len;
        const ax = x2 - ux * 14, ay = y2 - uy * 14;
        return (
          <g key={k}>
            <Ink d={roughLine(x + ux * 14, y + uy * 14, ax, ay, 300 + k, 1)} delay={0.3 + k * 0.08} w={2.4} o={0.9} />
            <Head x={ax} y={ay} deg={(Math.atan2(dy, dx) * 180) / Math.PI} d={0.4 + k * 0.08} o={0.9} w={2.4} />
          </g>
        );
      })}
      {Array.from({ length: N }).map((_, k) => {
        const [x, y] = pos(k);
        return <Num key={k} x={x} y={y} n={k + 1} d={k * 0.08} fill={k === 0 ? INK : PAPER} />;
      })}
      <Rect x={CX - 47} y={CY - 25} w={94} h={50} seed={79} r={10} d={0.6} sw={2.4} />
      <Lbl x={CX} y={CY - 8} anchor="middle" size={13} halo={false} delay={0.8}>HELIX</Lbl>
      <Lbl x={CX} y={CY + 10} anchor="middle" size={9} halo={false} delay={0.9}>THE METHOD</Lbl>

      {/* the bridge, with the accent travelling it */}
      <Ink d={roughLine(196, 174, 248, 174, 12, 1.4)} delay={0.6} dur={0.7} w={3} />
      <Head x={250} y={174} deg={0} d={1.2} w={3} o={1} />
      {reduced ? (
        <circle cx={222} cy={174} r={7} fill={ACC} stroke={INK} strokeWidth={2.2} />
      ) : (
        <motion.circle cy={174} r={7} fill={ACC} stroke={INK} strokeWidth={2.2} initial={{ cx: 204, opacity: 0 }} animate={{ cx: [204, 240, 204], opacity: 1 }} transition={{ cx: { duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }, opacity: { duration: 0.3, delay: 0.8 } }} />
      )}

      {/* the kit: tokens, buttons, field, toggle, checkbox, chips */}
      <Rect x={258} y={58} w={210} h={236} seed={71} r={12} hatch sw={2.6} d={0.4} />
      <Rect x={272} y={70} w={78} h={20} seed={72} r={10} fill={INK} d={0.7} sw={2.2} />
      <Lbl x={311} y={80.5} anchor="middle" size={10.5} fill={PAPER} halo={false} delay={0.9}>BPCORE</Lbl>
      <Lbl x={360} y={80.5} size={9.5} delay={1}>UI KIT</Lbl>
      {[0, 1, 2, 3, 4].map((k) => (
        <Rect key={k} x={272 + k * 38} y={102} w={30} h={28} seed={310 + k} r={6} d={0.9 + k * 0.06} sw={2.2} fill={k === 0 ? INK : PAPER} hatch={k === 2} />
      ))}
      <Rect x={272} y={142} w={86} h={32} seed={330} r={9} fill={INK} d={1.1} sw={2.4} />
      <Ln x1={288} y1={158} x2={342} y2={158} seed={331} d={1.3} w={2.6} o={1} color={PAPER} />
      <Rect x={366} y={142} w={86} h={32} seed={332} r={9} d={1.2} sw={2.4} />
      <Ln x1={382} y1={158} x2={436} y2={158} seed={333} d={1.4} w={2.6} />
      <Rect x={272} y={184} w={180} h={26} seed={336} r={7} d={1.25} sw={2.2} />
      <Ln x1={284} y1={197} x2={346} y2={197} seed={337} d={1.4} w={2.2} o={0.6} />
      <Ln x1={374} y1={190} x2={374} y2={204} seed={338} d={1.5} w={2.2} />
      <Toggle x={272} y={222} on seed={334} d={1.3} w={46} h={24} />
      <Rect x={332} y={222} w={24} h={24} seed={339} r={5} d={1.35} sw={2.2} />
      <Ink d="M337 234 L343 240 L352 228" delay={1.5} dur={0.35} w={2.6} />
      <Dot cx={382} cy={234} r={11} fill={PAPER} stroke={INK} d={1.4} />
      <Dot cx={382} cy={234} r={4.6} d={1.6} />
      <Ln x1={402} y1={234} x2={450} y2={234} seed={341} d={1.6} w={2.2} o={0.6} />
      {[[272, 46], [326, 56], [390, 50]].map(([x, w], k) => (
        <g key={k}>
          <Rect x={x} y={260} w={w} h={24} seed={345 + k} r={12} d={1.5 + k * 0.1} sw={2.2} fill={k === 1 ? INK : PAPER} />
          <Ln x1={x + 12} y1={272} x2={x + w - 12} y2={272} seed={350 + k} d={1.7 + k * 0.1} w={2.2} o={1} color={k === 1 ? PAPER : INK} />
        </g>
      ))}

      <Present lens={lens}>
        {lens === 0 && (
          <>
            {Array.from({ length: 7 }).map((_, k) => (
              <Dot key={k} cx={40 + k * 12} cy={323} r={2.6} d={0.2 + k * 0.04} />
            ))}
            <Fade delay={0.8}>
              <g transform="translate(142 302)">
                <path d={roughRect(196, 42, 77, 1.2, 8)} fill="none" stroke={INK} strokeWidth={2.2} strokeDasharray="6 5" strokeLinecap="round" />
              </g>
            </Fade>
            <Lbl x={240} y={323.5} anchor="middle" size={10.5} delay={1}>NEXT: HELIX TEMPLATES</Lbl>
            {Array.from({ length: 7 }).map((_, k) => (
              <Dot key={k} cx={360 + k * 12} cy={323} r={2.6} d={0.2 + k * 0.04} />
            ))}
          </>
        )}
        {lens === 1 && (
          <>
            <Rect x={36} y={304} w={118} h={44} seed={71} r={12} d={0.1} sw={2.4} />
            <Lbl x={95} y={326} anchor="middle" size={10.5} delay={0.3}>DESIGNERS</Lbl>
            <Rect x={166} y={304} w={118} h={44} seed={72} r={12} d={0.3} sw={2.4} />
            <Lbl x={225} y={326} anchor="middle" size={10.5} delay={0.5}>DEVELOPERS</Lbl>
            <Ink d="M294 326 H310 M302 318 V334" delay={0.7} dur={0.3} w={2.6} />
            <Rect x={322} y={308} w={124} h={36} seed={73} r={18} fill={INK} d={0.9} sw={2.6} />
            <Lbl x={384} y={326.5} anchor="middle" size={10.5} fill={PAPER} halo={false} delay={1.1}>CONTRIBUTE</Lbl>
          </>
        )}
        {lens === 2 && (
          <>
            <Rect x={40} y={302} w={250} h={18} seed={81} r={9} d={0.1} sw={2.2} o={0.9} />
            <Rect x={40} y={326} w={225} h={18} seed={82} r={9} fill={INK} d={0.35} sw={2.2} />
            <Ink d={roughStrike(262, 311, 296, 14, 2, 1.6)} delay={0.9} dur={0.4} w={4} />
            <Lbl x={312} y={323} size={10.5} delay={1.1}>ABOUT 10% LESS</Lbl>
          </>
        )}
      </Present>
    </g>
  );
}

// ─────────────────────────── 05 ChapterNew ───────────────────────────
function Art05({ lens }: { lens: Lens }) {
  return (
    <g>
      {/* the broker, crossed out: the one accent */}
      <Rect x={172} y={54} w={136} h={36} seed={191} r={9} d={0.5} sw={2.4} />
      <Dot cx={192} cy={68} r={5} fill={PAPER} stroke={INK} d={0.7} />
      <Ink d="M183 84 Q183 76 192 76 Q201 76 201 84" delay={0.75} dur={0.3} w={2} />
      <Lbl x={210} y={67} size={10} delay={0.8}>BROKER</Lbl>
      <Lbl x={210} y={80} size={10.5} delay={0.9}>1 TO 2%</Lbl>
      <Ln x1={172} y1={78} x2={64} y2={134} seed={192} d={0.9} w={1.8} o={0.35} />
      <Ln x1={308} y1={78} x2={416} y2={134} seed={193} d={0.9} w={1.8} o={0.35} />
      <Ink d={roughStrike(160, 76, 320, 17, 5, 2.2)} delay={1.5} dur={0.5} w={4.6} color={ACC} />

      {/* owner */}
      <Figure x={44} y={150} s={1.5} d={0.1} />
      <Lbl x={44} y={238} anchor="middle" size={10.5} delay={0.5}>OWNER</Lbl>
      <Ink d={roughLine(72, 196, 90, 196, 2, 1)} delay={0.7} w={2.4} o={0.9} />
      <Head x={94} y={196} deg={0} d={0.9} o={0.9} w={2.4} />

      {/* the house, with its pin */}
      <Rect x={98} y={156} w={100} h={80} seed={91} r={6} hatch d={0.3} sw={2.6} />
      <Ink d="M86 160 L148 104 L210 160" delay={0.5} w={2.8} />
      <Ink d="M86 160 L148 104 L210 160" delay={0.6} w={1} o={0.35} />
      <Rect x={134} y={190} w={26} h={46} seed={92} r={4} d={0.8} sw={2.2} />
      <Dot cx={155} cy={214} r={2} d={1.1} />
      <Rect x={108} y={168} w={20} h={18} seed={93} r={3} d={0.9} sw={1.8} />
      <Rect x={168} y={168} w={20} h={18} seed={94} r={3} d={1} sw={1.8} />
      <Fill d={pinPath(206, 112, 1.2)} delay={1} />
      <Ink d={pinPath(206, 112, 1.2)} delay={1} dur={0.5} w={2.2} />
      <Dot cx={206} cy={112} r={2.6} d={1.3} />

      {/* the consent handshake: a lock and a yes */}
      <Ink d={roughLine(200, 196, 210, 196, 4, 0.6)} delay={1.0} w={2.4} o={0.9} />
      <Head x={214} y={196} deg={0} d={1.1} o={0.9} w={2.4} />
      <Rect x={218} y={140} w={86} h={110} seed={96} r={10} hatch d={1} sw={2.6} />
      <Toggle x={233} y={152} on seed={98} d={1.3} w={56} h={22} />
      <Ink d={lockShackle(250, 200)} delay={1.3} dur={0.3} w={2.4} />
      <Rect x={244} y={200} w={34} h={28} seed={97} r={5} fill={INK} d={1.2} sw={2.2} />
      <Dot cx={261} cy={212} r={3.2} fill={PAPER} d={1.5} />
      <Lbl x={261} y={241} anchor="middle" size={9} delay={1.55}>ONLY ON YES</Lbl>
      <Ink d={roughLine(306, 196, 314, 196, 5, 0.6)} delay={1.4} w={2.4} o={0.9} />
      <Head x={318} y={196} deg={0} d={1.6} o={0.9} w={2.4} />

      {/* phone and buyer */}
      <Rect x={322} y={136} w={58} h={114} seed={95} r={11} d={1.3} sw={2.4} />
      <Rect x={338} y={144} w={26} h={6} seed={196} r={3} fill={INK} d={1.5} sw={1.4} />
      {rule(332, 164, [38, 28, 34], 197, 1.6, 12, 0.7)}
      <Rect x={332} y={218} w={38} h={20} seed={198} r={10} fill={INK} d={1.7} sw={1.8} />
      <Ink d={roughLine(382, 196, 400, 196, 6, 0.8)} delay={1.5} w={2.4} o={0.9} />
      <Head x={404} y={196} deg={0} d={1.7} o={0.9} w={2.4} />
      <Figure x={436} y={150} s={1.5} d={0.3} />
      <Lbl x={436} y={238} anchor="middle" size={10.5} delay={0.7}>BUYER</Lbl>

      {/* contact flow: a dotted line, shared only on yes */}
      {Array.from({ length: 18 }).map((_, k) => (
        <Dot key={k} cx={30 + k * 25.4} cy={268} r={k === 8 ? 5 : 3} fill={k === 8 ? PAPER : INK} stroke={k === 8 ? INK : undefined} d={1.4 + k * 0.03} />
      ))}
      <Lbl x={240} y={286} anchor="middle" size={10} delay={1.9}>NOTHING MOVES UNTIL SOMEONE SAYS YES</Lbl>

      <Present lens={lens}>
        {lens === 0 && (
          <>
            <Lbl x={240} y={324} anchor="middle" size={10.5} delay={0.7}>BROKERS TAKE 1 TO 2%. NUMBERS LEAK AT LISTING.</Lbl>
            <Ln x1={80} y1={340} x2={400} y2={340} seed={301} d={0.9} w={2} o={0.35} />
          </>
        )}
        {lens === 1 && (
          <>
            <Figure x={50} y={300} s={0.55} d={0.1} />
            <Lbl x={50} y={340} anchor="middle" size={9.5} delay={0.3}>FOUNDER</Lbl>
            <Ink d={roughLine(76, 324, 138, 324, 6, 1)} delay={0.5} w={2.2} o={0.85} />
            <Head x={140} y={324} deg={0} d={0.8} o={0.85} w={2.2} />
            {[0, 1, 2].map((k) => (
              <g key={k}>
                <Rect x={148 + k * 46} y={310} w={38} h={30} seed={95 + k} r={6} d={0.5 + k * 0.12} sw={2.2} />
                <Lbl x={167 + k * 46} y={325.5} anchor="middle" size={11} halo={false} delay={0.7 + k * 0.12}>AI</Lbl>
              </g>
            ))}
            <Ink d={roughLine(342, 324, 292, 324, 7, 1)} delay={1} w={2.2} o={0.85} />
            <Head x={290} y={324} deg={180} d={1.2} o={0.85} w={2.2} />
            <Rect x={348} y={300} w={64} h={44} seed={99} r={6} hatch d={0.8} sw={2.2} />
            <Ln x1={358} y1={311} x2={398} y2={311} seed={400} d={1} w={3} o={1} />
            {rule(358, 322, [34, 40], 410, 1.1, 9, 0.7)}
            <Lbl x={424} y={318} size={9.5} delay={1.2}>RULES</Lbl>
            <Lbl x={424} y={332} size={9.5} delay={1.25}>I WROTE</Lbl>
          </>
        )}
        {lens === 2 && (
          <>
            <Rect x={40} y={308} w={62} h={30} seed={101} r={15} fill={INK} d={0.1} sw={2.4} />
            <Dot cx={86} cy={323} r={10} fill={PAPER} d={0.6} />
            <Rect x={122} y={314} w={26} h={20} seed={102} r={4} d={0.4} sw={2.2} />
            <Ink d="M126 314 v-5 a9 9 0 0 1 18 0 v5" delay={0.6} dur={0.3} w={2.2} />
            <Ink d={pinPath(176, 314, 1.3)} delay={0.8} dur={0.4} w={2.2} />
            <Dot cx={176} cy={314} r={3} d={1} />
            <Lbl x={208} y={324} size={11} delay={1}>LIVE AT CHAPTERNEW.COM</Lbl>
          </>
        )}
      </Present>
    </g>
  );
}

// ─────────────────────────── wrapper ───────────────────────────
const SHEET_H = 400;

export function CaseArt({ id, lens, reduced: forceStatic, fill }: { id: CaseId; lens: Lens; reduced?: boolean; fill?: boolean }) {
  const sysReduced = !!useReducedMotion();
  const reduced = forceStatic ?? sysReduced;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const hatch = `ca-hatch-${uid}`;
  const rough = `ca-rough-${uid}`;
  // Static: the finished picture with the CALL layer only.
  const L: Lens = reduced ? 0 : lens;

  // Frame the sheet to the card: wide plates crop the top and bleed, tall ones show all 400.
  const ref = useRef<SVGSVGElement>(null);
  const [vb, setVb] = useState(`0 0 480 ${SHEET_H}`);
  const [labelK, setLabelK] = useState(1);
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const fit = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      setLabelK(width < 420 ? 1.12 : 1);
      const h = Math.min(SHEET_H, Math.max(300, (480 * height) / width));
      setVb(`0 ${((SHEET_H - h) / 2).toFixed(1)} 480 ${h.toFixed(1)}`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <ReducedCtx.Provider value={reduced}>
      <LabelScaleCtx.Provider value={labelK}>
      <svg ref={ref} viewBox={vb} className={fill ? "h-full w-full" : "h-auto w-full"} role="img" aria-label={ART_LABELS[id]}>
        <defs>
          <pattern id={hatch} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={5} stroke={INK} strokeWidth={1.2} opacity={0.55} />
          </pattern>
          <filter id={rough} x="-2%" y="-2%" width="104%" height="104%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={id + 3} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={2.4} />
          </filter>
        </defs>
        <g filter={`url(#${rough})`} aria-hidden="true" data-hatch={hatch}>
          <HatchCtx.Provider value={hatch}>
            <Bleed />
            {id === 0 && <Art01 lens={L} />}
            {id === 1 && <Art02 lens={L} />}
            {id === 2 && <Art03 lens={L} />}
            {id === 3 && <Art04 lens={L} reduced={reduced} />}
            {id === 4 && <Art05 lens={L} />}
          </HatchCtx.Provider>
        </g>
      </svg>
      </LabelScaleCtx.Provider>
    </ReducedCtx.Provider>
  );
}

export default CaseArt;
