"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import s from "../../fm.module.css";
import r from "./requirements.module.css";
import o from "./requirementsdial.module.css";
import { EASE_SPRING, EASE_UI, EASE_WIPE, STAG, T, cv, useReducedMotionSafe } from "../../motion";
import { useLightbox } from "../../Lightbox";

/* Eight requirements as drawn in the original diagram. Wording is verbatim, British spelling only.
   "Seamless Integrations" and its description are quoted from the source diagram, so they are kept as written. */
const REQ = [
  { t: "Cross-Device Compatibility", d: "Native support for Android and iOS devices." },
  { t: "Real-Time & Offline Data", d: "Instant sync and offline data capture capabilities." },
  { t: "Security & Compliance", d: "End-to-end encryption and regulatory compliance." },
  { t: "Seamless Integrations", d: "Open APIs for seamless system integrations." },
  { t: "Customisable Workflows", d: "User-defined alerts and customisable dashboard layouts." },
  { t: "Scalable Architecture", d: "Modular design for scalable fleet management." },
  { t: "Location-Based Services", d: "GPS tracking and fuel-price comparisons." },
  { t: "User Support & Onboarding", d: "Embedded tutorials and in-app support portal." },
];
const FILLS = ["var(--cream)", "var(--surface)", "var(--surface)", "var(--plate)", "var(--plate)", "var(--plate2)", "var(--plate2)", "var(--plate2)"];

const CX = 190;
const CY = 371;
const R0 = 150;
const R1 = 236;
const LX = [540, 580, 620, 630, 630, 620, 580, 540];
const W = 920;
const H = 760;

/* Fixed-seed jitter in [-1, 1]. Same output on server and client. */
const jit = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};
const f1 = (n: number) => Math.round(n * 10) / 10;
const pol = (r0: number, a: number, seed: number, amp = 1.1): [number, number] => [CX + r0 * Math.cos(a) + jit(seed) * amp, CY + r0 * Math.sin(a) + jit(seed + 0.5) * amp];

const GEO = REQ.map((_, k) => {
  const a0 = ((-90 + 22.5 * k + 0.75) * Math.PI) / 180;
  const sweep = (21 * Math.PI) / 180;
  const pts: [number, number][] = [];
  for (let i = 0; i <= 4; i++) pts.push(pol(R1, a0 + (sweep * i) / 4, k * 20 + i));
  for (let i = 4; i >= 0; i--) pts.push(pol(R0, a0 + (sweep * i) / 4, k * 20 + 10 + i));
  const d = pts.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join(" ") + " Z";
  const am = a0 + sweep / 2;
  const sx = CX + R1 * Math.cos(am);
  const sy = CY + R1 * Math.sin(am);
  const straight = k >= 2 && k <= 5;
  const dotY = straight ? sy : [68, 154, 0, 0, 0, 0, 588, 674][k];
  const dx = LX[k] - 12;
  const top = (straight ? sy : dotY) - 18;
  let lead: string;
  const j = jit(k * 7 + 3) * 1.2;
  if (straight) lead = `M${f1(sx)} ${f1(sy)} Q${f1((sx + dx) / 2)} ${f1(sy + j)} ${f1(dx - 3.5)} ${f1(sy)}`;
  else if (dotY < sy) lead = `M${f1(sx)} ${f1(sy)} L${f1(sx + j)} ${f1(dotY + 8)} Q${f1(sx + j)} ${f1(dotY)} ${f1(sx + 8)} ${f1(dotY)} L${f1(dx - 3.5)} ${f1(dotY)}`;
  else lead = `M${f1(sx)} ${f1(sy)} L${f1(sx + j)} ${f1(dotY - 8)} Q${f1(sx + j)} ${f1(dotY)} ${f1(sx + 8)} ${f1(dotY)} L${f1(dx - 3.5)} ${f1(dotY)}`;
  const rc = (R0 + R1) / 2;
  return { d, lead, dx, dotY, top, nx: CX + rc * Math.cos(am), ny: CY + rc * Math.sin(am) + 5, px: f1(Math.cos(am) * 4), py: f1(Math.sin(am) * 4) };
});

export default function RequirementsDial() {
  const { open } = useLightbox();
  const reduced = useReducedMotionSafe();
  const [active, setActive] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const cur = useRef<number | null>(null);
  cur.current = active;
  const dur = (n: number) => (reduced ? 0 : n);
  const dl = (n: number) => (reduced ? 0 : n);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const n = cur.current === null ? 0 : cur.current + 1;
      if (n > 7) setPlaying(false);
      else setActive(n);
    }, 1800);
    return () => clearInterval(id);
  }, [playing]);

  const pick = (i: number | null) => {
    setPlaying(false);
    setActive(i);
  };
  const toggle = (i: number) => pick(cur.current === i ? null : i);
  const next = active === null ? 0 : (active + 1) % 8;
  const prev = active === null ? 7 : (active + 7) % 8;
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") pick(null);
  };
  const play = () => {
    if (playing) return setPlaying(false);
    if (cur.current === null || cur.current >= 7) setActive(0);
    setPlaying(true);
  };

  const rise = { hidden: { opacity: 0, y: 10 }, show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: dur(T.swap), delay: dl(i * STAG.wide + 0.3) } }) };
  const hub = { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1, transition: { duration: dur(T.reveal), ease: EASE_UI } } };
  const outline = { hidden: { pathLength: 0 }, show: (i: number) => ({ pathLength: 1, transition: { duration: dur(0.6), ease: EASE_WIPE, delay: dl(i * STAG.base) } }) };
  const fill = { hidden: { opacity: 0 }, show: (i: number) => ({ opacity: 1, transition: { duration: dur(0.25), delay: dl(i * STAG.base + 0.25) } }) };
  const leader = { hidden: { pathLength: 0 }, show: (i: number) => ({ pathLength: 1, transition: { duration: dur(T.line), ease: EASE_WIPE, delay: dl(i * STAG.base + 0.4) } }) };
  const dot = { hidden: { opacity: 0, scale: 0 }, show: (i: number) => ({ opacity: 1, scale: 1, transition: { duration: dur(0.3), ease: EASE_SPRING, delay: dl(i * STAG.base + 0.7) } }) };
  const fade = { duration: dur(0.2), ease: EASE_UI };

  const readout = active === null ? "Eight requirements, none ranked" : `Requirement ${active + 1} of 8`;

  return (
    <figure className={`${r.frame} ${o.flat}`} aria-labelledby="rq-h" onKeyDown={onKey}>
      <h4 id="rq-h" className={r.h}>Unveiling the Fleet App&apos;s Core Requirements</h4>
      <p className={r.sr}>Eight equal-rank requirements around one hub, Fleet App Requirements. Essential features for a secure, scalable fleet app.</p>

      <div className={r.wrap}>
        <motion.div className={r.stage} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <svg className={r.svg} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
            <motion.g variants={hub} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
              <circle cx={CX} cy={CY} r="128" fill="var(--ink)" />
              <circle cx={CX} cy={CY} r="120" fill="none" stroke="var(--cream)" strokeWidth="1.5" strokeDasharray="4 5" />
              <text className={r.hubT} x={CX} y={CY - 30} textAnchor="middle">Fleet App</text>
              <text className={r.hubT} x={CX} y={CY - 4} textAnchor="middle">Requirements</text>
              <text className={r.hubS} x={CX} y={CY + 30} textAnchor="middle">Essential features for</text>
              <text className={r.hubS} x={CX} y={CY + 50} textAnchor="middle">a secure, scalable</text>
              <text className={r.hubS} x={CX} y={CY + 70} textAnchor="middle">fleet app.</text>
            </motion.g>

            {GEO.map((g, i) => {
              const on = active === i;
              return (
                <g key={i}>
                  <g className={r.wedge} data-on={on} style={cv({ "--f": FILLS[i], "--px": `${g.px}px`, "--py": `${g.py}px` })} onClick={() => toggle(i)}>
                    <motion.path className={r.fill} d={g.d} variants={fill} custom={i} />
                    <motion.path className={r.edge} d={g.d} fill="none" strokeLinejoin="round" variants={outline} custom={i} />
                    <text className={r.wnum} x={g.nx} y={g.ny} textAnchor="middle">{i + 1}</text>
                  </g>
                  <motion.path className={r.lead} d={g.lead} fill="none" strokeLinecap="round" strokeLinejoin="round" variants={leader} custom={i} />
                  <motion.path className={r.leadOn} d={g.lead} fill="none" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={{ duration: dur(0.45), ease: EASE_WIPE }} />
                  <g className={r.dotG} data-on={on}>
                    <motion.circle className={r.dot} cx={g.dx} cy={g.dotY} r="3.5" variants={dot} custom={i} />
                  </g>
                </g>
              );
            })}
          </svg>

          <div className={r.hubBar} aria-hidden="true">
            <span className={r.hbT}>Fleet App Requirements</span>
            <span className={r.hbS}>Essential features for a secure, scalable fleet app.</span>
          </div>

          <ol className={r.list} role="list">
            {REQ.map((q, i) => (
              <motion.li key={q.t} className={r.item} style={cv({ "--x": LX[i], "--y": f1(GEO[i].top), "--fill": FILLS[i] })} variants={rise} custom={i}>
                <button type="button" className={r.row} aria-pressed={active === i} onClick={() => toggle(i)}>
                  <span className={r.rt}>{q.t}</span>
                  <span className={r.rd}>{q.d}</span>
                </button>
                <span className={r.num} aria-hidden="true">{i + 1}</span>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </div>

      <div className={r.bar}>
        <div className={r.pills}>
          <button type="button" className={`${s.pill} ${r.pill} ${o.pb}`} aria-label={`Previous: requirement ${prev + 1}, ${REQ[prev].t}`} onClick={() => pick(prev)}>Prev</button>
          <button type="button" className={`${s.pill} ${r.pill} ${o.pb}`} aria-pressed={playing} onClick={play}>{playing ? "Pause" : "Play"}</button>
          <button type="button" className={`${s.pill} ${r.pill} ${o.pb}`} aria-label={`Next: requirement ${next + 1}, ${REQ[next].t}`} onClick={() => pick(next)}>Next</button>
        </div>
        <span className={r.readout} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={active ?? "rest"} style={{ display: "inline-block" }} initial={{ opacity: 0, y: reduced ? 0 : 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -6 }} transition={fade}>
              {readout}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>

      <div className={r.capRow}>
        <figcaption className={r.cap}>Eight platform and operational requirements. Drawn by me.</figcaption>
        <button type="button" className={`${s.pill} ${r.pill} ${o.pb}`} aria-haspopup="dialog" aria-label="View original requirements diagram at full size" onClick={() => open("requirements")}>View original diagram</button>
      </div>
    </figure>
  );
}
