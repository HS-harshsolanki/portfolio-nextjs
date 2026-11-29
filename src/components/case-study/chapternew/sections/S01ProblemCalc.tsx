"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { animate, motion, useInView, useMotionValue } from "framer-motion";
import { CSS_EASE, useReducedMotionSafe } from "../motion";
import { SampleStamp } from "../Desk";
import cn from "../chapternew.module.css";
import {
  FEE_HIGH,
  FEE_LOW,
  PRICE_MAX_LAKH,
  PRICE_MIN_LAKH,
  brokerFee,
  formatInr,
  formatWords,
} from "./S01ProblemData";
import s from "./S01Problem.module.css";

/** Tween a number over 0.25s; jump under reduced motion. Returns the displayed value. */
function useTween(target: number, reduce: boolean): number {
  const mv = useMotionValue(target);
  const [v, setV] = useState(target);
  useEffect(() => {
    if (reduce) {
      mv.set(target);
      setV(target);
      return;
    }
    const c = animate(mv, target, { duration: 0.25, ease: [0.2, 0.8, 0.2, 1], onUpdate: setV });
    return () => c.stop();
  }, [target, reduce, mv]);
  return v;
}

/** Hand-drawn bar: slightly wobbly ink stroke whose length tracks the fee. */
function Bar({ frac }: { frac: number }) {
  const w = Math.max(0, Math.min(1, frac)) * 286;
  return (
    <svg className={s.barSvg} viewBox="0 0 306 22" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M2 11 Q 80 9.5 150 11.5 T 304 11" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" fill="none" strokeDasharray="2 4" />
      <path d={`M8 11 Q ${w * 0.3 + 8} 8 ${w * 0.55 + 8} 11.5 T ${w + 8} 11`} stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** The ChapterNew bar: on every price change it starts where the fee is and settles to nothing. */
function ZeroBar({ lakh, reduce }: { lakh: number; reduce: boolean }) {
  const sx = useMotionValue(0);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduce) {
      sx.set(0);
      return;
    }
    sx.set(1);
    const c = animate(sx, 0, { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] });
    return () => c.stop();
  }, [lakh, reduce, sx]);
  return (
    <div className={s.zeroTrack} aria-hidden="true">
      <motion.div className={s.zeroLine} style={{ scaleX: sx }} />
      <span className={s.zeroDot} />
    </div>
  );
}

/** Bracket that draws once, marking the two bars as "the middle". */
function Bracket({ reduce }: { reduce: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const on = reduce || seen;
  return (
    <div className={s.bracket} aria-hidden="true">
      <span />
      <div className={s.bracketBody}>
        <svg ref={ref} className={s.bracketSvg} viewBox="0 0 306 14" preserveAspectRatio="none" focusable="false">
          <motion.path
            d="M3 1 V 8 Q 3 11 6 11 H 148 L 153 13 L 158 11 H 300 Q 303 11 303 8 V 1"
            stroke="var(--verm)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: on ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <span className={s.bracketLab}>the middle this removes</span>
      </div>
      <span />
    </div>
  );
}

/** Broker-fee slider: simple arithmetic on a sample price. Controlled, so the first card can read it. */
export default function S01ProblemCalc({ lakh, onChange }: { lakh: number; onChange: (n: number) => void }) {
  const id = useId();
  const reduce = useReducedMotionSafe();
  const [said, setSaid] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { price, low, high } = brokerFee(lakh);
  const dLow = useTween(low, reduce);
  const dHigh = useTween(high, reduce);
  const maxHigh = PRICE_MAX_LAKH * 100_000 * FEE_HIGH;
  const frac = (lakh - PRICE_MIN_LAKH) / (PRICE_MAX_LAKH - PRICE_MIN_LAKH);
  const pct = frac * 100;
  // Badge centre follows the thumb centre (thumb is 44px wide), clamped so it never leaves the box.
  const badgeX = `clamp(44px, calc(${pct}% + ${(0.5 - frac) * 44}px), calc(100% - 44px))`;

  const text = `At a sale price of ${formatWords(price)}, a 1 to 2 percent broker fee is ${formatWords(low)} to ${formatWords(high)}. ChapterNew takes ${formatInr(0)}.`;

  // Announce once the value settles, not on every step of a drag.
  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setSaid(text), 500);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [text]);

  // Arrow keys move one lakh; Shift moves ten.
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = Math.min(PRICE_MAX_LAKH, Math.max(PRICE_MIN_LAKH, lakh + dir * (e.shiftKey ? 10 : 1)));
    onChange(next);
  };

  return (
    <div className={s.calc} id="problem-calc">
      <div className={`${cn.card} ${s.calcBox}`}>
        <SampleStamp />
        <label htmlFor={`${id}-r`} className={s.lab}>Try a sale price</label>
        <div className={s.sliderWrap}>
          <span className={s.badge} style={{ ["--x" as string]: badgeX, transition: reduce ? undefined : `left 0.1s ${CSS_EASE}` }} aria-hidden="true">
            {formatWords(price)}
          </span>
          <input
            id={`${id}-r`}
            type="range"
            className={s.range}
            min={PRICE_MIN_LAKH}
            max={PRICE_MAX_LAKH}
            step={1}
            value={lakh}
            style={{ ["--p" as string]: `${pct}%` }}
            aria-valuetext={formatWords(price)}
            onChange={(e) => onChange(Number(e.target.value))}
            onKeyDown={onKey}
          />
        </div>
        <div className={s.ends} aria-hidden="true">
          <span>₹{PRICE_MIN_LAKH} lakh</span>
          <span>₹{PRICE_MAX_LAKH / 100} crore</span>
        </div>

        <div className={s.rows} aria-hidden="true">
          <div className={s.row}>
            <span className={s.rowL}>Broker, {FEE_LOW * 100}%</span>
            <Bar frac={dLow / maxHigh} />
            <span className={s.rowV}>{formatInr(dLow)}</span>
          </div>
          <div className={s.row}>
            <span className={s.rowL}>Broker, {FEE_HIGH * 100}%</span>
            <Bar frac={dHigh / maxHigh} />
            <span className={s.rowV}>{formatInr(dHigh)}</span>
          </div>
          <Bracket reduce={reduce} />
          <div className={`${s.row} ${s.zero}`}>
            <span className={s.rowL}>ChapterNew</span>
            <ZeroBar lakh={lakh} reduce={reduce} />
            <span className={s.rowV}><b>{formatInr(0)}</b></span>
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">{said}</p>
      </div>
    </div>
  );
}
