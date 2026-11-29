"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import SectionShell from "../SectionShell";
import s from "../bpcore.module.css";
import l from "./Loop.module.css";
import { Plate } from "../Desk";
import { SHOTS, STAGES, publish, type StageName } from "../data";
import { jumpTo } from "../Chrome";
import { EASE_UI, scrollToElement, useReducedMotionSafe } from "../motion";
import { CARDS, JUMP_METHODS, SPOTS } from "./Loop.data";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
const N = STAGES.length;
const TILTS = [-1.5, 1, -0.5];
const EMPATHIZE = STAGES.indexOf("Empathize");
const PROTOTYPE = STAGES.indexOf("Prototype");
const isJump = (m: string) => (JUMP_METHODS as readonly string[]).includes(m);

/* Arc geometry: SVG is 700 wide, seven equal columns, so circle i sits at x = 50 + 100 i. */
const arcX = (i: number) => 50 + 100 * i;
const ARC_D = `M${arcX(6)} 50 C${arcX(6)} -14 ${arcX(EMPATHIZE)} -14 ${arcX(EMPATHIZE)} 46 M${arcX(EMPATHIZE) - 9} 36 L${arcX(EMPATHIZE)} 47 L${arcX(EMPATHIZE) + 10} 37`;

export default function Loop() {
  const reduced = useReducedMotionSafe();
  const uid = useId();

  /* ---------- block 1: hotspots ---------- */
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const [hi, setHi] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const fired = useRef(false);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  const play = useCallback(() => {
    clear();
    if (reduced) {
      setShown(N);
      setRunning(false);
      return;
    }
    setShown(0);
    setRunning(true);
    STAGES.forEach((_, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setShown(i + 1);
          if (i === N - 1) setRunning(false);
        }, 250 * i + 200)
      );
    });
  }, [reduced]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (reduced) {
      setShown(N);
      fired.current = true;
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting) && !fired.current) {
          fired.current = true;
          io.disconnect();
          play();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, play]);
  useEffect(() => clear, []);

  /* ---------- block 2: stage tabs ---------- */
  const [stage, setStage] = useState<number>(EMPATHIZE);
  const [iter, setIter] = useState(0);
  const [pk, setPk] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabsRef = useRef<HTMLDivElement>(null);
  const name: StageName = STAGES[stage];
  const card = CARDS[name];

  const pick = (i: number, focus = false) => {
    setStage(i);
    if (focus) tabRefs.current[i]?.focus();
  };
  const onTabKey = (e: KeyboardEvent, i: number) => {
    let t = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") t = (i + 1) % N;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") t = (i - 1 + N) % N;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = N - 1;
    if (t < 0) return;
    e.preventDefault();
    pick(t, true);
  };
  const iterate = () => {
    setIter((n) => n + 1);
    setPk((n) => n + 1);
  };
  const jumpMethod = (m: string) => {
    publish("methods", m);
    jumpTo("methods");
  };
  const fromList = (i: number) => {
    setStage(i);
    if (tabsRef.current) scrollToElement(tabsRef.current);
  };

  const tabId = (i: number) => `${uid}-tab-${i}`;
  const panelId = `${uid}-panel`;

  return (
    <SectionShell
      id="framework"
      headline="Design thinking is a *loop*."
      prose={[
        <>
          Seven stages, from Initiate to Test. with set-up first.
        </>,
      ]}
    >
      <div className={l.stack}>
        {/* ---------- 1 hotspots ---------- */}
        <div>
          <div className={l.hot}>
            <div ref={stageRef} className={l.hotStage}>
              <Plate shot={SHOTS.framework} caption="The Helix Design thinking page. Seven stages, drawn with return loops." />
              <div className={l.spots} aria-hidden="true">
                {SPOTS.map((p, i) => (
                  <span
                    key={i}
                    className={cx(l.spot, i < shown && l.spotOn, hi === i && i < shown && l.spotHi)}
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  >
                    {i + 1}
                  </span>
                ))}
              </div>
              <div className={l.counter}>
                <span className={l.count} aria-hidden="true">
                  {shown >= N ? (
                    <>
                      <b>7</b> stages on the page
                    </>
                  ) : (
                    <>
                      <b>{shown}</b> of 7
                    </>
                  )}
                </span>
                <button type="button" className={s.pill} onClick={play} disabled={running} style={running ? { opacity: 0.5, cursor: "default" } : undefined}>
                  Show every stage
                </button>
                <span className={l.sr} role="status" aria-live="polite">
                  {shown >= N ? "7 stages on the page" : ""}
                </span>
              </div>
            </div>
            <ol className={l.stageList} aria-label="The seven stages, in page order">
              {STAGES.map((st, i) => (
                <li key={st}>
                  <button
                    type="button"
                    className={l.stageBtn}
                    data-on={i < shown}
                    onMouseEnter={() => setHi(i)}
                    onMouseLeave={() => setHi(null)}
                    onFocus={() => setHi(i)}
                    onBlur={() => setHi(null)}
                    onClick={() => fromList(i)}
                    aria-label={`${st}, stage ${i + 1}${CARDS[st] ? "" : ", no card on this page"}. Open in the stage tabs.`}
                  >
                    <span className={l.stageNum} aria-hidden="true">{i + 1}</span>
                    <span>{st}</span>
                    {!CARDS[st] && <span className={l.stageTag} aria-hidden="true">No card</span>}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* ---------- 2 stage tabs ---------- */}
        <div ref={tabsRef} style={{ scrollMarginTop: 120 }}>
          <div className={l.tabsWrap}>
            {iter > 0 && (
              <svg key={iter} className={l.arc} viewBox="0 0 700 52" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <motion.path
                  d={ARC_D}
                  fill="none"
                  stroke="#E4572E"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, ease: EASE_UI }}
                />
              </svg>
            )}
            <div className={l.row} role="tablist" aria-label="Design thinking stages">
              {STAGES.map((st, i) => {
                const on = i === stage;
                const pulsing = pk > 0 && i >= EMPATHIZE && i <= PROTOTYPE;
                return (
                  <div key={st} className={l.tabCell}>
                    <button
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      id={tabId(i)}
                      type="button"
                      role="tab"
                      className={l.tab}
                      aria-selected={on}
                      aria-controls={panelId}
                      tabIndex={on ? 0 : -1}
                      onClick={() => pick(i)}
                      onKeyDown={(e) => onTabKey(e, i)}
                      aria-label={`${i + 1}, ${st}`}
                    >
                      <span
                        key={pulsing ? `p${pk}` : "n"}
                        className={pulsing ? l.pulse : undefined}
                        style={{ "--pd": `${0.5 + 0.14 * (i - EMPATHIZE)}s`, display: "grid" } as CSSProperties}
                      >
                        <span className={l.tabC}>{i + 1}</span>
                      </span>
                      <span className={l.tabLbl} aria-hidden="true">{st}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={l.ctl}>
            <button type="button" className={s.pill} onClick={() => pick((stage - 1 + N) % N)} aria-label="Previous stage">
              Prev
            </button>
            <button type="button" className={s.pill} onClick={() => pick((stage + 1) % N)} aria-label="Next stage">
              Next
            </button>
            <button type="button" className={cx(s.pill, l.ctlGap)} aria-pressed={iter > 0} onClick={iterate}>
              {iter > 0 ? "Again" : "Iterate"}
            </button>
          </div>
          <div>
            {iter > 0 && <p className={l.iterNote}>Iteration goes back to the earlier stages</p>}
          </div>

          <div id={panelId} role="tabpanel" aria-labelledby={tabId(stage)} className={cx(s.card, l.panel)}>
            <div key={name} className={cx(l.panelIn, s.swapBlock)}>
              <div className={l.panelHead}>
                <span className={l.panelStage}>
                  {String(stage + 1).padStart(2, "0")} · {name}
                </span>
                <span className={cx(l.statePill, card ? l.statePillOn : l.statePillOff)}>{card ? "Has a card" : "No card"}</span>
              </div>
              {card ? (
                <>
                  <h4 className={l.panelTitle}>{card.title}</h4>
                  <p className={l.guide}>{card.guidance}</p>
                  <div className={l.chips}>
                    {card.methods.map((m, i) => {
                      const style = { "--tilt": `${TILTS[i]}deg`, "--d": `${0.05 * i}s` } as CSSProperties;
                      return isJump(m) ? (
                        <button
                          key={m}
                          type="button"
                          className={cx(s.chip, s.chipBtn, l.chipJump, l.chipIn)}
                          style={style}
                          onClick={() => jumpMethod(m)}
                          aria-label={`${m}. Jump to the Methods section.`}
                        >
                          {m}
                        </button>
                      ) : (
                        <span key={m} className={cx(s.chip, l.chipIn)} style={style}>
                          {m}
                        </span>
                      );
                    })}
                  </div>
                  <p className={l.explore}>Explore the {name} stage</p>
                </>
              ) : (
                <div className={l.noCard}>
                  <h4 className={l.panelTitle}>No card on this page.</h4>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
