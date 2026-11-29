"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import s from "../rp.module.css";
import c from "./Screens.module.css";
import SectionShell from "../SectionShell";
import { Footnote } from "../Desk";
import { useLightbox } from "../Lightbox";
import { EASE_UI, useReducedMotionSafe } from "../motion";
import { HOTSPOTS, SCREENS, SHOTS } from "../data";

const STEP_MS = 2200;
const STEPS = SCREENS.steps;

/* ───────────── 1. hotspots on the list ───────────── */

/** Pixel nudges (x, y) that park each spot on the top-left edge of its target, not on top of it. */
const SPOT_OFFSET: ReadonlyArray<readonly [number, number]> = [
  [-24, -20],
  [-26, -20],
  [-14, -20],
  [-14, -20],
  [-14, -20],
  [-18, -20],
];

function Hotspots() {
  const reduced = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const { open } = useLightbox();
  const [active, setActive] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const sh = SHOTS.listChips;
  const spot = active === null ? null : HOTSPOTS[active];

  const next = () => setActive(active === null ? 0 : (active + 1) % HOTSPOTS.length);
  const replay = () => {
    setActive(null);
    setRun((r) => r + 1);
  };

  return (
    <div className={c.block}>
      <div className={c.blockHead}>
        <h3 className={c.blockTitle}>The list, control by control</h3>
        <p className={c.blockHint}>Six numbered spots. Press one to read what it does.</p>
      </div>
      <div className={c.grid}>
        <div ref={ref} className={c.imgFrame}>
          <div className={c.imgInner}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sh.src} alt={sh.alt} width={sh.w} height={sh.h} loading="lazy" decoding="async" draggable={false} />
          </div>
          {HOTSPOTS.map((h, i) => (
            <motion.button
              key={`${h.n}-${run}`}
              type="button"
              className={`${s.spot} ${c.spotTune}`}
              style={{ left: `${h.x}%`, top: `${h.y}%`, ["--dx" as string]: `${SPOT_OFFSET[i]?.[0] ?? -16}px`, ["--dy" as string]: `${SPOT_OFFSET[i]?.[1] ?? -16}px` }}
              aria-label={`Spot ${h.n} of ${HOTSPOTS.length}: ${h.name}`}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              initial={reduced ? false : { scale: 0, opacity: 0 }}
              animate={reduced || inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_UI, delay: reduced ? 0 : 0.06 * i }}
            >
              {h.n}
            </motion.button>
          ))}
        </div>
        <div className={c.side}>
          <div className={`${s.card} ${c.noteCard}`}>
            <div aria-live="polite" key={spot ? spot.n : "hint"} className={s.swapBlock}>
              {spot ? (
                <>
                  <p className={c.noteHead}>
                    <span className={c.noteNum}>{spot.n}</span>
                    <span>{spot.name}</span>
                  </p>
                  <p className={c.noteTxt} style={{ marginTop: 8 }}>{spot.note}</p>
                </>
              ) : (
                <p className={c.noteHint}>Nothing selected. Each row on the list carries its rules, so a profile can be judged without opening it.</p>
              )}
            </div>
          </div>
          <div className={c.controls}>
            <button type="button" className={`${s.pill} ${c.btn}`} onClick={next}>
              Next spot
            </button>
            <button type="button" className={`${s.pill} ${c.btn}`} onClick={replay}>
              Replay
            </button>
            <span className={c.counter}>{active !== null ? `${active + 1} of ${HOTSPOTS.length}` : ""}</span>
          </div>
          <button type="button" className={`${c.openLink} ${c.openBtn}`} onClick={() => open("listChips")}>
            Open the list full size
          </button>
        </div>
      </div>
    </div>
  );
}

/* ───────────── 2. six-step create player ───────────── */

function CreatePlayer() {
  const reduced = useReducedMotionSafe();
  const { open } = useLightbox();
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { margin: "0px 0px -20% 0px" });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [hold, setHold] = useState(false);
  const [armed, setArmed] = useState(false);

  // First time it scrolls into view, start the loop (never under reduced motion).
  useEffect(() => {
    if (!armed && inView && !reduced) {
      setArmed(true);
      setPlaying(true);
    }
  }, [inView, reduced, armed]);

  const running = playing && inView && !hold && !reduced;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => {
      if (step >= STEPS.length - 1) setPlaying(false);
      else {
        setDir(1);
        setStep(step + 1);
      }
    }, STEP_MS);
    return () => window.clearTimeout(t);
  }, [running, step]);

  const go = useCallback(
    (i: number) => {
      const n = Math.max(0, Math.min(STEPS.length - 1, i));
      setDir(n >= step ? 1 : -1);
      setStep(n);
      setPlaying(false);
    },
    [step]
  );

  const togglePlay = () => {
    if (playing) return setPlaying(false);
    if (step >= STEPS.length - 1) {
      setDir(-1);
      setStep(0);
    }
    setPlaying(true);
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    let t = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") t = (i + 1) % STEPS.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") t = (i - 1 + STEPS.length) % STEPS.length;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = STEPS.length - 1;
    if (t < 0) return;
    e.preventDefault();
    go(t);
    tabRefs.current[t]?.focus();
  };

  const cur = STEPS[step];
  const sh = SHOTS[cur.key];
  const slide = reduced ? { duration: 0 } : { duration: 0.45, ease: EASE_UI };

  return (
    <div className={c.block}>
      <div className={c.blockHead}>
        <h3 className={c.blockTitle}>Create, step by step</h3>
        <p className={c.blockHint}>Six steps, played in order. It stops as soon as you take over.</p>
      </div>
      <div
        ref={wrapRef}
        className={c.grid}
        role="region"
        aria-roledescription="carousel"
        aria-label="Create a restriction profile, six steps"
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onFocus={(e) => {
          if (e.target.matches(":focus-visible")) setHold(true);
        }}
        onBlur={() => setHold(false)}
      >
        <div className={c.player}>
          <div className={c.stage} role="group" aria-roledescription="slide" aria-label={`${step + 1} of ${STEPS.length}`}>
            <AnimatePresence initial={false}>
              <motion.div
                key={cur.key}
                className={c.slide}
                initial={{ opacity: 0, x: 12 * dir }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 * dir }}
                transition={slide}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={sh.src} alt={sh.alt} width={sh.w} height={sh.h} draggable={false} />
              </motion.div>
            </AnimatePresence>
            <button type="button" className={c.stageOpen} aria-label={`Open ${sh.name.toLowerCase()} at full size`} onClick={() => open(cur.key)} />
          </div>
          <ol className={c.progress} aria-hidden="true">
            {STEPS.map((st, i) => (
              <li key={st.key} className={c.seg}>
                <span
                  key={`${i}-${i === step && running}`}
                  className={c.segFill}
                  data-state={i < step ? "done" : i === step ? (running ? "run" : "now") : "todo"}
                  data-hold={hold}
                  style={{ ["--dur" as string]: `${STEP_MS}ms` }}
                />
              </li>
            ))}
          </ol>
          <div className={c.pbar}>
            {!reduced && (
              <button type="button" className={`${s.pill} ${c.btn}`} onClick={togglePlay} aria-pressed={playing}>
                {playing ? "Pause" : step >= STEPS.length - 1 ? "Replay" : "Play"}
              </button>
            )}
            <button type="button" className={`${s.pill} ${c.btn}`} onClick={() => go(step - 1)} disabled={step === 0} aria-label="Previous step">
              Prev
            </button>
            <button type="button" className={`${s.pill} ${c.btn}`} onClick={() => go(step + 1)} disabled={step === STEPS.length - 1} aria-label="Next step">
              Next
            </button>
            <div className={c.dots} role="tablist" aria-label="Create steps">
              {STEPS.map((st, i) => (
                <button
                  key={st.key}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`${uid}-t${i}`}
                  type="button"
                  role="tab"
                  className={c.dot}
                  aria-selected={i === step}
                  aria-label={`Step ${i + 1}: ${st.name}`}
                  tabIndex={i === step ? 0 : -1}
                  onClick={() => go(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                />
              ))}
            </div>
          </div>
        </div>
        <div className={c.side}>
          <div className={`${s.card} ${c.noteCard}`}>
            <div key={cur.key} className={s.swapBlock}>
              <p className={c.noteHead}>
                <span className={c.noteNum}>{step + 1}</span>
                <span>{cur.name}</span>
              </p>
              <p className={c.noteTxt} style={{ marginTop: 8 }}>{cur.line}</p>
            </div>
            {cur.key === "products" && (
              <div className={`${c.callout} ${s.swapBlock}`}>
                <div className={c.opts} aria-label="When a card breaks a rule">
                  <span className={`${c.opt} ${c.optOn}`}>Reject</span>
                  <span className={c.opt}>Accept</span>
                  <span className={`${c.opt} ${c.optDim}`}>Alert, accept only</span>
                </div>
              </div>
            )}
          </div>
          <button type="button" className={`${c.openLink} ${c.openBtn}`} onClick={() => open(cur.key)}>
            Open this step full size
          </button>
          <p className={c.sr} aria-live={running ? "off" : "polite"} aria-atomic="true">
            Step {step + 1} of {STEPS.length}: {cur.name}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ───────────── 3. review scroll frame ───────────── */

function ReviewFrame() {
  const reduced = useReducedMotionSafe();
  const sh = SHOTS.review;
  const { open } = useLightbox();
  const ref = useRef<HTMLDivElement>(null);
  const [band, setBand] = useState(0);
  const lockRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bands = SCREENS.reviewBands;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      if (lockRef.current) return;
      const pct = ((el.scrollTop + el.clientHeight * 0.3) / el.scrollHeight) * 100;
      let idx = 0;
      bands.forEach((b, i) => {
        if (pct >= b.y - 4) idx = i;
      });
      setBand(idx);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    el.addEventListener("scroll", on, { passive: true });
    calc();
    return () => {
      el.removeEventListener("scroll", on);
      if (raf) cancelAnimationFrame(raf);
      if (lockRef.current) clearTimeout(lockRef.current);
    };
  }, [bands]);

  const goBand = (i: number) => {
    setBand(i);
    const el = ref.current;
    if (!el) return;
    // hold the chosen item while the smooth scroll runs: each scroll event re-arms a short release timer
    const arm = () => {
      if (lockRef.current) clearTimeout(lockRef.current);
      lockRef.current = setTimeout(() => {
        lockRef.current = null;
      }, 160);
    };
    arm();
    if (!reduced) el.addEventListener("scroll", arm, { passive: true });
    const stop = setTimeout(() => el.removeEventListener("scroll", arm), 1500);
    void stop;
    const top = (bands[i].y / 100) * el.scrollHeight - 24;
    el.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className={c.block}>
      <div className={c.blockHead}>
        <h3 className={c.blockTitle}>Check your profile</h3>
        <p className={c.blockHint}>Scroll the screen, or jump to a section. {SCREENS.reviewNote}</p>
      </div>
      <div className={c.rev}>
        <nav aria-label="Sections on the review screen">
          <ul className={c.revNav} style={{ ["--i" as string]: band }}>
            <li aria-hidden="true" className={c.revMark} style={{ position: "absolute", listStyle: "none" }} />
            {bands.map((b, i) => (
              <li key={b.name} style={{ listStyle: "none" }}>
                <button type="button" className={c.revBtn} data-on={band === i} aria-current={band === i ? "true" : undefined} onClick={() => goBand(i)}>
                  {b.name}
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className={`${c.openLink} ${c.openBtn}`} onClick={() => open("review")}>
            Open full size
          </button>
        </nav>
        <div ref={ref} className={c.scroller} tabIndex={0} role="region" aria-label="Step 6, check your profile. Scrollable screen.">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sh.src} alt={sh.alt} width={sh.w} height={sh.h} loading="lazy" decoding="async" draggable={false} />
        </div>
      </div>
    </div>
  );
}

/* ───────────── 4. live prototype embed ───────────── */

function Embed() {
  const [run, setRun] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const sh = SHOTS.listHero;
  const e = SCREENS.embed;
  useEffect(() => {
    if (run) frame.current?.focus();
  }, [run]);
  return (
    <div className={c.block}>
      <div className={c.blockHead}>
        <h3 className={c.blockTitle}>Try it</h3>
        <p className={c.blockHint}>{e.note}</p>
      </div>
      <div className={c.embed}>
        {run && <iframe ref={frame} src={e.src} title={e.title} loading="lazy" />}
        <AnimatePresence>
          {!run && (
            <motion.button
              key="poster"
              type="button"
              className={c.poster}
              onClick={() => setRun(true)}
              aria-label="Run the interactive prototype"
              initial={false}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sh.src} alt="" width={sh.w} height={sh.h} loading="lazy" decoding="async" draggable={false} />
              <span className={`${s.pill} ${s.pillVerm} ${c.posterCta}`} aria-hidden="true">Click to run</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      <div className={c.embedBar}>
        <a className={c.openLink} href={e.src} target="_blank" rel="noopener noreferrer">
          Open full size
        </a>
      </div>
    </div>
  );
}

/* ───────────── 5. evidence note (the three full-size screens open from the blocks above) ───────────── */

function Evidence() {
  return <Footnote>{SCREENS.evidence}</Footnote>;
}

export default function Screens() {
  return (
    <SectionShell id="screens" headline="The screens make the rule *readable* before they make it editable" prose={SCREENS.prose}>
      <Hotspots />
      <CreatePlayer />
      <ReviewFrame />
      <Embed />
      <Evidence />
    </SectionShell>
  );
}
