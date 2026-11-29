"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import g from "../chapternew.module.css";
import s from "./S02LiveProduct.module.css";
import { RevealGroup, RevealItem } from "../motionKit";
import { SampleStamp } from "../Desk";
import { EASE_UI, useReducedMotionSafe } from "../motion";
import { CAPABILITIES, LANES } from "./S02LiveProductData";
import { jumpTo } from "./S02LiveProductJump";
import { CapabilityMini } from "./S02LiveProductStage";

const COLS = 4;

/** Capability dock: eight tabs, one shared stage that swaps a small sample of the selected capability. */
export default function S02LiveProductMap({ lane, onLane }: { lane: number | null; onLane?: (i: number | null) => void }) {
  const reduced = useReducedMotionSafe();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const lit = lane === null ? null : LANES[lane].powers;
  const cap = CAPABILITIES[active];

  const go = (i: number) => {
    setActive(i);
    refs.current[i]?.focus();
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = CAPABILITIES.length;
    const t =
      e.key === "ArrowRight" ? (i + 1) % n :
      e.key === "ArrowLeft" ? (i - 1 + n) % n :
      e.key === "ArrowDown" ? (i + COLS < n ? i + COLS : i) :
      e.key === "ArrowUp" ? (i - COLS >= 0 ? i - COLS : i) :
      e.key === "Home" ? 0 :
      e.key === "End" ? n - 1 : -1;
    if (t < 0) return;
    e.preventDefault();
    go(t);
  };
  const jump = () => {
    jumpTo(cap.to, reduced);
    /* Let sibling sections react (for example the Safe chat tab), even when the hash is unchanged. */
    const old = window.location.href;
    window.history.replaceState(null, "", `#${cap.to[0]}`);
    window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL: old, newURL: window.location.href }));
  };

  return (
    <div id="capability-map" className={s.dock}>
      <RevealGroup className={s.map}>
        {lane !== null && (
          <div className={s.laneBar}>
            <p className={s.laneBarP}>Showing what the {LANES[lane].name} lane powers. The rest are dimmed but still open.</p>
            <button type="button" className={`${g.textLink} ${s.showAll}`} onClick={() => onLane?.(null)}>Show all</button>
          </div>
        )}
        <div role="tablist" aria-label="Eight things the product does" className={s.tabs}>
          {CAPABILITIES.map((c, i) => {
            const on = i === active;
            const dim = lit !== null && !lit.includes(c.id);
            return (
              <RevealItem key={c.id} i={Math.floor(i / COLS)} className={s.tabWrap}>
                <button
                  ref={(el) => { refs.current[i] = el; }}
                  type="button"
                  role="tab"
                  id={`cap-tab-${c.id}`}
                  aria-selected={on}
                  aria-controls="cap-stage"
                  tabIndex={on ? 0 : -1}
                  data-dim={dim || undefined}
                  className={`${g.card} ${s.tab}`}
                  onClick={() => go(i)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  <span className={`${s.tNum} ${g.num}`} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.tTitle}>{c.title}</span>
                  {dim && <span className={s.srOnly}>, not powered by the {LANES[lane as number].name} lane</span>}
                </button>
              </RevealItem>
            );
          })}
        </div>
      </RevealGroup>

      <div id="cap-stage" role="tabpanel" aria-labelledby={`cap-tab-${cap.id}`} className={`${g.plateFrame} ${s.stage}`} tabIndex={0}>
        <SampleStamp>Sample data</SampleStamp>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={cap.id}
            className={s.stageIn}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.2, ease: EASE_UI } }}
            exit={reduced ? undefined : { opacity: 0, y: -6, transition: { duration: 0.12, ease: EASE_UI } }}
          >
            <div className={s.stageText}>
              <p className={g.eyebrow}>{String(active + 1).padStart(2, "0")} · {cap.title}</p>
              <p className={s.stageBenefit}>{cap.benefit}</p>
              <button type="button" className={g.textLink} onClick={jump}>Jump to the full demo ↓</button>
            </div>
            <div className={s.stageMini}>
              <CapabilityMini id={cap.id} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
