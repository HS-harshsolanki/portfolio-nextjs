"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * ChapterNew motion tokens. Page-level easings come from the 3100 site (@/lib/motion);
 * these are the extra CSS and spring curves the spec asks for.
 */
export { EASE_OUT_EXPO, DUR, SPRING, scrollToElement, scrollToY } from "@/lib/motion";

/** Cubic-bezier arrays for framer `ease`. */
export const EASE_UI = [0.2, 0.8, 0.2, 1] as const;
export const EASE_SPRING = [0.34, 1.56, 0.64, 1] as const;
export const EASE_WIPE = [0.16, 1, 0.3, 1] as const;

/** CSS string forms for inline styles. */
export const CSS_EASE = "cubic-bezier(.2,.8,.2,1)";
export const CSS_SPRING = "cubic-bezier(.34,1.56,.64,1)";
export const CSS_WIPE = "cubic-bezier(.16,1,.3,1)";

/**
 * Durations, seconds. Family tokens (ui, swap, move, draw, wipe, line) match the sibling case studies.
 * ChapterNew v3 vocabulary: reveal .6 with a 24px lift, press .1 (scale .97), hover .15 colour / .2 lift,
 * state swap .28 to .35, panel open .42 close .32, count-up 1.1, line draw .5.
 */
export const T = {
  ui: 0.3, swap: 0.45, move: 0.7, reveal: 0.6, draw: 1.4, wipe: 0.9, line: 0.65,
  press: 0.1, hover: 0.15, lift: 0.2, state: 0.3, open: 0.42, close: 0.32, count: 1.1, stroke: 0.5,
} as const;
/** Stagger steps, seconds. `reveal` is the sibling stagger (70ms), capped at STAG_MAX siblings. */
export const STAG = { tight: 0.04, base: 0.06, reveal: 0.07, wide: 0.09 } as const;
export const STAG_MAX = 4; // index 0..4 = 5 siblings
export const REVEAL_Y = 24;
export const PRESS_SCALE = 0.97;
/** cubic-bezier(.25,.1,.25,1) for hover lift and panels. */
export const EASE_LIFT = [0.25, 0.1, 0.25, 1] as const;
export const CSS_LIFT = "cubic-bezier(.25,.1,.25,1)";
/** Springs: chips, arrows and the Seg pill only. */
export const SPRING_CHIP = { type: "spring", stiffness: 420, damping: 28 } as const;
/** Delay in seconds for the i-th sibling of a reveal group. */
export const staggerDelay = (i: number): number => Math.min(Math.max(i, 0), STAG_MAX) * STAG.reveal;

/** Wipe plays once per page load, not on client back-navigation. */
export const wipeState = { played: false };

/**
 * True when the user asked for reduced motion. framer returns null on the server and
 * first render, which counts as false (so SSR never differs), then flips after mount.
 */
export function useReducedMotionSafe(): boolean {
  return useReducedMotion() ?? false;
}

/** Mounted flag: false on the server and first render, true after hydration. */
export function useMounted(): boolean {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

/** Fine hover-capable pointer. Call in effects only. */
export function isFinePointer(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
}

/** Inline CSS custom property helper, e.g. style={cv({ "--i": 3, "--d": "0.2s" })}. */
export function cv(vars: Record<string, string | number>): CSSProperties {
  return vars as CSSProperties;
}

/** Split "plain *italic* plain" into segments. Used for headlines with one italic phrase. */
export function splitEm(text: string): { t: string; em: boolean }[] {
  return text
    .split("*")
    .map((t, i) => ({ t, em: i % 2 === 1 }))
    .filter((s) => s.t.length > 0);
}

/** Re-measure helper: calls fn now, on resize, and when fonts finish loading. Returns cleanup. */
export function onLayout(fn: () => void): () => void {
  let raf = 0;
  const run = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(fn);
  };
  run();
  window.addEventListener("resize", run);
  let live = true;
  document.fonts?.ready.then(() => live && run());
  return () => {
    live = false;
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", run);
  };
}
