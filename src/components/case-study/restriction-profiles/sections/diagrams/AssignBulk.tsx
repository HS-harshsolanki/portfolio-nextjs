"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import a from "./assign.module.css";
import b from "./AssignBulk.module.css";
import s from "../../rp.module.css";
import { InkPath, SampleData } from "../../Desk";
import { ASSIGN } from "../../data";
import { EASE_UI, STAG, useReducedMotionSafe } from "../../motion";

const N = 12;
/* Which drawn rows clash first as the slider rises. Fixed, not random. */
const ORDER = [2, 7, 4, 10, 0, 5, 9, 1, 11, 3, 8, 6];
const BOX = "M3 4 Q12 2 21 4 Q22 12 21 21 Q12 22 3 21 Q2 12 3 4 Z";
const TICK = "M6 13 Q9 16 11 18 Q15 11 19 6";
const SOURCES = ["account", "group", "a pasted list"] as const;
const pad = (i: number) => String(i + 1).padStart(2, "0");
const MODE = ["select", "review", "run"] as const;

export default function AssignBulk() {
  const [step, setStep] = useState(0);
  const [k, setK] = useState(3);
  const reduced = useReducedMotionSafe();
  const fresh = useRef(true);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.2 });
  const mode = MODE[step];
  const go = (n: number) => {
    fresh.current = true;
    setStep(Math.max(0, Math.min(2, n)));
  };
  const isClash = (i: number) => ORDER.indexOf(i) < k;
  const valueText = `${k} of ${N} drawn rows clash`;
  const status =
    mode === "select"
      ? `Step 1 of 3, ${ASSIGN.steps[0].name}. ${ASSIGN.steps[0].line}`
      : mode === "review"
        ? `Step 2 of 3, ${ASSIGN.steps[1].name}. ${valueText}. Only those need attention.`
        : `Step 3 of 3, ${ASSIGN.steps[2].name}. ${ASSIGN.steps[2].line}`;

  return (
    <figure className={a.frame} role="group" aria-labelledby="as-bulk-h" ref={ref}>
      <div className={a.head}>
        <h4 id="as-bulk-h" className={a.h}>{ASSIGN.stepsIntro}</h4>
        <SampleData>{ASSIGN.sliderLabel}</SampleData>
      </div>
      <ol className={a.steps} aria-label="Bulk assign steps">
        {ASSIGN.steps.map((st, i) => (
          <li key={st.name} className={a.step} data-done={i < step} data-cur={i === step}>
            <button type="button" className={a.stepBtn} aria-current={i === step ? "step" : undefined} onClick={() => go(i)}>
              <span className={a.stepNum} aria-hidden="true">{i + 1}</span>
              <span className={a.stepName}>{st.name}</span>
            </button>
            <span className={a.rule} aria-hidden="true" />
            <span className={a.ruleOn} aria-hidden="true" />
          </li>
        ))}
      </ol>
      <p className={a.panel}>{ASSIGN.steps[step].line}</p>

      {mode === "review" && (
        <div className={a.sliderRow}>
          <label className={a.sliderLabel} htmlFor="as-range">
            <span>Cards with a clash</span>
            <span className={a.sliderVal} aria-hidden="true">{k} of {N}</span>
          </label>
          <input
            id="as-range"
            className={a.range}
            type="range"
            min={0}
            max={N}
            step={1}
            value={k}
            aria-valuetext={valueText}
            onChange={(e) => {
              fresh.current = false;
              setK(Number(e.target.value));
            }}
          />
        </div>
      )}

      {mode === "select" && (
        <ul className={b.sources} aria-label="Ways to select cards">
          <li className={b.sourcesLead} aria-hidden="true">Select by</li>
          {SOURCES.map((x) => (
            <li key={x} className={b.source}>{x}</li>
          ))}
        </ul>
      )}

      <ul className={a.rows} aria-hidden="true" key={mode}>
        {Array.from({ length: N }, (_, i) => {
          const c = isClash(i);
          const target = mode === "review" && !c ? 0.3 : 1;
          return (
            <motion.li
              key={i}
              className={a.row}
              data-clash={c}
              data-mode={mode}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: target }}
              transition={{ duration: reduced ? 0 : 0.3, ease: EASE_UI, delay: reduced || !fresh.current ? 0 : i * STAG.tight }}
            >
              <svg className={a.box} viewBox="0 0 24 24" focusable="false">
                <path d={BOX} fill="none" stroke="#252222" strokeWidth="2" strokeLinejoin="round" />
                {mode !== "review" && <InkPath key={mode} d={TICK} width={2.4} dur={0.35} delay={i * STAG.tight} play={seen} verm={mode === "run" && c} />}
              </svg>
              <span className={b.txt}>
                <span className={b.name}>Card {pad(i)}</span>
                <span className={b.note}>
                  {mode === "select"
                    ? "Selected"
                    : mode === "review"
                      ? c
                        ? `${ASSIGN.clash.limit} clashes`
                        : "No clash, applies as is"
                      : c
                        ? "Applied after review"
                        : "Applied"}
                </span>
              </span>
              <span className={a.flag}>{mode === "review" && c ? "Clash" : ""}</span>
            </motion.li>
          );
        })}
      </ul>
      {mode === "run" && <p className={b.audit} aria-hidden="true">Each change is recorded as an audit event.</p>}
      <p className={a.sr} role="status">{status}</p>

      <div className={a.nav}>
        <button type="button" className={`${s.pill} ${a.pill}`} disabled={step === 0} onClick={() => go(step - 1)}>Back</button>
        <button type="button" className={`${s.pill} ${a.pill}`} disabled={step === 2} onClick={() => go(step + 1)}>Next step</button>
      </div>
      <figcaption className={a.cap}>Twelve rows stand in for a larger change.</figcaption>
    </figure>
  );
}
