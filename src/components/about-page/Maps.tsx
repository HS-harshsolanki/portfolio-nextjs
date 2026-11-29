"use client";

import { useId, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import { MAPS } from "./copy";
import styles from "./about.module.css";

// Hand-inked maps for Dehradun (Where from) and Pune (Where I am), redrawn in the site's
// palette from Harsh's own location history. The glows are deliberately soft and merged,
// so they show the places he goes back to without pinpointing any address.
const INK = "#252222";
const VERM = "#e4572e";
const SERIF = "var(--font-lora), Georgia, serif";
const SANS = "var(--font-lato), system-ui, sans-serif";
const LBL = { fontFamily: SANS, fontWeight: 700, letterSpacing: "0.16em" } as const;

type Glow = [x: number, y: number, r: number, k: number];

function Glows({ id, glows, play, reduced }: { id: string; glows: Glow[]; play: boolean; reduced: boolean }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-g`}>
          <stop offset="0" stopColor={VERM} stopOpacity={0.85} />
          <stop offset="0.45" stopColor={VERM} stopOpacity={0.4} />
          <stop offset="1" stopColor={VERM} stopOpacity={0} />
        </radialGradient>
      </defs>
      {glows.map(([x, y, r, k], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill={`url(#${id}-g)`}
          initial={false}
          animate={{ opacity: play ? k : 0, scale: play ? 1 : 0.4 }}
          transition={reduced ? { duration: 0 } : { duration: 0.9, delay: 0.15 + i * 0.05, ease: EASE_OUT_EXPO }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
      ))}
    </>
  );
}

function usePlay() {
  const ref = useRef<SVGSVGElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  return { ref, play: reduced || seen, reduced };
}

/* ---------- Dehradun: the Doon valley, the Himalaya to the north-east ---------- */

// Coordinates follow the reference screenshot (cropped to 875 x 583), so places keep their real layout.
const DUN_GLOWS: Glow[] = [
  [300, 400, 70, 1], [175, 395, 46, 0.55], [225, 430, 42, 0.5], [275, 482, 46, 0.6],
  [400, 415, 40, 0.45], [500, 430, 36, 0.4], [605, 415, 40, 0.45], [585, 495, 56, 0.55],
  [505, 535, 38, 0.45], [730, 370, 54, 0.85],
];
const PEAKS: [number, number, number][] = [
  [470, 56, 30], [548, 96, 24], [626, 40, 34], [706, 84, 28], [786, 42, 30], [850, 116, 26],
  [596, 170, 22], [688, 196, 30], [782, 176, 24], [838, 262, 28], [520, 196, 20], [742, 270, 22],
];

export function DehradunMap() {
  const { ref, play, reduced } = usePlay();
  const id = useId().replace(/:/g, "");
  const M = MAPS.dehradun;
  return (
    <svg ref={ref} viewBox="0 0 875 583" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`${id}-h`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
          <path d="M0 0 V14" stroke={INK} strokeOpacity={0.13} strokeWidth={2} />
        </pattern>
      </defs>
      {/* the hills: everything north of the foothill line */}
      <path d="M0 0 H875 V420 C 800 432, 760 446, 700 440 C 600 430, 520 410, 460 400 C 380 388, 330 340, 260 345 C 170 352, 80 372, 0 370 Z" fill={`url(#${id}-h)`} />
      <path d="M0 370 C 80 372, 170 352, 260 345 C 330 340, 380 388, 460 400 C 520 410, 600 430, 700 440 C 760 446, 800 432, 875 420" stroke={INK} strokeOpacity={0.5} strokeWidth={2.4} strokeLinecap="round" />
      {/* snow peaks */}
      {PEAKS.map(([x, y, s], i) => (
        <g key={i}>
          <path d={`M${x - s} ${y + s * 0.9} L${x} ${y - s * 0.6} L${x + s} ${y + s * 0.9}`} fill="#f7f7ef" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
          <path d={`M${x - s * 0.36} ${y - s * 0.06} L${x} ${y + s * 0.16} L${x + s * 0.36} ${y - s * 0.06}`} stroke={INK} strokeOpacity={0.45} strokeWidth={1.6} strokeLinejoin="round" />
        </g>
      ))}
      <text x={560} y={318} textAnchor="middle" fontSize={26} fill={INK} fillOpacity={0.6} style={LBL}>{M.range.toUpperCase()}</text>
      {/* rivers: the Yamuna to the west, the Ganga to the east */}
      <path d="M172 120 C 168 220, 158 300, 142 380 S 140 520, 156 583" stroke={INK} strokeOpacity={0.38} strokeWidth={4} strokeLinecap="round" />
      <path d="M470 360 C 440 420, 410 470, 384 520 S 350 570, 344 583" stroke={INK} strokeOpacity={0.38} strokeWidth={4} strokeLinecap="round" />
      <Glows id={id} glows={DUN_GLOWS} play={play} reduced={reduced} />
      {/* Dehradun */}
      {!reduced ? <circle cx={295} cy={457} r={12} fill={VERM} fillOpacity={0.3} className={styles.pulse} /> : null}
      <circle cx={295} cy={457} r={11} fill={VERM} stroke={INK} strokeWidth={3} />
      <text x={322} y={452} fontSize={52} fill={INK} style={{ fontFamily: SERIF, fontWeight: 600 }}>{M.city}</text>
      <text x={324} y={500} fontSize={36} fill={INK} fillOpacity={0.75} style={{ fontFamily: SERIF }} lang="hi">{M.cityLocal}</text>
      <text x={600} y={566} fontSize={24} fill={INK} fillOpacity={0.55} style={LBL}>{M.region.toUpperCase()}</text>
    </svg>
  );
}

/* ---------- Pune: the river through the city, the places I go back to ---------- */

// The reference screenshot sits centred on a wider sheet (x + 178, y - 60).
const PX = 178;
const PY = -60;
const P = (x: number, y: number) => [x + PX, y + PY] as const;
const PUNE_GLOWS: Glow[] = (
  [
    [40, 290, 70, 0.75], [190, 495, 60, 0.4], [235, 750, 54, 0.4], [400, 695, 76, 0.8], [560, 740, 64, 0.4],
    [600, 530, 66, 0.5], [740, 505, 96, 1], [850, 440, 72, 0.8], [770, 330, 70, 0.45], [865, 220, 64, 0.45],
    [948, 280, 64, 0.85], [870, 110, 60, 0.5], [980, 545, 52, 0.4], [1110, 670, 52, 0.4], [1215, 185, 50, 0.4],
  ] as Glow[]
).map(([x, y, r, k]) => [x + PX, y + PY, r, k]);

export function PuneMap() {
  const { ref, play, reduced } = usePlay();
  const id = useId().replace(/:/g, "");
  const M = MAPS.pune;
  const label = (x: number, y: number, t: string, anchor: "start" | "middle" | "end" = "start") => {
    const [lx, ly] = P(x, y);
    return (
      <text x={lx} y={ly} textAnchor={anchor} fontSize={26} fill={INK} fillOpacity={0.66} style={LBL}>
        {t.toUpperCase()}
      </text>
    );
  };
  return (
    <svg ref={ref} viewBox="0 0 1640 717" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true" focusable="false">
      {/* a dot lattice for the sheet */}
      <g fill={INK} fillOpacity={0.09}>
        {Array.from({ length: 33 * 14 }, (_, i) => (
          <circle key={i} cx={20 + (i % 33) * 50} cy={24 + Math.floor(i / 33) * 50} r={2.2} />
        ))}
      </g>
      {/* main roads */}
      <g stroke={INK} strokeOpacity={0.3} strokeWidth={3} strokeLinecap="round">
        <path d={`M${P(620, 800).join(" ")} C ${P(800, 790).join(" ")}, ${P(1000, 800).join(" ")}, ${P(1300, 870).join(" ")}`} />
        <path d={`M${P(330, 640).join(" ")} C ${P(260, 700).join(" ")}, ${P(160, 760).join(" ")}, ${P(-120, 900).join(" ")}`} />
        <path d={`M${P(560, 600).join(" ")} C ${P(700, 380).join(" ")}, ${P(800, 300).join(" ")}, ${P(1140, 280).join(" ")}`} />
        <path d={`M${P(430, 780).join(" ")} V ${P(430, 900)[1]}`} />
      </g>
      {/* the river: Mula from the north-west and Mutha from the south-west, joining and running east */}
      <g stroke={INK} strokeOpacity={0.42} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${P(170, 60).join(" ")} C ${P(300, 200).join(" ")}, ${P(360, 380).join(" ")}, ${P(420, 540).join(" ")}`} />
        <path d={`M${P(250, 760).join(" ")} C ${P(320, 680).join(" ")}, ${P(380, 600).join(" ")}, ${P(420, 540).join(" ")}`} />
        <path d={`M${P(420, 540).join(" ")} C ${P(520, 470).join(" ")}, ${P(640, 450).join(" ")}, ${P(800, 468).join(" ")} S ${P(1040, 480).join(" ")}, ${P(1120, 455).join(" ")} S ${P(1300, 410).join(" ")}, ${P(1480, 420).join(" ")}`} />
      </g>
      <Glows id={id} glows={PUNE_GLOWS} play={play} reduced={reduced} />
      {/* labels and legend stay inside the band a 3:2 phone crop keeps (x 290-1350) */}
      {label(410, 655, M.places.wada, "end")}
      {label(1162, 345, M.places.kharadi, "end")}
      {label(1000, 738, M.places.hadapsar)}
      {/* the city */}
      <circle cx={P(612, 600)[0]} cy={P(612, 600)[1]} r={9} fill={INK} />
      <text x={P(640, 590)[0]} y={P(640, 590)[1]} fontSize={84} fill={INK} style={{ fontFamily: SERIF, fontWeight: 600 }}>{M.city}</text>
      <text x={P(644, 650)[0]} y={P(644, 650)[1]} fontSize={48} fill={INK} fillOpacity={0.72} style={{ fontFamily: SERIF }} lang="mr">{M.cityLocal}</text>
      {/* north arrow */}
      <g transform="translate(1300 96)">
        <path d="M0 -44 L14 10 L0 0 L-14 10 Z" fill={VERM} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        <text x={0} y={44} textAnchor="middle" fontSize={26} fill={INK} style={LBL}>N</text>
      </g>
      <g transform="translate(330 690)">
        <circle cx={10} cy={-9} r={10} fill={VERM} fillOpacity={0.7} />
        <text x={32} y={0} fontSize={24} fill={INK} fillOpacity={0.66} style={LBL}>{M.legend.toUpperCase()}</text>
      </g>
    </svg>
  );
}
