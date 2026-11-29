"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import v from "./S04Sell.module.css";
import cn from "../chapternew.module.css";
import { cv, useReducedMotionSafe, EASE_UI } from "../motion";
import { RollNumber, DeltaChip } from "../motionKit";
import { SampleStamp } from "../Desk";
import { STD_FIELDS, computeQuality, type DetailKey, type QInput } from "./S04SellLogic";

interface Draft {
  photos: number;
  words: number;
  details: number; // how many of the eight details are filled
  address: boolean;
  verified: boolean;
}
const ROUGH: Draft = { photos: 2, words: 12, details: 2, address: false, verified: false };
const GOOD: Draft = { photos: 11, words: 100, details: 8, address: true, verified: true };
const START: Draft = { photos: 3, words: 30, details: 5, address: false, verified: false };

const toQ = (d: Draft): QInput => {
  const details = {} as Record<DetailKey, boolean>;
  STD_FIELDS.forEach((f, i) => { details[f.key] = i < d.details; });
  return {
    isPlot: false, photos: d.photos, words: d.words, details,
    benchmarkSqft: 9000, priceSqft: 9000, hasArea: true,
    hasLocality: true, hasPincode: d.address, hasAddress: d.address, verified: d.verified,
  };
};

const R = 52;
const C = 2 * Math.PI * R;

function useSettled(text: string) {
  const [t, setT] = useState(text);
  useEffect(() => { const id = setTimeout(() => setT(text), 600); return () => clearTimeout(id); }, [text]);
  return t;
}

/** Moves the matching control to the value the suggestion asks for. */
function applyAction(d: Draft, dim: string): Partial<Draft> {
  switch (dim) {
    case "photos": return { photos: d.photos < 8 ? 8 : 11 };
    case "description": return { words: d.words === 0 ? 30 : d.words < 60 ? 60 : 100 };
    case "details": return { details: Math.min(8, d.details + 2) };
    case "location": return { address: true };
    case "trust": return { verified: true };
    default: return {};
  }
}

const NOTES: Record<string, (d: Draft) => string> = {
  photos: (d) => `${d.photos} photo${d.photos === 1 ? "" : "s"}`,
  description: (d) => `${d.words} words`,
  details: (d) => `${d.details} of 8 filled in`,
  price: () => "Close to the area average",
  location: (d) => (d.address ? "Full address" : "Locality only"),
  trust: (d) => (d.verified ? "Phone verified" : "Not verified"),
};

export default function S04SellScore() {
  const reduced = useReducedMotionSafe();
  const [d, setD] = useState<Draft>(START);
  const set = (p: Partial<Draft>) => setD((o) => ({ ...o, ...p }));
  const r = useMemo(() => computeQuality(toQ(d)), [d]);
  const plus2 = useMemo(() => computeQuality(toQ({ ...d, photos: Math.min(14, d.photos + 2) })).score - r.score, [d, r.score]);
  const live = useSettled(`Quality score ${r.score} out of 100.`);
  const off = C * (1 - r.score / 100);

  return (
    <div className={v.lab} id="demo-quality">
      <div className={v.labGrid}>
        <div className={`${v.panel} ${v.panelScore}`}>
          <SampleStamp />
          <div className={v.ringWrap}>
            <svg className={v.ring} viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r={R} className={v.ringBg} />
              <circle cx="60" cy="60" r={R} className={v.ringFg} style={{ strokeDasharray: C, strokeDashoffset: off }} transform="rotate(-90 60 60)" />
            </svg>
            <div className={v.ringNum} aria-hidden="true"><RollNumber value={r.score} duration={450} /><span>/ 100</span></div>
            <DeltaChip value={r.score} className={v.delta} />
          </div>
          <p className={v.hint}>{plus2 > 0 ? <>Add 2 more photos: <b>+{plus2}</b></> : "Photos are maxed out."}</p>
          <ul className={v.bars} aria-label="Score by area">
            {r.dims.map((x, i) => (
              <li key={x.key} className={v.bar}>
                <span>{x.label}<small>{NOTES[x.key](d)}</small></span>
                <span className={v.barN}>{x.score} / {x.max}</span>
                <span className={v.track} aria-hidden="true">
                  <span className={v.fill} style={{ ...cv({ "--p": x.score / x.max }), transitionDelay: reduced ? "0s" : `${i * 40}ms` }} />
                </span>
              </li>
            ))}
          </ul>
          <div className="sr-only" role="status" aria-live="polite">{live}</div>
        </div>

        <div className={v.panel}>
          <h4 className={v.labH}>Try a different listing</h4>
          <div className={v.presets} role="group" aria-label="Presets">
            <button type="button" className={`${cn.pill} ${v.preset}`} aria-pressed={same(d, ROUGH)} onClick={() => setD(ROUGH)}>Rough listing</button>
            <button type="button" className={`${cn.pill} ${v.preset}`} aria-pressed={same(d, GOOD)} onClick={() => setD(GOOD)}>Good listing</button>
          </div>
          <Slider id="q-ph" label="Photos" min={0} max={14} value={d.photos} onChange={(n) => set({ photos: n })} />
          <Slider id="q-wd" label="Description words" min={0} max={130} value={d.words} onChange={(n) => set({ words: n })} />
          <Slider id="q-dt" label="Details filled in" min={0} max={8} value={d.details} onChange={(n) => set({ details: n })} />
          <div className={v.togs}>
            <Tog label="Full street address" on={d.address} onChange={(b) => set({ address: b })} />
            <Tog label="Phone verified" on={d.verified} onChange={(b) => set({ verified: b })} />
          </div>
          <h4 className={`${v.labH} ${v.labH2}`}>What to improve next</h4>
          {r.actions.length ? (
            <ul className={v.acts}>
              <AnimatePresence initial={false} mode="popLayout">
                {r.actions.slice(0, 3).map((a) => (
                  <motion.li
                    key={a.dimension}
                    layout={reduced ? false : "position"}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: reduced ? 0 : 0.35, ease: EASE_UI }}
                  >
                    <button type="button" className={v.act} onClick={() => set(applyAction(d, a.dimension))} aria-label={`${a.title}. Apply, about plus ${a.gain} points`}>
                      <span>{a.title}</span>
                      <b>+{a.gain}<i aria-hidden="true">→</i></b>
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          ) : (
            <p className={v.done}>Nothing left to suggest.</p>
          )}
        </div>
      </div>
    </div>
  );
}

const same = (a: Draft, b: Draft) => a.photos === b.photos && a.words === b.words && a.details === b.details && a.address === b.address && a.verified === b.verified;

function Slider({ id, label, min, max, value, onChange }: { id: string; label: string; min: number; max: number; value: number; onChange: (n: number) => void }) {
  return (
    <div className={v.row}>
      <label htmlFor={id}>{label}</label>
      <span className={v.val} aria-hidden="true">{value}</span>
      <input id={id} className={v.range} type="range" min={min} max={max} step={1} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}
function Tog({ label, on, onChange }: { label: string; on: boolean; onChange: (b: boolean) => void }) {
  return (
    <label className={v.tog}>
      <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}
