"use client";

import { useCallback, useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import styles from "./about.module.css";

// The site's mascot standing on the Dehradun ridge. The pupil follows the cursor;
// when the cursor stops it blinks once. On touch there is no cursor: a single
// blink when it scrolls into view. Pupil motion is decorative, so a spring is fine.
const REST_X = -2;
const REST_Y = 1.5;
const TRACK_RADIUS = 600;

export default function Creature({ left, top }: { left: string; top: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const eyeRef = useRef<SVGCircleElement>(null);
  const visible = useInView(ref, { amount: 0.3 });
  const lastBlink = useRef(0);
  const blinkedOnTouch = useRef(false);
  const px = useMotionValue(REST_X);
  const py = useMotionValue(REST_Y);
  const spring = { stiffness: 220, damping: 22, restDelta: 0.01, restSpeed: 0.01 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  // Blink is driven by motion values, so it never re-renders the component.
  const tailUp = useMotionValue(0);
  const tailDown = useTransform(tailUp, (v) => 1 - v);
  const lid = useMotionValue(1);

  const blink = useCallback(() => {
    if (reduced) return;
    const now = performance.now();
    if (now - lastBlink.current < 1500) return;
    lastBlink.current = now;
    tailUp.set(1);
    animate(lid, [1, 0.1, 1], { duration: 0.16, ease: "linear" });
    window.setTimeout(() => tailUp.set(0), 260);
  }, [reduced, tailUp, lid]);

  useEffect(() => {
    if (!visible || reduced) return;
    const fine = window.matchMedia("(pointer:fine)").matches;
    if (!fine) {
      if (blinkedOnTouch.current) return;
      blinkedOnTouch.current = true;
      const t = window.setTimeout(blink, 1900);
      return () => window.clearTimeout(t);
    }
    let stop = 0;
    let cx = 0;
    let cy = 0;
    let dirty = true;
    let inRange = false;
    // One layout read after a scroll or resize, not one per pointermove.
    const markDirty = () => {
      dirty = true;
    };
    const onMove = (e: PointerEvent) => {
      if (dirty) {
        const r = eyeRef.current?.getBoundingClientRect();
        if (!r) return;
        cx = r.left + r.width / 2;
        cy = r.top + r.height / 2;
        dirty = false;
      }
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      window.clearTimeout(stop);
      if (dist > TRACK_RADIUS) {
        // far away: ease the pupil back to rest once, then do nothing
        if (inRange) {
          inRange = false;
          px.set(REST_X);
          py.set(REST_Y);
        }
        return;
      }
      inRange = true;
      const mag = Math.min(5.4, dist / 16);
      px.set((dx / dist) * mag);
      py.set((dy / dist) * mag);
      stop = window.setTimeout(blink, 450);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", markDirty, { passive: true });
    window.addEventListener("resize", markDirty);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", markDirty);
      window.removeEventListener("resize", markDirty);
      window.clearTimeout(stop);
    };
  }, [visible, reduced, blink, px, py]);

  return (
    <motion.div
      ref={ref}
      className={styles.crt}
      style={{ left, top }}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: visible || reduced ? 1 : 0 }}
      transition={{ duration: 0.7, delay: visible && !reduced ? 1.1 : 0 }}
      onPointerEnter={blink}
      onAnimationComplete={() => {
        // the rect cached before the entrance finished is stale
        window.dispatchEvent(new Event("resize"));
      }}
    >
      <svg viewBox="0 0 90 66" aria-hidden="true">
        <g fill="none" stroke="#E4572E" strokeWidth={4} strokeLinecap="round">
          <motion.path d="M74 44 C82 42 87 48 83 54 C81 57 77 56 77 53" style={{ opacity: tailDown }} />
          <motion.path d="M74 43 C83 39 88 46 85 53 C83 57 78 57 78 53" style={{ opacity: tailUp }} />
        </g>
        <path d="M7 62 V36 C7 15 21 4 40 4 C59 4 73 15 73 36 V62 Z" fill="#F7F7EF" stroke="#252222" strokeWidth={4.4} strokeLinejoin="round" />
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center", scaleY: lid }}
        >
          <circle ref={eyeRef} cx={40} cy={31} r={13.5} fill="#F7F7EF" stroke="#252222" strokeWidth={3.4} />
          <motion.circle cx={40} cy={31} r={6} fill="#252222" style={{ x: sx, y: sy }} />
        </motion.g>
      </svg>
    </motion.div>
  );
}
