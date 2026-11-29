"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import s from "../fm.module.css";
import v from "./Validation.module.css";
import SectionShell from "../SectionShell";
import { Planned, Reveal, Seg, Stamp } from "../Desk";
import { CLAIMS, DELIVERY, VALIDATION } from "../data";
import { useReducedMotionSafe } from "../motion";

type Mode = "table" | "one";
const MODES = [
  { value: "table" as const, label: "Table" },
  { value: "one" as const, label: "One at a time" },
];

/* ───────────── 1. validation table / one-at-a-time ───────────── */

function TestBlock() {
  const reduced = useReducedMotionSafe();
  const [mode, setMode] = useState<Mode>("table");
  const [i, setI] = useState(0);
  const total = VALIDATION.length;

  // Narrow screens start on the card view (once, after mount).
  useEffect(() => {
    if (window.matchMedia("(max-width: 760px)").matches) setMode("one");
  }, []);

  const row = VALIDATION[i];
  const go = (d: number) => setI((p) => (p + d + total) % total);

  return (
    <div className={v.block}>
      <div className={v.blockHead}>
        <div className={v.tools}>
          <Seg options={MODES} value={mode} onChange={setMode} label="Focus a task" mode="pressed" />
          <Stamp className={v.planStamp}>Test plan for the first round</Stamp>
        </div>
      </div>

      {mode === "table" ? (
        <Reveal className={v.tblWrap} data-region="table">
          <div role="region" aria-label="Validation plan table, scrolls sideways on narrow screens" tabIndex={0}>
            <table className={v.tbl}>
              <caption className={v.srOnly}>Four planned tasks, what I expect, what would disprove it, and what I would do then.</caption>
              <thead>
                <tr>
                  <th scope="col">Task</th>
                  <th scope="col">Expected</th>
                  <th scope="col">Would disprove it</th>
                  <th scope="col">Then I would</th>
                </tr>
              </thead>
              <tbody>
                {VALIDATION.map((r, k) => (
                  <tr key={r.task}>
                    <th scope="row">
                      <motion.span
                        aria-hidden="true"
                        className={v.rule}
                        initial={reduced ? false : { scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1], delay: reduced ? 0 : k * 0.08 }}
                      />
                      {r.task}
                    </th>
                    <td>{r.expected}</td>
                    <td>{r.disprove}</td>
                    <td className={v.then}>{r.then}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      ) : (
        <div className={v.one}>
          <div className={`${s.card} ${v.oneCard}`}>
            <div key={i} className={s.swapBlock}>
              <h3 className={v.oneTask}>{row.task}</h3>
              <dl className={v.dl} style={{ marginTop: 16 }}>
                <div><dt>Expected</dt><dd>{row.expected}</dd></div>
                <div><dt>Would disprove it</dt><dd>{row.disprove}</dd></div>
                <div><dt>Then I would</dt><dd><em>{row.then}</em></dd></div>
              </dl>
            </div>
          </div>
          <div className={v.nav}>
            <button type="button" className={`${s.pill} ${v.navBtn}`} onClick={() => go(-1)} aria-label="Previous task">
              <span aria-hidden="true">←</span>
            </button>
            <span className={v.navCount} role="status" aria-live="polite">
              Task {i + 1} of {total}
            </span>
            <button type="button" className={`${s.pill} ${v.navBtn}`} onClick={() => go(1)} aria-label="Next task">
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────────── 2. claims + ring checklist ───────────── */

function Claims() {
  return (
    <div className={v.claims}>
      <div className={v.lists}>
        <Reveal as="div" className={v.list}>
          <h3 className={v.listHead}>What I did</h3>
          <ul className={v.ul}>
            {CLAIMS.yes.map((t, k) => (
              <Reveal as="li" key={t} delay={k * 0.06}>
                <span className={v.glyph} aria-hidden="true">+</span>
                <span>{t}</span>
              </Reveal>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}

/* ───────────── 3. planned delivery with walking pin ───────────── */

function Delivery() {
  const reduced = useReducedMotionSafe();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [hold, setHold] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const listRef = useRef<HTMLOListElement>(null);
  const markRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const measure = useCallback(() => {
    const ol = listRef.current;
    const m = markRefs.current[active];
    if (!ol || !m) return;
    const a = ol.getBoundingClientRect();
    const b = m.getBoundingClientRect();
    setPos({ x: b.left - a.left, y: b.top - a.top });
  }, [active]);

  useLayoutEffect(() => {
    if (open) measure();
  }, [open, measure]);
  useEffect(() => {
    if (!open) return;
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [open, measure]);

  useEffect(() => {
    const el = listRef.current;
    if (!el || !open) return;
    const io = new IntersectionObserver((es) => setInView(es.some((e) => e.isIntersecting)), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [open]);
  useEffect(() => {
    const f = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  }, []);

  const run = open && inView && visible && !hold && !paused && !reduced;
  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => setActive((p) => (p + 1) % DELIVERY.length), 2200);
    return () => clearInterval(t);
  }, [run]);

  return (
    <Reveal>
      <details className={v.more} onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}>
        <summary className={v.sum}>
          <span>Open the planned delivery</span>
          <span className={v.arrow} aria-hidden="true" />
        </summary>
        <div className={v.moreBody}>
          <div className={v.moreTools}>
            <Planned>Planned</Planned>
            {!reduced && (
              <button type="button" className={`${s.pill} ${v.navBtn}`} aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
                {paused ? "Play" : "Pause"}
              </button>
            )}
          </div>
          <ol
            ref={listRef}
            className={v.walk}
            onMouseEnter={() => setHold(true)}
            onMouseLeave={() => setHold(false)}
            onFocus={() => setHold(true)}
            onBlur={() => setHold(false)}
          >
            {DELIVERY.map((d, k) => (
              <li key={d.name} className={v.step} data-on={k === active}>
                <span className={v.stepMark} ref={(el) => { markRefs.current[k] = el; }} aria-hidden="true">
                  <span className={v.stepDot} />
                </span>
                <span className={v.stepNum}>Step {k + 1}</span>
                <h3 className={v.stepName}>{d.name}</h3>
                <p className={v.stepLine}>{d.line}</p>
              </li>
            ))}
            <motion.span
              aria-hidden="true"
              className={v.walker}
              initial={false}
              animate={{ x: pos.x, y: pos.y }}
              transition={reduced ? { duration: 0 } : { type: "spring", duration: 0.9, bounce: 0.25 }}
            >
              <i />
            </motion.span>
          </ol>
        </div>
      </details>
    </Reveal>
  );
}

export default function Validation() {
  return (
    <SectionShell
      id="validation"
      headline="Each hypothesis has a test, and a decision I would take *if it fails.*"
      prose={["A planned test with five fleet managers."]}
    >
      <div className={v.stack}>
        <TestBlock />
        <Claims />
        <Delivery />
      </div>
    </SectionShell>
  );
}
