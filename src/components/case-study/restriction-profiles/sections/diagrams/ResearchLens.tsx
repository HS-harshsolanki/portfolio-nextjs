"use client";

import { useEffect, useRef, useState } from "react";
import s from "../../rp.module.css";
import c from "./Research.module.css";
import { Footnote, Reveal, Seg } from "../../Desk";
import { cellKind, RESEARCH, type CellKind } from "../../data";

type Filter = "all" | "stated" | "none";
const ROWS = RESEARCH.rows;
const PLATFORMS = RESEARCH.platforms;

/** Row classes, derived from the typed cell states. */
const isAllStated = (cells: readonly string[]) => cells.every((t) => cellKind(t) !== "none");
const isNoneStated = (cells: readonly string[]) => cells.every((t) => cellKind(t) === "none");

const N_ALL_STATED = ROWS.filter((r) => isAllStated(r.cells)).length;
const N_NONE = ROWS.filter((r) => isNoneStated(r.cells)).length;
const N_MIXED = ROWS.length - N_ALL_STATED - N_NONE;
// Build-time assertion: the three groups must add up to every row.
if (N_ALL_STATED + N_MIXED + N_NONE !== ROWS.length || ROWS.length !== 11) {
  throw new Error("Research lens table: row counts do not total 11");
}
const PER_PLATFORM = PLATFORMS.map((_, i) => ROWS.filter((r) => cellKind(r.cells[i]) !== "none").length);

const OPTIONS = [
  { value: "all" as const, label: `All ${ROWS.length}` },
  { value: "stated" as const, label: "Stated by all" },
  { value: "none" as const, label: "Not stated anywhere" },
];

const matches = (f: Filter, cells: readonly string[]) => f === "all" || (f === "stated" ? isAllStated(cells) : isNoneStated(cells));

function Glyph({ kind }: { kind: CellKind }) {
  return (
    <span className={c.glyph} aria-hidden="true">
      <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {kind === "yes" && (
          <>
            <circle cx="11" cy="11" r="9" fill="currentColor" stroke="none" />
            <path d="M6.6 11.4l3 3 5.8-6.6" stroke="var(--cream)" strokeWidth="2.2" />
          </>
        )}
        {kind === "partial" && (
          <>
            <circle cx="11" cy="11" r="9" />
            <path d="M11 2a9 9 0 010 18z" fill="currentColor" stroke="none" />
          </>
        )}
        {kind === "none" && <path d="M5 11h12" strokeDasharray="2 3" opacity="0.7" />}
      </svg>
    </span>
  );
}

const KIND_WORD: Record<CellKind, string> = { yes: "Offered", partial: "Partly", none: "Not stated" };

export default function ResearchLens() {
  const [filter, setFilter] = useState<Filter>("all");
  const [col, setCol] = useState<number | null>(null);
  const [pulse, setPulse] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // One pulse on the hatched rows the first time the table is on screen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setPulse(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shown = ROWS.filter((r) => matches(filter, r.cells)).length;
  const live =
    `Showing ${shown} of ${ROWS.length} rows. ${N_ALL_STATED} stated by all four, ${N_MIXED} stated by some, ${N_NONE} not stated by any.` +
    (col !== null ? ` ${PLATFORMS[col]} states ${PER_PLATFORM[col]} of ${ROWS.length}.` : "");

  return (
    <Reveal>
      <div className={c.controls}>
        <Seg options={OPTIONS} value={filter} onChange={setFilter} label="Filter the capability rows" mode="pressed" />
        <p className={c.count}>
          Showing <b>{shown}</b> of {ROWS.length}
          {col !== null ? (
            <>
              {" "}
              · {PLATFORMS[col]} states <b>{PER_PLATFORM[col]}</b>
            </>
          ) : null}
        </p>
      </div>
      <p className={c.sr} role="status" aria-live="polite">{live}</p>
      <p className={c.cap}>{RESEARCH.tableCaption}</p>
      <p className={c.swipe} aria-hidden="true">Swipe sideways to see all four platforms</p>
      <div ref={wrapRef} className={`${c.scroll} ${pulse ? c.pulse : ""}`} tabIndex={0} role="region" aria-label="Capability table for four anonymised platforms, scrolls sideways on small screens">
        <table className={c.tbl}>
          <caption className={c.sr}>{RESEARCH.tableCaption}</caption>
          <colgroup>
            <col className={c.colCap} />
            <col /><col /><col /><col />
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className={c.capHead}>Capability</th>
              {PLATFORMS.map((p, i) => (
                <th key={p} scope="col">
                  <button type="button" className={c.colBtn} aria-pressed={col === i} onClick={() => setCol((v) => (v === i ? null : i))}>
                    <span>{p}</span>
                    <span className={c.colN} aria-hidden="true">{PER_PLATFORM[i]}/{ROWS.length}</span>
                    <span className={c.sr}>{col === i ? ", highlighted" : ", press to highlight this column"}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => {
              const visible = matches(filter, r.cells);
              const gap = isNoneStated(r.cells);
              return (
                <tr key={r.cap} data-hidden={!visible} className={gap ? c.gapRow : undefined}>
                  <th scope="row">
                    <div className={c.clip}>
                      <div className={c.pad}>
                        <div className={c.in}>
                          <span>{r.cap}</span>
                          {gap && <span className={c.gapLbl}>Not stated on all four</span>}
                        </div>
                      </div>
                    </div>
                  </th>
                  {r.cells.map((t, i) => {
                    const k = cellKind(t);
                    return (
                      <td key={PLATFORMS[i]} className={`${c.cell} ${k === "none" ? c.none : ""}`} data-dim={col !== null && col !== i}>
                        <div className={c.clip}>
                          <div className={c.pad}>
                            <div className={c.in}>
                              <div className={c.state}>
                                <Glyph kind={k} />
                                <span className={c.txt}>
                                  <span className={c.sr}>{KIND_WORD[k]}: </span>
                                  {t}
                                  {i === 0 && t === "Yes, up to 500 cards" && (
                                    <span className={c.tag} style={{ marginLeft: 8, marginTop: 4, verticalAlign: "middle" }}>
                                      Platform A&apos;s own limit
                                    </span>
                                  )}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className={c.hint}>Filled circle: stated. Half circle: partly or with a condition. Dashed line: not stated. Hatched rows: not stated by any of the four.</p>

      <Reveal className={`${s.card} ${c.gapCard}`}>
        <span className={c.gapEy}>{RESEARCH.gapHeading}</span>
        <p className={c.gapQ}>{RESEARCH.gap}</p>
        <span className={c.gapTag}>{RESEARCH.gapTag}</span>
      </Reveal>
      <Footnote>{RESEARCH.evidence}</Footnote>
    </Reveal>
  );
}
