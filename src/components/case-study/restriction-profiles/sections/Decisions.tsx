"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import d from "./decisions.module.css";
import SectionShell from "../SectionShell";
import { Reveal } from "../Desk";
import { useReducedMotionSafe } from "../motion";
import { DECISIONS, DECISIONS_EVIDENCE } from "../data";

type Dec = (typeof DECISIONS)[number];
type Lane = "chosen" | "taken";

function realChoice(dec: Dec): number {
  return dec.options.findIndex((o) => "chosen" in o && o.chosen);
}

function Decision({ dec, index, open, onToggle }: { dec: Dec; index: number; open: boolean; onToggle: () => void }) {
  const uid = useId();
  const reduced = useReducedMotionSafe();
  const mine = realChoice(dec);
  // null means "Show alternatives": all three sit in the Options lane, nothing chosen.
  const [picked, setPicked] = useState<number | null>(mine);
  const [msg, setMsg] = useState("");
  const refocus = useRef<number | null>(null);
  const root = useRef<HTMLLIElement>(null);

  // Notes remount when they change lane, so hand keyboard focus back to the same button.
  useEffect(() => {
    if (refocus.current === null) return;
    root.current?.querySelector<HTMLButtonElement>(`[data-note="${refocus.current}"]`)?.focus({ preventScroll: true });
    refocus.current = null;
  }, [picked]);

  const choose = (i: number) => {
    if (picked === i) return;
    refocus.current = i;
    setPicked(i);
    const label = dec.options[i].label;
    setMsg(`Decision ${index + 1}. Chosen: ${label}.${i === mine ? " This is my call." : " This is not my call."} The other two are in Not taken.`);
  };
  const reset = () => {
    setPicked(null);
    setMsg(`Decision ${index + 1}. Alternatives shown. All three options are listed as alternatives.`);
  };

  const laneOf = (i: number): Lane => (picked === i ? "chosen" : "taken");
  // With nothing chosen the second lane holds all three options, so it is named for what they are.
  const lanes: { id: Lane; name: string; empty: string }[] = [
    { id: "chosen", name: "Chosen", empty: "Nothing chosen yet." },
    { id: "taken", name: picked === null ? "Alternatives" : "Not taken", empty: "Nothing set aside." },
  ];
  const setAside = picked !== null;
  const spring = reduced ? { duration: 0 } : { type: "spring" as const, stiffness: 340, damping: 32 };
  const state = picked === null ? "Nothing chosen" : picked === mine ? "My call is chosen" : "Showing a different choice";

  return (
    <li ref={root} id={`dec-${dec.id}`} className={`${d.item} ${open ? d.open : ""}`}>
      <h3 className={d.head}>
        <button type="button" className={d.trig} aria-expanded={open} aria-controls={`${uid}-p`} id={`${uid}-t`} onClick={onToggle}>
          <span className={d.num} aria-hidden="true">0{index + 1}</span>
          <span className={d.title}>{dec.title}</span>
          <span className={d.vs}>
            {dec.options.map((o, i) => (
              <span key={i}>
                {i > 0 && <span className={d.vsW}>vs</span>}
                {o.label}
              </span>
            ))}
          </span>
          <span className={d.arrow} aria-hidden="true" />
        </button>
      </h3>
      <div className={d.panel}>
        <div className={d.panelIn}>
          <div id={`${uid}-p`} role="region" aria-labelledby={`${uid}-t`} className={d.body}>
            <p className={d.why}>{dec.why}</p>
            <div className={d.bar}>
              <p className={d.state}>{state}</p>
              <button type="button" className={d.reset} onClick={reset} disabled={picked === null}>
                Show alternatives
              </button>
            </div>
            <LayoutGroup id={uid}>
              <div className={d.lanes}>
                {lanes.map((ln) => {
                  const items = dec.options.map((o, i) => ({ o, i })).filter(({ i }) => laneOf(i) === ln.id);
                  return (
                    <section
                      key={ln.id}
                      aria-labelledby={`${uid}-l-${ln.id}`}
                      className={`${d.lane} ${ln.id === "chosen" ? d.laneChosen : ""} ${ln.id === "taken" && setAside ? d.laneTaken : ""}`}
                    >
                      <h4 id={`${uid}-l-${ln.id}`} className={d.laneH}>
                        <span>{ln.name}</span>
                        <span className={d.laneCount} aria-label={`${items.length} of 3`}>{items.length}</span>
                      </h4>
                      {items.length === 0 ? (
                        <p className={d.empty}>{ln.empty}</p>
                      ) : (
                        <ul className={d.notes}>
                          {items.map(({ o, i }) => {
                            const on = picked === i;
                            return (
                              <motion.li
                                key={i}
                                layoutId={`${uid}-n${i}`}
                                transition={spring}
                                className={`${d.note} ${ln.id === "taken" && setAside ? d.noteTaken : ""} ${ln.id === "chosen" ? d.noteChosen : ""}`}
                              >
                                <p className={d.label}>{o.label}</p>
                                <div className={d.tags}>{i === mine && <span className={d.call}>My call</span>}</div>
                                <button
                                  type="button"
                                  className={d.pick}
                                  data-note={i}
                                  aria-pressed={on}
                                  aria-disabled={on || undefined}
                                  aria-label={`${on ? "Chosen" : "Choose"}: ${o.label}`}
                                  onClick={() => choose(i)}
                                >
                                  {on ? "Chosen" : "Choose"}
                                </button>
                              </motion.li>
                            );
                          })}
                        </ul>
                      )}
                    </section>
                  );
                })}
              </div>
            </LayoutGroup>
            <div className={d.cost}>
              <span className={d.costK}>What it cost</span>
              <p className={d.costT}>{dec.cost}</p>
            </div>
            <p className={d.vh} role="status" aria-live="polite">{msg}</p>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Decisions() {
  const [open, setOpen] = useState<number | null>(0);
  const first = useRef(true);
  // One decision open at a time; keep the opened one in view if the closing one above shifted the page.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open === null) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(`dec-${DECISIONS[open].id}`);
      if (el && el.getBoundingClientRect().top < 72) el.scrollIntoView({ block: "start", behavior: "auto" });
    }, 420);
    return () => window.clearTimeout(t);
  }, [open]);
  return (
    <SectionShell
      id="decisions"
      headline="Three decisions kept shared rules from becoming *shared mistakes*"
      prose={["Reference rather than copy, preview the effective result, and show each rule's source while keeping exceptions filterable."]}
    >
      <Reveal className={d.lede}>
        <span>Which option I picked is my judgement. Choose another to see what moves.</span>
      </Reveal>
      <ol className={d.list} aria-label="Design decisions">
        {DECISIONS.map((dec, i) => (
          <Decision key={dec.id} dec={dec} index={i} open={open === i} onToggle={() => setOpen((o) => (o === i ? null : i))} />
        ))}
      </ol>
      <Reveal className={d.ev}>
        <span>{DECISIONS_EVIDENCE}</span>
      </Reveal>
    </SectionShell>
  );
}
