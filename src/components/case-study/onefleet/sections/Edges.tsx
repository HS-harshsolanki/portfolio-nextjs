"use client";

import SectionShell from "../SectionShell";
import s from "../of.module.css";
import e from "./edges.module.css";
import { Reveal } from "../Desk";

const ROLE = [
  "Leading design for OneFleet at bp since 2022.",
  "Managing 5 to 12 designers across UK, EU and ANZ.",
  "Co-leading roadmap decisions with product and business leaders: $7M+ estimated cost impact (bp business estimate).",
  "20% faster task completion and 35% faster decisions on core workflows, measured through usability benchmarks and Mixpanel.",
  "Leading bpCore, with about 10% less platform customisation.",
  "Designed the future-state prototypes shown here (prototype, sample data).",
] as const;

export default function Edges() {
  return (
    <SectionShell id="edges" headline="Role and *results*." tone="cream">
      <Reveal as="section" className={s.card}>
        <h3 className="sr-only">Role and results</h3>
        <ul className={e.list}>
          {ROLE.map((c) => (
            <li key={c}>
              <span className={e.mark} aria-hidden="true">+</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </SectionShell>
  );
}
