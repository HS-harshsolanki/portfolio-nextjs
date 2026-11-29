"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import SectionShell from "../SectionShell";
import s from "../bpcore.module.css";
import p from "./Pages.module.css";
import { Plate } from "../Desk";
import { SHOTS, type ShotKey } from "../data";
import { jumpTo } from "../Chrome";

/**
 * Bullets are limited to what each cited screenshot shows. Spec bullets that the image does not show
 * (quote line, quick links, glossary, 34% and 74% claims, Blocks and Data Viz) were dropped or reworded.
 */
interface Page {
  id: string;
  tab: string;
  title: string;
  jump: string;
  jumpLabel: string;
  shot: ShotKey;
  caption: string;
  bullets: string[];
}

const PAGES: readonly Page[] = [
  {
    id: "design-thinking",
    tab: "Design thinking",
    title: "A shared process, drawn as a route.",
    jump: "framework",
    jumpLabel: "Loop",
    shot: "framework",
    caption: "Helix, Design thinking.",
    bullets: [
      "Seven stages, from Initiate to Test",
      "Return loops run back over the stage row",
    ],
  },
  {
    id: "resources",
    tab: "Resources",
    title: "Methods you can pick up and use.",
    jump: "methods",
    jumpLabel: "Methods",
    shot: "methods",
    caption: "Helix, Resources.",
    bullets: [
      "Tagged by stage and discipline",
      "Four shown, with 'See all methods'",
    ],
  },
  {
    id: "learn",
    tab: "Learn",
    title: "Learning paths, and a welcome for new starters.",
    jump: "learn",
    jumpLabel: "Learn",
    shot: "learn",
    caption: "Helix, Learn and develop.",
    bullets: [
      "Three paths: sustainable design, skills, community",
      "A 'New to bp?' welcome for new starters",
    ],
  },
  {
    id: "design-system",
    tab: "Design system",
    title: "What bpCore gives a designer.",
    jump: "offer",
    jumpLabel: "Offer",
    shot: "offer",
    caption: "Helix, What you'll get from bpCore.",
    bullets: [
      "UI kits, Pattern library and Documentation",
      "Documentation is marked 'Coming soon'",
    ],
  },
  {
    id: "storybook",
    tab: "Storybook",
    title: "The coded library, where developers land.",
    jump: "bpcore",
    jumpLabel: "bpCore",
    shot: "welcome",
    caption: "bpCore Storybook, Welcome.",
    bullets: [
      "Foundations and Components in the sidebar",
      "'Get the code' and 'Start designing' on Welcome",
    ],
  },
];

export default function Pages() {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const pg = PAGES[i];
  const n = PAGES.length;

  const onKey = (e: KeyboardEvent, idx: number) => {
    let t = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") t = (idx + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") t = (idx - 1 + n) % n;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = n - 1;
    if (t < 0) return;
    e.preventDefault();
    setI(t);
    refs.current[t]?.focus();
  };

  return (
    <SectionShell
      id="pages"
      headline="Five pages, *one map*."
    >
      <div className={p.board}>
        <div className={p.tabsWrap}>
          <div className={p.tabs} role="tablist" aria-label="Helix and bpCore pages">
            {PAGES.map((x, idx) => (
              <button
                key={x.id}
                ref={(el) => {
                  refs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`pages-tab-${x.id}`}
                aria-selected={idx === i}
                aria-controls="pages-panel"
                tabIndex={idx === i ? 0 : -1}
                className={p.tab}
                onClick={() => setI(idx)}
                onKeyDown={(e) => onKey(e, idx)}
              >
                <span className={p.tabNum} aria-hidden="true">{idx + 1}</span>
                {x.tab}
              </button>
            ))}
          </div>
        </div>

        <div className={p.leaf}>
          <div id="pages-panel" role="tabpanel" aria-labelledby={`pages-tab-${pg.id}`} tabIndex={-1}>
            <div key={pg.id} className={`${p.panel} ${s.swapBlock}`}>
              <div className={p.info}>
                <p className={`${p.kicker} landing-label`}>0{i + 1} / 05 · Page</p>
                <h3 className={p.title}>{pg.title}</h3>
                <ul className={p.bullets}>
                  {pg.bullets.map((b, k) => (
                    <li key={b} style={{ "--i": k } as React.CSSProperties}>{b}</li>
                  ))}
                </ul>
                <a
                  className={p.jump}
                  href={`#${pg.jump}`}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(pg.jump);
                    history.replaceState(null, "", `#${pg.jump}`);
                  }}
                >
                  Jump to {pg.jumpLabel} <span className={p.arrow} aria-hidden="true">↓</span>
                </a>
              </div>
              <div className={p.shotCol}>
                <Plate shot={SHOTS[pg.shot]} caption={pg.caption} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
