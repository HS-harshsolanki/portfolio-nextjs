"use client";

import { useId, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import b from "./S03Browse.module.css";
import { EASE_UI, EASE_WIPE, useReducedMotionSafe } from "../motion";
import { fastParse, inr, type Pill } from "./S03BrowseLogic";


export const SAMPLES = [
  "2BHK in Pune under 1.5Cr",
  "3 bhk apartment in baner pune between 2 and 3cr",
  "penthouse in Bandra, Mumbai above 5cr",
  "4 BHK in Bangalore under 4Cr",
];

function sentence(q: string): string {
  if (!q.trim()) return "Type a sentence or pick a sample.";
  const p = fastParse(q);
  const bits: string[] = [];
  if (p.city) bits.push(p.city);
  if (p.localities.length) bits.push(p.localities.join(", "));
  if (p.bhkTypes.length) bits.push(p.bhkTypes.join(" or "));
  if (p.propertyType) bits.push(p.propertyType);
  if (p.budgetMin !== null && p.budgetMax !== null) bits.push(`${inr(p.budgetMin)} to ${inr(p.budgetMax)}`);
  else if (p.budgetMax !== null) bits.push(`up to ${inr(p.budgetMax)}`);
  else if (p.budgetMin !== null) bits.push(`from ${inr(p.budgetMin)}`);
  return bits.length ? `Understood: ${bits.join(", ")}.` : "Nothing understood yet. Try a city, a size or a budget.";
}

/** Search input, sample presets and the staged "what we understood" readout. Runs in the browser on sample text. */
export default function S03BrowseParser({
  q,
  dq,
  pills,
  fieldRef,
  onEdit,
  onPreset,
}: {
  q: string;
  dq: string;
  pills: Pill[];
  fieldRef: RefObject<HTMLTextAreaElement>;
  onEdit: (v: string) => void;
  onPreset: (v: string) => void;
}) {
  const reduced = useReducedMotionSafe();
  const id = useId();
  const dur = reduced ? 0 : 0.22;
  const enough = pills.length >= 2;
  const mode = !dq.trim() ? "idle" : enough ? "rules" : "thin";
  const note =
    mode === "idle"
      ? "Waiting for a sentence."
      : mode === "rules"
        ? "Rules read this on their own, in the browser."
        : "Rules found little. On the live site Claude reads it next.";

  return (
    <div className={b.panel}>
      <label className={b.lab} htmlFor={`${id}-q`}>
        <span aria-hidden="true">✦ </span>Ask in your own words
      </label>
      <div className={b.fieldWrap}>
        <textarea ref={fieldRef} id={`${id}-q`} className={b.field} rows={2} maxLength={200} value={q} onChange={(e) => onEdit(e.target.value)} placeholder="e.g. 2BHK in Bandra under 1Cr" />
        {!reduced && dq.trim() ? (
          <motion.span
            key={dq}
            aria-hidden="true"
            className={b.sweep}
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 0 }}
            transition={{ scaleX: { duration: 0.2, ease: EASE_WIPE }, opacity: { duration: 0.2, delay: 0.2 } }}
          />
        ) : null}
      </div>

      <div className={b.row} role="group" aria-label="Sample searches">
        {SAMPLES.map((t) => {
          const on = q === t;
          return (
            <button key={t} type="button" className={b.btn} aria-pressed={on} onClick={() => onPreset(t)}>
              {t}
              {on ? <motion.span layoutId={`${id}-u`} className={b.under} aria-hidden="true" transition={{ duration: reduced ? 0 : 0.28, ease: EASE_UI }} /> : null}
            </button>
          );
        })}
      </div>

      <div className={b.stage}>
        <p className={b.stageH}>
          <i aria-hidden="true" className={b.dot} />
          What we understood
        </p>
        <ul className={b.pills} aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            {pills.length === 0 ? (
              <motion.li key="none" className={b.none} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: dur }}>
                Nothing yet
              </motion.li>
            ) : (
              pills.map((pl, i) => (
                <motion.li
                  key={pl.key}
                  layout={!reduced}
                  className={b.pill}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: dur, ease: EASE_UI, delay: reduced ? 0 : i * 0.06 }}
                >
                  <small>{pl.label}</small>
                  {pl.value}
                </motion.li>
              ))
            )}
          </AnimatePresence>
        </ul>
        <p className={b.status} role="status" aria-live="polite">
          {sentence(dq)}
        </p>
        <div className={b.rules}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={mode} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.2 }}>
              {note}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
