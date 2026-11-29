"use client";

import { useRef, useState, type CSSProperties } from "react";
import { motion, useInView } from "framer-motion";
import s from "../../rp.module.css";
import d from "./drift.module.css";
import { Chip, Pin, Seg } from "../../Desk";
import { EASE_SPRING, EASE_UI, STAG, T, useReducedMotionSafe } from "../../motion";
import { PROBLEM, RULE_GROUPS } from "../../data";

type Mode = "copy" | "ref";
const CARDS = 6;
const TILTS = [-1.2, 0.8, -0.6, 0.9, -1, 0.6];
const COLS = [50, 150, 250];
const GROUP_NAMES = RULE_GROUPS.map((g) => g.name.toLowerCase());

/** Gentle S-curve from the profile (centre of the strip) to a card column. Seeded wobble, no randomness. */
const wob = (i: number) => (i % 2 ? -3 : 3) + (i % 3);
const topTether = (i: number) => `M150 44 C${150 + wob(i)} 24 ${COLS[i % 3] - wob(i)} 20 ${COLS[i % 3]} 0`;
const botTether = (i: number) => `M150 0 C${150 - wob(i)} 20 ${COLS[i % 3] + wob(i)} 24 ${COLS[i % 3]} 44`;

function Pips({ changed, reduced, delay = 0 }: { changed: ReadonlySet<number>; reduced: boolean; delay?: number }) {
  return (
    <span className={d.pips} aria-hidden="true">
      {RULE_GROUPS.map((g, i) => (
        <motion.i
          key={g.id}
          className={d.pip}
          data-changed={changed.has(i)}
          initial={false}
          animate={changed.has(i) && !reduced ? { scale: [1, 1.55, 1] } : { scale: 1 }}
          transition={{ duration: reduced ? 0 : T.swap, ease: EASE_SPRING, times: [0, 0.4, 1], delay: reduced ? 0 : delay }}
        />
      ))}
    </span>
  );
}

export default function DriftDiagram() {
  const reduced = useReducedMotionSafe();
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { once: true, amount: 0.25 });
  const [mode, setMode] = useState<Mode>("copy");
  /** Copy mode: edits[i] is the rule group changed on card i's own copy. Reference mode: groups changed on the one profile. */
  const [edits, setEdits] = useState<number[]>([]);
  const [said, setSaid] = useState("");

  const max = mode === "copy" ? CARDS : RULE_GROUPS.length;
  const n = edits.length;
  const done = n >= max;

  const change = (m: Mode) => {
    setMode(m);
    setEdits([]);
    setSaid(m === "copy" ? "Copy the rule. Six cards each hold their own copy of one rule." : "Reference one profile. Six cards point at one profile.");
  };
  const edit = () => {
    if (done) return;
    const g = n % RULE_GROUPS.length;
    const next = [...edits, g];
    setEdits(next);
    setSaid(
      mode === "copy"
        ? `Edited the ${GROUP_NAMES[g]} rule on card ${n + 1} only. ${next.length} of 6 copies now differ from the original.`
        : `Edited the ${GROUP_NAMES[g]} rule on the profile. All six cards changed together.`
    );
  };
  const reset = () => {
    setEdits([]);
    setSaid("Edits cleared.");
  };

  const profileChanged = new Set(mode === "ref" ? edits : []);
  const cardChanged = (i: number): ReadonlySet<number> => (mode === "copy" ? new Set(edits[i] !== undefined ? [edits[i]] : []) : new Set(edits));
  const differs = (i: number) => mode === "copy" && edits[i] !== undefined;
  const differing = mode === "copy" ? n : 0;

  const readout =
    mode === "copy"
      ? n === 0
        ? "Six cards, six copies of one rule. They match for now."
        : `${differing} of 6 copies now differ. The other ${CARDS - differing} were not touched.`
      : n === 0
        ? "Six cards point at one profile."
        : `One edit, and all six cards changed together.`;

  const tether = (i: number, bottom: boolean) => (
    <motion.path
      key={`${mode}-${i}`}
      className={d.tl}
      d={bottom ? botTether(i) : topTether(i)}
      vectorEffect="non-scaling-stroke"
      strokeDasharray={mode === "copy" ? "3 7" : undefined}
      opacity={mode === "copy" ? 0.4 : 1}
      initial={reduced ? false : { pathLength: 0 }}
      animate={reduced || inView ? { pathLength: 1 } : { pathLength: 0 }}
      transition={{ duration: reduced ? 0 : T.line, ease: EASE_UI, delay: reduced ? 0 : (bottom ? 3 + i % 3 : i) * STAG.base }}
    />
  );

  const card = (i: number) => (
    <div
      key={i}
      className={d.tok}
      data-differs={differs(i)}
      style={{ "--tilt": `${TILTS[i]}deg` } as CSSProperties}
    >
      <span className={d.name}>Card {i + 1}</span>
      <Pips changed={cardChanged(i)} reduced={reduced} delay={mode === "ref" ? (i % 3) * STAG.base + (i > 2 ? STAG.base * 3 : 0) : 0} />
      <span className={d.src}>{mode === "ref" ? "from the profile" : differs(i) ? "differs" : "own copy"}</span>
    </div>
  );

  return (
    <figure className={d.frame} role="group" aria-labelledby="drift-title" aria-describedby="drift-keys">
      <div className={d.head}>
        <h4 id="drift-title" className={d.title}>Copy or reference</h4>
        <Seg
          mode="pressed"
          label="How the rule reaches six cards"
          value={mode}
          onChange={change}
          className={d.seg2}
          options={[
            { value: "copy", label: PROBLEM.diagram.copyLabel },
            { value: "ref", label: PROBLEM.diagram.refLabel },
          ]}
        />
      </div>

      <div className={d.controls}>
        <button type="button" className={`${s.pill} ${d.edit}`} onClick={edit} disabled={done}>
          {PROBLEM.diagram.editLabel}
        </button>
        <button type="button" className={d.reset} hidden={n === 0} onClick={reset}>
          Start again
        </button>
        <span className={d.costSlot}>
          {mode === "ref" && n > 0 && (
            <motion.span key="cost" initial={reduced ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : T.ui, ease: EASE_SPRING }}>
              <Chip tone="ink" tilt={-1.5}>{PROBLEM.diagram.cost}</Chip>
            </motion.span>
          )}
        </span>
      </div>

      <p className={d.readout} aria-hidden="true">{readout}</p>
      <span className={d.vh} role="status" aria-live="polite">{said}</span>

      <div className={d.stage} ref={stage} aria-hidden="true">
        <div className={d.row}>{[0, 1, 2].map(card)}</div>
        <svg className={d.tether} viewBox="0 0 300 44" preserveAspectRatio="none" focusable="false">
          {[0, 1, 2].map((i) => tether(i, false))}
        </svg>
        <div className={d.profile} data-mode={mode}>
          {mode === "ref" && <Pin className={d.pin} />}
          <span className={d.name}>{mode === "ref" ? "One profile" : "The rule you typed first"}</span>
          <Pips changed={profileChanged} reduced={reduced} />
          <span className={d.src}>{mode === "ref" ? "Six cards point here" : "Nothing links the copies back"}</span>
        </div>
        <svg className={d.tether} viewBox="0 0 300 44" preserveAspectRatio="none" focusable="false">
          {[3, 4, 5].map((i) => tether(i, true))}
        </svg>
        <div className={d.row}>{[3, 4, 5].map(card)}</div>
      </div>

      <p id="drift-keys" className={d.keys}>
        Each card shows five squares, one per rule group, left to right: {RULE_GROUPS.map((g) => g.name.toLowerCase()).join(", ")}. A round orange square is a changed rule.
      </p>
    </figure>
  );
}
