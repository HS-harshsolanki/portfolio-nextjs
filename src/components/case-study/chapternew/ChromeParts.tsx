"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import s from "./chapternew.module.css";
import c from "./chrome.module.css";
import { SECTIONS, type SectionDef } from "./data";

/** Mobile bottom pill plus focus-trapped index sheet. */
export function Sheet({ cur, onGo }: { cur: SectionDef | null; onGo: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const pill = useRef<HTMLButtonElement>(null);
  const [overDemo, setOverDemo] = useState(false);
  // The pill steps aside while an interactive demo sits under its footprint (bottom 96px of the viewport).
  useEffect(() => {
    const hits = new Set<Element>();
    let io: IntersectionObserver | null = null;
    const watch = () => {
      io?.disconnect();
      hits.clear();
      io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => (e.isIntersecting ? hits.add(e.target) : hits.delete(e.target)));
          setOverDemo(hits.size > 0);
        },
        { rootMargin: `-${Math.max(0, window.innerHeight - 96)}px 0px 0px 0px` }
      );
      document.querySelectorAll('[id^="demo-"], #capability-map, #problem-calc').forEach((el) => io?.observe(el));
    };
    watch();
    window.addEventListener("resize", watch);
    return () => {
      window.removeEventListener("resize", watch);
      io?.disconnect();
    };
  }, []);
  const panel = useRef<HTMLDivElement>(null);
  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => pill.current?.focus());
  }, []);
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("a, button")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !panel.current) return;
      const f = Array.from(panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open, close]);
  return (
    <div className={c.sheetWrap}>
      <button ref={pill} type="button" className={c.sheetPill} data-idle={!cur && !open ? "true" : undefined} data-away={overDemo && !open ? "true" : undefined} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
        <i aria-hidden="true" className={c.sheetDot} />
        {cur ? `${cur.num} ${cur.label}` : "Contents"}
        <span aria-hidden="true"> ▴</span>
      </button>
      {open && (
        <div className={c.sheetScrim} onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div ref={panel} className={c.sheet} role="dialog" aria-modal="true" aria-label="Case study sections">
            <div className={c.sheetBar}>
              <span className="landing-label">Sections</span>
              <button type="button" className={s.pill} onClick={close}>
                Close
              </button>
            </div>
            <ol>
              {SECTIONS.map((x) => (
                <li key={x.id}>
                  <a
                    href={`#${x.id}`}
                    aria-current={cur?.id === x.id ? "true" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      onGo(x.id);
                    }}
                  >
                    <span>{x.num}</span> {x.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}

