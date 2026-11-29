"use client";

import { useState } from "react";
import SectionShell from "../SectionShell";
import { Chip, Reveal, Seg } from "../Desk";
import Iceberg from "./diagrams/Iceberg";
import { FRICTIONS, FRICTION_SOURCE } from "../data";
import r from "./research.module.css";
import s from "../fm.module.css";

const THEME_OPTIONS = FRICTIONS.map((f, i) => ({ value: String(i), label: `${i + 1} ${f.name}` }));

export default function Research() {
  const [theme, setTheme] = useState("0");
  const idx = Number(theme);

  return (
    <SectionShell
      id="research"
      headline="The portal's problems *sit below the surface.*"
      prose={["Built from existing research with micro and small business users, the 2022 fleet-manager personas and the current portal.", "Four friction themes, and the iceberg beneath them."]}
    >
      <div className={r.wrap}>
        <Reveal>
          <div className={r.themes}>
            <Seg mode="pressed" label="Friction theme" options={THEME_OPTIONS} value={theme} onChange={setTheme} className={r.themeSeg} />
            <p className={`${r.statement} ${s.swapBlock}`} key={theme} aria-live="polite" aria-atomic="true">
              <span className={r.num} aria-hidden="true">{idx + 1}</span>
              {FRICTIONS[idx].line}
            </p>
            <div className={r.source}>
              <Chip tone="ghost">Research input</Chip>
              <p className={r.sourceTxt}>{FRICTION_SOURCE}</p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <figure className={r.figure}>
            <Iceberg />
            <figcaption className={s.cap}>Current-state analysis: portal underutilisation is the visible symptom of six causes below the surface.</figcaption>
          </figure>
        </Reveal>
      </div>
    </SectionShell>
  );
}
