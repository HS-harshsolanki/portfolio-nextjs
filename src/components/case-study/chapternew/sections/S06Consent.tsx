"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionShell from "../SectionShell";
import { Reveal, SampleStamp, Seg } from "../Desk";
import { useInViewOnce } from "../motionKit";
import { EASE_WIPE, useReducedMotionSafe } from "../motion";
import s from "./S06Consent.module.css";
import c from "../chapternew.module.css";
import S06ConsentMachine from "./S06ConsentMachine";
import S06ConsentChat from "./S06ConsentChat";
import S06ConsentMatch from "./S06ConsentMatch";

type Tab = "contact" | "chat";
const TABS = [
  { value: "contact" as const, label: "Contact", controls: "trust-panel" },
  { value: "chat" as const, label: "Safe chat", controls: "trust-panel" },
];

const REVIEW = [
  { step: "Submitted", note: "The owner posts a listing." },
  { step: "Reviewed", note: "A person approves it, sends it back or removes it." },
  { step: "Live", note: "Only then can buyers find it." },
];

/** Review lane: one pass draws across the steps on first view, rests on Live, and each step is a button. */
function ReviewLane() {
  const reduced = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInViewOnce(ref, 0.5);
  const [active, setActive] = useState(REVIEW.length - 1);
  const manual = useRef(false);
  useEffect(() => {
    if (!seen || reduced) return;
    setActive(0);
    const ids = [window.setTimeout(() => !manual.current && setActive(1), 550), window.setTimeout(() => !manual.current && setActive(2), 1100)];
    return () => ids.forEach(window.clearTimeout);
  }, [seen, reduced]);
  const pick = (i: number) => {
    manual.current = true;
    setActive(i);
  };
  return (
    <div ref={ref} className={s.review}>
      <div className={s.rail} aria-hidden="true">
        <motion.span
          className={s.railFill}
          initial={false}
          animate={{ scaleX: active / (REVIEW.length - 1) }}
          transition={{ duration: reduced ? 0 : 0.55, ease: EASE_WIPE }}
        />
      </div>
      <ol className={s.lane} aria-label="Listing review">
        {REVIEW.map((r, i) => (
          <li key={r.step}>
            <button type="button" className={`${s.laneStep} ${c.press}`} data-on={i <= active || undefined} aria-pressed={i === active} onClick={() => pick(i)}>
              <span className={s.laneNum} aria-hidden="true">{i + 1}</span>
              <span className={s.laneT}>{r.step}</span>
              <span className={s.laneD}>{r.note}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Section 05, "Trust". Anchors for the capability map:
 *   #demo-consent  consent panel (Contact tab)
 *   #demo-chat     same panel, selects the Safe chat tab
 *   #demo-review   review note
 *   #demo-match    match score lab
 */
export default function S06Consent() {
  const [tab, setTab] = useState<Tab>("contact");
  const [pulse, setPulse] = useState<string | null>(null);

  const onHash = useCallback(() => {
    const h = window.location.hash.replace("#", "");
    if (h === "demo-chat") setTab("chat");
    else if (h === "demo-consent") setTab("contact");
    if (h === "demo-chat" || h === "demo-consent" || h === "demo-review") {
      setPulse(null);
      requestAnimationFrame(() => setPulse(h === "demo-chat" ? "demo-consent" : h));
      window.setTimeout(() => setPulse(null), 700);
    }
  }, []);

  useEffect(() => {
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [onHash]);

  return (
    <SectionShell
      id="consent"
      tone="cream"
      prose={[
        "Most listing sites hand your number to whoever asks. The people most at risk from an open number are the owners, so contact here is a handshake: the buyer asks, the owner decides, and only then do details change hands.",
        "The cost is one extra step for every buyer. I accepted it, because a marketplace that leaks numbers is the problem I set out to remove.",
      ]}
    >
      <div className={c.stackBlk}>
        <Reveal>
          <div id="demo-chat" className={s.anchor} aria-hidden="true" />
          <div id="demo-consent" className={`${c.cardDk} ${s.panel}`} data-pulse={pulse === "demo-consent" || undefined}>
            <SampleStamp />
            <div className={s.panelHead}>
              <h3 className={s.h3}>The <em>handshake</em></h3>
              <Seg options={TABS} value={tab} onChange={setTab} label="Trust demo" />
            </div>
            <div id="trust-panel" role="tabpanel" className={s.panelBody}>
              {tab === "contact" ? <S06ConsentMachine /> : <S06ConsentChat />}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div id="demo-match" className={s.block}>
            <h3 className={s.h3}>A match score a buyer can <em>read</em></h3>
            <p className={s.cap}>Rules, not a model. Change the preferences and watch the chip on the card move. Because the points are visible, so is the reason a home ranks where it does.</p>
            <S06ConsentMatch />
          </div>
        </Reveal>

        <Reveal>
          <div id="demo-review" className={s.block} data-pulse={pulse === "demo-review" || undefined}>
            <h3 className={s.h4}>Every listing is reviewed <em>before it goes live</em></h3>
            <ReviewLane />
            <p className={s.cap}>Users can also block and report each other, and every admin action is logged.</p>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
