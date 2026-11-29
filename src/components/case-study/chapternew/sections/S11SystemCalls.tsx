"use client";

import type { MouseEvent } from "react";
import g from "../chapternew.module.css";
import { RevealGroup, RevealItem } from "../motionKit";
import { useReducedMotionSafe } from "../motion";
import { LEARNINGS } from "./S11SystemData";
import s from "./S11System.module.css";

/** What I learned: three lessons, each with its reason and a link back to the demo that shows it. */
export default function S11SystemCalls() {
  const reduced = useReducedMotionSafe();

  const goTo = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    if (reduced || typeof el.animate !== "function") return;
    // One 600ms outline pulse on arrival, so the eye lands on the section.
    el.animate(
      [
        { outline: "2px solid rgba(228,87,46,0)", outlineOffset: "-8px" },
        { outline: "2px solid rgba(228,87,46,.9)", outlineOffset: "-8px", offset: 0.35 },
        { outline: "2px solid rgba(228,87,46,0)", outlineOffset: "-8px" },
      ],
      { duration: 600, delay: 350, easing: "ease-out" },
    );
  };

  return (
    <div className={s.blk}>
      <h3 className={s.h3}>What I learned</h3>
      <RevealGroup as="ol" className={`${g.cols3} ${s.calls}`}>
        {LEARNINGS.map((c, i) => (
          <RevealItem as="li" i={i} key={c.t} className={s.callItem}>
            <div className={`${g.card} ${g.lift} ${s.callCard}`}>
              <span className={g.cardHead}>{`0${i + 1}`}</span>
              <b>{c.t}</b>
              <span className={s.why}>{c.why}</span>
              <a className={`${g.textLink} ${g.textLinkSm} ${s.see}`} href={`#${c.target}`} onClick={goTo(c.target)}>
                {c.seeIt} <span aria-hidden="true" className={s.arrow}>→</span>
              </a>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
