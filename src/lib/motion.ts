import { animate, type Variants } from "framer-motion";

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

// ─── Shared vocabulary (new) ─────────────────────────────────────────────────
export const EASE = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
  settle: [0.33, 1, 0.68, 1],
} as const;

// Seconds
export const DUR = { press: 0.12, hover: 0.18, reveal: 0.45, scene: 0.9 } as const;

export const SPRING = {
  snappy: { type: "spring", stiffness: 400, damping: 30 },
  soft: { type: "spring", stiffness: 170, damping: 26 },
  pin: { type: "spring", stiffness: 260, damping: 28, mass: 0.6 },
} as const;

// ─── Programmatic scroll ─────────────────────────────────────────────────────
// One scroll animation at a time. The page no longer uses CSS scroll-behavior:
// smooth (it fights scroll-linked scenes), so every programmatic jump goes here.
let cancelActive: (() => void) | null = null;

export function cancelScroll(): void {
  cancelActive?.();
}

export interface ScrollToYOptions {
  /** Override the computed duration (seconds). */
  duration?: number;
  onComplete?: () => void;
}

// Smoothly scrolls the window to `y`. 0.5 to 0.9s, EASE.out; cancelled the moment
// the user wheels or touches. Reduced motion: instant. Jumps over 2 viewports
// skip straight to just short of the target, then settle over a short tween so
// the pinned scenes in between are not scrubbed at speed.
export function scrollToY(y: number, opts: ScrollToYOptions = {}): void {
  if (typeof window === "undefined") return;
  cancelActive?.();

  const vh = document.documentElement.clientHeight || window.innerHeight;
  const maxY = Math.max(0, document.documentElement.scrollHeight - vh);
  const target = Math.min(maxY, Math.max(0, y));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finish = () => opts.onComplete?.();

  if (reduced || Math.abs(target - window.scrollY) < 2) {
    window.scrollTo(0, target);
    finish();
    return;
  }

  let from = window.scrollY;
  let dist = Math.abs(target - from);
  let duration = opts.duration;

  if (dist > 2 * vh) {
    const settle = 0.6 * vh;
    from = target + (from < target ? -settle : settle);
    window.scrollTo(0, from);
    dist = settle;
    duration = duration ?? 0.5;
  } else {
    duration = duration ?? Math.min(0.9, Math.max(0.5, 0.5 + (dist / vh) * 0.2));
  }

  const controls = animate(from, target, {
    duration,
    ease: EASE.out,
    onUpdate: (v) => window.scrollTo(0, v),
    onComplete: () => {
      stop();
      finish();
    },
  });

  const onUser = () => {
    controls.stop();
    stop();
  };
  const stop = () => {
    window.removeEventListener("wheel", onUser);
    window.removeEventListener("touchstart", onUser);
    window.removeEventListener("keydown", onUser);
    if (cancelActive === onUser) cancelActive = null;
  };
  window.addEventListener("wheel", onUser, { passive: true });
  window.addEventListener("touchstart", onUser, { passive: true });
  window.addEventListener("keydown", onUser);
  cancelActive = onUser;
}

// Scroll to an element's top, honouring the page's scroll-padding-top.
export function scrollToElement(el: HTMLElement, opts?: ScrollToYOptions): void {
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  scrollToY(el.getBoundingClientRect().top + window.scrollY - pad, opts);
}
