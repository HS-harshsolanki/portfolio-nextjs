"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useTransform } from "framer-motion";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import ThemeSection from "./ThemeSection";

// A pinned scene: two rows of the site's own figures slide in opposite
// directions as you scroll (the reference does this with testimonial/tweet cards;
// there are no testimonials here, and none are invented).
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
    <li className="flex shrink-0 items-baseline gap-4 rounded-[10px] border border-night/15 bg-white/60 px-7 py-6 shadow-[0_39px_54px_-28px_rgba(0,0,0,0.25)]">
      <span className="font-serif text-[clamp(40px,5.4vw,80px)] leading-none">{v}</span>
      <span className="landing-label max-w-[13ch] leading-snug text-night/60">{l}</span>
    </li>
  );
}

const Heading = () => (
  <div className="mx-auto max-w-[900px] px-6 text-center">
    <p className="landing-label mb-4 text-night/60">Impact</p>
    <h2 className="text-[clamp(28px,4vw,52px)] [text-wrap:balance]">Numbers I&rsquo;m happy to be asked about.</h2>
  </div>
);
const Note = () => (
  <p className="mx-auto max-w-[60ch] px-6 text-center font-sans text-[13px] leading-relaxed text-night/60">
    Each figure is explained, including how it was measured, on its case-study page. $7M+ is an
    attributed figure whose method was agreed with the product and commercial teams.
  </p>
);

export default function ProofRows() {
  const ref = useRef<HTMLDivElement>(null);
  const aRef = useRef<HTMLUListElement>(null);
  const bRef = useRef<HTMLUListElement>(null);
  const { progress, reduced } = useSceneProgress(ref, 0.5);
  const [m, setM] = useState({ vw: 1440, a: 1700, b: 1700 });

  useEffect(() => {
    const f = () =>
      setM({
        vw: window.innerWidth,
        a: aRef.current?.scrollWidth ?? 1700,
        b: bRef.current?.scrollWidth ?? 1700,
      });
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  const pad = m.vw * 0.05;
  const travelA = Math.max(m.a - m.vw + pad * 2, m.vw * 0.25);
  const travelB = Math.max(m.b - m.vw + pad * 2, m.vw * 0.25);
  const a = useTransform(progress, [0.05, 0.95], [pad, pad - travelA]);
  const b = useTransform(progress, [0.05, 0.95], [pad - travelB, pad]);

  if (reduced) {
    return (
      <ThemeSection theme="light" anchor="proof" label="Impact in numbers" className="py-28">
        <Heading />
        <ul className="mx-auto my-12 flex max-w-[1180px] flex-wrap justify-center gap-6 px-6">
          {[...ROW_A, ...ROW_B].map(([v, l]) => (
            <Pill key={l} v={v} l={l} />
          ))}
        </ul>
        <Note />
      </ThemeSection>
    );
  }

  return (
    <ThemeSection theme="light" anchor="proof" label="Impact in numbers">
      <div ref={ref} className="relative h-[240svh] md:h-[260svh]">
        <div className="scene-pin flex flex-col justify-center gap-10">
          <Heading />
          <motion.ul ref={aRef} style={{ x: a }} className="flex w-max gap-6">
            {ROW_A.map(([v, l]) => (
              <Pill key={l} v={v} l={l} />
            ))}
          </motion.ul>
          <motion.ul ref={bRef} style={{ x: b }} className="flex w-max gap-6">
            {ROW_B.map(([v, l]) => (
              <Pill key={l} v={v} l={l} />
            ))}
          </motion.ul>
          <Note />
        </div>
      </div>
    </ThemeSection>
  );
}
