"use client";

import g from "../chapternew.module.css";
import { RevealGroup, RevealItem } from "../motionKit";
import { SWATCHES } from "./S11SystemData";
import s from "./S11System.module.css";

/** Look and feel: the product's voice in one line, then its palette on a card. Static, no copy interaction. */
export default function S11SystemTokens() {
  return (
    <RevealGroup className={s.blk}>
      <RevealItem>
        <h3 className={s.h3}>Look and feel</h3>
      </RevealItem>
      <RevealItem i={1}>
        <div className={`${g.card} ${s.brandCard}`}>
          <p className={s.brandTxt}><b>Find your next place in life.</b> One typeface, one accent colour and rounded corners. Warm and plain, so the homes do the talking.</p>
          <ul className={s.swatches} aria-label="Palette">
            {SWATCHES.map((c) => (
              <li key={c.name}>
                <span className={s.swChip} aria-hidden="true" style={{ background: c.hex }} />
                <span className={s.swTxt}><b>{c.name}</b><span>{c.hex}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </RevealItem>
    </RevealGroup>
  );
}
