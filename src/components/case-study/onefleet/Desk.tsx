"use client";

import { createElement, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { LayoutGroup, motion } from "framer-motion";
import s from "./of.module.css";
import { EASE_OUT_EXPO, SPRING, splitEm, useReducedMotionSafe } from "./motion";
import { useLightbox } from "./Lightbox";
import { SHOTS, type ShotKey } from "./data";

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

/** Vermilion stamp. Defaults to "Prototype, sample data". */
export function Stamp({ children = "Prototype, sample data", className }: { children?: ReactNode; className?: string }) {
  return <span className={cx(s.stamp, s.stampVerm, className)}>{children}</span>;
}
/** Aim, not a measured result. */
export function Aim({ children = "Aim, not result", className }: { children?: ReactNode; className?: string }) {
  return <Stamp className={className}>{children}</Stamp>;
}
/** Screens use sample data. */
export function SampleData({ children = "Sample data", className }: { children?: ReactNode; className?: string }) {
  return <Stamp className={className}>{children}</Stamp>;
}
/** A bp figure. ALWAYS next to any bp number. */
export function AsStated({ children = "bp figure", className }: { children?: ReactNode; className?: string }) {
  return <Stamp className={className}>{children}</Stamp>;
}
/** Harsh's own result from my own record. */
export function Mine({ children = "My result", className }: { children?: ReactNode; className?: string }) {
  return <Stamp className={className}>{children}</Stamp>;
}
/** Planned work, not done. Ink dashed. */
export function Planned({ children = "Planned, not done", className }: { children?: ReactNode; className?: string }) {
  return <span className={cx(s.stamp, s.stampInk, className)}>{children}</span>;
}
/** Inference label: dashed ink pill. Use once per inference, one meaning only. */
export function MyReading({ children = "My reading", className }: { children?: ReactNode; className?: string }) {
  return <span className={cx(s.myReading, className)}>{children}</span>;
}
/** The ONE footnote per section, where a schematic exists. */
export function Footnote({ children = "Diagram text is as drawn." }: { children?: ReactNode }) {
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

/** Framed screenshot. Always a button that opens the Lightbox by Shot key. */
export function Plate({
  shot,
  caption,
  dark,
  mat,
  eager,
  className,
}: {
  shot: ShotKey;
  caption?: ReactNode;
  /** Dark plate (cream border, vermilion shadow). */
  dark?: boolean;
  /** Cream mat behind a light diagram on a dark plate. */
  mat?: boolean;
  eager?: boolean;
  className?: string;
}) {
  const { open } = useLightbox();
  const sh = SHOTS[shot];
  return (
    <figure className={cx(s.plate, dark && s.plateDk, mat && s.plateMat, className)}>
      <button type="button" className={s.plateBtn} aria-label={`Open ${sh.name.toLowerCase()} at full size`} onClick={() => open(shot)}>
        <span className={s.plateFrame} style={{ aspectRatio: `${sh.w} / ${sh.h}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sh.src} alt={sh.alt} width={sh.w} height={sh.h} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
          <i aria-hidden="true" className={s.plateDot} />
        </span>
      </button>
      {caption ? <figcaption className={s.cap}>{caption}</figcaption> : null}
    </figure>
  );
}

/**
 * Desk monitor frame: 2px ink border, top bar with three dots (third vermilion), 16/10 content,
 * stand line. Content is a real img opened through the keyed lightbox. `bar` is optional bar text.
 */
export function Monitor({
  shot,
  bar,
  caption,
  eager,
  className,
  noOpen,
}: {
  shot: ShotKey;
  bar?: ReactNode;
  caption?: ReactNode;
  eager?: boolean;
  className?: string;
  /** Render the frame without the open-in-lightbox button (parent supplies one). */
  noOpen?: boolean;
}) {
  const { open } = useLightbox();
  const sh = SHOTS[shot];
  const inner = (
    <span className={s.mon}>
      <span className={s.monBar} aria-hidden="true">
        <i /><i /><i className={s.monDotV} />
        {bar ? <span className={s.monBarTx}>{bar}</span> : null}
      </span>
      <span className={s.monScr}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sh.src} alt={sh.alt} width={sh.w} height={sh.h} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
      </span>
      <span className={s.monStand} aria-hidden="true" />
    </span>
  );
  return (
    <figure className={cx(s.monFig, className)}>
      {noOpen ? (
        inner
      ) : (
        <button type="button" className={s.plateBtn} aria-label={`Open ${sh.name.toLowerCase()} at full size`} onClick={() => open(shot)}>
          {inner}
        </button>
      )}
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
              {on && <motion.span layoutId="pill" className={s.segPill} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 30 }} aria-hidden="true" />}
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
 * Scroll reveal: opacity + translateY(26px), .8s. IntersectionObserver .1, once.
 * Hidden only after hydration (`.js-reveal` on the root), so SSR is never blank.
 */
export function Reveal({
  as = "div",
  className,
  style,
  children,
  delay = 0,
  id,
  ...rest
}: {
  as?: "div" | "p" | "section" | "ul" | "ol" | "li" | "span" | "article" | "figure" | "aside" | "blockquote";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  /** Seconds. Use sparingly: the spec has no per-item stagger. */
  delay?: number;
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
    { ref, id, ...rest, className: cx(s.reveal, on && s.revealIn, className), style: delay ? { ...style, transitionDelay: `${delay}s` } : style },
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
          initial={reduced ? false : "hidden"}
          {...(immediate ? { animate: "visible" } : { whileInView: "visible", viewport: { once: true, margin: "0px 0px -8% 0px" } })}
        >
          <motion.span variants={{ hidden: { y: "108%" }, visible: { y: 0 } }} transition={{ duration: duration ?? (immediate ? 0.8 : 0.65), ease: EASE_OUT_EXPO, delay: delay + i * 0.09 }}>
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
