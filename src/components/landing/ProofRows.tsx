"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import ThemeSection from "./ThemeSection";

// The reference slides two rows of testimonial cards sideways at different
// speeds. There are no testimonials here (and none are invented), so the rows
// carry the site's own stated figures instead.
const ROW_A = [
  ["500K+", "customers on the platform"],
  ["$7M+", "attributed revenue"],
  ["~12M", "transactions a month"],
  ["20%", "faster task completion"],
];
const ROW_B = [
  ["1M+", "users on NICE CXone"],
  ["3×", "team capacity"],
  ["0", "compliance errors at FIS"],
  ["60%", "less handoff friction"],
];

function Pill({ v, l }: { v: string; l: string }) {
  return (
    <li className="flex shrink-0 items-baseline gap-4 rounded-[10px] border border-night/15 bg-white/50 px-8 py-6 shadow-[0_39px_54px_-28px_rgba(0,0,0,0.25)]">
      <span className="font-serif text-[clamp(40px,6vw,84px)] leading-none">{v}</span>
      <span className="landing-label max-w-[14ch] leading-snug text-night/60">{l}</span>
    </li>
  );
}

export default function ProofRows() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["8%", "-45%"]);
  const b = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-60%", "0%"]);
  return (
    <ThemeSection theme="light" anchor="proof" label="Impact in numbers" className="overflow-hidden">
      <div ref={ref} className="flex min-h-[110svh] flex-col justify-center gap-10 py-32">
        <div className="mx-auto max-w-[900px] px-6 text-center">
          <p className="landing-label mb-4 text-night/60">Impact</p>
          <h2 className="text-[clamp(28px,4vw,52px)] [text-wrap:balance]">The figures behind the work.</h2>
        </div>
        <motion.ul style={{ x: a }} className={`flex gap-6 ${reduced ? "flex-wrap justify-center px-6" : "w-max pl-6"}`}>
          {ROW_A.map(([v, l]) => (
            <Pill key={l} v={v} l={l} />
          ))}
        </motion.ul>
        <motion.ul style={{ x: b }} className={`flex gap-6 ${reduced ? "flex-wrap justify-center px-6" : "w-max pl-6"}`}>
          {ROW_B.map(([v, l]) => (
            <Pill key={l} v={v} l={l} />
          ))}
        </motion.ul>
        <p className="mx-auto max-w-[60ch] px-6 text-center font-sans text-[13px] leading-relaxed text-night/55">
          Each figure is explained, with how it was measured, on its case-study page. $7M+ is an
          attributed figure whose method was agreed with the product and commercial teams.
        </p>
      </div>
    </ThemeSection>
  );
}
