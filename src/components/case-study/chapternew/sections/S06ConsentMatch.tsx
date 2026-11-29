"use client";

import { useMemo, useState } from "react";
import s from "./S06Consent.module.css";
import c from "../chapternew.module.css";
import { SampleStamp, Seg } from "../Desk";
import { RollNumber } from "../motionKit";
import { BAND_NAME, EMPTY_PREFS, EXAMPLE_PREFS, SAMPLE_LISTING, computeMatch, matchBand, type Prefs } from "./S05ScoresLogic";

interface Budget {
  label: string;
  min: number | null;
  max: number | null;
}
const BUDGETS: Budget[] = [
  { label: "No budget set", min: null, max: null },
  { label: "₹50 L to ₹1 Cr", min: 5_000_000, max: 10_000_000 },
  { label: "₹80 L to ₹1.2 Cr", min: 8_000_000, max: 12_000_000 },
  { label: "₹1 Cr to ₹1.5 Cr", min: 10_000_000, max: 15_000_000 },
];
const QUALITY = 84;

const ANY = { value: "", label: "Any" };
const OPT = {
  bhk: [ANY, { value: "ONE_BHK", label: "1" }, { value: "TWO_BHK", label: "2" }, { value: "THREE_BHK", label: "3" }],
  budget: ["Any", "50L-1Cr", "80L-1.2Cr", "1-1.5Cr"].map((label, i) => ({ value: String(i), label })),
  city: [ANY, { value: "Pune", label: "Pune" }, { value: "Mumbai", label: "Mumbai" }],
  locality: [ANY, { value: "Baner", label: "Baner" }, { value: "Wakad", label: "Wakad" }],
  furnishing: [ANY, { value: "FURNISHED", label: "Full" }, { value: "SEMI_FURNISHED", label: "Semi" }, { value: "UNFURNISHED", label: "None" }],
  type: [ANY, { value: "APARTMENT", label: "Flat" }, { value: "VILLA", label: "Villa" }],
};

function Group({ label, value, onChange, opts }: { label: string; value: string; onChange: (v: string) => void; opts: { value: string; label: string }[] }) {
  return (
    <div className={s.fld}>
      <span className={s.fldL}>{label}</span>
      <Seg options={opts} value={value} onChange={onChange} label={label} mode="pressed" className={s.segFit} />
    </div>
  );
}

const budgetIndex = (p: Prefs) => String(Math.max(0, BUDGETS.findIndex((b) => b.min === p.minPrice && b.max === p.maxPrice)));

/** Buyer preferences on the left, the listing card and the points behind its match chip on the right. */
export default function S06ConsentMatch() {
  const [prefs, setPrefs] = useState<Prefs>(EXAMPLE_PREFS);
  const r = useMemo(() => computeMatch(SAMPLE_LISTING, prefs), [prefs]);
  const set = (p: Partial<Prefs>) => setPrefs((o) => ({ ...o, ...p }));
  const band = r.score === undefined ? null : matchBand(r.score);
  const status = r.score === undefined ? "No match chip: no preferences are set." : `Match ${r.score} percent, ${BAND_NAME[matchBand(r.score)]}.`;

  return (
    <div className={`${c.cols2} ${s.matchCols}`}>
      <div className={`${s.light} ${c.lift}`}>
        <SampleStamp />
        <p className={s.lightH}>Buyer preferences</p>
        <div className={s.selGrid}>
          <Group label="BHK" value={prefs.bhkType} onChange={(v) => set({ bhkType: v })} opts={OPT.bhk} />
          <Group label="Budget" value={budgetIndex(prefs)} onChange={(v) => set({ minPrice: BUDGETS[Number(v)].min, maxPrice: BUDGETS[Number(v)].max })} opts={OPT.budget} />
          <Group label="City" value={prefs.city} onChange={(v) => set({ city: v })} opts={OPT.city} />
          <Group label="Locality" value={prefs.locality} onChange={(v) => set({ locality: v })} opts={OPT.locality} />
          <Group label="Furnishing" value={prefs.furnishing} onChange={(v) => set({ furnishing: v })} opts={OPT.furnishing} />
          <Group label="Property type" value={prefs.propertyType} onChange={(v) => set({ propertyType: v })} opts={OPT.type} />
        </div>
        <div className={s.acts}>
          <button type="button" className={`${s.chipBtn}`} onClick={() => setPrefs(EXAMPLE_PREFS)}>Close match</button>
          <button type="button" className={`${s.chipBtn}`} onClick={() => setPrefs({ ...EMPTY_PREFS, bhkType: "THREE_BHK", city: "Mumbai", propertyType: "VILLA" })}>Poor match</button>
          <button type="button" className={s.ghostBtn} onClick={() => setPrefs(EMPTY_PREFS)}>Clear</button>
        </div>
        <p className={s.cap}>One hundred points: BHK 30, price position 25, city 15 plus locality 5, furnishing 15, property type 10. Only the preferences a buyer sets count.</p>
      </div>

      <div className={`${s.light} ${c.lift}`}>
        <article className={`${s.listing} ${c.plateFrame}`} aria-label="Sample listing card">
          <div className={s.photo} aria-hidden="true">
            <svg viewBox="0 0 120 80" width="120" height="80" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M16 70V36L60 8l44 28v34z" />
              <path d="M48 70V50h24v20M30 40h12M78 40h12" />
            </svg>
            <span className={s.pillL}>Verified owner</span>
            <span className={s.pillR}>Quality {QUALITY}</span>
          </div>
          <div className={s.listBody}>
            <div>
              <p className={s.cLoc}>Baner, Pune</p>
              <p className={s.cSpec}>2 BHK apartment, semi-furnished</p>
              <p className={s.cPrice}>₹90 L</p>
            </div>
            <div className={s.chipSlot} aria-hidden="true">
              {band ? (
                <span className={s.chip} data-b={band}><RollNumber value={r.score ?? 0} duration={300} />% match</span>
              ) : (
                <span className={s.noChip}>No chip</span>
              )}
            </div>
          </div>
        </article>
        <ul className={s.bars} aria-label="Points behind the match chip">
          {r.rows.length === 0 && <li className={s.noChip}>Set a preference to see where the points come from.</li>}
          {r.rows.map((x) => (
            <li key={x.label} className={s.bar}>
              <span>{x.label}</span>
              <span className={s.pts}>{x.earned} / {x.weight}</span>
              <span className={s.track}><span className={s.fill} style={{ ["--p" as string]: x.earned / x.weight }} /></span>
            </li>
          ))}
        </ul>
        <p className="sr-only" role="status">{status}</p>
      </div>
    </div>
  );
}
