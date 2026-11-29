"use client";

import SectionShell from "../SectionShell";
import s from "../fm.module.css";
import r from "./reflection.module.css";
import { Chip, Lines, Reveal, Stamp } from "../Desk";
import { CLOSING, EMAIL } from "../data";

export default function Reflection() {
  return (
    <SectionShell
      id="reflection"
      headline="Starting from real users, *ending in a focused product.*"
      tone="green"
      prose={[CLOSING.worked]}
    >
      <div className={r.grid}>
        <blockquote className={r.quote}>
          <p className={r.qText}>
            <Lines lines={["Seven interviews and a MoSCoW pass set the scope.", <em key="l2">Testing the core flow comes next.</em>]} />
          </p>
          <Reveal as="div" className={r.qCite}>
            <span className={r.qDot} aria-hidden="true" />
            <cite>{CLOSING.cite}</cite>
          </Reveal>
        </blockquote>

        <Reveal as="div" className={r.next}>
          <span className={r.nextTag}>
            <Stamp>Next step</Stamp>
          </span>
          <h3 className={r.nextH}>Before polish</h3>
          <p className={r.nextP}>{CLOSING.next}</p>
        </Reveal>
      </div>

      <ul className={r.skills} aria-label="Skills shown">
        {CLOSING.skills.map((k, i) => (
          <li key={k} className={s.tkIn} style={{ ["--d" as string]: `${i * 0.04}s` }}>
            <Chip tilt={[-2, 1.5, -1, 2, -1.5, 1][i % 6]} tone={i === 3 ? "verm" : undefined}>
              {k}
            </Chip>
          </li>
        ))}
      </ul>

      <p className={r.offer}>
        <a className={s.textLink} href={`mailto:${EMAIL}`}>
          {CLOSING.offer}
        </a>
      </p>
      <p className={r.foot}>{CLOSING.footnote}</p>
    </SectionShell>
  );
}
