import type { Variants } from "framer-motion";

// ─── Easing ───────────────────────────────────────────────────────────────────
// Expo out: fast enter, eases to rest — used for reveals
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
// Standard: used for overlay panels and hover transitions
export const EASE_STANDARD = [0.25, 0.1, 0.25, 1] as const;

// ─── Scroll Reveal ────────────────────────────────────────────────────────────
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
  },
};

// ─── Stagger Container ────────────────────────────────────────────────────────
// Apply to the parent; children use fadeUp or fadeIn individually
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

// ─── Case Study Overlay ───────────────────────────────────────────────────────
export const overlaySlide: Variants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { duration: 0.42, ease: EASE_STANDARD },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.3, ease: EASE_STANDARD },
  },
};

// ─── Accordion Panel ─────────────────────────────────────────────────────────
export const accordionContent: Variants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: "auto",
    transition: { duration: 0.38, ease: EASE_STANDARD },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.25, ease: EASE_STANDARD },
  },
};
