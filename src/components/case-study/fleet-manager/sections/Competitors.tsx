"use client";

import { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionShell from "../SectionShell";
import s from "../fm.module.css";
import c from "./Competitors.module.css";
import { Reveal, Seg } from "../Desk";
import { useReducedMotionSafe } from "../motion";
import { COMPETITOR_INFO, COMPETITOR_ROWS, SHORTFALLS, type AppKey } from "../data";

const APPS: AppKey[] = ["A", "B", "C"];
type Sel = "all" | AppKey;
const OPTIONS = [
  { value: "all" as const, label: "All" },
  { value: "A" as const, label: "App A" },
  { value: "B" as const, label: "App B" },
  { value: "C" as const, label: "App C" },
];
// Counted from the rows, so the line can never disagree with the table.
const COUNTS = APPS.map((a) => `${a} ${COMPETITOR_ROWS.filter((r) => r.apps.includes(a)).length}`).join(", ");

function Matrix() {
  const reduced = useReducedMotionSafe();
  const [sel, setSel] = useState<Sel>("all");
  const [gaps, setGaps] = useState(false);
  const innerRef = useRef<HTMLDivElement>(null);
  const headRefs = useRef<(HTMLTableCellElement | null)[]>([]);
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);

  const measure = useCallback(() => {
    if (sel === "all") return setBox(null);
    const th = headRefs.current[APPS.indexOf(sel)];
    if (th) setBox({ x: th.offsetLeft, w: th.offsetWidth });
  }, [sel]);
  useLayoutEffect(() => {
    measure();
    const el = innerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const cell = (a: AppKey) => `${c.cell} ${sel !== "all" && sel !== a ? c.dim : ""}`;

  return (
    <Reveal>
      <div className={c.controls}>
        <Seg options={OPTIONS} value={sel} onChange={setSel} label="Filter the matrix by app" mode="pressed" />
        <button type="button" className={s.pill} aria-pressed={gaps} onClick={() => setGaps((g) => !g)}>
          Show gaps
        </button>
        <span className={c.hint}>{gaps ? "Gaps highlighted: rows only one app offers" : "Highlights rows only one app offers"}</span>
      </div>
      <p className={c.live} role="status" aria-live="polite">
        {sel === "all" ? "Showing all apps" : `Showing App ${sel}`}
        {gaps ? ". Rows only one app offers are marked." : ""}
      </p>
      <p className={c.swipe} aria-hidden="true">Swipe sideways to see Apps A, B and C</p>
      <div className={`${c.scroll} ${gaps ? c.gaps : ""}`} tabIndex={0} role="region" aria-label="Competitor capability table, scrolls sideways on small screens">
        <div className={c.inner} ref={innerRef}>
          <table className={c.tbl}>
            <caption className={c.sr}>Eight capabilities across three anonymised fuel-card apps, plus network reach and app-store rating.</caption>
            <colgroup>
              <col className={c.colCap} />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">Capability</th>
                {APPS.map((a, i) => (
                  <th key={a} scope="col" ref={(el) => { headRefs.current[i] = el; }}>
                    App {a}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPETITOR_ROWS.map((r) => (
                <tr key={r.cap} className={r.apps.length === 1 ? c.gapRow : undefined}>
                  <th scope="row">
                    {r.cap}
                    {gaps && r.apps.length === 1 ? <span className={c.sr}> (only App {r.apps[0]} offers this)</span> : null}
                  </th>
                  {APPS.map((a) => {
                    const on = r.apps.includes(a);
                    return (
                      <td key={a} className={cell(a)}>
                        {on ? (
                          <span className={c.tick}>
                            <svg viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.5l3 3 6-7" /></svg>
                          </span>
                        ) : (
                          <span className={c.none} aria-hidden="true" />
                        )}
                        <span className={c.sr}>{on ? "offered" : "not offered"}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
              {COMPETITOR_INFO.map((r) => (
                <tr key={r.label} className={c.infoRow}>
                  <th scope="row">{r.label}</th>
                  {APPS.map((a, i) => (
                    <td key={a} className={cell(a)}>{r.vals[i]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <motion.div
            aria-hidden="true"
            className={c.lift}
            style={{ width: box?.w ?? 0 }}
            initial={false}
            animate={{ x: box?.x ?? 0, opacity: box ? 1 : 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          />
        </div>
      </div>
      <div className={c.count} data-open={gaps}>
        <div className={c.countIn}>
          <p className={c.countP}>
            My count of the table above: <b>{COUNTS}</b> of {COMPETITOR_ROWS.length}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

function Shortfalls() {
  const uid = useId();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <>
      <Reveal className={c.short}>
        {SHORTFALLS.map((f) => {
          const on = !!open[f.app];
          const bid = `${uid}-b-${f.app}`;
          const pid = `${uid}-p-${f.app}`;
          return (
            <div key={f.app}>
              <h3 className={c.shortH}>
                <button id={bid} type="button" className={c.shortBtn} aria-expanded={on} aria-controls={pid} onClick={() => setOpen((o) => ({ ...o, [f.app]: !o[f.app] }))}>
                  <span className={c.shortApp}>
                    <small>Where it falls short</small>
                    App {f.app}
                  </span>
                  <span className={c.plus} aria-hidden="true" />
                </button>
              </h3>
              <div id={pid} role="region" aria-labelledby={bid} className={c.panel} data-open={on}>
                <div className={c.panelIn}>
                  <p className={c.panelP}>{f.text}</p>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </>
  );
}

export default function Competitors() {
  return (
    <SectionShell
      id="competitors"
      headline="No app combined *rewards, spend control and simplicity.*"
      prose={["Three competing fuel-card apps, anonymised as A, B and C.", "The matrix is the review table; the headline is my synthesis of it."]}
    >
      <Matrix />
      <Shortfalls />
    </SectionShell>
  );
}
