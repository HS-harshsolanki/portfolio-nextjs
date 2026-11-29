"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import s from "../fm.module.css";
import v from "./Service.module.css";
import SectionShell from "../SectionShell";
import { Reveal, Stamp } from "../Desk";
import { useLightbox } from "../Lightbox";
import { SHOTS, BLUEPRINT, BLUEPRINT_ROWS, publish, subscribe, type ScreenKey } from "../data";
import { useReducedMotionSafe } from "../motion";

const N = BLUEPRINT.length;
const TOPIC = "fm-stage";
const FRAMES: ScreenKey[] = ["home", "filter", "details"];

/** Shared stage bus: payload "index|source". Both widgets stay in step. */
function useStage(self: "blueprint" | "player", onForeign?: (src: string) => void): [number, (i: number) => void] {
  const [idx, setIdx] = useState(0);
  const cb = useRef(onForeign);
  cb.current = onForeign;
  useEffect(
    () =>
      subscribe(TOPIC, (p) => {
        const [i, src] = p.split("|");
        setIdx(Number(i));
        if (src !== self) cb.current?.(src);
      }),
    [self]
  );
  const set = useCallback(
    (i: number) => {
      const n = ((i % N) + N) % N;
      setIdx(n);
      publish(TOPIC, `${n}|${self}`);
    },
    [self]
  );
  return [idx, set];
}

/* ───────────── blueprint ───────────── */

function Blueprint() {
  const reduced = useReducedMotionSafe();
  const uid = useId();
  const tableId = `${uid}-bp`;
  const [idx, set] = useStage("blueprint");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let t = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") t = (i + 1) % N;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") t = (i - 1 + N) % N;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = N - 1;
    if (t < 0) return;
    e.preventDefault();
    set(t);
    refs.current[t]?.focus();
  };

  return (
    <Reveal className={v.bpWrap}>
      <div className={v.bpHead}>
        <h3 className={`${v.kicker} landing-label`}>Four moments, four layers</h3>
        <Stamp>A day on the road</Stamp>
      </div>
      <div className={v.bpPlate}>
        <div className={v.bp}>
          <div role="tablist" aria-label="Moment in Olivia's day" className={v.tabs}>
            <i aria-hidden="true" />
            {BLUEPRINT.map((b, i) => (
              <button
                key={b.title}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${uid}-t${i}`}
                aria-selected={i === idx}
                aria-controls={tableId}
                tabIndex={i === idx ? 0 : -1}
                className={v.tab}
                onClick={() => set(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className={v.tabNum} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {b.title}
              </button>
            ))}
          </div>

          <table id={tableId} className={v.grid}>
            <caption>Service blueprint for four moments in Olivia&apos;s day. Choose a moment with the tabs above.</caption>
            <thead>
              <tr>
                <td />
                {BLUEPRINT.map((b) => (
                  <th key={b.title} scope="col">
                    {b.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BLUEPRINT_ROWS.map((row, r) => (
                <tr key={row}>
                  <th scope="row" className={v.rowH}>
                    {row}
                  </th>
                  {BLUEPRINT.map((b, c) => (
                    <td key={b.title} className={v.cell} data-active={c === idx} aria-current={c === idx ? "true" : undefined}>
                      <span className={v.cellIn}>{b.cells[r]}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <motion.div
            aria-hidden="true"
            className={v.outline}
            initial={false}
            animate={{ x: `${idx * 100}%` }}
            transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 34 }}
          />
        </div>
      </div>
    </Reveal>
  );
}

/* ───────────── day player ───────────── */

function DayPlayer() {
  const reduced = useReducedMotionSafe();
  const { open } = useLightbox();
  const [playing, setPlaying] = useState(false);
  const [idx, set] = useStage("player", () => setPlaying(false));
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const [hidden, setHidden] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const hov = useRef(false);
  const foc = useRef(false);

  // Autoplay is on by default, except under reduced motion.
  useEffect(() => {
    if (!reduced) setPlaying(true);
    else setPlaying(false);
  }, [reduced]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const f = () => setHidden(document.hidden);
    f();
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  }, []);

  const halt = held || !inView || hidden;
  const run = playing && !reduced;
  const sync = () => setHeld(hov.current || foc.current);
  const manual = (i: number) => {
    setPlaying(false);
    set(i);
  };

  const step = BLUEPRINT[idx];
  const shot = step.screen;

  return (
    <Reveal className={v.player}>
      <div className={v.pLeft}>
        <div className={`${v.pStage} ${s.phone}`} aria-hidden={shot ? undefined : "true"}>
          <div className={s.phoneScreen}>
            <i className={s.phoneNotch} aria-hidden="true" />
            {FRAMES.map((k) => (
              <div key={k} className={v.layer} data-on={shot === k}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={SHOTS[k].src} alt={shot === k ? SHOTS[k].alt : ""} width={SHOTS[k].w} height={SHOTS[k].h} loading="lazy" decoding="async" draggable={false} />
              </div>
            ))}
            <div className={`${v.layer} ${v.textScreen}`} data-on={shot === null}>
              <strong>Invoice and report export</strong>
              <span>No screen shown for this step.</span>
            </div>
          </div>
        </div>
        {shot ? (
          <button type="button" className={`${s.textLink} ${s.textLinkSm}`} onClick={() => open(shot)}>
            Open {SHOTS[shot].name.toLowerCase()} full size
          </button>
        ) : (
          <span className={`${s.textLink} ${s.textLinkSm}`} aria-hidden="true" style={{ visibility: "hidden" }}>
            &nbsp;
          </span>
        )}
      </div>

      <div
        ref={rootRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="A day with the OneFleet mobile app"
        className={v.card}
        onMouseEnter={() => {
          hov.current = true;
          sync();
        }}
        onMouseLeave={() => {
          hov.current = false;
          sync();
        }}
        onFocus={() => {
          foc.current = true;
          sync();
        }}
        onBlur={(e) => {
          if (!rootRef.current?.contains(e.relatedTarget as Node | null)) {
            foc.current = false;
            sync();
          }
        }}
      >
        <div className={v.cardTop}>
          <Stamp>A day on the road</Stamp>
          <span className={v.count} aria-hidden="true">
            {String(idx + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </span>
        </div>

        <p className={v.cardNow} aria-live={run ? "off" : "polite"} aria-atomic="true">
          <span className={v.sr}>{`Step ${idx + 1} of ${N}: `}</span>
          Now showing <strong>{step.title}</strong> in the blueprint above.
        </p>

        <div className={v.bars} aria-hidden="true">
          {BLUEPRINT.map((b, i) => {
            const state = i < idx ? "done" : i === idx ? (run ? "run" : "done") : "idle";
            return (
              <span key={b.title} className={v.bar}>
                <span
                  key={state === "run" ? `r${idx}` : state}
                  className={v.fill}
                  data-state={state}
                  data-halt={halt}
                  onAnimationEnd={state === "run" ? () => set(idx + 1) : undefined}
                />
              </span>
            );
          })}
        </div>

        <div className={v.controls}>
          {!reduced && (
            <button type="button" className={`${s.pill} ${run ? "" : s.pillVerm}`} aria-pressed={run} aria-label="Autoplay" onClick={() => setPlaying(!run)}>
              {run ? "Pause" : "Play"}
            </button>
          )}
          <button type="button" className={s.pill} onClick={() => manual(idx - 1)} aria-label="Previous step">
            Prev
          </button>
          <button type="button" className={s.pill} onClick={() => manual(idx + 1)} aria-label="Next step">
            Next
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export default function Service() {
  return (
    <SectionShell
      id="service"
      headline="The service behind the app *has to keep up.*"
      prose={["Four moments in Olivia's day, and what has to be true behind each one."]}
    >
      <Blueprint />
      <DayPlayer />
    </SectionShell>
  );
}
