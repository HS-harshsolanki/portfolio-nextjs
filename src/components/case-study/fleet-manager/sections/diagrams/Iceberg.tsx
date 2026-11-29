"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue } from "framer-motion";
import { Chip, Seg, Tape } from "../../Desk";
import { useLightbox } from "../../Lightbox";
import { EASE_SPRING, EASE_UI, EASE_WIPE, STAG, T, cv, useReducedMotionSafe } from "../../motion";
import s from "../../fm.module.css";
import c from "./iceberg.module.css";
import { BERG_H, BERG_W, GLYPHS, LEADER_END_PCT, bergBodyD, bergFacetDs, bergPeakD, leaderLineD, waveD } from "./icebergPaths";

/** Verbatim from the plate, British spelling. */
export const ICEBERG = {
  title: "Current State Analysis",
  tip: "Portal Underutilisation",
  causes: ["Lack of Convenience", "Information Access Barrier", "Support Reliance", "Usability Issues", "Unmet Expectations", "Limited Value Perception"],
} as const;

const N: number = ICEBERG.causes.length;
type Spot = "all" | "above" | "below";
const SPOT_OPTIONS = [
  { value: "all", label: "Whole diagram" },
  { value: "above", label: "Above the line" },
  { value: "below", label: "Below the line" },
] as const;

/** Handle centres on the desktop rail, px from the top of the rail: strip centre, then each cause row centre. */
const POS = [20, 78, 154, 230, 306, 382, 458];
const yOf = (v: number) => (v <= 1 ? 20 + 58 * v : 78 + 76 * (v - 1));
const vOfY = (y: number) => (y <= 20 ? 0 : y <= 78 ? (y - 20) / 58 : 1 + (y - 78) / 76);
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

const SPRING_HANDLE = { type: "spring", stiffness: 400, damping: 30 } as const;

/** Berg band (y range in the 340x600 space) for cause row k. */
const bandY = (k: number) => (k === 0 ? 124 : 144 + 76 * k);
const bandH = (k: number) => (k === 0 ? 96 : k === N - 1 ? BERG_H - bandY(k) : 76);

function useMedia(q: string) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [q]);
  return m;
}

interface RowProps {
  idx: number; // 0 = tip, 1..6 = causes
  label: string;
  lit: boolean;
  delay: number;
  reduced: boolean;
  onClick: () => void;
  onHot: (on: boolean) => void;
}

function Row({ idx, label, lit, delay, reduced, onClick, onHot }: RowProps) {
  const tip = idx === 0;
  const dur = (d: number) => (reduced ? { duration: 0 } : { duration: d, delay, ease: EASE_WIPE });
  return (
    <li className={c.li}>
      <button
        type="button"
        className={c.row}
        data-lit={lit}
        data-tip={tip || undefined}
        aria-pressed={lit}
        style={cv({ "--r": tip ? 1 : idx + 2, "--e": `${LEADER_END_PCT[idx]}%` })}
        onClick={onClick}
        onPointerEnter={(e) => e.pointerType === "mouse" && onHot(true)}
        onPointerLeave={() => onHot(false)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && onHot(true)}
        onBlur={() => onHot(false)}
      >
        <motion.span
          className={c.lab}
          initial={false}
          animate={lit ? { opacity: 1, x: reduced ? 0 : [-12, 0] } : { opacity: 0.45, x: 0 }}
          transition={reduced ? { duration: 0 } : { duration: T.swap, ease: EASE_UI, delay }}
        >
          {label}
        </motion.span>
        <span className={c.disc}>
          <motion.svg
            className={c.glyph}
            viewBox="0 0 40 40"
            aria-hidden="true"
            initial={false}
            animate={lit ? { opacity: 1, scale: reduced ? 1 : [0.86, 1] } : { opacity: 0.35, scale: 1 }}
            transition={reduced ? { duration: 0 } : { duration: T.ui, ease: EASE_SPRING, delay }}
          >
            {GLYPHS[idx].map((d, i) => (
              <path key={i} d={d} />
            ))}
          </motion.svg>
        </span>
        <span className={c.ldrCell} aria-hidden="true">
          <span className={c.ldr}>
            <svg className={c.dash} viewBox="0 0 100 12" preserveAspectRatio="none" data-on={!lit}>
              <path d={leaderLineD(70 + idx)} />
            </svg>
            <motion.span
              className={c.lnWrap}
              initial={false}
              animate={{ scaleX: lit ? 1 : 0, opacity: lit ? 1 : 0 }}
              transition={lit ? dur(T.line) : { duration: reduced ? 0 : 0.2, ease: EASE_UI }}
            >
              <svg viewBox="0 0 100 12" preserveAspectRatio="none">
                <path className={c.lp} d={leaderLineD(70 + idx)} />
              </svg>
            </motion.span>
            <motion.svg
              className={c.chev}
              viewBox="0 0 12 16"
              initial={false}
              animate={{ opacity: lit ? 1 : 0.35 }}
              transition={reduced ? { duration: 0 } : { duration: T.ui, delay: lit ? delay + T.line * 0.7 : 0 }}
            >
              <path className={c.lp} d="M2 2 L9.5 8 L2 14" />
            </motion.svg>
          </span>
        </span>
      </button>
    </li>
  );
}

export default function Iceberg() {
  const { open } = useLightbox();
  const reduced = useReducedMotionSafe();
  const mobile = useMedia("(max-width: 640px)");
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  const [st, setSt] = useState({ d: N, prev: N });
  const [tipOn, setTipOn] = useState(true);
  const [hint, setHint] = useState(true);
  const [hot, setHot] = useState<number | null>(null);
  const depth = st.d;
  const go = useCallback((n: number) => setSt((p) => ({ d: clamp(Math.round(n), 0, N), prev: p.d })), []);

  const card = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const hit = useRef<HTMLDivElement>(null);
  const inView = useInView(card, { once: true, amount: 0.35 });

  /* autoplay: a short dive when the card first enters view; any input cancels it */
  const armed = useRef(false);
  const cancelled = useRef(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const stopAuto = useCallback(() => {
    cancelled.current = true;
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    armed.current = true;
    setSt({ d: 0, prev: 0 });
  }, []);
  useEffect(() => {
    if (!inView || !armed.current || cancelled.current) return;
    let n = 0;
    timer.current = setInterval(() => {
      n += 1;
      go(n);
      if (n >= N && timer.current) {
        clearInterval(timer.current);
        timer.current = null;
      }
    }, 140);
    return () => {
      if (timer.current) clearInterval(timer.current);
      timer.current = null;
    };
  }, [inView, go]);

  /* handle position as a continuous depth value; CSS vars place it on the rail */
  const mv = useMotionValue(N);
  const drag = useRef(false);
  const ctrl = useRef<ReturnType<typeof animate> | null>(null);
  useEffect(() => {
    const paint = (v: number) => {
      const el = hit.current;
      if (!el) return;
      el.style.setProperty("--hy", `${yOf(v)}px`);
      el.style.setProperty("--hx", `${(v / N) * 100}%`);
    };
    paint(mv.get());
    return mv.on("change", paint);
  }, [mv]);
  const settle = useCallback(
    (d: number) => {
      ctrl.current?.stop();
      if (reduced) mv.set(d);
      else ctrl.current = animate(mv, d, SPRING_HANDLE);
    },
    [mv, reduced]
  );
  useEffect(() => {
    if (!drag.current) settle(depth);
  }, [depth, settle]);

  /* handle input always leaves the "Below the line" (tip off) spotlight */
  const goHandle = (n: number) => {
    setTipOn(true);
    go(n);
  };
  const valueAt = (e: PointerEvent) => {
    const r = track.current!.getBoundingClientRect();
    return mobile ? clamp(((e.clientX - r.left) / r.width) * N, 0, N) : clamp(vOfY(e.clientY - r.top), 0, N);
  };
  const onDown = (e: PointerEvent) => {
    stopAuto();
    setHint(false);
    drag.current = true;
    ctrl.current?.stop();
    e.currentTarget.setPointerCapture(e.pointerId);
    const v = valueAt(e);
    mv.set(v);
    goHandle(v);
    hit.current?.focus({ preventScroll: true });
  };
  const onMove = (e: PointerEvent) => {
    if (!drag.current) return;
    const v = valueAt(e);
    mv.set(v);
    goHandle(v);
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = false;
    settle(depth);
  };
  const onKey = (e: KeyboardEvent) => {
    const k = e.key;
    let n = depth;
    if (k === "ArrowDown" || k === "ArrowRight") n += 1;
    else if (k === "ArrowUp" || k === "ArrowLeft") n -= 1;
    else if (k === "Home") n = 0;
    else if (k === "End") n = N;
    else if (k === "PageUp") n -= 2;
    else if (k === "PageDown") n += 2;
    else return;
    e.preventDefault();
    setHint(false);
    goHandle(n);
  };

  /* spotlight and counter are one state */
  const spot: Spot = !tipOn ? "below" : depth === 0 ? "above" : "all";
  const setSpot = (v: Spot) => {
    if (v === "all") {
      setTipOn(true);
      go(N);
    } else if (v === "above") {
      setTipOn(true);
      go(0);
    } else {
      setTipOn(false);
      go(N);
    }
  };

  const onRow = (idx: number) => {
    if (idx === 0) return setTipOn((t) => !t);
    go(depth === idx ? idx - 1 : idx);
  };

  const delayFor = (i: number) => {
    if (reduced) return 0;
    const { d, prev } = st;
    const revealing = d > prev;
    const order = revealing ? i - prev : prev - 1 - i;
    return STAG.base * Math.max(0, order);
  };

  const hk = `${uid}h`;
  const vk = `${uid}v`;
  const ck = `${uid}c`;
  const wave = useMemo(() => waveD(1000, 5), []);
  const wave2 = useMemo(() => waveD(1000, 9), []);
  const valueText =
    (depth === 0 ? "No causes revealed" : `${depth} of ${N} causes revealed, down to ${ICEBERG.causes[depth - 1]}`) + (tipOn ? "" : ", symptom hidden");

  return (
    <div ref={card} className={c.card} onPointerDownCapture={stopAuto} onKeyDownCapture={stopAuto}>
      <Tape className={c.tape} />
      <h3 className={c.title}>{ICEBERG.title}</h3>

      <div className={c.head}>
        <div className={c.spotWrap}>
          <span className={c.spotLbl} aria-hidden="true">Spotlight</span>
          <Seg mode="pressed" label="Spotlight" options={SPOT_OPTIONS} value={spot} onChange={(v) => setSpot(v as Spot)} className={c.spot} />
        </div>
        <div className={c.count}>
          <span className={c.sr} aria-live="polite" aria-atomic="true">{depth} of {N} causes revealed</span>
          <span className={c.countNum} aria-hidden="true">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span key={depth} className={c.numIn} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.2, ease: EASE_UI }}>
                {depth}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className={c.countLbl} aria-hidden="true">of {N} causes</span>
        </div>
        <button type="button" className={`${s.chipBtn} ${c.orig}`} onClick={() => open("iceberg")}>
          <Chip tone="ghost">View original diagram</Chip>
        </button>
      </div>

      <div className={c.body}>
        <span className={c.wash} data-deep={depth > 0} aria-hidden="true" />

        <svg className={c.berg} viewBox={`0 0 ${BERG_W} ${BERG_H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id={hk} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#252222" strokeOpacity="0.3" strokeWidth="1.3" />
            </pattern>
            <pattern id={vk} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#E4572E" strokeOpacity="0.8" strokeWidth="1.8" />
            </pattern>
            <clipPath id={ck}>
              <path d={bergBodyD} />
            </clipPath>
          </defs>
          <path d={bergPeakD} fill="#f7f7ef" />
          <path className={c.fade} data-on={!tipOn} d={bergPeakD} fill={`url(#${hk})`} />
          <path className={c.fade} data-on={hot === 0} d={bergPeakD} fill={`url(#${vk})`} />
          <path d={bergBodyD} fill="#e5dccf" />
          <g clipPath={`url(#${ck})`}>
            {ICEBERG.causes.map((_, k) => (
              <g key={k}>
                <rect className={c.fade} data-on={k >= depth} x="0" y={bandY(k)} width={BERG_W} height={bandH(k)} fill={`url(#${hk})`} />
                <rect className={c.fade} data-on={hot === k + 1} x="0" y={bandY(k)} width={BERG_W} height={bandH(k)} fill={`url(#${vk})`} />
              </g>
            ))}
          </g>
          <g className={c.facet}>
            {bergFacetDs.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          <g transform="translate(1.2 1.2)" className={c.ink2}>
            <path d={bergPeakD} />
            <path d={bergBodyD} />
          </g>
          <g className={c.ink}>
            <path d={bergPeakD} />
            <path d={bergBodyD} />
          </g>
        </svg>

        <div className={c.strip} aria-hidden="true">
          <span className={c.tagA}>Above the line</span>
          <svg viewBox="0 0 1000 40" preserveAspectRatio="none">
            <path className={c.wave2} d={wave2} />
            <path className={c.wave} d={wave} />
          </svg>
          <span className={c.tagB}>Below the line</span>
        </div>

        <AnimatePresence>
          {hint && (
            <motion.span className={c.hint} aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : T.swap }}>
              Drag to dive
            </motion.span>
          )}
        </AnimatePresence>

        <ol className={c.rows} role="list" aria-label="Current State Analysis: one visible symptom above the waterline and six causes below">
          <Row idx={0} label={ICEBERG.tip} lit={tipOn} delay={0} reduced={reduced} onClick={() => onRow(0)} onHot={(on) => setHot(on ? 0 : null)} />
          {ICEBERG.causes.map((label, i) => (
            <Row key={label} idx={i + 1} label={label} lit={i < depth} delay={delayFor(i)} reduced={reduced} onClick={() => onRow(i + 1)} onHot={(on) => setHot(on ? i + 1 : null)} />
          ))}
        </ol>

        <p className={c.sr}>
          {ICEBERG.tip} is the visible symptom above the waterline. Below the waterline, six causes: {ICEBERG.causes.join(", ")}.
        </p>

        <div className={c.rail}>
          <div
            ref={track}
            className={c.track}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <span className={c.rope} aria-hidden="true" />
            {POS.slice(1).map((y, i) => (
              <span key={i} className={c.tick} aria-hidden="true" style={cv({ "--p": y, "--q": `${((i + 1) / N) * 100}%` })} />
            ))}
            <div
              ref={hit}
              className={c.hit}
              role="slider"
              tabIndex={0}
              aria-orientation={mobile ? "horizontal" : "vertical"}
              aria-label="Dive depth"
              aria-valuemin={0}
              aria-valuemax={N}
              aria-valuenow={depth}
              aria-valuetext={valueText}
              style={cv({ "--hy": `${yOf(N)}px`, "--hx": "100%" })}
              onKeyDown={onKey}
            >
              <span className={c.knob} data-below={!tipOn || undefined} style={tipOn ? undefined : { opacity: 0.55, outline: "2px dashed currentColor", outlineOffset: 3 }} />
            </div>
          </div>
          <span className={c.endL} aria-hidden="true">Surface</span>
          <span className={c.endR} aria-hidden="true">Deepest</span>
        </div>
      </div>
    </div>
  );
}
