"use client";

import { motion, type MotionValue } from "framer-motion";
import { roughRect, roughLine } from "./rough";

// Hand-inked train cars drawn for this site. Wheels turn with the scroll.
// kind: cab = engine, box = open wagon, crate = the closing car with a thread
// bursting out (our stand-in for the reference's crate-and-creature ending).
export type CarKind = "cab" | "box" | "crate";

const INK = "#252222";
const ACCENT = "#E4572E";

function Wheel({ cx, spin }: { cx: number; spin: MotionValue<number> }) {
  return (
    <g transform={`translate(${cx} 196)`}>
      <motion.g style={{ rotate: spin }}>
        <circle r={20} fill="#F7F7EF" stroke={INK} strokeWidth={3} />
        <path d={roughLine(-16, 0, 16, 0, 11)} stroke={INK} strokeWidth={2.5} fill="none" />
        <path d={roughLine(0, -16, 0, 16, 12)} stroke={INK} strokeWidth={2.5} fill="none" />
        <circle cx={12} cy={0} r={2.6} fill={ACCENT} />
      </motion.g>
    </g>
  );
}

export default function TrainCar({
  kind,
  label,
  index,
  spin,
}: {
  kind: CarKind;
  label: string;
  index: number;
  spin: MotionValue<number>;
}) {
  const body = roughRect(380, 120, 40 + index, 2.4, 8);
  return (
    <svg
      viewBox="0 0 440 240"
      className="h-auto w-[min(78vw,440px)] shrink-0 overflow-visible"
      role="img"
      aria-label={label}
    >
      {/* coupler to next car */}
      <path d={roughLine(-40, 217, 480, 217, 5 + index)} stroke={INK} strokeWidth={3} fill="none" />
      <path d={roughLine(394, 150, 456, 150, 7 + index)} stroke={INK} strokeWidth={3} fill="none" />
      <g transform="translate(14 56)">
        {kind === "cab" && (
          <>
            <path d="M300 10 h50 v-44 h-34 z" fill="#F7F7EF" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <rect x={322} y={-26} width={14} height={14} rx={2} fill="none" stroke={INK} strokeWidth={2.5} />
            <path d="M60 10 V-28 h30 V10" fill="#F7F7EF" stroke={INK} strokeWidth={3} />
            <path d="M52 -28 h46" stroke={INK} strokeWidth={4} strokeLinecap="round" />
            <path d="M74 -40 c-6 -12 6 -20 0 -32" stroke={ACCENT} strokeWidth={3} fill="none" strokeLinecap="round" />
          </>
        )}
        <path d={body} fill="#F7F7EF" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d={body} fill="none" stroke={INK} strokeOpacity={0.22} strokeWidth={1.5} transform="translate(3 3)" />
        <path d="M0 96 h380" stroke={INK} strokeWidth={2} strokeOpacity={0.35} />
        {kind === "crate" && (
          <>
            <path d="M40 0 L120 80 M120 0 L40 80" stroke={INK} strokeWidth={2} strokeOpacity={0.3} />
            <path
              d="M200 2 C 190 -40, 240 -60, 232 -100 S 280 -150, 300 -122 S 330 -70, 292 -52"
              fill="none"
              stroke={ACCENT}
              strokeWidth={5}
              strokeLinecap="round"
            />
            <circle cx={292} cy={-52} r={7} fill={ACCENT} />
          </>
        )}
      </g>
      <foreignObject x={30} y={86} width={352} height={70}>
        <div
          style={{
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontFamily: "var(--font-lato), sans-serif",
            fontWeight: 900,
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: INK,
            lineHeight: 1.15,
          }}
        >
          {label}
        </div>
      </foreignObject>
      <Wheel cx={92} spin={spin} />
      <Wheel cx={308} spin={spin} />
    </svg>
  );
}
