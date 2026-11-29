"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import SectionShell from "../SectionShell";
import b from "../bpcore.module.css";
import s from "./Methods.module.css";
import { Reveal, Seg } from "../Desk";
import { subscribe } from "../data";
import { CSS_EASE, cv, onLayout, useMounted, useReducedMotionSafe } from "../motion";
import {
  DISCIPLINES,
  FILTERS,
  METHODS,
  ORDER,
  QUICK_LINKS,
  leadDiscipline,
  type Filter,
  type GroupMode,
} from "./Methods.data";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* ───────────── block 1: regroup the four ───────────── */

const GROUP_OPTS = [
  { value: "stage" as const, label: "Group by stage" },
  { value: "discipline" as const, label: "Group by discipline" },
];

function Regroup() {
  const [mode, setMode] = useState<GroupMode>("stage");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState("");
  const [hit, setHit] = useState<string | null>(null);
  const [offs, setOffs] = useState<Record<GroupMode, number[]>>({
    stage: METHODS.map(() => 0),
    discipline: METHODS.map(() => 0),
  });
  const reduced = useReducedMotionSafe();
  const olRef = useRef<HTMLOListElement>(null);
  const liRefs = useRef<(HTMLLIElement | null)[]>([]);

  /* Row offsets are MEASURED (offsetTop and height of the real rows), never fixed steps. */
  const measure = useCallback(() => {
    const ol = olRef.current;
    const lis = liRefs.current;
    if (!ol || lis.some((l) => !l)) return;
    const gap = parseFloat(getComputedStyle(ol).rowGap) || 0;
    const natural = lis.map((l) => l!.offsetTop);
    const heights = lis.map((l) => l!.offsetHeight);
    const next = { stage: [] as number[], discipline: [] as number[] };
    (["stage", "discipline"] as const).forEach((m) => {
      let y = natural[0] ?? 0;
      const tops: Record<string, number> = {};
      ORDER[m].forEach((id) => {
        const i = METHODS.findIndex((x) => x.id === id);
        tops[id] = y;
        y += heights[i] + gap;
      });
      next[m] = METHODS.map((x, i) => Math.round((tops[x.id] - natural[i]) * 10) / 10);
    });
    setOffs((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
  }, []);

  useEffect(() => onLayout(measure), [measure]);

  /* A chip elsewhere on the page can point at one of these rows. */
  useEffect(() => {
    let timer = 0;
    const off = subscribe("methods", (title) => {
      const m = METHODS.find((x) => x.title.toLowerCase() === title.toLowerCase());
      if (!m) return;
      setHit(m.id);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setHit(null), 1300);
    });
    return () => {
      window.clearTimeout(timer);
      off?.();
    };
  }, []);

  const change = (v: GroupMode) => {
    if (v === mode) return;
    setMode(v);
    setTouched(true);
    setStatus(v === "stage" ? "Grouped by stage" : "Grouped by discipline");
  };

  return (
    <div>
      <div className={s.blockHead}>
        <h3>Regroup the four</h3>
      </div>
      <div className={s.ctl}>
        <Seg options={GROUP_OPTS} value={mode} onChange={change} label="Group the four methods" mode="pressed" />
        <span className={s.sr} role="status" aria-live="polite">{status}</span>
      </div>
      <ol ref={olRef} className={s.rows} aria-label="Four design methods">
        {METHODS.map((m, i) => {
          const pos = ORDER[mode].indexOf(m.id);
          const first = touched && pos === 0;
          const lead = leadDiscipline(m);
          return (
            <li
              key={m.id}
              ref={(el) => {
                liRefs.current[i] = el;
              }}
              className={cx(s.row, reduced && s.rowStatic, first && s.rowFirst, hit === m.id && s.rowHit)}
              style={{ transform: offs[mode][i] ? `translateY(${offs[mode][i]}px)` : undefined }}
              data-first={first || undefined}
            >
              <span className={s.bar} aria-hidden="true" />
              <span key={`${mode}-${pos}`} className={cx(s.num, b.swap)} aria-hidden="true">
                {pos + 1}
              </span>
              <div className={s.rowBody}>
                <p className={s.key}>
                  <span>{mode === "stage" ? "Stage" : "First discipline listed"}</span>
                  <b key={mode} className={b.swap}>{mode === "stage" ? m.stage : lead}</b>
                </p>
                <h4 className={s.rowTitle}>{m.title}</h4>
                <p className={s.rowText}>{m.text}</p>
                <ul className={s.tags} aria-label="Tags">
                  <li className={cx(s.tag, mode === "stage" && s.tagOn)}>{m.stage}</li>
                  {m.disciplines.map((d) => (
                    <li key={d} className={cx(s.tag, mode === "discipline" && s.tagOn)}>{d}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ───────────── block 2: tag matrix with FLIP filter ───────────── */

const FILTER_OPTS = FILTERS.map((f) => ({ value: f, label: f === "all" ? "All 4" : f }));

function Matrix() {
  const [filter, setFilter] = useState<Filter>("all");
  const reduced = useReducedMotionSafe();
  const rowRefs = useRef<Map<string, HTMLTableRowElement>>(new Map());
  const before = useRef<Map<string, number> | null>(null);
  const [changeKey, setChangeKey] = useState(0);
  const shown = METHODS.filter((m) => filter === "all" || m.stage === filter);

  const change = (v: Filter) => {
    if (v === filter) return;
    // First: remember where every visible row sits now.
    const tops = new Map<string, number>();
    rowRefs.current.forEach((tr, id) => {
      if (!tr.hidden) tops.set(id, tr.getBoundingClientRect().top);
    });
    before.current = tops;
    setFilter(v);
    setChangeKey((k) => k + 1);
  };

  // Last, Invert, Play.
  useIsoLayoutEffect(() => {
    const tops = before.current;
    before.current = null;
    if (!tops || reduced) return;
    rowRefs.current.forEach((tr, id) => {
      if (tr.hidden || !tr.animate) return;
      const prev = tops.get(id);
      if (prev === undefined) {
        tr.animate(
          [
            { opacity: 0, transform: "translateY(-10px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 450, easing: CSS_EASE }
        );
        return;
      }
      const dy = prev - tr.getBoundingClientRect().top;
      if (Math.abs(dy) < 1) return;
      tr.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 450, easing: CSS_EASE });
    });
  }, [filter, reduced]);

  return (
    <div>
      <div className={s.blockHead}>
        <h3>Filter by stage</h3>
      </div>
      <p className={s.lede}>A dot means the method carries that tag. These are tags, not scores.</p>
      <div className={s.ctl}>
        <Seg options={FILTER_OPTS} value={filter} onChange={change} label="Filter methods by stage" mode="pressed" />
        <span className={s.count} role="status" aria-live="polite">
          Showing {shown.length} of {METHODS.length}
        </span>
      </div>
      <div className={s.scroller} role="region" aria-label="Method tags by stage and discipline, scrolls sideways on small screens" tabIndex={0}>
        <table className={s.table}>
          <caption className={s.sr}>Four methods, each tagged by stage and by discipline</caption>
          <thead>
            <tr>
              <th scope="col" className={s.stick}>Method</th>
              <th scope="col">Stage</th>
              {DISCIPLINES.map((d) => (
                <th key={d} scope="col">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {METHODS.map((m) => {
              const hidden = !(filter === "all" || m.stage === filter);
              return (
                <tr
                  key={m.id}
                  hidden={hidden}
                  ref={(el) => {
                    if (el) rowRefs.current.set(m.id, el);
                    else rowRefs.current.delete(m.id);
                  }}
                >
                  <th scope="row" className={s.stick}>{m.title}</th>
                  <td><span className={s.stageCell}>{m.stage}</span></td>
                  {DISCIPLINES.map((d, ci) => {
                    const on = m.disciplines.includes(d);
                    return (
                      <td key={d}>
                        {on ? (
                          <span key={changeKey} className={s.dot} style={cv({ "--d": `${ci * 40}ms` })}>
                            <span className={s.sr}>tagged</span>
                          </span>
                        ) : (
                          <>
                            <span className={s.dash} aria-hidden="true" />
                            <span className={s.sr}>not tagged</span>
                          </>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ───────────── block 3: quick-link rail ───────────── */

function QuickLinks() {
  const ref = useRef<HTMLUListElement>(null);
  const mounted = useMounted();
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div>
      <div className={s.blockHead}>
        <h3>Quick links</h3>
      </div>
      <ul ref={ref} className={cx(s.ql, mounted && !seen && s.qlPre)} aria-label="Quick links on the Resources page, in page order">
        {QUICK_LINKS.map((q, i) => (
          <li key={q.name} className={cx(s.qlItem, i === 0 && s.qlFirst)} style={cv({ "--d": `${i * 45}ms` })}>
            <span className={s.qlNo} aria-hidden="true">{i + 1}</span>
            <span>{q.name}</span>
            <span className={s.qlBtn}><span className={s.sr}>Button: </span>{q.button}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Methods() {
  return (
    <SectionShell
      id="methods"
      headline="Every method carries two tags, so there are *two ways in*."
    >
      <div className={s.stack}>
        <Reveal><Regroup /></Reveal>
        <Reveal><Matrix /></Reveal>
        <Reveal><QuickLinks /></Reveal>
      </div>
    </SectionShell>
  );
}
