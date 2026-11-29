"use client";

import { AnimatePresence, motion } from "framer-motion";
import g from "../../chapternew.module.css";
import s from "../S02LiveProduct.module.css";
import { LANES } from "../S02LiveProductData";
import { T, EASE_UI, useReducedMotionSafe } from "../../motion";

/**
 * How it fits: four lanes that double as a selector. Choosing one lights the capabilities it powers in the dock
 * (state is held by the section). Press the same lane again to clear. Rules sit in plain code, not in the model.
 */
export default function S02LiveProductFit({ lane, onLane }: { lane: number | null; onLane: (i: number | null) => void }) {
  const reduced = useReducedMotionSafe();
  const current = lane === null ? null : LANES[lane];
  return (
    <figure className={`${g.card} ${s.fit}`}>
      <figcaption className={g.cardHead}>
        <span>How it fits together</span>
        <span className={s.fitHint}>Pick a lane</span>
      </figcaption>
      <ol className={s.lanes}>
        {LANES.map((l, i) => {
          const on = lane === i;
          return (
            <li key={l.name} className={s.laneLi}>
              <button type="button" className={s.lane} aria-pressed={on} onClick={() => onLane(on ? null : i)}>
                <span className={`${s.laneNum} ${g.num}`} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className={s.laneName}>{l.name}</span>
                <span className={s.laneTools}>{l.tools}</span>
                <span className={s.laneJob}>{l.job}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className={s.laneCap} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={lane ?? "none"}
            className={s.laneCapP}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: reduced ? 0 : T.lift, ease: EASE_UI }}
          >
            {current ? (
              <>
                <b>{current.name}.</b> {current.caption} <span className={s.laneCount}>Lights {current.powers.length} of 8 below.</span>
              </>
            ) : (
              "Pick a lane to dim the capabilities below that it does not power."
            )}
          </motion.p>
        </AnimatePresence>
      </div>
      <p className={s.fitNote}>Scoring, matching and consent are plain code. Claude drafts and interprets; it never decides.</p>
    </figure>
  );
}
