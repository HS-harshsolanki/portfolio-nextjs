"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import s from "../chapternew.module.css";
import b from "./S03Browse.module.css";
import { SampleStamp } from "../Desk";
import { useAutoType, useInViewOnce } from "../motionKit";
import { useReducedMotionSafe } from "../motion";
import { fastParse, toPills } from "./S03BrowseLogic";
import { filterHomes } from "./S03BrowseData";
import S03BrowseParser from "./S03BrowseParser";
import S03BrowseToggle from "./S03BrowseToggle";

const AUTO = "2BHK in Pune under 1.5Cr";

/**
 * Shared state for the search demo: one sentence drives both the filters and the results.
 * The sentence types itself once on first view and stops at the first touch.
 */
export default function S03BrowseDemo() {
  const reduced = useReducedMotionSafe();
  const field = useRef<HTMLTextAreaElement>(null);
  const inView = useInViewOnce(field, 0.5);
  const auto = useAutoType(AUTO, { speed: 28, start: inView, cancelOnFocus: field });
  const [typed, setTyped] = useState<string | null>(null);
  const timer = useRef(0);
  const q = typed ?? auto.shown;

  // Chips and results follow the sentence after a 250ms pause.
  const [dq, setDq] = useState(q);
  useEffect(() => {
    if (reduced) return setDq(q);
    const t = window.setTimeout(() => setDq(q), 250);
    return () => window.clearTimeout(t);
  }, [q, reduced]);

  const parsed = useMemo(() => fastParse(dq), [dq]);
  const pills = useMemo(() => toPills(parsed), [parsed]);
  const homes = useMemo(() => filterHomes(parsed), [parsed]);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const edit = (v: string) => {
    window.clearInterval(timer.current);
    auto.cancel();
    setTyped(v);
  };
  /** Preset: types the sentence at 20ms a character (instant under reduced motion). */
  const typeInto = (text: string) => {
    window.clearInterval(timer.current);
    auto.cancel();
    if (reduced) return setTyped(text);
    setDq(text); // results answer the click straight away; the sentence types in behind them
    let i = 0;
    setTyped("");
    timer.current = window.setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) window.clearInterval(timer.current);
    }, 20);
  };

  return (
    <div className={`${s.plateFrame} ${s.plateDk} ${b.demo}`}>
      <SampleStamp />
      <S03BrowseParser q={q} dq={dq} pills={pills} fieldRef={field} onEdit={edit} onPreset={typeInto} />
      <S03BrowseToggle homes={homes} pills={pills} hasQuery={dq.trim().length > 0} />
    </div>
  );
}
