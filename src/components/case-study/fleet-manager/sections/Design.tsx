"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import s from "../fm.module.css";
import d from "./Design.module.css";
import SectionShell from "../SectionShell";
import Phone from "../Phone";
import { Reveal, SampleData, Seg, Chip } from "../Desk";
import { jumpTo } from "../Chrome";
import { useLightbox } from "../Lightbox";
import { useReducedMotionSafe } from "../motion";
import { DECISIONS, SCREEN_CAPTIONS, THREE_QUESTIONS, type ScreenKey } from "../data";
import { BANDS, spotsFor } from "./Design.data";

const SCREENS = [
  { value: "home", label: "Home" },
  { value: "filter", label: "Filter" },
  { value: "details", label: "Details" },
  { value: "account", label: "Account" },
] as const;

const STEP_MS = 1400;

export default function Design() {
  const reduced = useReducedMotionSafe();
  const { open } = useLightbox();
  const [screen, setScreen] = useState<ScreenKey>("home");
  const [active, setActive] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [counter, setCounter] = useState(0);
  const [band, setBand] = useState(0);
  const [openDec, setOpenDec] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  const spots = spotsFor(screen);
  const total = spots.length;

  const centreOn = useCallback(
    (y: number) => {
      const el = scrollRef.current;
      if (!el) return;
      const top = (y / 100) * el.scrollHeight - el.clientHeight / 2;
      el.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
    },
    [reduced]
  );

  const pickScreen = useCallback((v: ScreenKey) => {
    setScreen(v);
    setActive(null);
    setPlaying(false);
    setCounter(0);
    setBand(0);
    scrollRef.current?.scrollTo({ top: 0 });
  }, []);

  const pickSpot = (i: number) => {
    setPlaying(false);
    setCounter(0);
    setActive(i);
    centreOn(spots[i].y);
  };

  /* tour: all spots of the current screen in order, 1400ms each, then stop */
  useEffect(() => {
    if (!playing) return;
    if (counter >= total) {
      setPlaying(false);
      return;
    }
    setActive(counter);
    centreOn(spots[counter].y);
    const t = window.setTimeout(() => {
      if (counter + 1 >= total) setPlaying(false);
      else setCounter(counter + 1);
    }, STEP_MS);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, counter]);

  const tour = () => {
    if (!total) return;
    if (reduced) {
      // no autoplay: each press steps to the next control
      const next = active === null ? 0 : (active + 1) % total;
      setActive(next);
      setCounter(next + 1);
      centreOn(spots[next].y);
      return;
    }
    if (playing) {
      setPlaying(false);
      return;
    }
    setCounter(0);
    setActive(null);
    setPlaying(true);
  };

  /* filter: highlight the band in view */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || screen !== "filter") return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      const pct = ((el.scrollTop + el.clientHeight * 0.35) / el.scrollHeight) * 100;
      const i = BANDS.findIndex((b) => pct >= b.from && pct < b.to);
      setBand(i < 0 ? (pct < BANDS[0].from ? 0 : BANDS.length - 1) : i);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    el.addEventListener("scroll", on, { passive: true });
    calc();
    return () => {
      el.removeEventListener("scroll", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [screen]);

  const goBand = (i: number) => {
    setBand(i);
    const el = scrollRef.current;
    if (!el) return;
    const top = (BANDS[i].from / 100) * el.scrollHeight - 8;
    el.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && (active !== null || playing)) {
      setActive(null);
      setPlaying(false);
      setCounter(0);
    }
  };

  const toggleDec = (i: number) => {
    const isOpen = openDec === i;
    setOpenDec(isOpen ? null : i);
    if (!isOpen) {
      const sc = DECISIONS[i].screen;
      if (sc && sc !== screen) pickScreen(sc);
    }
  };

  const spot = active !== null ? spots[active] : null;

  return (
    <SectionShell
      id="design"
      headline="Three decisions *shaped the app.*"
      prose={[
        "These screens are my high-fidelity designs, shown with sample data. Station and brand identifiers are neutralised, and the interface is otherwise unaltered.",
      ]}
    >
      <div className={d.grid} onKeyDown={onKey}>
        <div className={d.stage}>
          <div className={d.stageTop}>
            <Seg<ScreenKey> className={d.screenSeg} label="Screen" mode="pressed" options={SCREENS} value={screen} onChange={pickScreen} />
          </div>
          <div className={d.phoneWrap}>
            <Phone key={screen} ref={scrollRef} screen={screen} scrollable>
              {spots.map((p, i) => (
                <button
                  key={p.label}
                  type="button"
                  className={s.spot}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  aria-label={`Hotspot ${i + 1}: ${p.label}`}
                  aria-pressed={active === i}
                  onClick={() => pickSpot(i)}
                >
                  {i + 1}
                </button>
              ))}
            </Phone>
            {screen !== "account" && <SampleData className={d.stamp} />}
          </div>
          <button type="button" className={`${s.pill} ${d.open}`} onClick={() => open(screen)}>
            Open full size
          </button>
        </div>

        <div className={d.side}>
          <div className={`${s.card} ${d.noteCard}`}>
            <div className={d.noteHead}>
              <span>{screen === "account" ? "Account" : `${SCREENS.find((x) => x.value === screen)?.label} screen`}</span>
            </div>
            <div aria-live="polite" key={spot ? `${screen}-${active}` : `${screen}-cap`} className={s.swapBlock}>
              {spot ? (
                <>
                  <p className={d.noteHead} style={{ margin: "0 0 6px" }}>
                    <span className={d.noteNum}>{(active ?? 0) + 1}</span>
                    <span>{spot.label}</span>
                  </p>
                  <p className={d.noteTxt}>{spot.note}</p>
                </>
              ) : (
                <p className={d.noteTxt}>{SCREEN_CAPTIONS[screen]}</p>
              )}
            </div>
            {total > 0 && !spot && <p className={d.noteHint}>Press a numbered spot, or show every control.</p>}
          </div>

          {total > 0 && (
            <div className={d.controls}>
              <button type="button" className={s.pill} aria-pressed={reduced ? undefined : playing} onClick={tour}>
                {reduced ? "Next control" : playing ? "Stop" : "Show every control"}
              </button>
              <span className={d.counter} aria-live="polite">
                {counter > 0 ? `${counter} of ${total}` : ""}
              </span>
            </div>
          )}

          {screen === "home" && (
            <div>
              <div className={d.qHead}>
                <Chip tone="ink" tilt={-2}>Three questions</Chip>
              </div>
              <ol className={d.qs}>
                {THREE_QUESTIONS.map((q, i) => (
                  <li key={q}>
                    <span className={d.qn} aria-hidden="true">{i + 1}</span>
                    {q}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {screen === "filter" && (
            <div>
              <p className={d.sideTitle}>Jump to</p>
              <ul className={d.bands} style={{ ["--i" as string]: band }}>
                <li aria-hidden="true" className={d.mark} style={{ position: "absolute", listStyle: "none" }} />
                {BANDS.map((b, i) => (
                  <li key={b.name} style={{ listStyle: "none" }}>
                    <button type="button" className={d.band} data-on={band === i} aria-current={band === i ? "true" : undefined} onClick={() => goBand(i)}>
                      {b.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Reveal>
            <div className={d.acc}>
              {DECISIONS.map((dec, i) => {
                const on = openDec === i;
                const bid = `${uid}-b${i}`;
                const pid = `${uid}-p${i}`;
                return (
                  <div key={dec.title} className={d.accItem}>
                    <h3 className={d.accH}>
                      <button type="button" id={bid} className={d.accBtn} aria-expanded={on} aria-controls={pid} onClick={() => toggleDec(i)}>
                        <span className={d.accNum}>D{i + 1}</span>
                        <span className={d.accTtl}>{dec.title}</span>
                        <span className={d.plus} aria-hidden="true" />
                      </button>
                    </h3>
                    <div id={pid} role="region" aria-labelledby={bid} className={d.accPanel} data-open={on}>
                      <div className={d.accIn}>
                        <dl className={d.rows}>
                          <div className={d.row}>
                            <dt>Why</dt>
                            <dd>{dec.why}</dd>
                          </div>
                          <div className={d.row}>
                            <dt>Chosen</dt>
                            <dd>{dec.chosen}</dd>
                          </div>
                          <div className={d.row}>
                            <dt>Cost</dt>
                            <dd>
                              {dec.cost}
                              {i === 2 && (
                                <>
                                  {" "}
                                  <button
                                    type="button"
                                    className={d.link}
                                    onClick={() => jumpTo("define")}
                                  >
                                    See the sorter
                                  </button>
                                </>
                              )}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
