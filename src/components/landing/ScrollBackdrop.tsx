"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// The reference scrubs the page's background: cream → ink while the hero scrolls
// away, ink through the intro, back to cream across the train, ink again for the
// work wall, cream for the CTA. We reproduce that timeline with two fixed layers
// and only an opacity change (no large repaints), keyframed against the real
// positions of the sections, so it stays correct when content heights change.
//
// Sections carry data-anchor="hero | intro | proof | work".

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ramp = (y: number, a: number, b: number) => clamp01((y - a) / Math.max(1, b - a));

interface Anchors {
  heroPinEnd: number;
  introEnd: number;
  proofStart: number;
  proofEnd: number;
  workEnd: number;
  vh: number;
}

export default function ScrollBackdrop() {
  const reduced = useReducedMotion();
  const a = useRef<Anchors | null>(null);
  const { scrollY } = useScroll();

  const measure = useCallback(() => {
    const vh = window.innerHeight;
    const top = (sel: string) => {
      const el = document.querySelector<HTMLElement>(`[data-anchor="${sel}"]`);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { t: r.top + window.scrollY, b: r.bottom + window.scrollY };
    };
    const hero = top("hero");
    const intro = top("intro");
    const proof = top("proof");
    const work = top("work");
    if (!hero || !intro || !proof || !work) return;
    a.current = {
      heroPinEnd: hero.b - vh,
      introEnd: intro.b,
      proofStart: proof.t,
      proofEnd: proof.b,
      workEnd: work.b,
      vh,
    };
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, [measure]);

  // 0 = cream, 1 = ink
  const ink = useTransform(scrollY, (y) => {
    const m = a.current;
    if (!m) return 0;
    const { vh } = m;
    // hero scrolls away: cream → ink over ~0.8vh after the pin ends
    const toInk1 = ramp(y, m.heroPinEnd, m.heroPinEnd + 0.8 * vh);
    // intro/train: ink → cream across the end of the intro
    const toCream1 = ramp(y, m.introEnd - 1.05 * vh, m.introEnd - 0.2 * vh);
    // before the work wall: cream → ink
    const toInk2 = ramp(y, m.proofStart - 0.8 * vh, m.proofStart + 0.1 * vh);
    // after the work wall: ink → cream
    const toCream2 = ramp(y, m.workEnd - 0.5 * vh, m.workEnd);
    if (y < m.introEnd - 1.05 * vh) return toInk1;
    if (y < m.proofStart - 0.8 * vh) return 1 - toCream1;
    if (y < m.workEnd - 0.5 * vh) return toInk2;
    return 1 - toCream2;
  });

  if (reduced) return null; // sections paint their own solid backgrounds instead

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 bg-cream" />
      <motion.div className="absolute inset-0 bg-night" style={{ opacity: ink }} />
    </div>
  );
}
