"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import s from "../rp.module.css";
import p from "./Problem.module.css";
import SectionShell from "../SectionShell";
import { Chip, Footnote, Reveal, Tape } from "../Desk";
import { PROBLEM } from "../data";
import { EASE_OUT_EXPO, T, useReducedMotionSafe } from "../motion";
import { motion } from "framer-motion";
import DriftDiagram from "./diagrams/DriftDiagram";

/** Seeded hand-drawn underline for the slip. */
const SLIP_LINE = "M2 8 C60 3 120 11 190 6 S320 9 396 5";

export default function Problem() {
  const reduced = useReducedMotionSafe();
  const lineRef = useRef<SVGSVGElement>(null);
  const lineIn = useInView(lineRef, { once: true, amount: 0.6 });
  const TILTS = [-1.5, 1, -0.8, 1.2];
  const gapFirst = PROBLEM.orderForm.gap.split(". ")[0].replace(/\.$/, "") + ".";

  return (
    <SectionShell id="problem" headline="A restriction is a promise about money,|and it was set *one card* at a time" prose={PROBLEM.prose}>
      <div className={p.stack}>
        <Reveal className={p.slipWrap}>
          <figure className={p.slip}>
            <Tape className={p.slipTape} />
            <blockquote className={p.slipQuote}>{PROBLEM.slip}</blockquote>
            <svg ref={lineRef} className={p.slipLine} viewBox="0 0 400 14" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <motion.path
                d={SLIP_LINE}
                fill="none"
                stroke="#E4572E"
                strokeWidth={2.4}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={reduced ? false : { pathLength: 0 }}
                animate={reduced || lineIn ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: T.draw * 0.6, delay: 0.3, ease: EASE_OUT_EXPO }}
              />
            </svg>
            <figcaption className={p.slipSrc}>{PROBLEM.slipSource}</figcaption>
          </figure>
        </Reveal>

        <Reveal className={`${s.card} ${p.form}`}>
          <h3 className={p.formTitle}>The per-card order form</h3>
          <div className={p.cols}>
            <div>
              <p className={p.colHead}>What it asks</p>
              <ul className={p.has}>
                {PROBLEM.orderForm.has.map((h) => (
                  <li key={h}>
                    <i className={p.dot} aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={p.colHead}>What it has no field for</p>
              <ul className={p.miss}>
                {PROBLEM.orderForm.missing.map((m, i) => (
                  <li key={m}>
                    <Chip tone="ghost" tilt={TILTS[i % TILTS.length]}>{m}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className={p.gap}>
            <span>{gapFirst}</span>
          </p>
          <p className={p.evidence}>{PROBLEM.evidence}</p>
        </Reveal>

        <Reveal>
          <DriftDiagram />
          <Footnote>Schematic.</Footnote>
        </Reveal>
      </div>
    </SectionShell>
  );
}
