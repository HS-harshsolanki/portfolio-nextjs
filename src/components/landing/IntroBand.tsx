"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import ThemeSection from "./ThemeSection";

// The reference's intro: light serif statements on the dark band while ~20
// greyscale logos drift past at different rates, some behind the text and some
// in front. We have no client logos to show, so the drifters are the real
// places and problem areas the work has touched, set as quiet type.
interface Drifter {
  t: string;
  left: number; // % of width
  top: number; // % of height
  from: number; // px translateY at start
  to: number; // px translateY at end
  o: number; // fixed opacity
  size: "xl" | "lg" | "md" | "sm";
  front?: boolean;
}

const DRIFT: Drifter[] = [
  { t: "bp", left: 8, top: 4, from: 700, to: -1030, o: 1, size: "xl" },
  { t: "NICE", left: 66, top: 10, from: 370, to: -240, o: 0.5, size: "xl", front: true },
  { t: "FIS", left: 38, top: 18, from: 152, to: -442, o: 0.7, size: "lg" },
  { t: "Infosys", left: 74, top: 30, from: 520, to: -760, o: 0.6, size: "lg" },
  { t: "Cognizant", left: 12, top: 34, from: 640, to: -520, o: 0.35, size: "lg", front: true },
  { t: "Fleet", left: 52, top: 42, from: 300, to: -900, o: 0.4, size: "md" },
  { t: "Payments", left: 82, top: 52, from: 460, to: -380, o: 0.35, size: "md" },
  { t: "Cards", left: 4, top: 56, from: 220, to: -640, o: 0.5, size: "md" },
  { t: "Invoicing", left: 28, top: 62, from: 580, to: -300, o: 0.3, size: "md", front: true },
  { t: "Compliance", left: 60, top: 70, from: 240, to: -820, o: 0.45, size: "md" },
  { t: "Design systems", left: 14, top: 76, from: 680, to: -460, o: 0.3, size: "md" },
  { t: "Governance", left: 76, top: 82, from: 400, to: -540, o: 0.35, size: "sm" },
  { t: "Interaction models", left: 40, top: 88, from: 560, to: -700, o: 0.3, size: "sm" },
  { t: "Research", left: 90, top: 22, from: 260, to: -600, o: 0.3, size: "sm" },
  { t: "Roadmaps", left: 2, top: 14, from: 340, to: -380, o: 0.3, size: "sm" },
  { t: "Tokens", left: 56, top: 6, from: 180, to: -300, o: 0.35, size: "sm" },
  { t: "Pricing", left: 24, top: 48, from: 420, to: -560, o: 0.3, size: "sm" },
  { t: "Service design", left: 84, top: 64, from: 620, to: -420, o: 0.3, size: "sm" },
  { t: "Search", left: 46, top: 28, from: 480, to: -340, o: 0.3, size: "sm" },
  { t: "Europe & APAC", left: 6, top: 92, from: 300, to: -480, o: 0.3, size: "sm" },
];

const SIZE: Record<Drifter["size"], string> = {
  xl: "text-[clamp(44px,9vw,120px)]",
  lg: "text-[clamp(30px,5.5vw,76px)]",
  md: "text-[clamp(20px,3vw,40px)]",
  sm: "text-[clamp(14px,1.8vw,24px)]",
};

function Item({ d, progress, still }: { d: Drifter; progress: MotionValue<number>; still: boolean }) {
  const y = useTransform(progress, [0, 1], still ? [0, 0] : [d.from, d.to]);
  return (
    <motion.span
      aria-hidden="true"
      style={{ left: `${d.left}%`, top: `${d.top}%`, opacity: d.o, y, zIndex: d.front ? 2 : 0 }}
      className={`absolute whitespace-nowrap font-serif leading-none text-fog select-none ${SIZE[d.size]} ${d.size === "xl" || d.size === "lg" ? "" : "hidden md:block"}`}
    >
      {d.t}
    </motion.span>
  );
}

const STATEMENTS = [
  "I'm a design leader with 13 years of building and scaling enterprise products across BFSI, fintech and SaaS.",
  "My work sits where complex systems meet real human workflows.",
  "I think most clearly when the problem is genuinely hard.",
];

export default function IntroBand() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const list = reduced ? DRIFT.filter((d) => d.size !== "sm") : DRIFT;

  return (
    <ThemeSection theme="dark" anchor="intro" label="Introduction">
      <div
        ref={ref}
        className={`relative overflow-hidden ${reduced ? "min-h-[100svh] py-32" : "h-[220svh] md:h-[250svh]"}`}
      >
        {reduced ? (
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            {list.map((d) => (
              <Item key={d.t} d={d} progress={scrollYProgress} still />
            ))}
          </div>
        ) : (
          <div aria-hidden="true" className="absolute inset-0">
            {list.map((d) => (
              <Item key={d.t} d={d} progress={scrollYProgress} still={false} />
            ))}
          </div>
        )}

        <div
          className={`relative z-[1] mx-auto flex max-w-[960px] flex-col items-center px-6 text-center ${
            reduced ? "gap-20" : "absolute inset-x-0 top-0 h-full justify-around py-[18svh]"
          }`}
        >
          {STATEMENTS.map((s, i) => (
            <p
              key={i}
              className="font-serif text-[clamp(26px,4vw,52px)] font-normal leading-[1.2] text-cream [text-wrap:balance]"
            >
              {s}
            </p>
          ))}
        </div>
      </div>
    </ThemeSection>
  );
}
