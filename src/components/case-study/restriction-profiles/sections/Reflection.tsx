"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionShell from "../SectionShell";
import { Footnote, Lines, Reveal } from "../Desk";
import { REFLECTION } from "../data";
import { EASE_OUT_EXPO, useReducedMotionSafe } from "../motion";
import r from "./Reflection.module.css";

/** Short UI labels (mine) for the five verbatim limits. */
const LABELS = ["Live services", "Impact calculation", "Sync and precedence", "Wider research"] as const;

/** Hand-drawn ring, fixed wobble, starts at twelve o'clock and runs clockwise. */
const RING_MAIN = "M60 12 C88 11 108 32 108 60 C109 88 87 109 60 108 C32 108 12 88 12 60 C11 31 33 13 60 12";
const RING_TRACK = "M61 14 C86 15 106 34 106 60 C105 86 85 107 60 106 C34 107 14 86 14 61 C13 34 36 12 61 14";

export default function Reflection() {
  const reduced = useReducedMotionSafe();
  const total = REFLECTION.limits.length;
  const [open, setOpen] = useState<boolean[]>(() => REFLECTION.limits.map(() => false));
  const [seen, setSeen] = useState<boolean[]>(() => REFLECTION.limits.map(() => false));
  const read = seen.filter(Boolean).length;

  const toggle = (i: number) => {
    setOpen((o) => o.map((v, j) => (j === i ? !v : v)));
    setSeen((o) => o.map((v, j) => (j === i ? true : v)));
  };
  const revealAll = () => {
    setOpen(open.map(() => true));
    setSeen(seen.map(() => true));
  };
  const reset = () => {
    setOpen(open.map(() => false));
    setSeen(seen.map(() => false));
  };

  return (
    <SectionShell
      id="reflection"
      headline="Treating a restriction as a named object made the flows follow,|and left *real gaps*"
      tone="green"
      prose={REFLECTION.prose}
    >
      <div className={r.grid}>
        <div className={r.ringCol}>
          <div className={r.ringBox}>
            <svg className={r.ringSvg} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
              <path d={RING_TRACK} fill="none" stroke="#f7f7ef" strokeOpacity={0.28} strokeWidth={2} strokeLinecap="round" />
              <motion.path
                d={RING_MAIN}
                fill="none"
                stroke="#E4572E"
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: read / total }}
                transition={reduced ? { duration: 0 } : { duration: 0.7, ease: EASE_OUT_EXPO }}
              />
            </svg>
            <div className={r.ringNum} aria-hidden="true">
              <span>
                {read} of {total}
                <small>next steps read</small>
              </span>
            </div>
          </div>
          <p className={r.live} role="status" aria-live="polite">
            {read} of {total} next steps read
          </p>
          <div className={r.ctrls}>
            <button type="button" className={r.btn} onClick={revealAll} disabled={open.every(Boolean)}>
              Reveal all
            </button>
            <button type="button" className={r.btn} onClick={reset} disabled={read === 0 && open.every((v) => !v)}>
              Reset
            </button>
          </div>
        </div>

        <ul className={r.list} aria-label="What comes next">
          {REFLECTION.limits.map((text, i) => (
            <li key={i} className={[r.item, open[i] && r.open, seen[i] && r.itemRead].filter(Boolean).join(" ")}>
              <h3 style={{ margin: 0 }}>
                <button type="button" className={r.head} aria-expanded={open[i]} aria-controls={`rp-limit-${i}`} onClick={() => toggle(i)}>
                  <span className={r.idx} aria-hidden="true">{i + 1}</span>
                  <span className={r.title}>{LABELS[i]}</span>
                  <span className={r.plus} aria-hidden="true" />
                </button>
              </h3>
              <div className={r.panel}>
                <div className={r.panelIn} id={`rp-limit-${i}`} role="region" aria-label={LABELS[i]} hidden={false} inert={open[i] ? undefined : ('' as unknown as boolean)}>
                  <p className={r.body}>{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <blockquote className={r.quote} cite="#reflection">
        <p className={r.qText}>
          <Lines lines={["Once a restriction was a named,", <em key="b">reusable thing, the flows followed.</em>]} />
        </p>
        <Reveal as="div" className={r.qCite}>
          <span className={r.qDot} aria-hidden="true" />
          <cite>{REFLECTION.cite}</cite>
        </Reveal>
      </blockquote>
      <Footnote>{REFLECTION.evidence}</Footnote>
    </SectionShell>
  );
}
