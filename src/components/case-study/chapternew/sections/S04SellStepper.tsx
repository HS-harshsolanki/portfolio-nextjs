"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import v from "./S04Sell.module.css";
import { EASE_UI, T, useReducedMotionSafe } from "../motion";
import { STEPS, STEP_MOCKS } from "./S04SellData";

const STEP_MS = 2400;

function StepMockView({ id }: { id: (typeof STEPS)[number]["id"] }) {
  const m = STEP_MOCKS[id];
  if (m.kind === "photos") {
    return (
      <div className={v.mkPhotos}>
        <div className={v.mkGrid}>
          {Array.from({ length: m.total }, (_, k) => (
            <span key={k} className={k < m.filled ? v.mkPh : `${v.mkPh} ${v.mkPhEmpty}`} />
          ))}
        </div>
        <p className={v.mkCount}>{m.filled} of {m.total} photos</p>
      </div>
    );
  }
  if (m.kind === "review") {
    return (
      <div className={v.mkReview}>
        <p className={v.mkTitle}>{m.title}</p>
        <ul className={v.mkFacts}>{m.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        <span className={v.mkPublish}>Publish</span>
      </div>
    );
  }
  return (
    <div className={v.mkRows}>
      {m.rows.map((r) => (
        <div key={r.label} className={v.mkRow}>
          <span className={v.mkLbl}>{r.label}</span>
          {r.value && <span className={v.mkVal}>{r.value}</span>}
          {r.chips && (
            <span className={v.mkChips}>
              {r.chips.map((c, k) => <span key={c} className={k === r.picked ? `${v.mkChip} ${v.mkChipOn}` : v.mkChip}>{c}</span>)}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function S04SellStepper() {
  const reduced = useReducedMotionSafe();
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (reduced || !auto || !inView || held) return;
    const id = setInterval(() => setI((n) => (n + 1) % STEPS.length), STEP_MS);
    return () => clearInterval(id);
  }, [reduced, auto, inView, held]);

  const step = STEPS[i];
  return (
    <div ref={ref} className={v.st} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <ol className={v.stNav} aria-label="The six steps">
        {STEPS.map((x, k) => (
          <li key={x.id}>
            <button type="button" className={v.stBtn} aria-current={k === i ? "step" : undefined} onClick={() => { setAuto(false); setI(k); }}>
              <span className={v.stNum}>{k + 1}</span>
              <span className={v.stLbl}>{x.label}</span>
              <span className="sr-only">{`Step ${k + 1}: ${x.label}`}</span>
            </button>
          </li>
        ))}
      </ol>
      <span className={v.stTrack} aria-hidden="true">
        <motion.span className={v.stFill} initial={false} animate={{ width: `${((i + 1) / STEPS.length) * 100}%` }} transition={{ duration: reduced ? 0 : T.ui, ease: EASE_UI }} />
      </span>
      <div className={v.stMock} aria-hidden="true">
        <motion.div key={step.id} initial={reduced ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : T.ui, ease: EASE_UI }}>
          <StepMockView id={step.id} />
        </motion.div>
      </div>
      <p className={v.stNote}><b>{step.label}</b> {step.note}</p>
    </div>
  );
}
