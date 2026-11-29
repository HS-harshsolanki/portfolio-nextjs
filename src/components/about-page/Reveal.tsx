"use client";

import { Fragment, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import { EASE_OUT_EXPO } from "@/lib/motion";
import styles from "./about.module.css";

// Line-by-line headline reveal: each line slides up out of a clipped wrapper.
export function RevealLines({
  lines,
  immediate = false,
  delay = 0,
}: {
  lines: ReactNode[];
  immediate?: boolean;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <>
      {lines.map((line, i) => (
        // The (non-moving) clip wrapper is what the viewport observer watches: the
        // inner span starts translated outside the clip, so observing it never fires.
        <motion.span
          key={i}
          className={styles.ln}
          initial={reduced ? false : "hidden"}
          {...(immediate
            ? { animate: "visible" }
            : { whileInView: "visible", viewport: { once: true, margin: "0px 0px -8% 0px" } })}
        >
          <motion.span
            variants={{ hidden: { y: "108%" }, visible: { y: 0 } }}
            transition={{ duration: immediate ? 0.5 : 0.65, ease: EASE_OUT_EXPO, delay: delay + i * (immediate ? 0.07 : 0.09) }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </>
  );
}

// Fade + rise on enter.
export function Fade({
  children,
  delay = 0,
  immediate = false,
  as = "div",
  className,
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  as?: "div" | "p" | "span" | "h2" | "h3";
  className?: string;
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -8% 0px" } })}
      transition={{ duration: immediate ? 0.5 : 0.6, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </Tag>
  );
}

export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <span aria-hidden="true" className={`${styles.ar} ${down ? styles.arDn : ""}`}>
      {down ? "↓" : "→"}
    </span>
  );
}

export { Fragment };
