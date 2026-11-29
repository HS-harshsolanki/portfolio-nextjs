"use client";

import { useEffect, useId, useRef, useState } from "react";
import SectionShell from "../SectionShell";
import { Reveal } from "../Desk";
import { cv, STAG, useReducedMotionSafe } from "../motion";
import c from "./Scale.module.css";

interface Fig {
  key: string;
  pre?: string;
  value: number;
  suffix: string;
  label: string;
  /** Accessible final text, e.g. "Up to 34% efficiency, design". */
  source: string;
}

/** bp's figures, verbatim from the Storybook welcome page and the Helix bpCore page. */
const FIGS: Fig[] = [
  { key: "lib", value: 32, suffix: "", label: "UI libraries", source: "bp, bpCore Storybook welcome page" },
  { key: "cmp", value: 85000, suffix: "+", label: "components and variants", source: "bp, bpCore Storybook welcome page" },
  { key: "prj", value: 280, suffix: "+", label: "projects", source: "bp, bpCore Storybook welcome page" },
  { key: "d34", pre: "Up to", value: 34, suffix: "%", label: "efficiency, design", source: "bp, Helix bpCore page, “Design: Increase efficiency by up to 34%”" },
  { key: "d74", pre: "Up to", value: 74, suffix: "%", label: "efficiency, design and development", source: "bp, Helix bpCore page, “Design and development: Increase efficiency by up to 74%”" },
];

const fmt = (n: number) => n.toLocaleString("en-GB");
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const COUNT_MS = 1300;

function Tile({
  fig,
  index,
  go,
  open,
  onToggle,
  reduced,
}: {
  fig: Fig;
  index: number;
  go: boolean;
  open: boolean;
  onToggle: () => void;
  reduced: boolean;
}) {
  const numRef = useRef<HTMLSpanElement>(null);
  const srcId = useId();
  const final = fmt(fig.value);

  // Park at 0 after hydration (server and no-JS show the final value), then count once when `go` flips.
  useEffect(() => {
    if (reduced || !numRef.current) return;
    numRef.current.textContent = "0";
  }, [reduced]);

  useEffect(() => {
    const el = numRef.current;
    if (!go || reduced || !el) return;
    let raf = 0;
    let t0 = 0;
    const wait = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!t0) t0 = now;
        const p = Math.min(1, (now - t0) / COUNT_MS);
        el.textContent = fmt(Math.round(fig.value * easeOutCubic(p)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, index * STAG.base * 1000 + index * 10);
    return () => {
      window.clearTimeout(wait);
      cancelAnimationFrame(raf);
      el.textContent = final;
    };
  }, [go, reduced, fig.value, index, final]);

  return (
    <li className={c.tile} data-open={open ? "true" : "false"}>
      <button type="button" className={c.btn} aria-pressed={open} aria-controls={srcId} onClick={onToggle}>
        <span className={c.top}>
          <span className={c.pre} aria-hidden="true">{fig.pre ?? " "}</span>
        </span>
        <span className={c.sr}>
          {fig.pre ? `${fig.pre} ` : ""}
          {final}
          {fig.suffix} {fig.label}. Show source.
        </span>
        <span className={c.num} aria-hidden="true">
          <span ref={numRef}>{final}</span>
          <span className={c.suffix}>{fig.suffix}</span>
        </span>
        <span className={c.label} aria-hidden="true">{fig.label}</span>
        <span className={c.hint} aria-hidden="true">
          <i className={c.plus} />
          {open ? "Hide source" : "Source"}
        </span>
      </button>
      <div id={srcId} className={c.src} role="region" aria-label={`Source for ${fig.label}`}>
        <div className={c.srcIn}>
          <p className={c.srcP}>
            <b>Source</b>
            {fig.source}
          </p>
        </div>
      </div>
    </li>
  );
}

export default function Scale() {
  const reduced = useReducedMotionSafe();
  const gridRef = useRef<HTMLUListElement>(null);
  const [go, setGo] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [msg, setMsg] = useState("");
  const allOpen = FIGS.every((f) => open[f.key]);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setGo(true);
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setGo(true);
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = (f: Fig) => {
    const next = !open[f.key];
    setOpen((o) => ({ ...o, [f.key]: next }));
    setMsg(next ? `Source for ${f.label}: ${f.source}` : `Source for ${f.label} hidden`);
  };
  const toggleAll = () => {
    const next = !allOpen;
    setOpen(Object.fromEntries(FIGS.map((f) => [f.key, next])));
    setMsg(next ? "All five sources shown" : "All sources hidden");
  };

  return (
    <SectionShell
      id="scale"
      tone="night"
      headline="bpCore at *scale*."
      prose={["bpCore as a whole, and the effect of leading it."]}
    >
      <Reveal>
        <ul ref={gridRef} className={c.grid} aria-label="bpCore figures and the platform customisation result">
          {FIGS.map((f, i) => (
            <Tile key={f.key} fig={f} index={i} go={go} open={!!open[f.key]} onToggle={() => toggle(f)} reduced={reduced} />
          ))}
          <li className={`${c.tile} ${c.mine}`} style={cv({ "--d": "0s" })}>
            <div className={c.top}>
              <span className={c.pre}>Result</span>
            </div>
            <p className={`${c.num} ${c.mineNum}`}>
              <span className={c.sr}>About 10% less platform customisation.</span>
              <span className={c.pre} aria-hidden="true">About</span>
              <span aria-hidden="true">10%</span>
            </p>
            <p className={c.label} aria-hidden="true" style={{ marginTop: 12 }}>less platform customisation</p>
            <p className={c.srcMine}>About 10% less platform customisation, from aligning design with system capabilities.</p>
          </li>
        </ul>

        <div className={c.bar}>
          <p className={c.caution}>
            Figures from bp’s bpCore pages.
          </p>
          <button type="button" className={c.all} aria-pressed={allOpen} onClick={toggleAll}>
            Show all sources
          </button>
        </div>
        <p className={c.sr} role="status" aria-live="polite">{msg}</p>
      </Reveal>
    </SectionShell>
  );
}
