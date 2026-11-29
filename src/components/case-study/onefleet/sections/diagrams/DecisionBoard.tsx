"use client";

import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import s from "../../of.module.css";
import b from "./DecisionBoard.module.css";
import { InkPath, Footnote, Planned, Seg, Tape } from "../../Desk";
import { cv, T } from "../../motion";
import { COMBINES, CONTROLS, DECISIONS, FILTER_SOURCE, KINDS, type Control, type ControlKind } from "../../data";
import { ARCS, BH, BOX_W, BW, CHIP_H, CHIP_POS, CHIP_W, LANES, LANE_ORDER, LANE_ROWS, laneOutline, type LaneId } from "./DecisionBoardPaths";

type KindFilter = "All" | ControlKind;

const byN = new Map<number, Control>(CONTROLS.map((c) => [c.n, c]));
const kindInfo = (k: ControlKind) => KINDS.find((x) => x.kind === k)!;
const pct = (n: number, of: number) => `${Math.round((n / of) * 10000) / 100}%`;
/** Counted from CONTROLS so the line can never disagree with the data. */
const COUNT: Record<KindFilter, number> = {
  All: CONTROLS.length,
  Search: CONTROLS.filter((c) => c.kind === "Search").length,
  Filter: CONTROLS.filter((c) => c.kind === "Filter").length,
  Context: CONTROLS.filter((c) => c.kind === "Context").length,
  View: CONTROLS.filter((c) => c.kind === "View").length,
};
const SEG_OPTIONS = [
  { value: "All" as const, label: "All" },
  ...LANE_ORDER.map((k) => ({ value: k as KindFilter, label: k })),
];
const shortKind = (k: ControlKind) => kindInfo(k).label.replace(/\s*\(.*\)/, "");
const parens = (k: ControlKind) => /\((.*)\)/.exec(kindInfo(k).label)?.[1] ?? "";

/** Combines a control takes part in. */
const combinesOf = (n: number) => COMBINES.filter((c) => c.controls.includes(n));
/** "Links to" text for the narrow list, derived from the combine data. */
function linkText(n: number): string {
  return combinesOf(n)
    .map((c) => {
      const others = c.controls.filter((x) => x !== n).map((x) => byN.get(x)!.name);
      return others.length ? `${c.title}, with ${others.join(" and ")}` : c.title;
    })
    .join("; ");
}
const suggestedOption = (id: string) => {
  const c = COMBINES.find((x) => x.id === id)!;
  return c.options.find((o) => o.suggested) ?? c.options[0];
};

function SideCard({ sel, showLinks }: { sel: number | null; showLinks: boolean }) {
  const c = sel ? byN.get(sel) : null;
  return (
    <aside className={`${s.card} ${b.card}`} data-empty={c ? undefined : "true"} aria-live="polite" aria-label="Selected control">
      <Tape className={b.tape} />
      {c ? (
        <div key={c.n} className={`${s.swapBlock} ${b.cardBody}`}>
          <p className={`landing-label ${b.eyebrow}`}>
            Control {c.n} of {CONTROLS.length} · {shortKind(c.kind)} ({parens(c.kind)})
          </p>
          <h4 className={b.cardH}>{c.name}</h4>
          <p className={b.sub}>{c.sub}</p>
          <dl className={b.dl}>
            <div>
              <dt className="landing-label">How many values</dt>
              <dd>{c.values}</dd>
            </div>
            <div>
              <dt className="landing-label">Suggestion</dt>
              <dd>{c.suggestion || "No suggestion in the prototype"}</dd>
            </div>
            <div>
              <dt className="landing-label">Why</dt>
              <dd>{c.why}</dd>
            </div>
            {c.ask ? (
              <div>
                <dt className="landing-label">Question for the business</dt>
                <dd>{c.ask}</dd>
              </div>
            ) : null}
            {combinesOf(c.n).length > 0 ? (
              <div>
                <dt className="landing-label">Pairs it belongs to</dt>
                <dd>
                  {combinesOf(c.n).map((x) => (
                    <span key={x.id} className={b.pair}>
                      {x.title}: {suggestedOption(x.id).label}
                      {x.optional ? " (optional pair)" : ""}
                    </span>
                  ))}
                </dd>
              </div>
            ) : null}
          </dl>
          <p className={b.state}>
            {c.missing ? <Planned className={b.missing}>Not searchable today</Planned> : null}
            <span className="landing-label">Decision: Open</span>
          </p>
        </div>
      ) : (
        <div key="none" className={`${s.swapBlock} ${b.cardBody}`}>
          <p className={`landing-label ${b.eyebrow}`}>{CONTROLS.length} controls · for the workshop</p>
          <h4 className={b.cardH}>Pick a control.</h4>
          <p className={b.sub}>
            {showLinks
              ? "Every link the prototype suggests is drawn. Pick a control to read why."
              : "Its links draw in, with how many values it has and what the prototype suggests. Switch on Show links to draw them all."}
          </p>
        </div>
      )}
    </aside>
  );
}

export default function DecisionBoard() {
  const [sel, setSel] = useState<number | null>(null);
  const [kind, setKind] = useState<KindFilter>("All");
  const [showLinks, setShowLinks] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  const related = useMemo(() => {
    const set = new Set<number>();
    if (sel) combinesOf(sel).forEach((c) => c.controls.forEach((x) => x !== sel && set.add(x)));
    return set;
  }, [sel]);
  const arcFaint = (id: string) => showLinks && sel !== null && !COMBINES.find((c) => c.id === id)!.controls.includes(sel);
  const arcOn = (id: string) => showLinks || (sel !== null && COMBINES.find((c) => c.id === id)!.controls.includes(sel));

  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Escape") {
      setSel(null);
      return;
    }
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    const btns = Array.from(stage.current?.querySelectorAll<HTMLButtonElement>("button[data-chip]") ?? []);
    const i = btns.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    btns[(i + d + btns.length) % btns.length]?.focus();
  };

  const shown = COUNT[kind];
  const status =
    kind === "All"
      ? `${shown} of ${CONTROLS.length} controls shown`
      : `${shown} of ${CONTROLS.length} controls shown: ${kindInfo(kind).label}`;

  return (
    <figure className={b.frame} role="group" aria-label="Decision board: 20 controls sorted into four kinds" onKeyDown={onKey}>
      <div className={b.toolbar}>
        <Seg options={SEG_OPTIONS} value={kind} onChange={setKind} label="Show one kind of control" mode="pressed" />
        <button type="button" className={s.pill} aria-pressed={showLinks} onClick={() => setShowLinks((v) => !v)}>
          Show links
        </button>
        <span className={`landing-label ${b.count}`} role="status">{status}</span>
      </div>

      <div className={b.layout}>
        <SideCard sel={sel} showLinks={showLinks} />

        <div className={b.boardWrap}>
          <div ref={stage} className={b.stage} style={cv({ "--ar": `${BW} / ${BH}` })}>
            <svg className={b.svg} viewBox={`0 0 ${BW} ${BH}`} aria-hidden="true" focusable="false">
              {LANES.map((l, i) => (
                <path key={l.id} d={laneOutline(i)} className={b.outline} data-dim={kind !== "All" && kind !== l.id} />
              ))}
              {ARCS.map((a) => {
                const on = arcOn(a.id);
                const isSelArc = sel !== null && COMBINES.find((c) => c.id === a.id)!.controls.includes(sel);
                return (
                  <g key={a.id} className={b.arc} data-on={on} data-faint={arcFaint(a.id)} data-sel={isSelArc}>
                    <InkPath d={a.d2} play={on} dur={T.line} width={1.2} opacity={isSelArc ? 0.6 : 0.35} dash={a.dash} verm={a.verm} />
                    <InkPath d={a.d} play={on} dur={T.line} width={isSelArc ? 2.8 : 2.2} dash={a.dash} verm={a.verm} />
                    {a.head ? <InkPath d={a.head} play={on} dur={0.2} delay={T.line * 0.8} verm={a.verm} /> : null}
                    {a.label ? (
                      <text x={a.label.x} y={a.label.y} textAnchor={a.id === "view" ? "middle" : "start"} className={a.verm ? b.arcTxtV : b.arcTxt}>
                        {a.label.text}
                      </text>
                    ) : null}
                  </g>
                );
              })}
            </svg>

            {LANES.map((l) => {
              const info = kindInfo(l.id);
              const dim = kind !== "All" && kind !== l.id;
              const laneStyle = cv({ "--y": pct(l.y, BH), "--h": pct(l.h, BH), "--bw": pct(BOX_W, BW) });
              return (
                <div key={l.id} className={b.lane} data-dim={dim} style={laneStyle}>
                  <h4 className={b.box} id={`db-${l.id}`}>
                    <span className={b.boxK}>{l.id}</span>
                    <span className={b.boxP}>({parens(l.id as ControlKind)})</span>
                    <span className={b.boxN}>{COUNT[l.id as ControlKind]} of {CONTROLS.length}</span>
                  </h4>
                  <p className={b.blurb}>{info.blurb}</p>
                  <ul className={b.chips} aria-labelledby={`db-${l.id}`}>
                    {LANE_ROWS[l.id as LaneId].flat().map((n) => {
                      const c = byN.get(n)!;
                      const pos = CHIP_POS[n];
                      const isSel = sel === n;
                      const lk = linkText(n);
                      return (
                        <li
                          key={n}
                          className={b.chipLi}
                          style={cv({ "--x": pct(pos.x, BW), "--cy": pct(pos.y, BH), "--w": pct(CHIP_W, BW), "--ch": pct(CHIP_H, BH) })}
                        >
                          <button
                            type="button"
                            data-chip
                            className={b.chip}
                            data-sel={isSel}
                            data-rel={related.has(n)}
                            data-missing={c.missing ? "true" : undefined}
                            aria-pressed={isSel}
                            onClick={() => setSel(isSel ? null : n)}
                          >
                            <span className={b.n}>{n}</span>
                            <span className={b.t}>{c.name}</span>
                            {c.missing ? <span className={b.vh}> (not searchable today)</span> : null}
                          </button>
                          {lk ? <p className={b.links}><span className="landing-label">Links to</span> {lk}</p> : null}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className={b.foot}>
        <div className={b.legendRow}>
          <span className="landing-label">Decisions the workshop records</span>
          <ul className={b.legend}>
            {DECISIONS.map((d) => (
              <li key={d} className={b.legendI}>{d}</li>
            ))}
          </ul>
          <span className={b.legendN}>{CONTROLS.length} controls go to the workshop</span>
        </div>
        <p className={b.hint}>
          Arrow keys move between controls. Esc clears the selection.
        </p>
        <Footnote>{FILTER_SOURCE}</Footnote>
      </div>
    </figure>
  );
}
