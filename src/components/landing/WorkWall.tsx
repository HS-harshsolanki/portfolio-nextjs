"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import ThemeSection from "./ThemeSection";
import { backdropInk } from "./ScrollBackdrop";
import CaseDesk from "./work/CaseDesk";
import { SECTION } from "./work/leadLens";
import { EASE_OUT_EXPO } from "@/lib/motion";

// Selected work, "the case desk": a centred opener in the same voice as What I do and How I lead,
// then one inked card pair that steps through five cases, each read through three design-lead lenses.
// Once this section reaches the nav, hold backdrop and nav on cream.

function useNavCream() {
  useEffect(() => {
    const inZone = () => {
      const el = document.getElementById("work");
      return !!el && el.getBoundingClientRect().top <= 40;
    };
    const sync = () => {
      if (backdropInk.get() !== 0 && inZone()) backdropInk.set(0);
    };
    const off = backdropInk.on("change", sync);
    window.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => {
      off();
      window.removeEventListener("scroll", sync);
    };
  }, []);
}

const reveal = (i: number) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.6, ease: EASE_OUT_EXPO, delay: i * 0.08 },
});

export default function WorkWall() {
  useNavCream();
  const lineRef = useRef<HTMLSpanElement>(null);
  const lineOn = useInView(lineRef, { once: true, amount: 0.5 });
  return (
    <ThemeSection theme="light" id="work" anchor="work" className="bg-cream">
      <section aria-labelledby="work-h2">
        <div className="mx-auto max-w-[1180px] px-6 pb-[clamp(20px,3vw,36px)] pt-[clamp(72px,10vw,140px)] text-center">
          <motion.p {...reveal(0)} className="landing-label mb-5 text-night/65">
            {SECTION.eyebrow}
          </motion.p>
          <motion.h2 {...reveal(1)} id="work-h2" className="mx-auto mb-3 max-w-[1000px] text-[clamp(30px,4.5vw,68px)] font-medium leading-[1.06] tracking-[-0.03em] text-balance">
            {SECTION.headline.slice(0, SECTION.headline.indexOf(SECTION.headlineEm))}
            <span ref={lineRef} className="relative inline-block">
              {SECTION.headlineEm}
              <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute -left-[3%] top-[88%] h-[0.5em] w-[106%] text-vermilion" fill="none">
                <motion.path
                  d="M0 70 C 120 52, 260 84, 400 62 S 700 80, 1000 58"
                  stroke="currentColor"
                  strokeWidth={5}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: lineOn ? 1 : 0 }}
                  transition={{ duration: 0.9, delay: 0.4, ease: EASE_OUT_EXPO }}
                />
              </svg>
            </span>
            {SECTION.headline.slice(SECTION.headline.indexOf(SECTION.headlineEm) + SECTION.headlineEm.length)}
          </motion.h2>
          <motion.p {...reveal(2)} className="mx-auto max-w-[56ch] font-serif text-[clamp(17px,1.6vw,22px)] italic text-night/70">
            {SECTION.sub}
          </motion.p>
        </div>
        <CaseDesk />
      </section>
    </ThemeSection>
  );
}
