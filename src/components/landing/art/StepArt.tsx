"use client";

import { useId, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Four hand-inked napkin diagrams for the "how I lead" steps. Own artwork,
// drawn in the same vocabulary as TrainCar: ink strokes on cream, a thin hatch
// for shadows, and one vermilion accent. Everything plays on mount (the caller
// remounts per step) and settles within ~1.4s. Reduced motion renders the
// finished picture with no animation. Only transform/opacity/pathLength move.

const INK = "#252222";
const ACC = "#E4572E";
const PAPER = "#F7F7EF";
const SW = 2.6;
const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];
const FONT = "var(--font-lato), sans-serif";
const BOX: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };

const LABELS: Record<0 | 1 | 2 | 3, string> = {
  0: "Six task-flow rows, one per European market and each shaped differently, all plugging into one shared interaction model bar.",
  1: "A three-layer stack built bottom-up: tokens, then components, then two empty product screens snapping on top, with a bpCore tag on the foundation.",
  2: "A timeline from roadmap to ship where the design bar slides left from the build stage to the roadmap stage, gaining success metrics and scope flags.",
  3: "A queue of four cards where the interaction model card jumps from last to first, shielded by a defended tick, ahead of three team screen cards.",
};

const spring = (delay: number, bounce = 0.2, duration = 0.5) => ({
  type: "spring" as const,
  duration,
  bounce,
  delay,
});

function Fade({
  reduced,
  delay = 0,
  dur = 0.45,
  x = 0,
  y = 0,
  s = 1,
  children,
}: {
  reduced: boolean;
  delay?: number;
  dur?: number;
  x?: number;
  y?: number;
  s?: number;
  children: ReactNode;
}) {
  return (
    <motion.g
      initial={reduced ? false : { opacity: 0, x, y, scale: s }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={{ duration: dur, delay, ease: EASE }}
      style={BOX}
    >
      {children}
    </motion.g>
  );
}

function Ink({
  d,
  reduced,
  delay = 0,
  dur = 0.5,
  w = SW,
  o = 1,
  color = INK,
}: {
  d: string;
  reduced: boolean;
  delay?: number;
  dur?: number;
  w?: number;
  o?: number;
  color?: string;
}) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: o }}
      transition={{ duration: dur, delay, ease: EASE }}
    />
  );
}

function Txt({
  x,
  y,
  size = 11,
  anchor = "start",
  fill = INK,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  anchor?: "start" | "middle" | "end";
  fill?: string;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontWeight={900}
      fontSize={size}
      letterSpacing="0.08em"
      fill={fill}
      style={{ fontFamily: FONT }}
    >
      {children}
    </text>
  );
}

// ───────────────────────── step 0: research across markets ─────────────────

type Shape = "c" | "s" | "d";
type Row = {
  nodes: [number, Shape][];
  bypass?: [number, number, 1 | -1];
  tag?: string;
};

// Rows shorten downward so each connector can drop on a clear lane to the bar.
const ROWS: Row[] = [
  { nodes: [[60, "c"], [120, "s"], [190, "c"], [260, "d"], [330, "c"], [400, "s"]], tag: "UK" },
  { nodes: [[60, "s"], [150, "c"], [240, "d"], [370, "s"]], bypass: [150, 240, -1] },
  { nodes: [[60, "c"], [110, "s"], [220, "c"], [340, "d"]], bypass: [110, 220, 1] },
  { nodes: [[60, "d"], [110, "c"], [160, "s"], [210, "c"], [310, "s"]], bypass: [160, 310, -1], tag: "DE" },
  { nodes: [[60, "s"], [170, "d"], [280, "c"]] },
  { nodes: [[60, "c"], [120, "d"], [250, "s"]], bypass: [120, 250, 1] },
];

function NodeShape({ x, y, shape, hot }: { x: number; y: number; shape: Shape; hot: boolean }) {
  const p = { fill: hot ? ACC : PAPER, stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const };
  if (shape === "c") return <circle cx={x} cy={y} r={5.5} {...p} />;
  if (shape === "s") return <rect x={x - 5.5} y={y - 5.5} width={11} height={11} rx={2} {...p} />;
  return <path d={`M${x} ${y - 7} L${x + 7} ${y} L${x} ${y + 7} L${x - 7} ${y} Z`} {...p} />;
}

function Markets({ reduced, hatch }: { reduced: boolean; hatch: string }) {
  const BAR_Y = 216;
  return (
    <g>
      {ROWS.map((row, i) => {
        const y = 28 + i * 30;
        const end = row.nodes[row.nodes.length - 1][0];
        const d0 = 0.06 + i * 0.07;
        const hot = !!row.tag;
        return (
          <g key={i}>
            {row.tag && (
              <Fade reduced={reduced} delay={d0} x={-6}>
                <Txt x={10} y={y} size={12}>
                  {row.tag}
                </Txt>
              </Fade>
            )}
            <Ink d={`M48 ${y} H${end}`} reduced={reduced} delay={d0} dur={0.5} />
            {row.bypass && (
              <Ink
                d={`M${row.bypass[0]} ${y} L${row.bypass[0] + 8} ${y + row.bypass[2] * 10} H${row.bypass[1] - 8} L${row.bypass[1]} ${y}`}
                reduced={reduced}
                delay={d0 + 0.15}
                dur={0.4}
                w={1.8}
                o={0.55}
              />
            )}
            <Fade reduced={reduced} delay={d0 + 0.3} dur={0.3} s={0.9}>
              {row.nodes.map(([x, shape]) => (
                <NodeShape key={x} x={x} y={y} shape={shape} hot={hot} />
              ))}
            </Fade>
            <Ink
              d={`M${end} ${y} H${end + 12} V${BAR_Y}`}
              reduced={reduced}
              delay={0.85 + i * 0.05}
              dur={0.3}
              w={2.2}
            />
          </g>
        );
      })}
      <Fade reduced={reduced} delay={0.7} dur={0.45} y={14}>
        <rect x={59} y={BAR_Y + 3} width={368} height={34} rx={10} fill={`url(#${hatch})`} />
        <rect x={56} y={BAR_Y} width={368} height={34} rx={10} fill={PAPER} stroke={INK} strokeWidth={SW} />
        <Txt x={240} y={BAR_Y + 17} size={13} anchor="middle">
          ONE INTERACTION MODEL
        </Txt>
      </Fade>
    </g>
  );
}

// ───────────────────────── step 1: design system first ─────────────────────

function Plate({
  y,
  h,
  reduced,
  delay,
  from,
  bounce,
  hatch,
  label,
  children,
}: {
  y: number;
  h: number;
  reduced: boolean;
  delay: number;
  from: number;
  bounce: number;
  hatch: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <motion.g
      initial={reduced ? false : { opacity: 0, y: -from }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? { duration: 0 } : { ...spring(delay, bounce), opacity: { duration: 0.25, delay } }}
    >
      <rect x={20} y={y + 4} width={448} height={h} rx={12} fill={`url(#${hatch})`} />
      <rect x={16} y={y} width={448} height={h} rx={12} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <Txt x={32} y={y + 24}>
        {label}
      </Txt>
      {children}
    </motion.g>
  );
}

function DesignSystem({ reduced, hatch }: { reduced: boolean; hatch: string }) {
  return (
    <g>
      <Plate y={198} h={90} reduced={reduced} delay={0} from={20} bounce={0.2} hatch={hatch} label="TOKENS">
        {/* bpCore tag */}
        <Fade reduced={reduced} delay={0.35} s={0.9}>
          <rect x={32} y={250} width={72} height={24} rx={12} fill={PAPER} stroke={ACC} strokeWidth={2.4} />
          <Txt x={68} y={262} size={12} anchor="middle">
            bpCore
          </Txt>
        </Fade>
        {/* colour chips */}
        <rect x={180} y={226} width={32} height={32} rx={6} fill={INK} />
        <rect x={218} y={226} width={32} height={32} rx={6} fill={INK} fillOpacity={0.25} stroke={INK} strokeWidth={2} />
        <rect x={256} y={226} width={32} height={32} rx={6} fill={`url(#${hatch})`} stroke={INK} strokeWidth={2} />
        <rect x={294} y={226} width={32} height={32} rx={6} fill={ACC} stroke={INK} strokeWidth={2} />
        {/* type sample */}
        <text x={342} y={254} fontSize={30} fontWeight={900} fill={INK} style={{ fontFamily: FONT }}>
          Aa
        </text>
        {/* spacing ticks */}
        <path
          d="M400 244 H448 M400 236 V252 M408 238 V250 M424 238 V250 M448 236 V252"
          fill="none"
          stroke={INK}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
      </Plate>

      <Plate y={104} h={82} reduced={reduced} delay={0.3} from={22} bounce={0.2} hatch={hatch} label="COMPONENTS">
        <rect x={176} y={132} width={76} height={28} rx={14} fill={PAPER} stroke={INK} strokeWidth={SW} />
        <path d="M196 146 H232" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
        <rect x={266} y={132} width={100} height={28} rx={6} fill={PAPER} stroke={INK} strokeWidth={SW} />
        <path d="M278 139 V153" stroke={ACC} strokeWidth={2.6} strokeLinecap="round" />
        <path d="M290 146 H334" stroke={INK} strokeOpacity={0.25} strokeWidth={2.2} strokeLinecap="round" />
        <rect x={382} y={134} width={44} height={24} rx={12} fill={PAPER} stroke={INK} strokeWidth={SW} />
        <motion.circle
          cx={414}
          cy={146}
          r={7}
          fill={INK}
          animate={reduced ? undefined : { cx: [414, 394, 414] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 3.4, delay: 2.4, ease: "easeInOut" }}
        />
      </Plate>

      <Plate y={8} h={84} reduced={reduced} delay={0.7} from={30} bounce={0.3} hatch={hatch} label="PRODUCT SCREENS">
        {[180, 316].map((x) => (
          <g key={x}>
            <rect x={x} y={20} width={124} height={62} rx={6} fill={PAPER} stroke={INK} strokeWidth={SW} />
            <path d={`M${x} 34 H${x + 124}`} stroke={INK} strokeWidth={2} />
            {[10, 19, 28].map((dx, k) => (
              <circle key={dx} cx={x + dx} cy={27} r={2.2} fill={k === 0 ? ACC : INK} />
            ))}
            <rect
              x={x + 10}
              y={42}
              width={104}
              height={30}
              rx={3}
              fill="none"
              stroke={INK}
              strokeOpacity={0.35}
              strokeWidth={1.8}
              strokeDasharray="5 5"
            />
          </g>
        ))}
      </Plate>
    </g>
  );
}

// ───────────────────────── step 2: design upstream ─────────────────────────

const STAGES: [string, number][] = [
  ["ROADMAP", 130],
  ["SCOPE", 222],
  ["BUILD", 314],
  ["SHIP", 406],
];

function Timeline({ reduced, hatch, clipId }: { reduced: boolean; hatch: string; clipId: string }) {
  const P_Y = 76;
  const D_Y = 150;
  const E_Y = 224;
  const H = 30;
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect x={100} y={D_Y - 4} width={330} height={H + 8} />
        </clipPath>
      </defs>

      {/* guides, axis, stage ticks */}
      <Fade reduced={reduced} delay={0.1}>
        {STAGES.map(([, x]) => (
          <path key={x} d={`M${x} 46 V268`} stroke={INK} strokeOpacity={0.25} strokeWidth={1.4} strokeDasharray="3 5" />
        ))}
      </Fade>
      <Ink d="M112 38 H452" reduced={reduced} dur={0.45} />
      {STAGES.map(([name, x], i) => (
        <g key={name}>
          <Ink d={`M${x} 31 V45`} reduced={reduced} delay={0.1 + i * 0.06} dur={0.25} />
          <Fade reduced={reduced} delay={0.1 + i * 0.06} y={4} dur={0.35}>
            <Txt x={x} y={18} anchor="middle">
              {name}
            </Txt>
          </Fade>
        </g>
      ))}

      {/* lane labels */}
      {(
        [
          ["PRODUCT", P_Y],
          ["DESIGN", D_Y],
          ["ENGINEERING", E_Y],
        ] as const
      ).map(([name, y], i) => (
        <Fade key={name} reduced={reduced} delay={0.12 + i * 0.07} x={-6}>
          <Txt x={10} y={y + H / 2}>
            {name}
          </Txt>
        </Fade>
      ))}

      {/* product bar: starts at roadmap */}
      <Fade reduced={reduced} delay={0.15} x={-10}>
        <rect x={133} y={P_Y + 3} width={300} height={H} rx={8} fill={`url(#${hatch})`} />
        <rect x={130} y={P_Y} width={300} height={H} rx={8} fill={PAPER} stroke={INK} strokeWidth={SW} />
      </Fade>

      {/* engineering bar: starts at build */}
      <Fade reduced={reduced} delay={0.25} x={-10}>
        <rect x={317} y={E_Y + 3} width={113} height={H} rx={8} fill={`url(#${hatch})`} />
        <rect x={314} y={E_Y} width={116} height={H} rx={8} fill={PAPER} stroke={INK} strokeWidth={SW} />
      </Fade>

      {/* design bar: shows late and grey, then slides left and turns vermilion */}
      <g clipPath={`url(#${clipId})`}>
        <Fade reduced={reduced} delay={0.3}>
          <motion.g
            initial={reduced ? false : { x: 184 }}
            animate={{ x: 0 }}
            transition={reduced ? { duration: 0 } : spring(0.7, 0.15, 0.6)}
          >
            <motion.g
              initial={reduced ? false : { opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.85 }}
            >
              <rect x={130} y={D_Y} width={300} height={H} rx={8} fill={`url(#${hatch})`} stroke={INK} strokeOpacity={0.5} strokeWidth={SW} />
              <Txt x={144} y={D_Y + H / 2}>
                DOWNSTREAM
              </Txt>
            </motion.g>
            <motion.g
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.85 }}
            >
              <rect x={130} y={D_Y} width={300} height={H} rx={8} fill={ACC} stroke={INK} strokeWidth={SW} />
              <Txt x={144} y={D_Y + H / 2}>
                UPSTREAM
              </Txt>
            </motion.g>
          </motion.g>
        </Fade>
      </g>

      {/* flags planted once design lands */}
      <g>
        <Ink d={`M134 ${D_Y} V120`} reduced={reduced} delay={1} dur={0.25} color={ACC} w={2.4} />
        <Fade reduced={reduced} delay={1.1} dur={0.3} x={-4}>
          <path d="M134 120 L148 126 L134 132 Z" fill={ACC} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
          <Txt x={154} y={126}>
            SUCCESS METRICS
          </Txt>
        </Fade>
        <Ink d={`M222 ${D_Y + H} V206`} reduced={reduced} delay={1.1} dur={0.25} color={ACC} w={2.4} />
        <Fade reduced={reduced} delay={1.2} dur={0.3} x={-4}>
          <path d="M222 206 L236 200 L222 194 Z" fill={ACC} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
          <Txt x={242} y={200}>
            SCOPE
          </Txt>
        </Fade>
      </g>
    </g>
  );
}

// ───────────────────────── step 3: decide the sequence ─────────────────────

const CARDS: { id: string; lines: [string, string]; from: number; to: number }[] = [
  { id: "a", lines: ["TEAM A", "SCREENS"], from: 0, to: 1 },
  { id: "b", lines: ["TEAM B", "SCREENS"], from: 1, to: 2 },
  { id: "c", lines: ["TEAM C", "SCREENS"], from: 2, to: 3 },
  { id: "im", lines: ["INTERACTION", "MODEL"], from: 3, to: 0 },
];
const SLOT = 110;
const CARD_X = 25;
const CARD_Y = 146;

function CardBody({ lines, model, hatch }: { lines: [string, string]; model: boolean; hatch: string }) {
  const cy = CARD_Y + 50 + 0;
  return (
    <g>
      <rect x={CARD_X + 3} y={CARD_Y + 3} width={100} height={96} rx={8} fill={`url(#${hatch})`} />
      <rect x={CARD_X} y={CARD_Y} width={100} height={96} rx={8} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <Txt x={CARD_X + 50} y={CARD_Y + 22} anchor="middle">
        {lines[0]}
      </Txt>
      <Txt x={CARD_X + 50} y={CARD_Y + 38} anchor="middle">
        {lines[1]}
      </Txt>
      {model ? (
        <g>
          <rect x={CARD_X + 5} y={CARD_Y + 5} width={90} height={86} rx={5} fill="none" stroke={INK} strokeOpacity={0.25} strokeWidth={1.4} />
          <path d={`M${CARD_X + 22} ${cy + 18} H${CARD_X + 78}`} stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
          {[22, 50, 78].map((dx) => (
            <circle key={dx} cx={CARD_X + dx} cy={cy + 18} r={5} fill={dx === 50 ? ACC : PAPER} stroke={INK} strokeWidth={2.2} />
          ))}
        </g>
      ) : (
        <g>
          <rect x={CARD_X + 18} y={cy + 4} width={64} height={34} rx={4} fill="none" stroke={INK} strokeWidth={1.8} />
          <path d={`M${CARD_X + 26} ${cy + 15} H${CARD_X + 74} M${CARD_X + 26} ${cy + 26} H${CARD_X + 56}`} stroke={INK} strokeOpacity={0.25} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

function Sequence({ reduced, hatch }: { reduced: boolean; hatch: string }) {
  return (
    <g>
      <Ink d="M25 264 H455 M446 258 L455 264 L446 270" reduced={reduced} delay={0.05} dur={0.5} w={2.2} />

      {CARDS.map((c, i) => {
        const isModel = c.id === "im";
        const slide = (
          <motion.g
            initial={reduced ? false : { x: c.from * SLOT }}
            animate={{ x: c.to * SLOT }}
            transition={reduced ? { duration: 0 } : spring(isModel ? 0.45 : 0.5 + i * 0.05, isModel ? 0.25 : 0.15, 0.5)}
          >
            {isModel ? (
              <motion.g
                animate={reduced ? undefined : { y: [0, -24, 0] }}
                transition={{ duration: 0.5, delay: 0.45, ease: "easeInOut" }}
              >
                <motion.g
                  animate={reduced ? undefined : { rotate: [0, -3, 2.5, -1, 0] }}
                  transition={{ duration: 0.4, delay: 0.9, ease: "easeInOut" }}
                  style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
                >
                  <CardBody lines={c.lines} model hatch={hatch} />
                </motion.g>
              </motion.g>
            ) : (
              <CardBody lines={c.lines} model={false} hatch={hatch} />
            )}
          </motion.g>
        );
        return (
          <Fade key={c.id} reduced={reduced} delay={i * 0.05} y={14} dur={0.4}>
            {slide}
          </Fade>
        );
      })}

      {/* numbered badges, once the order is settled */}
      {[0, 1, 2, 3].map((n) => (
        <Fade key={n} reduced={reduced} delay={0.95 + n * 0.05} dur={0.3} s={0.9} y={-4}>
          <circle cx={CARD_X + 50 + n * SLOT} cy={126} r={11} fill={n === 0 ? INK : PAPER} stroke={INK} strokeWidth={2.2} />
          <Txt x={CARD_X + 50 + n * SLOT} y={126.5} size={12} anchor="middle" fill={n === 0 ? PAPER : INK}>
            {n + 1}
          </Txt>
        </Fade>
      ))}

      {/* shield over the first card, with the defended tick */}
      <Ink
        d="M75 32 L103 42 V64 Q103 86 75 98 Q47 86 47 64 V42 Z"
        reduced={reduced}
        delay={0.9}
        dur={0.35}
      />
      <Ink d="M63 64 L72 73 L89 52" reduced={reduced} delay={1.1} dur={0.25} color={ACC} w={3.6} />
      <Fade reduced={reduced} delay={1.2} dur={0.3} x={-4}>
        <Txt x={114} y={64} fill={INK}>
          DEFENDED
        </Txt>
      </Fade>
    </g>
  );
}

// ───────────────────────── wrapper ─────────────────────────────────────────

export default function StepArt({ step }: { step: 0 | 1 | 2 | 3 }) {
  const reduced = !!useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const hatch = `sa-hatch-${uid}`;
  const clipId = `sa-clip-${uid}`;

  return (
    <svg viewBox="0 0 480 300" className="h-auto w-full" role="img" aria-label={LABELS[step]}>
      <defs>
        <pattern id={hatch} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={5} stroke={INK} strokeWidth={1} opacity={0.5} />
        </pattern>
      </defs>
      {step === 0 && <Markets reduced={reduced} hatch={hatch} />}
      {step === 1 && <DesignSystem reduced={reduced} hatch={hatch} />}
      {step === 2 && <Timeline reduced={reduced} hatch={hatch} clipId={clipId} />}
      {step === 3 && <Sequence reduced={reduced} hatch={hatch} />}
    </svg>
  );
}
