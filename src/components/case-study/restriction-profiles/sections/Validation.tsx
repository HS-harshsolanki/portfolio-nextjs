"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import s from "../rp.module.css";
import v from "./validation.module.css";
import SectionShell from "../SectionShell";
import { Footnote, InkPath, Reveal } from "../Desk";
import { VALIDATION } from "../data";
import { EASE_UI, useReducedMotionSafe } from "../motion";

/* Four empty arcs, one per test. Slight hand wobble, seeded by index (no randomness). */
const WOBBLE = [0.8, -1.1, 0.6, -0.7];
function arc(i: number): string {
  const gap = 9;
  const a0 = ((-90 + i * 90 + gap / 2) * Math.PI) / 180;
  const a1 = ((-90 + (i + 1) * 90 - gap / 2) * Math.PI) / 180;
  const r = 48 + WOBBLE[i];
  const p = (a: number, k: number) => `${(60 + (r + k) * Math.cos(a)).toFixed(1)} ${(60 + (r + k) * Math.sin(a)).toFixed(1)}`;
  const mid = (a0 + a1) / 2;
  return `M ${p(a0, 0)} Q ${p(mid, 1.6 * (i % 2 ? -1 : 1) + 1)} ${p(a1, 0)}`;
}

function Ring({ total, active, reduced }: { total: number; active: number | null; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  return (
    <Reveal className={`${s.card} ${v.ringCard}`}>
      <div ref={ref} className={v.ring}>
        <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true" focusable="false">
          {Array.from({ length: total }, (_, i) => (
            <InkPath key={i} d={arc(i)} width={5} opacity={0.28} delay={i * 0.14} dur={0.6} play={seen} />
          ))}
          {active !== null && (
            <motion.path
              key={active}
              d={arc(active)}
              fill="none"
              stroke="var(--verm)"
              strokeWidth={6}
              strokeLinecap="round"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 0.25, ease: EASE_UI }}
            />
          )}
          <text className={v.ringNum} x="60" y="69" textAnchor="middle">{total}</text>
        </svg>
      </div>
      <div className={v.ringText}>
        <p className={v.ringLabel} role="status">{VALIDATION.ring}</p>
        <p className={v.ringSub}>Each arc is one test. Pick a test to see what would disprove it.</p>
      </div>
    </Reveal>
  );
}

export default function Validation() {
  const reduced = useReducedMotionSafe();
  const total = VALIDATION.rows.length;
  const [active, setActive] = useState<number | null>(null);
  const sel = active !== null ? VALIDATION.rows[active] : null;
  const prose = VALIDATION.prose.map((p) =>
    p
      .replace("The plan is five sessions.", "The plan is five sessions covering four tests."),
  );
  return (
    <SectionShell
      id="validation"
      headline="I wrote down what would prove me *wrong* before anyone tested it"
      prose={prose}
    >
      <div className={v.stack}>
        <div className={v.top}>
        <Ring total={total} active={active} reduced={reduced} />
        <div className={`${s.card} ${v.detail}`} role="status" aria-live="polite">
          {sel ? (
            <>
              <p className={v.detailTitle}>{sel[0]}</p>
              <p className={v.detailLine}><span>{VALIDATION.columns[2]}</span>{sel[2]}</p>
              <p className={v.detailLine}><span>{VALIDATION.columns[3]}</span>{sel[3]}</p>
            </>
          ) : (
            <p className={v.detailLine}>Select a test in the table to see what would disprove it and what I would do then.</p>
          )}
        </div>
        </div>
        <Reveal className={v.tblWrap}>
          <table className={v.tbl}>
            <caption>{VALIDATION.caption} Four tests, what I expect, what would disprove it, and what I would do then.</caption>
            <thead>
              <tr>
                {VALIDATION.columns.map((c) => (
                  <th key={c} scope="col">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {VALIDATION.rows.map((r, k) => (
                <tr key={r[0]} data-active={active === k || undefined}>
                  <th scope="row">
                    <motion.span
                      aria-hidden="true"
                      className={v.rule}
                      initial={reduced ? false : { scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      transition={{ duration: 0.5, ease: EASE_UI, delay: reduced ? 0 : k * 0.08 }}
                    />
                    <button
                      type="button"
                      className={v.pick}
                      aria-pressed={active === k}
                      onClick={() => setActive(active === k ? null : k)}
                    >
                      {r[0]}
                    </button>
                  </th>
                  <td data-label={VALIDATION.columns[1]}>{r[1]}</td>
                  <td data-label={VALIDATION.columns[2]}>{r[2]}</td>
                  <td data-label={VALIDATION.columns[3]} className={v.then}>{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Footnote>{VALIDATION.evidence}</Footnote>
      </div>
    </SectionShell>
  );
}
