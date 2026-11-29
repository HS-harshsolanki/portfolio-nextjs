"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionShell from "../SectionShell";
import { Reveal } from "../Desk";
import { EASE_UI, STAG, T, useReducedMotionSafe } from "../motion";
import { GAPS, GAPS_COMPONENTS } from "../data";
import of from "../of.module.css";
import g from "./gaps.module.css";

const OPEN_TEXT: Record<string, string> = {
  Breadcrumb: "bpCore has no breadcrumb component yet. Proposed addition, alongside Chip and Tag.",
  "Entity icons for CLE and IAG": "Open. The prototype uses interim icons for CLE and IAG until the final set is chosen.",
};
const GAPS_NOTE_TEXT = "The prototype hero uses the bpCore green token.";
const openText = (name: string, fallback: string) => OPEN_TEXT[name] ?? fallback;

const CARDS = GAPS.slice(0, 4);
const MORE = GAPS.slice(4);

function Face({ on, reduced, children }: { on: boolean; reduced: boolean; children: React.ReactNode }) {
  return (
    <motion.span
      className={`${g.face} ${on ? "" : g.faceOff}`}
      initial={false}
      animate={{ opacity: on ? 1 : 0, y: on ? 0 : 8 }}
      transition={reduced ? { duration: 0 } : { duration: T.ui, ease: EASE_UI }}
    >
      {children}
    </motion.span>
  );
}

export default function Gaps() {
  const reduced = useReducedMotionSafe();
  const [backs, setBacks] = useState<Record<string, boolean>>({});
  const all = CARDS.every((c) => backs[c.name]);
  const toggle = (name: string) => setBacks((b) => ({ ...b, [name]: !b[name] }));
  const setAll = () => setBacks(Object.fromEntries(CARDS.map((c) => [c.name, !all])));

  return (
    <SectionShell
      id="gaps"
      headline="Prototyping *shows what the system lacks*."
      tone="green"
      prose={[
        "My gap analysis compares the components the search and transactions prototypes use with what bpCore has, and lists six places with no component yet: Breadcrumb, a removable FilterChip, a ChoiceChip, a SearchResultRow, a search results panel and entity icons for CLE and IAG. These are gaps I found and logged for the bpCore roadmap, and they cover those two prototypes only. bpCore has its own case study.",
      ]}
    >
      <div className={g.toolbar}>
        <p className="landing-label" id="gaps-label" style={{ margin: 0 }}>Component gaps found while prototyping</p>
        <button type="button" className={of.pill} aria-pressed={all} onClick={setAll}>
          Show all backs
        </button>
      </div>

      <ul className={g.grid} aria-labelledby="gaps-label">
        {CARDS.map((c, i) => {
          const back = !!backs[c.name];
          return (
            <motion.li
              key={c.name}
              className={g.item}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: T.swap, ease: EASE_UI, delay: (i % 2) * STAG.base }}
            >
              <button
                type="button"
                className={`${of.card} ${of.cardDk} ${g.cardBtn}`}
                aria-pressed={back}
                onClick={() => toggle(c.name)}
              >
                <span className={g.stack}>
                  <Face on={!back} reduced={reduced}>
                    <span className={g.head}>
                      <span className={g.name}>{c.name}</span>
                      <span className={g.stampDark}>Gap identified</span>
                    </span>
                    <span className="landing-label" style={{ color: "rgba(247,247,239,0.8)" }}>What I needed</span>
                    <span className={g.body}>{c.needed}</span>
                    {c.nearest && (
                      <span className={g.nearest}>Nearest existing component: <b>{c.nearest}</b></span>
                    )}
                    <span className={g.hint} aria-hidden="true">Turn over: the question I raised</span>
                  </Face>
                  <Face on={back} reduced={reduced}>
                    <span className={g.head}>
                      <span className={g.name}>{c.name}</span>
                      <span className={g.stampDark}>Gap identified</span>
                    </span>
                    <span className="landing-label" style={{ color: "rgba(247,247,239,0.8)" }}>The question I raised</span>
                    <span className={g.body}>{openText(c.name, c.open)}</span>
                    {c.nearest && (
                      <span className={g.nearest}>Nearest existing component: <b>{c.nearest}</b></span>
                    )}
                    <span className={g.hint} aria-hidden="true">Back to what I needed</span>
                  </Face>
                </span>
              </button>
            </motion.li>
          );
        })}
      </ul>

      <details className={g.more}>
        <summary>Two further gaps</summary>
        <ul className={g.moreList}>
          {MORE.map((c) => (
            <li key={c.name} className={g.moreItem}>
              <span className={g.head}>
                <span className={g.name}>{c.name}</span>
                <span className={g.stampDark}>Gap identified</span>
              </span>
              <span className="landing-label" style={{ color: "rgba(247,247,239,0.8)" }}>What I needed</span>
              <span className={g.body}>{c.needed}</span>
              <span className="landing-label" style={{ color: "rgba(247,247,239,0.8)" }}>The question I raised</span>
              <span className={g.body}>{openText(c.name, c.open)}</span>
              {c.nearest && <span className={g.nearest}>Nearest existing component: <b>{c.nearest}</b></span>}
            </li>
          ))}
        </ul>
      </details>

      <p className={g.note}>
        {GAPS_NOTE_TEXT} Existing components my gap analysis names: {GAPS_COMPONENTS.join(", ")}.
      </p>

      <Reveal className={g.pointer}>
        <span className={g.stampDark}>Leading bpCore, about 10% less platform customisation</span>
        <Link href="/work/bpcore" className={`${of.pill} ${g.pointerLink}`}>
          bpCore case study
        </Link>
      </Reveal>
    </SectionShell>
  );
}
