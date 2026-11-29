"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import a from "./assign.module.css";
import { InkPath, Seg, Stamp } from "../../Desk";
import { ASSIGN } from "../../data";

/* Fixed-seed jitter in [-1, 1]. Same output on server and client. */
const jit = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};
const f1 = (n: number) => Math.round(n * 10) / 10;
/* A hand-drawn horizontal stroke from x0 to x1 at mid height. */
const line = (x0: number, x1: number, seed: number) => {
  const mid = (x0 + x1) / 2;
  return `M${x0} ${f1(18 + jit(seed))} Q${f1(mid)} ${f1(18 + jit(seed + 1) * 2.2)} ${x1} ${f1(18 + jit(seed + 2))}`;
};

const COLS = [
  { key: "cur", label: ASSIGN.clash.columns[0], line: "The account profile already sets a daily diesel limit.", len: 112 },
  { key: "new", label: ASSIGN.clash.columns[1], line: "The group profile being assigned sets its own.", len: 164 },
  { key: "eff", label: ASSIGN.clash.columns[2], line: "", len: 112 },
] as const;
const EFF_PLAIN = "Worked out from both before anything is applied.";
const EFF_CLASH = "Illustration of the intended rule: the lower level wins.";
const OPTS = [
  { value: "off", label: "Hide clash" },
  { value: "on", label: "Show a clash" },
] as const;

const ARROW = "M2 10 Q12 9 24 10 M17 4 Q22 8 25 10 Q21 12 17 16";

export default function AssignClash() {
  const [mode, setMode] = useState<"off" | "on">("off");
  const clash = mode === "on";
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const status = clash
    ? "Clash shown. The new group limit overlaps the account limit already set. The effective result is an illustration of the intended rule."
    : "Clash hidden. Three columns: current, new and effective daily diesel limit.";

  return (
    <figure className={a.frame} role="group" aria-labelledby="as-clash-h" ref={ref}>
      <div className={a.head}>
        <h4 id="as-clash-h" className={a.h}>{ASSIGN.clash.limit}: current, new, effective</h4>
        <Stamp>{ASSIGN.stamp}</Stamp>
      </div>
      <p className={a.sr}>Three columns for one rule. Current: the account profile already sets a daily diesel limit. New: the group profile being assigned sets its own. Effective: an illustration of the intended rule, that the lower level wins. No figures are shown.</p>
      <div className={a.ctrl}>
        <Seg options={OPTS} value={mode} onChange={setMode} label="Clash view" mode="pressed" />
      </div>
      <div className={a.stage} data-clash={clash}>
        <div className={a.cols}>
          {COLS.map((c, i) => {
            const eff = c.key === "eff";
            const cls = c.key === "cur" ? a.colCur : c.key === "new" ? a.colNew : a.colEff;
            return (
              <div key={c.key} style={{ display: "contents" }}>
                {i > 0 && (
                  <div className={a.conn} aria-hidden="true">
                    <svg className={a.connSvg} viewBox="0 0 28 20" focusable="false">
                      <InkPath d={ARROW} width={2} dur={0.5} delay={0.1 + i * 0.15} play={seen} />
                    </svg>
                  </div>
                )}
                <div className={`${a.col} ${cls}`}>
                  <span className={a.colLabel}>{c.label}</span>
                  <p className={a.colLimit}>{ASSIGN.clash.limit}</p>
                  <svg className={a.bar} viewBox="0 0 200 36" aria-hidden="true" focusable="false">
                    <path className={a.track} d={line(14, 186, i * 5)} fill="none" strokeWidth="10" strokeLinecap="round" />
                    {(!eff || clash) && <InkPath key={`${c.key}-${eff ? mode : "x"}`} d={line(14, 14 + c.len, i * 5 + 20)} width={10} dur={0.5} delay={eff ? 0.15 : 0.1 + i * 0.12} play={seen} opacity={0.88} />}
                    {c.key === "new" && clash && <InkPath key="strike" d="M10 8 Q60 24 100 14 T190 28 M14 28 Q70 10 110 22 T186 8" width={2.4} dur={0.5} delay={0.1} verm play={seen} />}
                  </svg>
                  <p className={a.colLine}>{eff ? (clash ? EFF_CLASH : EFF_PLAIN) : c.line}</p>
                  {c.key === "new" && clash && <span className={a.tag}>Clash</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <p className={a.sr} role="status">{status}</p>
      <figcaption className={a.cap}>Bar length shows relative size only, not values.</figcaption>
    </figure>
  );
}
