"use client";

import { useId, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Chip, Footnote, InkPath } from "../../Desk";
import { HIERARCHY, LEVELS, LEVEL_IDS, LADDER_FOOTNOTE, ROLES, type LevelId } from "../../data";
import { useLevel } from "../../level";
import { EASE_UI, T, useReducedMotionSafe } from "../../motion";
import c from "./ladder.module.css";
import { BOX_H, BOX_W, LADDER_H, LADDER_W, arrowPaths, boxPaths } from "./paths";

const HINT = "Choose a level to see the question it answers.";

export default function LadderDiagram() {
  const reduced = useReducedMotionSafe();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-80px" });
  const [, setStore] = useLevel();
  // Issuer is selected by default so the first view shows a highlighted node and its question.
  const [picked, setPicked] = useState<LevelId | null>("issuer");
  const [peek, setPeek] = useState<LevelId | null>(null);
  const hot = peek ?? picked;

  const choose = (id: LevelId) => {
    setPicked(id);
    setStore(id);
  };

  return (
    <div ref={ref} className={c.wrap}>
      <div className={c.fig}>
        <svg className={c.svg} viewBox={`0 0 ${LADDER_W} ${LADDER_H}`} aria-hidden="true" focusable="false">
          <defs>
            <pattern id={`${uid}h`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="9" stroke="#252222" strokeWidth="1.4" strokeOpacity="0.28" />
            </pattern>
          </defs>
          {HIERARCHY.map((name, i) => {
            const bp = boxPaths[i];
            const level = i < 4 ? (LEVEL_IDS[i] as LevelId) : null;
            const on = level !== null && hot === level;
            return (
              <motion.g
                key={name}
                className={level ? c.box : undefined}
                initial={false}
                onPointerEnter={level ? (e) => e.pointerType === "mouse" && setPeek(level) : undefined}
                onPointerLeave={level ? () => setPeek(null) : undefined}
                onClick={level ? () => choose(level) : undefined}
              >
                <motion.path
                  d={bp.main}
                  fill={`url(#${uid}h)`}
                  stroke="none"
                  initial={false}
                  animate={{ opacity: on ? 1 : 0 }}
                  transition={reduced ? { duration: 0 } : { duration: T.ui, ease: EASE_UI }}
                />
                <rect x={bp.cx - BOX_W / 2} y={bp.cy - 8 - BOX_H / 2} width={BOX_W} height={BOX_H} fill="#f7f7ef" fillOpacity="0" />
                <InkPath d={bp.main} play={seen} delay={i * 0.28} dur={0.6} />
                <motion.path
                  d={bp.second}
                  fill="none"
                  stroke="#252222"
                  strokeWidth={on ? 2.4 : 1.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={false}
                  animate={{ opacity: on ? 0.9 : 0.22 }}
                  transition={reduced ? { duration: 0 } : { duration: T.ui, ease: EASE_UI }}
                />
                <motion.text
                  x={bp.cx}
                  y={bp.cy}
                  textAnchor="middle"
                  fill="#252222"
                  className={c.label}
                  data-card={name === "card" || undefined}
                  fontSize={name === "card" ? 22 : 24}
                  fontStyle={name === "card" ? "italic" : "normal"}
                  fontWeight={500}
                  style={{ fontFamily: "var(--serif)" }}
                  initial={reduced || name === "card" ? false : { opacity: 0 }}
                  animate={{ opacity: seen || reduced || name === "card" ? 1 : 0 }}
                  transition={{ duration: T.ui, delay: i * 0.28 + 0.3 }}
                >
                  {name}
                </motion.text>
              </motion.g>
            );
          })}
          {arrowPaths.map((a, i) => (
            <g key={i}>
              <InkPath d={a.shaft} play={seen} delay={i * 0.28 + 0.45} dur={0.5} verm={i === 2} />
              <InkPath d={a.head} play={seen} delay={i * 0.28 + 0.85} dur={0.2} verm={i === 2} />
            </g>
          ))}
        </svg>
      </div>

      <div className={c.panel}>
        <div role="group" aria-label="Choose a login level" className={c.btns}>
          {LEVEL_IDS.map((id) => (
            <button
              key={id}
              type="button"
              className={c.btn}
              aria-pressed={picked === id}
              data-hot={hot === id || undefined}
              onClick={() => choose(id)}
            >
              <span className={c.btnName}>{LEVELS[id].name}</span>
            </button>
          ))}
        </div>
        <div className={c.answer} aria-live="polite">
          <span className="landing-label">{hot ? `${LEVELS[hot].name} answers` : "Answers"}</span>
          <motion.p
            key={hot ?? "none"}
            className={c.q}
            data-empty={!hot || undefined}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: T.swap, ease: EASE_UI }}
          >
            {hot ? LEVELS[hot].question : HINT}
          </motion.p>
          {hot && LEVELS[hot].gloss.startsWith("The prototype") && <p className={c.gloss}>{LEVELS[hot].gloss}</p>}
        </div>
        <div className={c.roles}>
          <span className="landing-label">Roles in the prototype</span>
          <ul className={c.roleList}>
            {ROLES.map((r, i) => (
              <li key={r}>
                <Chip tilt={i % 2 ? 1.5 : -1.5} tone="ghost">
                  {r}
                </Chip>
              </li>
            ))}
          </ul>
        </div>
        <Footnote>{LADDER_FOOTNOTE}</Footnote>
      </div>
    </div>
  );
}
