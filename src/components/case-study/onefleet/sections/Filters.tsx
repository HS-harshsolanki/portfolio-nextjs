"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { LayoutGroup, motion } from "framer-motion";
import SectionShell from "../SectionShell";
import s from "../of.module.css";
import f from "./Filters.module.css";
import DecisionBoard from "./diagrams/DecisionBoard";
import { Chip, Planned, Plate, Reveal, Stamp } from "../Desk";
import { cv, useReducedMotionSafe } from "../motion";
import { CONTROLS, OPEN_QUESTIONS, SEARCH_TEST, SEARCH_TEST_INTRO, SLATES, WORKSHOP_STEPS, type Slate } from "../data";

const TODAY = SLATES[0].options;

/** B. Slates: three line-ups for the search box. Radiogroup with arrow keys. */
function Slates() {
  const reduced = useReducedMotionSafe();
  const [id, setId] = useState<Slate["id"]>("A");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = SLATES.find((x) => x.id === id)!;

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = SLATES.length;
    let t = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") t = (i + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") t = (i - 1 + n) % n;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = n - 1;
    if (t < 0) return;
    e.preventDefault();
    setId(SLATES[t].id);
    refs.current[t]?.focus();
  };
  const groups = cur.grouped ? cur.grouped.replace(/^Results grouped:\s*/, "").split(" · ") : [];

  return (
    <div className={f.slates}>
      <div className={f.slateHead}>
        <h3 className={f.h3}>Three line-ups for the search box</h3>
        <p className={f.lead}>Pick one to see the box change.</p>
      </div>
      <div className={f.slateGrid}>
        <LayoutGroup id="slates">
          <div role="radiogroup" aria-label="Search line-up" className={f.rows}>
            {SLATES.map((x, i) => {
              const on = x.id === id;
              return (
                <button
                  key={x.id}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  tabIndex={on ? 0 : -1}
                  className={f.row}
                  data-on={on}
                  onClick={() => setId(x.id)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  {on && <motion.span layoutId="slate-frame" className={f.rowFrame} aria-hidden="true" transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 30 }} />}
                  <span className={f.rowIn}>
                    <span className={f.letter}>{x.id}</span>
                    <span className={f.rowT}>
                      <span className={f.rowH}>{x.title}</span>
                      <span className={f.rowS}>{x.options.length ? `${x.options.length} options` : "No options to choose"}</span>
                    </span>
                    {x.stamp ? <Planned className={f.rowStamp}>{x.stamp}</Planned> : null}
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div className={f.panel} aria-live="polite">
          <div key={cur.id} className={s.swapBlock}>
            <p className={`landing-label ${f.eyebrow}`}>Line-up {cur.id}: {cur.title}</p>
            <div className={f.mock}>
              <svg aria-hidden="true" className={f.glass} viewBox="0 0 20 20" focusable="false">
                <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M13 13 L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {cur.placeholder ? (
                <span className={f.ph}>{cur.placeholder}</span>
              ) : (
                <ul className={f.opts} aria-label="Search options in this line-up">
                  {cur.options.map((o, i) => (
                    <li key={o} className={s.tkIn} style={cv({ "--d": `${i * 0.05}s` })}>
                      <Chip tone={TODAY.includes(o) ? undefined : "ink"}>{o}</Chip>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {groups.length > 0 ? (
              <ul className={f.groups} aria-label="Results are grouped by type">
                {groups.map((g, i) => (
                  <li key={g} className={s.tkIn} style={cv({ "--d": `${0.1 + i * 0.05}s` })}>
                    <Chip tone="ghost">{g}</Chip>
                  </li>
                ))}
              </ul>
            ) : null}
            <ul className={f.notes}>
              {cur.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            {cur.flag ? <Stamp className={f.flag}>{cur.flag}</Stamp> : null}
          </div>
        </div>
      </div>

      <details className={f.more}>
        <summary>The search test, row by row</summary>
        <p className={f.moreP}>{SEARCH_TEST_INTRO}</p>
        <p className={f.scrollHint} aria-hidden="true">Scroll for more →</p>
<div className={f.tblWrap} tabIndex={0} role="region" aria-label="Search test table, scrolls sideways on small screens">
          <table className={f.tbl}>
            <caption className={f.sr}>Does each search option earn its place? Five options today and two proposed, against three tests.</caption>
            <thead>
              <tr>
                <th scope="col">Option</th>
                <th scope="col">Do users have the value?</th>
                <th scope="col">Is it unique?</th>
                <th scope="col">Better as a list?</th>
              </tr>
            </thead>
            <tbody>
              {SEARCH_TEST.map((r) => (
                <tr key={r.option}>
                  <th scope="row">{r.option}</th>
                  <td>{r.have}</td>
                  <td>{r.unique}</td>
                  <td>{r.list}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

const PLATES = [
  { shot: "fmMap" as const, id: "of-filters-step-2", step: "Step 2", text: "Walk the page map. Every control is numbered where it sits today." },
  { shot: "fmTable" as const, id: "of-filters-step-3", step: "Step 3", text: "Decide each item: Keep, Club, Move, Drop or Later. The counter tracks decisions out of 20." },
  { shot: "fmCombine" as const, id: "", step: "Step 3, continued", text: "Compare six pairs of controls, with a suggested option marked on each." },
];

export default function Filters() {
  return (
    <SectionShell
      id="filters"
      headline="Search, filter, view and context are *four different jobs*."
      tone="cream"
      prose={[
        "On All transactions I sorted 20 controls into search (look up), filter (narrow), view (show) and context (go to), using a workshop tool I built so the questions can be asked at an earlier point in the process. Pick any control to see its links, its values and what I proposed.",
      ]}
    >
      <Reveal>
        <DecisionBoard />
      </Reveal>

      <Reveal className={f.block}>
        <Slates />
      </Reveal>

      <Reveal className={f.block}>
        <div className={f.slateHead}>
          <h3 className={f.h3}>The workshop tool</h3>
          <ol className={f.steps} aria-label="Workshop steps">
            {WORKSHOP_STEPS.map((x, i) => (
              <li key={x}>
                <span className={f.stepN}>{i + 1}</span>
                {i === 1 || i === 2 ? (
                  <a href={`#of-filters-step-${i + 1}`} className={f.link}>
                    {x}
                  </a>
                ) : (
                  x
                )}
              </li>
            ))}
          </ol>
        </div>
        <div className={f.gallery}>
          {PLATES.map((p) => (
            <div key={p.shot} id={p.id || undefined} className={f.plateCell}>
              <Plate
                shot={p.shot}
                caption={
                  <>
                    <span className={`landing-label ${f.stepTag}`}>{p.step}</span> {p.text}
                  </>
                }
              />
            </div>
          ))}
        </div>
        <details className={f.more}>
          <summary>All {CONTROLS.length} controls, as a table</summary>
          <p className={f.scrollHint} aria-hidden="true">Scroll for more →</p>
          <div className={f.tblWrap} tabIndex={0} role="region" aria-label="Controls table, scrolls sideways on small screens">
            <table className={f.tbl}>
              <caption className={f.sr}>Every control on All transactions: kind, how many values, suggestion and decision.</caption>
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Control</th>
                  <th scope="col">Kind</th>
                  <th scope="col">How many values</th>
                  <th scope="col">Suggestion</th>
                  <th scope="col">Decision</th>
                </tr>
              </thead>
              <tbody>
                {CONTROLS.map((c) => (
                  <tr key={c.n}>
                    <td>{c.n}</td>
                    <th scope="row">{c.name}</th>
                    <td>{c.kind}</td>
                    <td>{c.values}</td>
                    <td>{c.suggestion || "No suggestion in the prototype"}</td>
                    <td>Open</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
        <details className={f.more}>
          <summary>Questions I raised for the filters workshop</summary>
          <ul className={f.qs}>
            {OPEN_QUESTIONS.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </details>
      </Reveal>
    </SectionShell>
  );
}
