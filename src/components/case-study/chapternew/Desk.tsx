"use client";

import { createElement, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { LayoutGroup, motion } from "framer-motion";
import s from "./chapternew.module.css";
import { EASE_OUT_EXPO, SPRING, SPRING_CHIP, splitEm, staggerDelay, useReducedMotionSafe } from "./motion";
import { useLightbox } from "./Lightbox";
import type { Shot } from "./data";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

/* ───────────── desk props ───────────── */

/** Strip of washi tape. Position it with `style`/className on a `position:relative` parent. */
export function Tape({ className, style }: { className?: string; style?: CSSProperties }) {
  return <span aria-hidden="true" className={cx(s.tape, className)} style={style} />;
}
/** Vermilion drawing pin. */
export function Pin({ className, style }: { className?: string; style?: CSSProperties }) {
  return <span aria-hidden="true" className={cx(s.pin, className)} style={style} />;
}

/* ───────────── labels (one colour, one meaning) ───────────── */

/** "Sample data" dashed stamp, top right of a demo plate. Parent must be position: relative. One per demo. */
export function SampleStamp({ children = "Sample data", className }: { children?: ReactNode; className?: string }) {
  return <span className={cx(s.stamp, s.stampDash, s.sampleTag, className)}>{children}</span>;
}

/** Harsh's own result (vermilion stamp). */
export function Mine({ children = "Mine", className }: { children?: ReactNode; className?: string }) {
  return <span className={cx(s.stamp, s.stampVerm, className)}>{children}</span>;
}
/** The ONE footnote per section, where a schematic exists. */
export function Footnote({ children = "Schematic redrawn from the screens, not a screenshot." }: { children?: ReactNode }) {
  return <p className={s.footnote}>{children}</p>;
}

/** Small tilted pill. `tilt` in degrees, from a fixed seed, never random. */
export function Chip({ children, tilt = 0, tone, className, style }: { children: ReactNode; tilt?: number; tone?: "ink" | "verm" | "ghost"; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={cx(s.chip, tone === "ink" && s.chipInk, tone === "verm" && s.chipVerm, tone === "ghost" && s.chipGhost, className)}
      style={{ ...(tilt ? ({ "--tilt": `${tilt}deg` } as CSSProperties) : null), ...style }}
    >
      {children}
    </span>
  );
}

/* ───────────── plate (screenshot frame) ───────────── */

/** Framed screenshot. Always a button that opens the Lightbox. */
export function Plate({
  shot,
  caption,
  dark,
  eager,
  className,
}: {
  shot: Shot;
  caption?: ReactNode;
  /** Plain-text caption for the lightbox; defaults to caption when it is a string. */
  dark?: boolean;
  eager?: boolean;
  className?: string;
}) {
  const { register, open } = useLightbox();
  const id = useId();
  const ref = useRef<HTMLButtonElement>(null);
  const capText = typeof caption === "string" ? caption : undefined;
  useEffect(() => register({ id, el: ref, shot, caption: capText }), [register, id, shot, capText]);
  return (
    <figure className={cx(s.plate, dark && s.plateDk, className)}>
      <button ref={ref} type="button" className={s.plateBtn} aria-label={`Open ${shot.alt} at full size`} onClick={() => open(id)}>
        <span className={s.plateFrame} style={{ aspectRatio: `${shot.w} / ${shot.h}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} alt="" width={shot.w} height={shot.h} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
          <i aria-hidden="true" className={s.plateDot} />
        </span>
      </button>
      {caption ? <figcaption className={s.cap}>{caption}</figcaption> : null}
    </figure>
  );
}

/* ───────────── segmented control ───────────── */

export interface SegOption<T extends string> {
  value: T;
  label: ReactNode;
  /** Optional aria-controls target for tabs mode. */
  controls?: string;
}
/**
 * Cream pill with an ink layoutId pill. `mode="tabs"` gives role=tablist/tab + arrows;
 * `mode="pressed"` gives a group of aria-pressed buttons.
 */
export function Seg<T extends string>({
  options,
  value,
  onChange,
  label,
  mode = "tabs",
  className,
}: {
  options: readonly SegOption<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  mode?: "tabs" | "pressed";
  className?: string;
}) {
  const uid = useId();
  const reduced = useReducedMotionSafe();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (mode !== "tabs") return;
    const n = options.length;
    let t = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") t = (i + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") t = (i - 1 + n) % n;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = n - 1;
    if (t < 0) return;
    e.preventDefault();
    onChange(options[t].value);
    refs.current[t]?.focus();
  };
  return (
    <LayoutGroup id={uid}>
      <div role={mode === "tabs" ? "tablist" : "group"} aria-label={label} className={cx(s.seg, className)} style={{ "--n": options.length } as CSSProperties}>
        {options.map((o, i) => {
          const on = o.value === value;
          return (
            <button
              key={o.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              className={cx(s.segBtn, "landing-label")}
              {...(mode === "tabs"
                ? { role: "tab", "aria-selected": on, tabIndex: on ? 0 : -1, "aria-controls": o.controls }
                : { "aria-pressed": on })}
              onClick={() => onChange(o.value)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {on && <motion.span layoutId="pill" className={s.segPill} transition={reduced ? { duration: 0 } : SPRING_CHIP} aria-hidden="true" />}
              <span className={s.segTxt}>{o.label}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

/* ───────────── motion helpers ───────────── */

/**
 * Scroll reveal: opacity + translateY(24px), 600ms EASE_WIPE (CSS). IntersectionObserver .1, once.
 * `index` staggers siblings by 70ms, clamped at 5 steps (0..4).
 * Hidden only after hydration (`.js-reveal` on the root), so SSR is never blank.
 */
export function Reveal({
  as = "div",
  className,
  style,
  children,
  delay = 0,
  index,
  id,
  ...rest
}: {
  as?: "div" | "p" | "section" | "ul" | "ol" | "li" | "span" | "article" | "figure" | "aside" | "blockquote";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  /** Seconds. Use sparingly: the spec has no per-item stagger. */
  delay?: number;
  /** Sibling step 0..4 (70ms each). Added to `delay`. */
  index?: number;
  id?: string;
} & Record<`data-${string}`, string | undefined>) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  // Deep link or refresh mid-page: mark what is already on screen before paint so it never flashes hidden.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.scrollY < 120) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) setOn(true);
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setOn(true);
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return createElement(
    as,
    { ref, id, ...rest, className: cx(s.reveal, on && s.revealIn, className), style: delay || index ? { ...style, transitionDelay: `${delay + staggerDelay(index ?? 0)}s` } : style },
    children
  );
}

/** Render "plain *italic* plain" with <em>. */
export function Em({ text }: { text: string }) {
  return (
    <>
      {splitEm(text).map((p, i) => (p.em ? <em key={i}>{p.t}</em> : <span key={i}>{p.t}</span>))}
    </>
  );
}

/**
 * Masked-line headline reveal. Each entry is a line (ReactNode). Rises 108% to 0, .65s EASE_OUT_EXPO,
 * 90ms stagger. `immediate` plays on mount (hero) instead of in view; `delay` in seconds.
 */
export function Lines({ lines, immediate = false, delay = 0, duration }: { lines: ReactNode[]; immediate?: boolean; delay?: number; duration?: number }) {
  const reduced = useReducedMotionSafe();
  return (
    <>
      {lines.map((l, i) => (
        <motion.span
          key={i}
          className={s.ln}
          initial="hidden"
          {...(reduced ? { animate: "visible" } : immediate ? { animate: "visible" } : { whileInView: "visible", viewport: { once: true, margin: "0px 0px -8% 0px" } })}
        >
          <motion.span variants={{ hidden: { y: "108%" }, visible: { y: 0 } }} transition={reduced ? { duration: 0 } : { duration: duration ?? (immediate ? 0.8 : 0.65), ease: EASE_OUT_EXPO, delay: delay + i * 0.09 }}>
            {l}
          </motion.span>
        </motion.span>
      ))}
    </>
  );
}

/**
 * Hand-drawn path that draws on via pathLength. Pass a `d` from rough.ts with a fixed seed.
 * `second` renders the faint second pass. Use `verm` for the ONE vermilion element per picture.
 */
export function InkPath({
  d,
  delay = 0,
  dur = 0.5,
  width = 2.2,
  opacity = 1,
  verm,
  dash,
  play = true,
  fill = "none",
}: {
  d: string;
  delay?: number;
  dur?: number;
  width?: number;
  opacity?: number;
  verm?: boolean;
  dash?: string;
  /** Start drawing when true (gate on in-view). */
  play?: boolean;
  fill?: string;
}) {
  const reduced = useReducedMotionSafe();
  return (
    <motion.path
      d={d}
      fill={fill}
      stroke={verm ? "#E4572E" : "#252222"}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash}
      opacity={opacity}
      initial={reduced ? false : { pathLength: 0 }}
      animate={reduced || play ? { pathLength: 1 } : { pathLength: 0 }}
      transition={{ duration: dur, delay, type: "tween", ease: EASE_OUT_EXPO }}
    />
  );
}

export { SPRING as FRAMER_SPRING };
