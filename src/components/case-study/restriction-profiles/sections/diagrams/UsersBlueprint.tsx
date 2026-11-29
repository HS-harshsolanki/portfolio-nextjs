"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { useInView } from "framer-motion";
import { Chip, InkPath, Reveal, Stamp } from "../../Desk";
import s from "../../rp.module.css";
import u from "../Users.module.css";
import { USERS } from "../../data";
import { arrowHeadD, arrowShaftD } from "./UsersInk";

const { stages, lanes, cells, concept } = USERS;
const isConcept = (r: number, c: number) => concept.some(([a, b]) => a === r && b === c);
const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
type Pos = [number, number];

function Arrow({ i, play }: { i: number; play: boolean }) {
  return (
    <svg className={u.arrow} width="30" height="16" viewBox="0 0 30 16" aria-hidden="true" focusable="false">
      <InkPath d={arrowShaftD(20 + i)} play={play} delay={0.15 * i} dur={0.5} width={2.2} verm />
      <InkPath d={arrowHeadD(30 + i)} play={play} delay={0.15 * i + 0.4} dur={0.25} width={2.2} verm />
    </svg>
  );
}

function DesktopGrid({ play }: { play: boolean }) {
  const [focus, setFocus] = useState<Pos>([0, 0]);
  const [hover, setHover] = useState<Pos | null>(null);
  const [pin, setPin] = useState<Pos | null>(null);
  const [focused, setFocused] = useState(false);
  const refs = useRef<(HTMLDivElement | null)[][]>(lanes.map(() => []));
  const hot: Pos | null = pin ?? hover ?? (focused ? focus : null);
  const detail: Pos | null = pin ?? (focused ? focus : null);

  const go = (r: number, c: number) => {
    setFocus([r, c]);
    refs.current[r]?.[c]?.focus();
  };
  const onKey = (e: KeyboardEvent, r: number, c: number) => {
    const R = lanes.length;
    const C = stages.length;
    switch (e.key) {
      case "ArrowRight": e.preventDefault(); go(r, Math.min(C - 1, c + 1)); break;
      case "ArrowLeft": e.preventDefault(); go(r, Math.max(0, c - 1)); break;
      case "ArrowDown": e.preventDefault(); go(Math.min(R - 1, r + 1), c); break;
      case "ArrowUp": e.preventDefault(); go(Math.max(0, r - 1), c); break;
      case "Home": e.preventDefault(); go(e.ctrlKey ? 0 : r, 0); break;
      case "End": e.preventDefault(); go(e.ctrlKey ? R - 1 : r, C - 1); break;
      case "Enter":
      case " ":
        e.preventDefault();
        setPin((p) => (p && p[0] === r && p[1] === c ? null : [r, c]));
        break;
      case "Escape":
        setPin(null);
        break;
    }
  };

  return (
    <div className={u.gridWrap}>
      <div role="grid" aria-label="Service blueprint, four lanes across five stages" aria-rowcount={lanes.length + 1} aria-colcount={stages.length + 1} className={u.bp} data-hot={hot ? "" : undefined}>
        <div role="row" className={u.bpRow}>
          <span role="columnheader" className={u.corner}><span className={u.srOnlyHead}>Lane</span></span>
          {stages.map((st, c) => (
            <span key={st} role="columnheader" className={u.colHead} data-lit={hot && hot[1] === c ? "" : undefined}>
              <span className={u.stageNo}>{c + 1}</span>
              {st}
              {c < stages.length - 1 && <Arrow i={c} play={play} />}
            </span>
          ))}
        </div>
        {lanes.map((ln, r) => (
          <div key={ln} role="row" className={u.bpRow}>
            <span role="rowheader" className={u.rowHead} data-lit={hot && hot[0] === r ? "" : undefined}>{ln}</span>
            {stages.map((st, c) => {
              const con = isConcept(r, c);
              const lit = !!hot && (hot[0] === r || hot[1] === c);
              const on = !!hot && hot[0] === r && hot[1] === c;
              const pinned = !!pin && pin[0] === r && pin[1] === c;
              return (
                <div
                  key={st}
                  ref={(el) => {
                    (refs.current[r] ??= [])[c] = el;
                  }}
                  role="gridcell"
                  tabIndex={focus[0] === r && focus[1] === c ? 0 : -1}
                  aria-selected={pinned}
                  aria-label={`${ln}, ${st}: ${cells[r][c]}${con ? ". Concept, designed, not built" : ""}`}
                  className={cx(u.cell, con && u.cellConcept, lit && u.cellLit, on && u.cellOn, pinned && u.cellPin)}
                  onMouseEnter={() => setHover([r, c])}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => {
                    setFocus([r, c]);
                    setFocused(true);
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.parentElement?.parentElement?.contains(e.relatedTarget as Node | null)) setFocused(false);
                  }}
                  onClick={() => {
                    setFocus([r, c]);
                    setPin((p) => (p && p[0] === r && p[1] === c ? null : [r, c]));
                  }}
                  onKeyDown={(e) => onKey(e, r, c)}
                >
                  <span aria-hidden="true">{cells[r][c]}</span>
                  {con && <Chip tone="ghost" className={u.cellChip}><span aria-hidden="true">Designed, not built</span></Chip>}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className={u.detail} aria-live="polite" aria-atomic="true">
        {detail ? (
          <p key={detail.join()} className={s.swapBlock}>
            <b>{lanes[detail[0]]}, {stages[detail[1]].toLowerCase()}.</b> {cells[detail[0]][detail[1]]}
            {isConcept(detail[0], detail[1]) ? " Concept, designed, not built." : ""}
          </p>
        ) : (
          <p className={u.hint}>Hover or focus a cell to light its lane and stage. Press Enter to pin it, Escape to let go.</p>
        )}
      </div>
    </div>
  );
}

function Accordions() {
  const [open, setOpen] = useState(0);
  return (
    <div className={u.acc}>
      {stages.map((st, c) => {
        const on = open === c;
        return (
          <section key={st} className={u.accItem} data-open={on}>
            <h4 className={u.accH}>
              <button type="button" className={u.accBtn} aria-expanded={on} aria-controls={`users-acc-${c}`} id={`users-acc-btn-${c}`} onClick={() => setOpen(on ? -1 : c)}>
                <span className={u.stageNo}>{c + 1}</span>
                <span>{st}</span>
                <span className={u.accIco} aria-hidden="true" />
              </button>
            </h4>
            <div id={`users-acc-${c}`} role="region" aria-labelledby={`users-acc-btn-${c}`} className={u.accBody}>
              <div className={u.accInner}>
                <dl className={u.accList}>
                  {lanes.map((ln, r) => {
                    const con = isConcept(r, c);
                    return (
                      <div key={ln} className={cx(u.accRow, con && u.cellConcept)}>
                        <dt>{ln}</dt>
                        <dd>
                          {cells[r][c]}
                          {con && <Chip tone="ghost" className={u.cellChip}>Designed, not built</Chip>}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default function UsersBlueprint() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-80px" });
  return (
    <Reveal className={u.blueprint}>
      <div ref={ref}>
        <div className={u.lensHead}>
          <h3 className={`${u.kick} landing-label`}>Service blueprint</h3>
          <Stamp>{USERS.blueprintTag}</Stamp>
        </div>
        <p className={u.bpCap}>{USERS.blueprintCaption}</p>
        <div className={u.onlyWide}><DesktopGrid play={seen} /></div>
        <div className={u.onlyNarrow}><Accordions /></div>
        <p className={s.footnote}>{USERS.evidence}</p>
      </div>
    </Reveal>
  );
}
