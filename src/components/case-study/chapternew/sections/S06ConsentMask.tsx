"use client";

import { useEffect, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import s from "./S06Consent.module.css";
import { EASE_LIFT, useReducedMotionSafe } from "../motion";

// Placeholders, not real people or numbers.
const OWNER = { name: "Sample owner", phone: "+91 90000 00001", email: "owner@example.com" };
const BUYER = { name: "Sample buyer", phone: "+91 90000 00002", email: "buyer@example.com" };

const CHAR_MS = 30;
const mask = (v: string, upTo: number) => Array.from(v).map((ch, i) => (i < upTo || ch === " " ? ch : "•")).join("");

/** Dots resolve to the real characters left to right (30ms each) on share. Re-masking is instant. */
function useResolved(value: string, shown: boolean): string {
  const reduced = useReducedMotionSafe();
  const [n, setN] = useState(shown ? value.length : 0);
  useEffect(() => {
    if (!shown) return setN(0);
    if (reduced) return setN(value.length);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i >= value.length) window.clearInterval(id);
    }, CHAR_MS);
    return () => window.clearInterval(id);
  }, [shown, value, reduced]);
  return shown ? mask(value, n) : mask(value, 0);
}

function Field({ label, value, shown }: { label: string; value: string; shown: boolean }) {
  const text = useResolved(value, shown);
  return (
    <div className={s.field}>
      <span className={s.fl}>{label}</span>
      <span className={s.fv}>
        <span className="sr-only">{shown ? value : `${label} hidden until the owner shares`}</span>
        <span aria-hidden="true" className={shown ? s.shown : s.masked} data-resolved={text === value || undefined}>{text}</span>
      </span>
    </div>
  );
}

function Card({ who, title, other, on, tick }: { who: string; title: string; other: typeof OWNER; on: boolean; tick: number }) {
  const reduced = useReducedMotionSafe();
  const controls = useAnimationControls();
  useEffect(() => {
    if (tick > 0 && !reduced) controls.start({ y: [0, -2, 0], transition: { duration: 0.22, ease: EASE_LIFT } });
  }, [tick, reduced, controls]);
  return (
    <motion.div className={s.card} data-on={on || undefined} animate={controls}>
      <p className={s.cardH}>{who}</p>
      <p className={s.cardT}>{title}</p>
      <Field label="Phone" value={other.phone} shown={on} />
      <Field label="Email" value={other.email} shown={on} />
    </motion.div>
  );
}

/** What each side sees. `shared` flips both cards; `tick` lifts both by 2px whenever the state changes. */
export default function S06ConsentMask({ shared, tick = 0 }: { shared: boolean; tick?: number }) {
  return (
    <div className={s.cards}>
      <Card who="Buyer's screen" title="Owner's contact" other={OWNER} on={shared} tick={tick} />
      <Card who="Owner's screen" title="Buyer's contact" other={BUYER} on={shared} tick={tick} />
    </div>
  );
}
