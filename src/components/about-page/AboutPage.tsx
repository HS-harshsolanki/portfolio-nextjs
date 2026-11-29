"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import LandingNav from "@/components/landing/LandingNav";
import Closing from "@/components/landing/Closing";
import Opening from "./Opening";
import Dehradun from "./Dehradun";
import PinnedChapter from "./PinnedChapter";
import WorkingWithMe from "./WorkingWithMe";
import OffTheClock from "./OffTheClock";
import LastSpread from "./LastSpread";
import { stableVh } from "./viewport";
import styles from "./about.module.css";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

interface Metrics {
  pinEnd: number; // scroll position where the pinned chapter releases
  workTop: number; // top of the ink section: the bar turns ink as it reaches the bar
  stripTop: number;
  stripEnd: number;
  stripH: number;
  vh: number;
}

// ScrollBackdrop is keyed to the landing page's anchors, so the About page keeps a
// local backdrop: cream, then ink while "working with me" is on screen.
export default function AboutPage() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const m = useRef<Metrics | null>(null);
  const still = useMotionValue(0);

  const measure = useCallback(() => {
    const vh = stableVh();
    const box = (id: string) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { t: r.top + window.scrollY, b: r.bottom + window.scrollY };
    };
    const shaped = box("shaped");
    const strip = box("offclock");
    const work = box("working");
    if (!shaped || !strip || !work) return;
    m.current = {
      pinEnd: shaped.b - vh,
      workTop: work.t,
      stripTop: strip.t,
      stripEnd: strip.b,
      stripH: strip.b - strip.t,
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

  // Decode the film-grain tile once, off the scroll path, so the first plate/strip that
  // mounts does not rasterise the feTurbulence SVG mid-scroll (a dropped frame on phones).
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(`.${styles.root}`);
    const m = root && /url\((["']?)(.+)\1\)$/.exec(getComputedStyle(root).getPropertyValue("--grain").trim());
    if (!m) return;
    const img = new Image();
    img.src = m[2].replace(/\\"/g, '"');
    const run = () => void img.decode?.().catch(() => {});
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(run);
    else setTimeout(run, 200);
  }, []);

  // The strip is an opaque cream section, so cream/ink is a hard edge (the strip's
  // top edge scrolls over the ink) and the backdrop flips behind it, unseen.
  // Only written when the 0/1 value actually flips, not every scroll frame.
  const inkMV = useMotionValue(0);
  const lastInk = useRef(0);
  useMotionValueEvent(scrollY, "change", (y) => {
    const a = m.current;
    const v = a && y >= a.pinEnd && y < a.stripTop ? 1 : 0;
    if (v !== lastInk.current) {
      lastInk.current = v;
      inkMV.set(v);
    }
  });
  const ink = reduced ? still : inkMV;
  // The bar sits over content: it turns ink as the ink section reaches it and back
  // to cream as the strip's top edge reaches the bar's bottom edge.
  const barScrubbed = useTransform(scrollY, (y) => {
    const a = m.current;
    if (!a) return 0;
    return clamp01((y + 64 - a.workTop) / 24) * (1 - clamp01((y + 64 - a.stripTop) / 6));
  });
  const barInk = reduced ? still : barScrubbed;

  return (
    <>
      {/* Keyed on the preference: a reduced-motion visitor hydrates the animated markup (matching the server),
          then the page remounts once in its reduced form, so no element is left mid-animation. */}
      <div key={reduced ? "rm" : "m"} className={`landing relative ${styles.root} ${reduced ? styles.rm : ""}`}>
        {reduced ? null : (
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
            <div className="absolute inset-0 bg-cream" />
            <motion.div className="absolute inset-0 bg-night" style={{ opacity: ink, willChange: "opacity" }} />
          </div>
        )}
        <LandingNav ink={barInk} />
        <main id="main-content" className="relative">
          <Opening />
          <Dehradun />
          <PinnedChapter />
          <WorkingWithMe />
          <OffTheClock />
          <LastSpread />
          <Closing />
        </main>
      </div>
    </>
  );
}
