"use client";

import { type RefObject } from "react";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import {
  useMotionValue,
  useScroll,
  type MotionValue,
} from "framer-motion";

// Scroll progress (0 to 1) across a tall scene wrapper: 0 when the wrapper's top
// reaches the viewport top, 1 when its bottom reaches the viewport bottom.
// With prefers-reduced-motion it is pinned at `reducedValue` (the scene's final,
// fully composed state), so nothing scrubs and the content stays readable.
export function useSceneProgress(
  ref: RefObject<HTMLElement>,
  reducedValue = 1
): { progress: MotionValue<number>; reduced: boolean } {
  const reduced = !!useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const fixed = useMotionValue(reducedValue);
  return { progress: reduced ? fixed : scrollYProgress, reduced };
}

// Progress while a wrapper passes through the viewport (enters at bottom, leaves at top).
export function useViewProgress(
  ref: RefObject<HTMLElement>,
  reducedValue = 0.5
): { progress: MotionValue<number>; reduced: boolean } {
  const reduced = !!useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const fixed = useMotionValue(reducedValue);
  return { progress: reduced ? fixed : scrollYProgress, reduced };
}
