"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";

// "Thread": the site's own mascot. A one-eyed blob with a vermilion tail.
// Its pupil follows the cursor with a spring (decorative, so a spring is right).
// On the About route it can also be handed a travel direction (`look`): the pupil
// then blends from the cursor toward where it is heading.
export interface ThreadLook {
  x: MotionValue<number>; // -1..1, direction of travel
  y: MotionValue<number>;
  w: MotionValue<number>; // 0 = follow the cursor, 1 = look along the route
}

const DEFAULT_CLASS = "h-auto w-[min(60vw,260px)] overflow-visible";

export default function Thread({
  className = DEFAULT_CLASS,
  look,
  wag = "idle",
}: {
  className?: string;
  look?: ThreadLook;
  wag?: "idle" | "fast";
}) {
  const reduced = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const zero = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 100, damping: 10 });
  const sy = useSpring(my, { stiffness: 100, damping: 10 });
  const sbx = useSpring(look?.x ?? zero, { stiffness: 100, damping: 10 });
  const sby = useSpring(look?.y ?? zero, { stiffness: 100, damping: 10 });
  const w = look?.w ?? zero;
  const px = useTransform([sx, sbx, w], ([a, b, c]: number[]) => (a * (1 - c) + b * c) * 9);
  const py = useTransform([sy, sby, w], ([a, b, c]: number[]) => (a * (1 - c) + b * c) * 9);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.45);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 220);
      mx.set((dx / d) * k);
      my.set((dy / d) * k);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, mx, my]);

  const tail =
    wag === "fast"
      ? "origin-[210px_120px] animate-[wag_0.42s_ease-in-out_infinite] motion-reduce:animate-none"
      : "origin-[210px_120px] animate-[wag_1.1s_ease-in-out_infinite] motion-reduce:animate-none";

  return (
    <svg ref={ref} viewBox="0 0 220 150" className={className} aria-hidden="true">
      <path d="M10 150 C10 60 50 8 110 8 S210 60 210 150 Z" fill="#F7F7EF" stroke="#252222" strokeWidth={4} strokeLinejoin="round" />
      <path d="M210 120 c20 -4 24 -30 8 -38" fill="none" stroke="#E4572E" strokeWidth={5} strokeLinecap="round" className={tail} />
      <circle cx={110} cy={74} r={30} fill="#fff" stroke="#252222" strokeWidth={4} />
      <motion.circle cx={110} cy={74} r={12} fill="#252222" style={{ x: px, y: py }} />
    </svg>
  );
}
