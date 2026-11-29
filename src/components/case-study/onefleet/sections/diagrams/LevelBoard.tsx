"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import d from "../dashboard.module.css";
import { Seg } from "../../Desk";
import { EASE_UI, T, cv, useReducedMotionSafe } from "../../motion";
import { DASH_SMALL_PRINT, LEVELS, LEVEL_IDS, WIDGET_MATRIX, widgetsAt, type LevelId } from "../../data";
import { useLevel } from "../../level";

const OPTIONS = LEVEL_IDS.map((id) => ({ value: id, label: LEVELS[id].name }));
const TILTS = [-0.6, 0.5, -0.3, 0.7, -0.5, 0.3, -0.7, 0.4, -0.2, 0.6, -0.4, 0.2, -0.5];

/**
 * Level board: the 13 widgets of the Widget map as native DOM tiles. The level store drives order
 * and presence. Tiles not at the level dim to .12 and say so in text. The board is decorative
 * (aria-hidden); the text list under it is the source of truth.
 */
export default function LevelBoard() {
  const [level, setLevel] = useLevel();
  const [showAll, setShowAll] = useState(false);
  const reduced = useReducedMotionSafe();
  const def = LEVELS[level];
  const idx = LEVEL_IDS.indexOf(level);
  const rows = [...WIDGET_MATRIX].sort((a, b) => Number(b[level].shown) - Number(a[level].shown));
  const present = widgetsAt(level);
  const total = WIDGET_MATRIX.length;
  const missing = total - present.length;
  const ease = reduced ? { duration: 0 } : { duration: T.move, ease: EASE_UI };

  return (
    <div className={d.board}>
      <div className={d.ctrls}>
        <Seg options={OPTIONS} value={level} onChange={(v: LevelId) => setLevel(v)} label="User level" mode="pressed" />
        <div className={d.sliderWrap}>
          <label htmlFor="of-level-slider" className={d.sliderLbl}>Choose a user level</label>
          <input
            id="of-level-slider"
            className={d.slider}
            type="range"
            min={0}
            max={LEVEL_IDS.length - 1}
            step={1}
            value={idx}
            aria-valuetext={def.name}
            style={cv({ "--p": `${(idx / (LEVEL_IDS.length - 1)) * 100}%` })}
            onChange={(e) => setLevel(LEVEL_IDS[Number(e.target.value)])}
          />
          <div className={d.stops} aria-hidden="true">
            {LEVEL_IDS.map((id) => (
              <span key={id}>{LEVELS[id].name}</span>
            ))}
          </div>
        </div>
        <button type="button" className={d.toggle} aria-pressed={showAll} onClick={() => setShowAll((v) => !v)}>
          Show all {total}
        </button>
      </div>

      <div aria-hidden="true">
        <div className={d.hero}>
          <p className={d.heroLbl}>Needs you today</p>
          <div className={d.heroSwap}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={level}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={reduced ? { duration: 0 } : { duration: T.ui, ease: EASE_UI }}
              >
                <p className={d.heroSentence}>{def.sentence}</p>
                <p className={d.answers}>
                  <b>Answers:</b>
                  {def.question}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <ul className={d.tiles} style={{ marginTop: 14 }}>
          {rows.map((r) => {
            const cell = r[level];
            const dim = !cell.shown && !showAll;
            return (
              <motion.li
                key={r.widget}
                layout="position"
                transition={{ layout: ease }}
                className={`${d.tile} ${!cell.shown ? d.tileOff : ""}`}
                animate={{ opacity: dim ? 0.12 : 1 }}
                initial={false}
              >
                <motion.div
                  className={d.tileIn}
                  style={cv({ "--tilt": `${TILTS[WIDGET_MATRIX.indexOf(r) % TILTS.length]}deg` })}
                  initial={false}
                  animate={{ scale: cell.shown ? 1 : 0.96 }}
                  transition={ease}
                >
                  <h4 className={d.tileName}>{r.widget}</h4>
                  <p className={d.tileTx}>{cell.shown ? cell.text : "Same widget, level data"}</p>
                  {cell.shown && cell.note ? <p className={d.tileNote}>{cell.note}</p> : null}
                  {!cell.shown ? (
                    <>
                      <span className={d.tag}>Not at this level</span>
                      {cell.note ? <p className={d.tileNote}>{cell.note}</p> : null}
                    </>
                  ) : null}
                </motion.div>
              </motion.li>
            );
          })}
        </ul>
      </div>

      <div>
        <p className={d.live} aria-live="polite">
          {showAll ? `All ${total} widgets shown. ${present.length} are in the ${def.name} view.` : `${def.name} view: ${present.length} widgets shown`}
        </p>
        <p className={d.names}>
          {present.map((r) => r.widget).join(", ")}.{missing ? ` Not at this level: ${WIDGET_MATRIX.filter((r) => !r[level].shown).map((r) => r.widget).join(", ")}.` : ""}
        </p>
      </div>

      <ul className={d.small} aria-label="Notes on the level board">
        {DASH_SMALL_PRINT.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p className={d.reading}>
        <span>One catalogue means one screen to talk about instead of four.</span>
      </p>
    </div>
  );
}
