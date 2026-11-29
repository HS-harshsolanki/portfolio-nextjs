"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView, type Transition } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import { PLATES } from "./copy";
import styles from "./about.module.css";

// Illustrated plates for the pinned "What shaped me" chapter. Each one draws the idea in
// its step instead of a photo: the same first question across four domains, the cost of
// changing course, and a distributed team led from Pune. Ink on the card surface, one
// vermilion accent each. Every plate draws itself once, when its step first comes in.
const INK = "#252222";
const VERM = "#e4572e";
const CREAM = "#f7f7ef";
const SERIF = "var(--font-lora), Georgia, serif";
const SANS = "var(--font-lato), system-ui, sans-serif";
const LBL = { fontFamily: SANS, fontWeight: 700, letterSpacing: "0.14em" } as const;

function usePlay(on: boolean) {
  const ref = useRef<SVGSVGElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const reduced = useReducedMotion();
  return { ref, play: reduced || (on && seen), reduced };
}
const tr = (reduced: boolean, t: Transition): Transition => (reduced ? { duration: 0 } : t);

function Svg({ svgRef, label, children }: { svgRef: React.RefObject<SVGSVGElement>; label: string; children: React.ReactNode }) {
  return (
    <svg ref={svgRef} viewBox="0 0 700 500" className="absolute inset-0 h-full w-full" fill="none" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/* ---------- 01 · different rules every time, same first question ---------- */

// Left cards keep their text on the left, right cards on the right, so the sticky note in
// the middle only ever covers empty card corners.
const CARDS = [
  { x: 30, y: 40, r: -4, from: { x: 150, y: 110 }, end: false },
  { x: 390, y: 22, r: 3, from: { x: -150, y: 120 }, end: true },
  { x: 40, y: 312, r: 2.5, from: { x: 150, y: -120 }, end: false },
  { x: 384, y: 304, r: -3, from: { x: -160, y: -130 }, end: true },
];

export function ShapedArt({ on }: { on: boolean }) {
  const { ref, play, reduced } = usePlay(on);
  return (
    <Svg svgRef={ref} label={PLATES.shaped.label}>
      {PLATES.shaped.cards.map((c, i) => {
        const p = CARDS[i];
        return (
          <motion.g
            key={c.kind}
            initial={false}
            animate={play ? { x: 0, y: 0, rotate: p.r, opacity: 1 } : { x: p.from.x, y: p.from.y, rotate: 0, opacity: 0 }}
            transition={tr(reduced, { duration: 0.7, delay: 0.08 * i, ease: EASE_OUT_EXPO })}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <rect x={p.x + 6} y={p.y + 6} width={280} height={168} rx={12} fill={INK} />
            <rect x={p.x} y={p.y} width={280} height={168} rx={12} fill={CREAM} stroke={INK} strokeWidth={2.4} />
            <text x={p.end ? p.x + 258 : p.x + 22} y={p.y + 38} textAnchor={p.end ? "end" : "start"} fontSize={15} fill={INK} fillOpacity={0.62} style={LBL}>
              {`0${i + 1} · ${c.kind.toUpperCase()}`}
            </text>
            {c.title.map((t, k) => (
              <text key={t} x={p.end ? p.x + 258 : p.x + 22} y={p.y + 76 + k * 31} textAnchor={p.end ? "end" : "start"} fontSize={26} fill={INK} style={{ fontFamily: SERIF, fontWeight: 500 }}>
                {t}
              </text>
            ))}
            <text x={p.end ? p.x + 258 : p.x + 22} y={p.y + 146} textAnchor={p.end ? "end" : "start"} fontSize={18} fill={INK} fillOpacity={0.7} style={{ fontFamily: SANS }}>
              {c.rule}
            </text>
          </motion.g>
        );
      })}
      {/* the same first question, stuck across all four */}
      <motion.g
        initial={false}
        animate={play ? { opacity: 1, scale: 1, rotate: -5 } : { opacity: 0, scale: 1.18, rotate: -14 }}
        transition={tr(reduced, { duration: 0.5, delay: 0.62, ease: EASE_OUT_EXPO })}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        <rect x={248} y={184} width={206} height={128} rx={6} fill={INK} fillOpacity={0.9} transform="translate(5 6)" />
        <rect x={248} y={184} width={206} height={128} rx={6} fill={VERM} stroke={INK} strokeWidth={2.4} />
        <rect x={314} y={171} width={74} height={26} rx={3} fill={CREAM} fillOpacity={0.8} transform="rotate(4 351 184)" />
        {PLATES.shaped.question.map((t, k) => (
          <text key={t} x={351} y={242 + k * 38} textAnchor="middle" fontSize={32} fill={INK} style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 500 }}>
            {t}
          </text>
        ))}
      </motion.g>
    </Svg>
  );
}

/* ---------- 02 · calm is a decision, made early ---------- */

const CURVE = "M104 404 C 250 400, 400 386, 500 318 S 610 150, 632 82";

export function LeadArt({ on }: { on: boolean }) {
  const { ref, play, reduced } = usePlay(on);
  const L = PLATES.lead;
  return (
    <Svg svgRef={ref} label={L.label}>
      {/* axes */}
      <path d="M90 64 V418 H660" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M80 78 L90 62 L100 78 M646 408 L662 418 L646 428" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      <text x={0} y={0} fontSize={15} fill={INK} fillOpacity={0.62} style={LBL} transform="translate(64 400) rotate(-90)">
        {L.yAxis.toUpperCase()}
      </text>
      {L.phases.map((ph, i) => (
        <g key={ph}>
          <path d={`M${120 + i * 166} 418 v10`} stroke={INK} strokeWidth={2} strokeLinecap="round" />
          <text x={120 + i * 166} y={458} textAnchor={i === 0 ? "start" : "middle"} fontSize={22} fill={INK} style={{ fontFamily: SERIF }}>
            {ph}
          </text>
        </g>
      ))}
      {/* the curve draws in */}
      <motion.path
        d={CURVE}
        stroke={INK}
        strokeWidth={4}
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: play ? 1 : 0 }}
        transition={tr(reduced, { duration: 1.1, ease: [0.45, 0, 0.2, 1] })}
      />
      {/* late: where changing course costs most */}
      <motion.g initial={false} animate={{ opacity: play ? 1 : 0 }} transition={tr(reduced, { duration: 0.4, delay: 1.05 })}>
        <circle cx={604} cy={150} r={11} stroke={INK} strokeOpacity={0.55} strokeWidth={2.4} strokeDasharray="4 5" />
        {L.late.map((t, k) => (
          <text key={t} x={584} y={118 + k * 30} textAnchor="end" fontSize={24} fill={INK} fillOpacity={0.6} style={{ fontFamily: SERIF, fontStyle: "italic" }}>
            {t}
          </text>
        ))}
      </motion.g>
      {/* early: where I want the costly decisions */}
      <motion.g
        initial={false}
        animate={play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
        transition={tr(reduced, { duration: 0.45, delay: 0.5, ease: EASE_OUT_EXPO })}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        <circle cx={160} cy={401} r={22} fill={VERM} fillOpacity={0.18} />
        <circle cx={160} cy={401} r={11} fill={VERM} stroke={INK} strokeWidth={2.4} />
      </motion.g>
      <motion.g initial={false} animate={{ opacity: play ? 1 : 0, y: play ? 0 : 10 }} transition={tr(reduced, { duration: 0.5, delay: 0.7, ease: EASE_OUT_EXPO })}>
        <path d="M160 378 C 160 350, 170 336, 182 326" stroke={INK} strokeWidth={2} strokeLinecap="round" />
        {L.early.map((t, k) => (
          <text key={t} x={136} y={272 + k * 40} fontSize={36} fill={INK} style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 500 }}>
            {t}
          </text>
        ))}
      </motion.g>
    </Svg>
  );
}

/* ---------- 03 · a distributed team, led from Pune ---------- */

const ZONES = {
  uk: "Europe/London",
  eu: "Europe/Berlin",
  pune: "Asia/Kolkata",
  anz: "Australia/Sydney",
} as const;
type Zone = keyof typeof ZONES;

function useClocks() {
  // Filled in after mount only, so server and client markup always match.
  const [t, setT] = useState<Record<Zone, string> | null>(null);
  useEffect(() => {
    const read = () => {
      const now = new Date();
      const f = (tz: string) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(now);
      setT({ uk: f(ZONES.uk), eu: f(ZONES.eu), pune: f(ZONES.pune), anz: f(ZONES.anz) });
    };
    read();
    const id = window.setInterval(read, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return t;
}

const NODES: { id: Zone; x: number; y: number; lx: number; ly: number; anchor: "start" | "middle" | "end" }[] = [
  { id: "uk", x: 132, y: 150, lx: 132, ly: 96, anchor: "middle" },
  { id: "eu", x: 236, y: 232, lx: 236, ly: 318, anchor: "middle" },
  { id: "pune", x: 474, y: 292, lx: 474, ly: 360, anchor: "middle" },
  { id: "anz", x: 616, y: 404, lx: 616, ly: 446, anchor: "middle" },
];
const ARCS: Record<Exclude<Zone, "pune">, string> = {
  uk: "M474 292 Q 300 70 132 150",
  eu: "M474 292 Q 352 170 236 232",
  anz: "M474 292 Q 596 296 616 404",
};

export function WorkArt({ on }: { on: boolean }) {
  const { ref, play, reduced } = usePlay(on);
  const clocks = useClocks();
  const uid = useId().replace(/:/g, "");
  const W = PLATES.work;
  // six small dots around the EU node: the six European markets
  const markets = Array.from({ length: 6 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 6;
    return { x: 236 + Math.cos(a) * 40, y: 232 + Math.sin(a) * 40 };
  });
  return (
    <Svg svgRef={ref} label={W.label}>
      {/* a dot lattice reads as a map without drawing borders */}
      <g fill={INK} fillOpacity={0.1}>
        {Array.from({ length: 13 * 9 }, (_, i) => (
          <circle key={i} cx={38 + (i % 13) * 52} cy={40 + Math.floor(i / 13) * 52} r={2} />
        ))}
      </g>
      {/* dashed routes that draw out from Pune: framer's pathLength owns stroke-dasharray,
          so a solid path animates inside a mask and the dashed path shows through it */}
      <defs>
        {(Object.keys(ARCS) as (keyof typeof ARCS)[]).map((k, i) => (
          <mask key={k} id={`${uid}-${k}`} maskUnits="userSpaceOnUse" x="0" y="0" width="700" height="500">
            <motion.path
              d={ARCS[k]}
              stroke="#fff"
              strokeWidth={8}
              strokeLinecap="round"
              initial={false}
              animate={{ pathLength: play ? 1 : 0 }}
              transition={tr(reduced, { duration: 0.9, delay: 0.25 + i * 0.12, ease: [0.45, 0, 0.2, 1] })}
            />
          </mask>
        ))}
      </defs>
      {(Object.keys(ARCS) as (keyof typeof ARCS)[]).map((k) => (
        <path key={k} d={ARCS[k]} stroke={INK} strokeWidth={2.4} strokeLinecap="round" strokeDasharray="7 9" mask={`url(#${uid}-${k})`} />
      ))}
      {markets.map((m, i) => (
        <motion.circle
          key={i}
          cx={m.x}
          cy={m.y}
          r={5.5}
          fill={CREAM}
          stroke={INK}
          strokeWidth={2}
          initial={false}
          animate={{ opacity: play ? 1 : 0 }}
          transition={tr(reduced, { duration: 0.3, delay: 0.9 + i * 0.05 })}
        />
      ))}
      <motion.text
        x={236}
        y={176}
        textAnchor="middle"
        fontSize={14}
        fill={INK}
        fillOpacity={0.62}
        style={LBL}
        initial={false}
        animate={{ opacity: play ? 1 : 0 }}
        transition={tr(reduced, { duration: 0.3, delay: 1.2 })}
      >
        {W.markets.toUpperCase()}
      </motion.text>
      {NODES.map((n, i) => {
        const home = n.id === "pune";
        return (
          <motion.g
            key={n.id}
            initial={false}
            animate={play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={tr(reduced, { duration: 0.45, delay: home ? 0 : 0.6 + i * 0.1, ease: EASE_OUT_EXPO })}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            {home && !reduced ? (
              <circle cx={n.x} cy={n.y} r={16} fill={VERM} fillOpacity={0.25} className={styles.pulse} />
            ) : null}
            <circle cx={n.x} cy={n.y} r={home ? 15 : 9} fill={home ? VERM : INK} stroke={INK} strokeWidth={2.4} />
          </motion.g>
        );
      })}
      {NODES.map((n, i) => {
        const home = n.id === "pune";
        return (
          <motion.g
            key={`${n.id}-l`}
            initial={false}
            animate={{ opacity: play ? 1 : 0 }}
            transition={tr(reduced, { duration: 0.4, delay: home ? 0.2 : 0.75 + i * 0.1 })}
          >
            <text x={n.lx} y={n.ly} textAnchor={n.anchor} fontSize={home ? 34 : 26} fill={INK} style={{ fontFamily: SERIF, fontWeight: 500 }}>
              {W.names[n.id]}
            </text>
            <text x={n.lx} y={n.ly + (home ? 30 : 26)} textAnchor={n.anchor} fontSize={17} fill={home ? VERM : INK} fillOpacity={home ? 1 : 0.62} style={{ ...LBL, fontVariantNumeric: "tabular-nums" }}>
              {clocks ? clocks[n.id] : " "}
              {home ? ` · ${W.home.toUpperCase()}` : ""}
            </text>
          </motion.g>
        );
      })}
      <text x={40} y={474} fontSize={13} fill={INK} fillOpacity={0.55} style={LBL}>
        {W.legend.toUpperCase()}
      </text>
    </Svg>
  );
}

/* ---------- Working with me: a crit that ends with a decision ---------- */

const OPTS = [
  { x: 40, k: "A" },
  { x: 220, k: "B" },
  { x: 400, k: "C" },
];

/** Sketched screen inside an option card: a list, a card grid, a table. */
function Wire({ x, kind }: { x: number; kind: string }) {
  const c = { stroke: CREAM, strokeOpacity: 0.7, strokeWidth: 2, strokeLinecap: "round" as const };
  const y = 196;
  if (kind === "A")
    return (
      <g>
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <circle cx={x + 26} cy={y + 18 + r * 24} r={5} {...c} fill="none" />
            <path d={`M${x + 40} ${y + 18 + r * 24} h${80 - r * 10}`} {...c} />
          </g>
        ))}
      </g>
    );
  if (kind === "B")
    return (
      <g>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={x + 18 + (i % 2) * 64} y={y + 6 + Math.floor(i / 2) * 48} width={56} height={40} rx={5} {...c} fill={CREAM} fillOpacity={0.08} />
        ))}
      </g>
    );
  return (
    <g>
      <path d={`M${x + 18} ${y + 8} h124 M${x + 18} ${y + 34} h124 M${x + 18} ${y + 60} h124 M${x + 18} ${y + 86} h124 M${x + 60} ${y + 8} v78 M${x + 102} ${y + 8} v78`} {...c} />
    </g>
  );
}

export function WorkingArt({ on }: { on: boolean }) {
  const { ref, play, reduced } = usePlay(on);
  const W = PLATES.working;
  const t = (d: number, extra: Transition = {}) => tr(reduced, { duration: 0.5, delay: d, ease: EASE_OUT_EXPO, ...extra });
  const tick = (x: number, y: number) => `M${x} ${y} l9 9 l17 -20`;
  return (
    <svg ref={ref} viewBox="0 0 600 640" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" fill="none" role="img" aria-label={W.label}>
      <text x={40} y={66} fontSize={16} fill={CREAM} fillOpacity={0.62} style={LBL}>{W.kicker.toUpperCase()}</text>
      <motion.g initial={false} animate={{ opacity: play ? 1 : 0, y: play ? 0 : 8 }} transition={t(0)}>
        <text x={40} y={116} fontSize={36} fill={CREAM} style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 500 }}>{W.question}</text>
        <path d="M42 134 C 120 128, 200 131, 262 127" stroke={VERM} strokeWidth={4} strokeLinecap="round" />
      </motion.g>
      {/* three options pinned to the board */}
      {OPTS.map((o, i) => (
        <motion.g
          key={o.k}
          initial={false}
          animate={{ opacity: play ? 1 : 0, y: play ? 0 : 14 }}
          transition={t(0.2 + i * 0.1)}
        >
          <rect x={o.x} y={170} width={160} height={150} rx={8} fill={CREAM} fillOpacity={0.05} stroke={CREAM} strokeWidth={2.4} />
          <rect x={o.x + 52} y={160} width={56} height={20} rx={2} fill={CREAM} fillOpacity={0.35} transform={`rotate(${i === 1 ? 3 : -4} ${o.x + 80} 170)`} />
          <text x={o.x + 16} y={194} fontSize={16} fill={CREAM} fillOpacity={0.75} style={LBL}>{o.k}</text>
          <Wire x={o.x} kind={o.k} />
        </motion.g>
      ))}
      {/* the call: B, circled */}
      <motion.path
        d="M300 150 C 372 146, 412 186, 408 246 C 404 308, 356 344, 296 342 C 236 340, 194 304, 196 244 C 198 190, 236 154, 312 154"
        stroke={VERM}
        strokeWidth={5}
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: play ? 1 : 0 }}
        transition={tr(reduced, { duration: 0.7, delay: 0.75, ease: [0.45, 0, 0.2, 1] })}
      />
      <motion.path
        d="M300 352 C 296 372, 302 386, 296 402 M282 388 L296 404 L311 389"
        stroke={CREAM}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: play ? 1 : 0 }}
        transition={tr(reduced, { duration: 0.4, delay: 1.35 })}
      />
      {/* the decision, with an owner and a next step */}
      <motion.g initial={false} animate={{ opacity: play ? 1 : 0, y: play ? 0 : 24 }} transition={t(1.5)}>
        <rect x={96} y={418} width={420} height={186} rx={12} fill={VERM} transform="translate(6 7)" />
        <rect x={96} y={418} width={420} height={186} rx={12} fill={CREAM} stroke={INK} strokeWidth={2.4} />
        <text x={124} y={456} fontSize={15} fill={INK} fillOpacity={0.6} style={LBL}>DECISION</text>
        <text x={124} y={500} fontSize={34} fill={INK} style={{ fontFamily: SERIF, fontWeight: 600 }}>{W.decision}</text>
        {[W.owner, W.next].map((label, i) => (
          <g key={label}>
            <text x={124} y={542 + i * 36} fontSize={15} fill={INK} fillOpacity={0.6} style={LBL}>{label.toUpperCase()}</text>
            <path d={`M${250} ${538 + i * 36} H${396}`} stroke={INK} strokeOpacity={0.25} strokeWidth={2} strokeDasharray="3 6" strokeLinecap="round" />
            <motion.path
              d={tick(410, 524 + i * 36)}
              stroke={VERM}
              strokeWidth={4.4}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: play ? 1 : 0 }}
              transition={tr(reduced, { duration: 0.3, delay: 1.95 + i * 0.18 })}
            />
          </g>
        ))}
      </motion.g>
      {/* the stamp lands last */}
      <motion.g
        initial={false}
        animate={play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.5 }}
        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 18, delay: 2.4 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        <g transform="rotate(-9 418 470)">
          <rect x={346} y={446} width={146} height={48} rx={8} stroke={VERM} strokeWidth={3.4} />
          <text x={419} y={479} textAnchor="middle" fontSize={21} fill={VERM} style={{ ...LBL, letterSpacing: "0.2em" }}>{W.stamp.toUpperCase()}</text>
        </g>
      </motion.g>
    </svg>
  );
}
