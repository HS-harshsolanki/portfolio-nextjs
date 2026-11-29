"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import h from "./hypomap.module.css";
import { EASE_SPRING, EASE_UI, STAG, T, cv, useReducedMotionSafe } from "../../motion";
import { HYPOTHESIS_GROUPS, SHOTS } from "../../data";

/* Thirteen assumptions in the order the original ring draws them, clockwise from 12 o'clock.
   Wording is the original's; only the spelling is British (Customise, optimise). */
const NODES = [
  { label: "Convenience and Accessibility", desc: "Access information and manage accounts on the go." },
  { label: "Ease of Use", desc: "Streamline accounting and payment processes." },
  { label: "Rewards and Loyalty", desc: "Access fuel savings and loyalty programs." },
  { label: "Notifications and Alerts", desc: "Receive real-time updates and fraud alerts." },
  { label: "Fleet Management", desc: "Track vehicles and manage maintenance." },
  { label: "Improved Efficiency", desc: "Quickly access data and manage cards." },
  { label: "Navigation and Location Services", desc: "Find stations and optimise routes." },
  { label: "Expense Tracking", desc: "Monitor expenses and manage digital receipts." },
  { label: "Security Features", desc: "Secure transactions and detect fraud." },
  { label: "User-Friendly Interface", desc: "Customise settings and navigate easily." },
  { label: "Integration with Other Tools", desc: "Seamlessly connect with business software." },
  { label: "Emergency Assistance", desc: "Access roadside assistance and contacts." },
  { label: "Driver Support", desc: "Access training and report issues." },
];
/* My reading: which assumptions each of the five groups holds. Not part of the original diagram. */
const GROUP_ITEMS = [
  [0, 9],
  [1, 5, 7],
  [2, 3],
  [8, 10],
  [4, 6, 11, 12],
];
const GROUP_OF = NODES.map((_, i) => GROUP_ITEMS.findIndex((g) => g.includes(i)));

const CX = 360;
const CY = 320;
const f1 = (n: number) => Math.round(n * 10) / 10;

const GEO = NODES.map((_, i) => {
  const rad = ((i * 360) / NODES.length) * (Math.PI / 180);
  const sn = Math.sin(rad);
  const cs = Math.cos(rad);
  const at = (r: number) => [CX + r * sn, CY - r * cs];
  const [x0, y0] = at(62);
  const [x1, y1] = at(176);
  const off = (i % 2 ? -1 : 1) * (2 + (i % 3) * 0.5);
  const qx = (x0 + x1) / 2 + cs * off;
  const qy = (y0 + y1) / 2 + sn * off;
  const a = Math.atan2(-cs, sn);
  const wing = (sg: number) => `${f1(x1 - 8 * Math.cos(a + sg * 0.5))} ${f1(y1 - 8 * Math.sin(a + sg * 0.5))}`;
  const side = sn > 0.05 ? "r" : sn < -0.05 ? "l" : "c";
  const tx = side === "r" ? 0 : side === "l" ? -100 : -50;
  return {
    line: `M${f1(x0)} ${f1(y0)} Q${f1(qx)} ${f1(qy)} ${f1(x1)} ${f1(y1)}`,
    head: `M${wing(1)} L${f1(x1)} ${f1(y1)} L${wing(-1)}`,
    side,
    vars: { "--lx": f1(((CX + 196 * sn) / 720) * 100) + "%", "--ly": f1(((CY - 196 * cs) / 640) * 100) + "%", "--tx": tx + "%", "--ty": f1(-50 - 50 * cs) + "%" },
  };
});

function PhoneGlyph() {
  return (
    <>
      <circle r="50" fill="none" stroke="var(--ghost)" strokeWidth="1.5" strokeDasharray="4 5" />
      <rect x="-19" y="-34" width="44" height="74" rx="9" fill="var(--verm)" stroke="var(--verm)" strokeWidth="2" />
      <rect x="-22" y="-37" width="44" height="74" rx="9" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M-5 -29 H5" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="0" cy="30" r="2.2" fill="var(--ink)" />
      <g transform="translate(14 -16) rotate(-8)">
        <rect x="-16" y="-11" width="32" height="22" rx="4" fill="var(--cream)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
        <rect x="-14" y="-5" width="28" height="5" fill="var(--verm)" />
      </g>
    </>
  );
}

const cap = HYPOTHESIS_GROUPS;

interface Props {
  open: number | null;
  setOpen: (v: number | null) => void;
  onOpenOriginal: () => void;
}

export default function HypoMap({ open, setOpen, onOpenOriginal }: Props) {
  const reduced = useReducedMotionSafe();
  const [hot, setHot] = useState<number | null>(null);
  const [pressed, setPressed] = useState<number | null>(null);
  const [peek, setPeek] = useState<number | null>(null);
  const [rove, setRove] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  const active = open ?? peek;
  const lit = active === null ? NODES.map((_, i) => i) : GROUP_ITEMS[active];
  const shown = hot ?? (open === null ? null : pressed);
  const dur = (n: number) => (reduced ? 0 : n);
  const dl = (n: number) => (reduced ? 0 : n);

  const clear = () => {
    setOpen(null);
    setPressed(null);
    setHot(null);
  };
  const press = (i: number) => {
    setOpen(GROUP_OF[i]);
    setPressed(i);
    setRove(i);
  };
  const onKey = (e: KeyboardEvent<HTMLElement>, i: number) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      clear();
      return;
    }
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + NODES.length) % NODES.length;
    setRove(n);
    btns.current[n]?.focus();
  };

  const spoke = {
    hidden: { pathLength: 0, opacity: 0 },
    show: (i: number) => ({ pathLength: 1, opacity: 1, transition: { pathLength: { duration: dur(T.line), ease: EASE_UI, delay: dl(i * STAG.base) }, opacity: { duration: 0.01, delay: dl(i * STAG.base) } } }),
  };
  const head = {
    hidden: { opacity: 0 },
    show: (i: number) => ({ opacity: 1, transition: { duration: dur(0.2), delay: dl(i * STAG.base + T.line * 0.8) } }),
  };
  const label = {
    hidden: { opacity: 0, y: 8 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: dur(T.ui), ease: EASE_SPRING, delay: dl(i * STAG.base + 0.15) } }),
  };
  const pop = {
    hidden: { opacity: 0, scale: 0.92 },
    show: { opacity: 1, scale: 1, transition: { duration: dur(T.ui), ease: EASE_UI } },
  };

  const readout = open === null ? "13 of 13 lit" : `${lit.length} of 13 lit`;
  const readoutLong = open === null ? "All 13 assumptions shown, no group selected" : `${lit.length} of 13 assumptions lit, group: ${cap[open].name}`;

  return (
    <figure className={h.frame} data-open={open !== null} role="group" aria-labelledby="hy-title" onKeyDown={(e) => e.key === "Escape" && clear()}>
      <div className={h.head}>
        <h4 id="hy-title" className={h.title}>Mobile App Assumptions</h4>
      </div>

      <div className={h.status}>
        <svg className={h.mhub} viewBox="-58 -58 116 116" width="72" height="72" aria-hidden="true" focusable="false">
          <PhoneGlyph />
        </svg>
        <div className={h.statusTxt}>
          <span className={h.readout} aria-hidden="true">{readout}</span>
          <span className={h.vh} aria-live="polite">{readoutLong}</span>
          <div className={h.lineSlot}>
            {open !== null && (
              <motion.p key={open} className={h.hubLine} initial={reduced ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: dur(T.ui), ease: EASE_UI }}>
                {cap[open].line}
              </motion.p>
            )}
          </div>
          <p className={h.defLine} aria-hidden="true" data-on={shown !== null}>
            {shown !== null && (<><span className={h.defNum}>{String(shown + 1).padStart(2, "0")}</span> {NODES[shown].label}. {NODES[shown].desc}</>)}
          </p>
        </div>
      </div>

      <p className={h.cue} data-on={open === null} aria-hidden="true">
        <span className={h.cueDot} />
        Press a group to light its spokes
      </p>
      <ul className={h.chips} aria-label="Jump to a group">
        {cap.map((g, i) => (
          <li key={g.name}>
            <button
              type="button"
              className={h.chip}
              aria-pressed={open === i}
              onClick={() => setOpen(open === i ? null : i)}
              onMouseEnter={() => setPeek(i)}
              onMouseLeave={() => setPeek(null)}
              onFocus={() => setPeek(i)}
              onBlur={() => setPeek(null)}
            >
              {g.name}
            </button>
          </li>
        ))}
      </ul>

      <div className={h.wrap}>
        <motion.div className={h.stage} data-open={open !== null} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <svg className={h.svg} viewBox="0 0 720 640" aria-hidden="true" focusable="false">
            {GEO.map((g, i) => {
              const isLit = lit.includes(i);
              return (
                <g key={i} className={h.spoke} data-lit={isLit} data-open={active !== null} data-hot={shown === i}>
                  <motion.path className={h.ln} d={g.line} fill="none" strokeLinecap="round" variants={spoke} custom={i} />
                  <motion.path className={h.ln} d={g.head} fill="none" strokeLinecap="round" strokeLinejoin="round" variants={head} custom={i} />
                </g>
              );
            })}
            <g transform={`translate(${CX} ${CY})`}>
              <motion.g variants={pop} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
                <PhoneGlyph />
              </motion.g>
            </g>
          </svg>

          <ul className={h.nodes} aria-label="Thirteen assumptions">
            {NODES.map((n, i) => {
              const isLit = lit.includes(i);
              const isShown = shown === i;
              return (
                <li
                  key={n.label}
                  className={h.node}
                  style={cv(GEO[i].vars)}
                  data-side={GEO[i].side}
                  data-dim={!isLit}
                  data-show={isShown}
                  onMouseEnter={() => setHot(i)}
                  onMouseLeave={() => setHot(null)}
                >
                  <motion.div className={h.inner} variants={label} custom={i}>
                    <button
                      ref={(el) => {
                        btns.current[i] = el;
                      }}
                      type="button"
                      className={h.btn}
                      aria-pressed={open !== null && GROUP_OF[i] === open}
                      aria-describedby={`hy-d-${i}`}
                      tabIndex={rove === i ? 0 : -1}
                      onClick={() => press(i)}
                      onFocus={() => {
                        setHot(i);
                        setRove(i);
                      }}
                      onBlur={() => setHot(null)}
                      onKeyDown={(e) => onKey(e, i)}
                    >
                      <span className={h.num} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      <span className={h.t}>{n.label}</span>
                    </button>
                    <span id={`hy-d-${i}`} className={h.desc}>{n.desc}</span>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>

      <ul className={h.vh}>
        {NODES.map((n, i) => (
          <li key={n.label}>{`${n.label}: ${n.desc} Group: ${cap[GROUP_OF[i]].name}`}</li>
        ))}
      </ul>

      <div className={h.foot}>
        <button type="button" className={h.orig} aria-haspopup="dialog" onClick={onOpenOriginal}>View original diagram</button>
        <figcaption className={h.cap}>{SHOTS.hypothesis.caption}</figcaption>
      </div>
      <p className={h.note}>Ring order, not priority. The thirteen assumptions are grouped into five themes.</p>
    </figure>
  );
}
