"use client";

/**
 * ChapterNew shared motion primitives. Section owners import from here; nothing else defines motion.
 * Every primitive reads useReducedMotionSafe and renders its final state at once under reduced motion.
 * Only transform, opacity, stroke-dashoffset and clip-path animate (never width, height or padding).
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { EASE_UI, EASE_WIPE, REVEAL_Y, T, staggerDelay, useReducedMotionSafe } from "./motion";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

/* ───────────── in view, once ───────────── */

/** True once `ref` is at least `amount` (0..1) in view. Never flips back. Fires at once if IntersectionObserver is missing. */
export function useInViewOnce<T extends Element>(ref: RefObject<T | null>, amount = 0.5): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === "undefined") return setSeen(true);
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: amount }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount, seen]);
  return seen;
}

/* ───────────── count-up ───────────── */

const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);

/**
 * rAF count from 0 to `target`. Returns the current integer. `enabled` gates the start (pass an in-view flag).
 * Reduced motion: returns `target` immediately. Before `enabled`, returns 0 (client) so it counts from zero.
 */
export function useCountUp(target: number, opts: { duration?: number; start?: number; delay?: number; enabled?: boolean } = {}): number {
  const { duration = T.count * 1000, start = 0, delay = 0, enabled = true } = opts;
  const reduced = useReducedMotionSafe();
  const [v, setV] = useState(target);
  const began = useRef(false);
  useLayoutEffect(() => {
    if (!reduced && !began.current) setV(start);
  }, [reduced, start]);
  useEffect(() => {
    if (reduced) return setV(target);
    if (!enabled || began.current) return;
    began.current = true;
    let raf = 0;
    const timer = window.setTimeout(() => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        setV(Math.round(start + (target - start) * easeOutCubic(p)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      began.current = false;
    };
  }, [enabled, reduced, target, start, duration, delay]);
  return v;
}

/**
 * Number that counts up once when 50% in view. Final value sits in a visually hidden span for screen readers
 * and a hidden ghost holds the width so nothing shifts. `format` for grouping (default en-IN).
 */
export function CountUp({
  value,
  duration,
  delay,
  className,
  format = (n: number) => n.toLocaleString("en-IN"),
  enabled = true,
}: {
  value: number;
  duration?: number;
  delay?: number;
  className?: string;
  format?: (n: number) => string;
  /** Extra gate, e.g. wait for a hero beat. In-view gating is always applied. */
  enabled?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInViewOnce(ref, 0.5);
  const v = useCountUp(value, { duration, delay, enabled: enabled && seen });
  return (
    <span ref={ref} className={cx("cn-count", className)} style={{ display: "inline-grid", justifyItems: "start", fontVariantNumeric: "tabular-nums" }}>
      <span className="sr-only">{format(value)}</span>
      <span aria-hidden="true" style={{ gridArea: "1 / 1", visibility: "hidden" }}>{format(value)}</span>
      <span aria-hidden="true" style={{ gridArea: "1 / 1" }}>{format(v)}</span>
    </span>
  );
}

/* ───────────── rolling number ───────────── */

/**
 * Tweens to each new `value` in 240ms (cubic ease-out). Tabular figures, aria-live off:
 * give the surrounding label the value (for example aria-label) or use a separate throttled live region.
 */
export function RollNumber({
  value,
  duration = 240,
  format = (n: number) => String(n),
  className,
  style,
}: {
  value: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
  style?: CSSProperties;
}) {
  const reduced = useReducedMotionSafe();
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (reduced || from.current === value) {
      from.current = value;
      setShown(value);
      return;
    }
    const a = from.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const cur = a + (value - a) * easeOutCubic(p);
      from.current = cur;
      setShown(Math.round(cur));
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration, reduced]);
  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums", ...style }} aria-live="off">
      {format(shown)}
    </span>
  );
}

/* ───────────── delta chip ───────────── */

/**
 * "+6" / "-3" chip that fades up 8px and out over 900ms whenever `value` changes. Decorative (aria-hidden).
 * Render it inside a `position: relative` parent. Hidden on first mount and for 0 change.
 */
export function DeltaChip({ value, className, style }: { value: number; className?: string; style?: CSSProperties }) {
  const reduced = useReducedMotionSafe();
  const prev = useRef(value);
  const [d, setD] = useState<{ n: number; k: number } | null>(null);
  useEffect(() => {
    const diff = value - prev.current;
    prev.current = value;
    if (reduced || diff === 0) return;
    setD((o) => ({ n: diff, k: (o?.k ?? 0) + 1 }));
    const t = window.setTimeout(() => setD(null), 950);
    return () => window.clearTimeout(t);
  }, [value, reduced]);
  return (
    <span aria-hidden="true" className={className} style={{ position: "absolute", pointerEvents: "none", ...style }}>
      <AnimatePresence>
        {d && (
          <motion.span
            key={d.k}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: [0, 1, 1, 0], y: [8, 0, 0, -6] }}
            transition={{ duration: 0.9, times: [0, 0.2, 0.7, 1], ease: EASE_UI }}
            style={{
              display: "inline-block",
              padding: "2px 8px",
              borderRadius: 999,
              background: d.n > 0 ? "var(--verm)" : "var(--ink)",
              color: d.n > 0 ? "var(--ink)" : "var(--cream)",
              font: "700 12px/1.2 var(--label)",
              fontVariantNumeric: "tabular-nums",
              whiteSpace: "nowrap",
            }}
          >
            {d.n > 0 ? `+${d.n}` : `-${Math.abs(d.n)}`}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

/* ───────────── auto-type ───────────── */

/**
 * Types `text` character by character. Returns { shown, typing, cancel, restart }.
 * `speed` ms per char (default 28). `start` begins typing (gate with in-view). `cancelOnFocus`: when you pass the
 * element ref, focus, keydown or pointerdown on it cancels at once and leaves the current text.
 * Reduced motion: `shown` is the full text from the first render and nothing animates.
 */
export function useAutoType(
  text: string,
  opts: { speed?: number; start?: boolean; cancelOnFocus?: RefObject<HTMLElement | null>; onDone?: () => void } = {}
) {
  const { speed = 28, start = true, cancelOnFocus, onDone } = opts;
  const reduced = useReducedMotionSafe();
  const [n, setN] = useState(reduced ? text.length : 0);
  const [typing, setTyping] = useState(false);
  const timer = useRef(0);
  const done = useRef(onDone);
  done.current = onDone;
  const cancel = useCallback(() => {
    window.clearInterval(timer.current);
    setTyping(false);
  }, []);
  const run = useCallback(
    (from = 0) => {
      window.clearInterval(timer.current);
      if (reduced) {
        setN(text.length);
        setTyping(false);
        return;
      }
      setN(from);
      setTyping(true);
      let i = from;
      timer.current = window.setInterval(() => {
        i += 1;
        setN(i);
        if (i >= text.length) {
          window.clearInterval(timer.current);
          setTyping(false);
          done.current?.();
        }
      }, speed);
    },
    [text, speed, reduced]
  );
  const ranOnce = useRef(false);
  useEffect(() => {
    if (!start || ranOnce.current) return;
    ranOnce.current = true;
    run(0);
    return () => window.clearInterval(timer.current);
  }, [start, run]);
  useEffect(() => {
    const el = cancelOnFocus?.current;
    if (!el) return;
    el.addEventListener("focus", cancel);
    el.addEventListener("keydown", cancel);
    el.addEventListener("pointerdown", cancel);
    return () => {
      el.removeEventListener("focus", cancel);
      el.removeEventListener("keydown", cancel);
      el.removeEventListener("pointerdown", cancel);
    };
  }, [cancelOnFocus, cancel]);
  useEffect(() => () => window.clearInterval(timer.current), []);
  return { shown: text.slice(0, reduced ? text.length : n), typing, cancel, restart: () => run(0) };
}

/* ───────────── reveal groups ───────────── */

const GROUP: Variants = { hidden: {}, visible: {} };
const ITEM: Variants = {
  hidden: { opacity: 0, y: REVEAL_Y },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: T.reveal, ease: EASE_WIPE, delay: staggerDelay(i) } }),
};
const ITEM_STATIC: Variants = { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0, transition: { duration: 0 } } };
const ReducedCtx = createContext(false);

/**
 * Parent for RevealItem children: one in-view trigger (once), children rise 24px and fade in over 600ms,
 * 70ms apart, never more than 5 steps (see RevealItem `i`). Reduced motion: everything visible at once.
 */
export function RevealGroup({
  children,
  className,
  style,
  as: Tag = "div",
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "ul" | "ol" | "section" | "dl";
  amount?: number;
}) {
  const reduced = useReducedMotionSafe();
  const M = motion[Tag];
  return (
    <M className={className} style={style} variants={GROUP} initial="hidden" whileInView="visible" viewport={{ once: true, amount }}>
      <ReducedCtx.Provider value={reduced}>{children}</ReducedCtx.Provider>
    </M>
  );
}

/**
 * Child of RevealGroup. `i` is the stagger step (0..4, clamped): pass the item index for up to 5 siblings, or the
 * ROW index for a grid (eight cards in rows of four get 0 and 70ms). Tag defaults to div; use `li` in ul/ol groups.
 */
export function RevealItem({
  children,
  className,
  style,
  as: Tag = "div",
  i = 0,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "li" | "article" | "section" | "dt" | "dd";
  i?: number;
}) {
  const reduced = useContext(ReducedCtx);
  const M = motion[Tag];
  return (
    <M className={className} style={style} variants={reduced ? ITEM_STATIC : ITEM} custom={i}>
      {children}
    </M>
  );
}
