"use client";

import SectionShell from "../SectionShell";
import { Reveal, Tape } from "../Desk";
import { PULL } from "../data";
import { STAG } from "../motion";
import c from "./context.module.css";
import LadderDiagram from "./diagrams/LadderDiagram";

const FACTS = [
  "Design Lead at bp since 2022",
  "Future-state prototypes on this page: dashboard, transactions, filters and cards (prototype, sample data)",
] as const;

export default function Context() {
  return (
    <SectionShell
      id="context"
      headline="A big platform with *four kinds* of user."
      tone="cream"
      prose={[
        "OneFleet is bp's fleet platform for Europe, with 500K+ customers and about 12M transactions a month. I have been Design Lead at bp since 2022, leading UX for OneFleet. Everything below is future-state prototype work with sample data.",
      ]}
    >
      <div className={c.stack}>
        <Reveal className={c.quoteWrap}>
          <figure className={c.quotePlate}>
            <Tape className={c.tape} />
            <blockquote className={c.quote}>
              <p>{PULL.quote}</p>
            </blockquote>
            <figcaption className={c.cite}>{PULL.cite}</figcaption>
          </figure>
        </Reveal>

        <ul className={c.strip}>
          {FACTS.map((f, i) => (
            <Reveal as="li" key={f} className={c.item} delay={i * STAG.base}>
              <span className={c.body}>
                <span className={c.title}>{f}</span>
              </span>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <LadderDiagram />
        </Reveal>
      </div>
    </SectionShell>
  );
}
