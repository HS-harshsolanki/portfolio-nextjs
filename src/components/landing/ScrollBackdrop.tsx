"use client";

import { useEffect, useRef } from "react";
import { motion, motionValue, useMotionValueEvent, useScroll } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";

// The reference scrubs the page's background: cream → ink while the hero scrolls
// away, ink through the intro, back to cream across the train, ink again for the
// work wall, cream for the CTA. We reproduce that timeline with two fixed layers
// and only an opacity change (no large repaints), keyframed against the real
// positions of the sections, so it stays correct when content heights change.
//
// Sections carry data-anchor="hero | intro | proof | work".

// 0 = cream, 1 = ink. Shared so the nav bar can follow the same colour.
export const backdropInk = motionValue(0);

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
// Steep in the middle (cubic in-out) so the half-way grey wash lasts only a few frames.
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const ramp = (y: number, a: number, b: number) => ease(clamp01((y - a) / Math.max(1, b - a)));

// Monotonic breakpoints: [a0,a1] cream→ink, [b0,b1] ink→cream, [c0,c1] cream→ink, [d0,d1] ink→cream
type Stops = [number, number, number, number, number, number, number, number];

function buildStops(heroPinEnd: number, introEnd: number, proofStart: number, workEnd: number, vh: number): Stops {
  const raw: Stops = [
    heroPinEnd - 0.02 * vh, // tied to the hero pin release: quick shift, grey lasts a few frames
    heroPinEnd + 0.14 * vh,
    introEnd - 0.5 * vh,
    introEnd - 0.2 * vh,
    proofStart - 0.4 * vh,
    proofStart + 0.05 * vh,
    workEnd - 0.4 * vh,
    workEnd,
  ];
  for (let i = 1; i < raw.length; i++) raw[i] = Math.max(raw[i], raw[i - 1]);
  return raw;
}

function inkAt(y: number, s: Stops | null): number {
  if (!s) return 0;
  if (y < s[0]) return 0;
  if (y < s[1]) return ramp(y, s[0], s[1]);
  if (y < s[2]) return 1;
  if (y < s[3]) return 1 - ramp(y, s[2], s[3]);
  if (y < s[4]) return 0;
  if (y < s[5]) return ramp(y, s[4], s[5]);
  if (y < s[6]) return 1;
  return 1 - ramp(y, s[6], s[7]);
}

export default function ScrollBackdrop() {
  const reduced = useReducedMotion();
  const stops = useRef<Stops | null>(null);
  const vhRef = useRef(0);
  const wRef = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => backdropInk.set(inkAt(y, stops.current)));

  useEffect(() => {
    const measure = () => {
      // Stable viewport height: only refreshed on width change or a big height
      // change, so mobile URL-bar collapse does not shift the breakpoints.
      const w = window.innerWidth;
      const h = document.documentElement.clientHeight;
      if (!vhRef.current || w !== wRef.current || Math.abs(h - vhRef.current) >= 120) {
        vhRef.current = h;
        wRef.current = w;
      }
      const vh = vhRef.current;
      const box = (sel: string) => {
        const el = document.querySelector<HTMLElement>(`[data-anchor="${sel}"]`);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { t: r.top + window.scrollY, b: r.bottom + window.scrollY };
      };
      const hero = box("hero");
      const intro = box("intro");
      const proof = box("proof");
      const work = box("work");
      if (!hero || !intro || !proof || !work) return;
      const next = buildStops(hero.b - vh, intro.b, proof.t, work.b, vh);
      const prev = stops.current;
      if (prev && next.every((v, i) => Math.abs(v - prev[i]) < 2)) return;
      stops.current = next;
      backdropInk.set(inkAt(window.scrollY, next));
    };

    let t: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      clearTimeout(t);
      t = setTimeout(measure, 120);
    };

    measure();
    const ro = new ResizeObserver(schedule);
    ro.observe(document.documentElement);
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    document.fonts?.ready.then(schedule);
    return () => {
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      backdropInk.set(0);
    };
  }, []);

  if (reduced) return null; // sections paint their own solid backgrounds instead

  return (
    <div aria-hidden="true" className="scroll-backdrop pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 bg-cream" />
      <motion.div className="absolute inset-0 bg-night will-change-[opacity]" style={{ opacity: backdropInk }} />
    </div>
  );
}
