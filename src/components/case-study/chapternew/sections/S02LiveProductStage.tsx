"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import g from "../chapternew.module.css";
import s from "./S02LiveProduct.module.css";
import { Seg } from "../Desk";
import { RollNumber, useAutoType, useCountUp } from "../motionKit";
import { EASE_UI, EASE_WIPE, T, useReducedMotionSafe } from "../motion";

/* Miniatures for the capability stage. Sample data only; each plays once on mount (the stage remounts per capability). */

const rise = (reduced: boolean, i: number) => ({
  initial: reduced ? false : ({ opacity: 0, y: 8 } as const),
  animate: { opacity: 1, y: 0 },
  transition: { duration: reduced ? 0 : 0.22, ease: EASE_UI, delay: reduced ? 0 : 0.1 + i * 0.06 },
});

/** Six pins; press one to see its sample price. */
function MapMini() {
  const reduced = useReducedMotionSafe();
  const [sel, setSel] = useState(2);
  const pins = [
    { x: 18, y: 30, p: "₹62 L" }, { x: 40, y: 58, p: "₹85 L" }, { x: 55, y: 28, p: "₹1.2 Cr" },
    { x: 72, y: 62, p: "₹74 L" }, { x: 84, y: 30, p: "₹96 L" }, { x: 30, y: 82, p: "₹58 L" },
  ];
  return (
    <div className={s.mapMini} role="group" aria-label="Sample map with six homes">
      <svg className={s.mapRoads} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 45 C 25 40, 45 55, 100 42" /><path d="M35 0 C 40 30, 55 60, 50 100" /><path d="M0 80 L100 70" />
      </svg>
      {pins.map((p, i) => (
        <motion.button
          key={i}
          type="button"
          className={s.pinBtn}
          data-on={sel === i || undefined}
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          aria-pressed={sel === i}
          aria-label={`Home ${i + 1}, ${p.p}`}
          onClick={() => setSel(i)}
          {...rise(reduced, i)}
        >
          <span className={s.pinTag}>{p.p}</span>
        </motion.button>
      ))}
    </div>
  );
}

function SearchMini() {
  const reduced = useReducedMotionSafe();
  const chips = ["Pune", "2 BHK", "Under ₹1.5 Cr"];
  return (
    <div className={s.miniCol}>
      <p className={s.sentence}>2BHK in Pune under 1.5Cr</p>
      <div className={s.chipRow} aria-label="What the search understood">
        {chips.map((c, i) => (
          <motion.span key={c} className={s.fChip} {...rise(reduced, i)}>{c}</motion.span>
        ))}
      </div>
    </div>
  );
}

const DRAFT = "Bright two bedroom flat on a quiet lane, ten minutes from the metro. East facing, with a covered parking space.";
function WriterMini() {
  const { shown, typing, restart } = useAutoType(DRAFT, { speed: 14 });
  return (
    <div className={s.miniCol}>
      <p className={s.draft} aria-label={DRAFT}>
        <span aria-hidden="true">{shown}</span>
        <span className={s.caret} data-on={typing || undefined} aria-hidden="true" />
      </p>
      <button type="button" className={g.textLink} onClick={restart}>Write it again</button>
    </div>
  );
}

function ScoreMini() {
  const reduced = useReducedMotionSafe();
  const n = useCountUp(62, { duration: 800 });
  const R = 44;
  return (
    <div className={s.scoreMini}>
      <svg viewBox="0 0 100 100" className={s.ring} aria-hidden="true">
        <circle cx="50" cy="50" r={R} className={s.ringBg} />
        <motion.circle
          cx="50" cy="50" r={R} className={s.ringFg} pathLength={1}
          initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 0.62 }}
          transition={{ duration: reduced ? 0 : 0.8, ease: EASE_WIPE }}
        />
      </svg>
      <p className={`${s.ringNum} ${g.num}`} aria-label="Sample quality score 62 out of 100"><RollNumber value={n} duration={120} /><span aria-hidden="true">/100</span></p>
    </div>
  );
}

function ConsentMini() {
  const [after, setAfter] = useState(false);
  return (
    <div className={s.miniCol}>
      <Seg
        label="Before or after the owner agrees"
        mode="pressed"
        value={after ? "after" : "before"}
        onChange={(v) => setAfter(v === "after")}
        options={[{ value: "before", label: "Before" }, { value: "after", label: "After" }]}
      />
      <p className={`${s.phoneLine} ${g.num}`} aria-live="polite">
        <span className={s.phoneK}>Phone</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={after ? "a" : "b"}
            initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: T.state, ease: EASE_UI }}
          >
            {after ? "+91 90000 00001" : "••••• •••••"}
          </motion.span>
        </AnimatePresence>
      </p>
    </div>
  );
}

const STEPS = ["Submitted", "Reviewed", "Live"];
function ReviewMini() {
  const reduced = useReducedMotionSafe();
  const [n, setN] = useState(reduced ? 3 : 0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (reduced) return;
    setN(0);
    const ids = [1, 2, 3].map((k) => window.setTimeout(() => setN(k), 350 * k));
    return () => ids.forEach(window.clearTimeout);
  }, [run, reduced]);
  return (
    <div className={s.miniCol}>
      <ol className={s.steps}>
        {STEPS.map((l, i) => (
          <li key={l} className={s.step} data-on={n > i || undefined}>
            <span className={s.stepDot} aria-hidden="true">{n > i ? "✓" : ""}</span>
            {l}
          </li>
        ))}
      </ol>
      <button type="button" className={g.textLink} onClick={() => setRun((r) => r + 1)}>Replay</button>
    </div>
  );
}

function ChatMini() {
  const reduced = useReducedMotionSafe();
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (reduced) return setSent(true);
    const id = window.setTimeout(() => setSent(true), 450);
    return () => window.clearTimeout(id);
  }, [reduced]);
  return (
    <div className={s.miniCol}>
      <p className={`${s.bubble} ${s.bubbleOut}`}>Call me on 98765 43210</p>
      <div aria-live="polite" className={s.bubbleSlot}>
        {sent && (
          <motion.p className={`${s.bubble} ${s.bubbleIn}`} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: EASE_UI }}>
            Call me on ••••• •••••
          </motion.p>
        )}
      </div>
      <button type="button" className={g.textLink} onClick={() => { setSent(false); window.setTimeout(() => setSent(true), reduced ? 0 : 250); }}>Send again</button>
    </div>
  );
}

function VerifiedMini() {
  const reduced = useReducedMotionSafe();
  const [n, setN] = useState(reduced ? 4 : 0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (reduced) return;
    setN(0);
    const ids = [1, 2, 3, 4].map((k) => window.setTimeout(() => setN(k), 300 + 60 * k * 3));
    return () => ids.forEach(window.clearTimeout);
  }, [run, reduced]);
  const code = ["4", "8", "1", "6"];
  return (
    <div className={s.miniCol}>
      <div className={s.codeRow} aria-label="Sample one-time code">
        {code.map((c, i) => (
          <span key={i} className={s.codeBox} data-on={n > i || undefined}>{n > i ? c : ""}</span>
        ))}
        <svg viewBox="0 0 24 24" className={s.tick} aria-hidden="true">
          <motion.path d="M5 12.5 L10 17.5 L19 7" initial={false} animate={{ pathLength: n >= 4 ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.25, ease: EASE_UI }} />
        </svg>
      </div>
      <p className={s.verifiedLine} aria-live="polite">{n >= 4 ? "Verified" : "Enter the code we text you"}</p>
      <button type="button" className={g.textLink} onClick={() => setRun((r) => r + 1)}>Replay</button>
    </div>
  );
}

export function CapabilityMini({ id }: { id: string }) {
  switch (id) {
    case "map": return <MapMini />;
    case "search": return <SearchMini />;
    case "writer": return <WriterMini />;
    case "score": return <ScoreMini />;
    case "consent": return <ConsentMini />;
    case "review": return <ReviewMini />;
    case "chat": return <ChatMini />;
    default: return <VerifiedMini />;
  }
}

