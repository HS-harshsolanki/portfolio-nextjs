"use client";

import { useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { motion, useInView } from "framer-motion";
import c from "./scalefield.module.css";
import { InkPath } from "../../Desk";
import { EASE_UI, useReducedMotionSafe } from "../../motion";
import { SCALE } from "../../data";
import { DOTS, DOT_LIST, FRAME_D, FRAME_D2, H, HANDLE_D, TICKS_D, TRACK_D, TRACK_D2, W, handleX } from "./scalePaths";

const customersAt = (n: number) => (n >= DOTS ? `${SCALE.customers}` : n === 0 ? "0" : `${Math.round((n * SCALE.perDot) / 1000)}K`);
const valueText = (n: number) => `${n} of ${DOTS} dots, ${customersAt(n)} customers`;

export default function ScaleField() {
  const reduced = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(DOTS);
  // Bulk changes (buttons) ripple; dragging is instant.
  const [bulk, setBulk] = useState(false);

  const set = (v: number, isBulk = false) => {
    setBulk(isBulk);
    setN(Math.max(0, Math.min(DOTS, v)));
  };
  const onChange = (e: ChangeEvent<HTMLInputElement>) => set(Number(e.target.value));
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "PageUp" || e.key === "PageDown") {
      e.preventDefault();
      set(n + (e.key === "PageUp" ? 10 : -10));
    }
  };

  const hx = handleX(n);
  const dotT = (i: number) => ({
    duration: reduced ? 0 : 0.28,
    ease: EASE_UI,
    delay: reduced || !bulk ? 0 : Math.min(Math.abs(i - (n === DOTS ? 0 : DOTS - 1)) * 0.012, 0.7),
  });

  return (
    <figure className={c.fig} aria-label="Scale field: one hundred dots, each standing for 5,000 customers">
      <div className={c.head}>
        <span className={c.big}>{customersAt(n)}</span>
        <span className={c.unit}>customers</span>
        <span className={c.dots}>
          {n} of {DOTS} dots. One dot is {SCALE.perDot.toLocaleString("en-GB")} customers.
        </span>
      </div>

      <div ref={ref} className={c.stage}>
        <svg className={c.svg} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
          <InkPath d={FRAME_D} play={seen} dur={1} width={2.2} />
          <InkPath d={FRAME_D2} play={seen} dur={1.2} width={1.6} opacity={0.3} delay={0.1} />
          <InkPath d={TRACK_D} play={seen} dur={0.9} delay={0.2} />
          <InkPath d={TRACK_D2} play={seen} dur={0.9} delay={0.3} width={1.6} opacity={0.3} />
          <InkPath d={TICKS_D} play={seen} dur={0.6} delay={0.5} width={1.8} opacity={0.6} />
          {DOT_LIST.map((d) => (
            <g key={d.i}>
              <path className={c.ring} d={d.ring} />
              <motion.path
                className={c.blob}
                d={d.blob}
                initial={false}
                animate={{ opacity: d.i < n ? 1 : 0, scale: d.i < n ? 1 : 0.6 }}
                transition={dotT(d.i)}
              />
            </g>
          ))}
          <motion.g initial={false} animate={{ x: hx }} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 30 }}>
            <path className={c.handle} d={HANDLE_D} />
          </motion.g>
        </svg>
        <span className={c["ring-focus"]} aria-hidden="true" />
        <input
          className={c.range}
          type="range"
          min={0}
          max={DOTS}
          step={1}
          value={n}
          onChange={onChange}
          onKeyDown={onKey}
          aria-label="Scrub the scale field"
          aria-valuetext={valueText(n)}
        />
      </div>

      <div className={c.row}>
        <button type="button" className={c.btn} aria-disabled={n === DOTS} onClick={() => n !== DOTS && set(DOTS, true)}>
          Fill to {SCALE.customers}
        </button>
        <button type="button" className={c.btn} aria-disabled={n === 0} onClick={() => n !== 0 && set(0, true)}>
          Reset
        </button>
        <span className={c.hint}>Drag the red bracket, or use the arrow keys.</span>
      </div>
    </figure>
  );
}
