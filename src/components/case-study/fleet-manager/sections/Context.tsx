"use client";

import { useState } from "react";
import s from "../fm.module.css";
import c from "./context.module.css";
import SectionShell from "../SectionShell";
import { Aim, Chip, Reveal, Seg } from "../Desk";
import { BRIEF, OBJECTIVES, RISKS } from "../data";
import { STAG } from "../motion";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

type Tab = "challenge" | "solution" | "impact";
const PANEL_ID = "context-brief-panel";
const TAB_LABEL: Record<Tab, string> = { challenge: "Challenge", solution: "Solution", impact: "Intended impact" };

function Brief() {
  const [tab, setTab] = useState<Tab>("challenge");
  const text = tab === "challenge" ? BRIEF.challenge : tab === "solution" ? BRIEF.solution : BRIEF.impact;
  return (
    <div className={c.brief} style={{ gridTemplateColumns: "minmax(0, 1fr)" }}>
      <Reveal className={c.tabs}>
        <Seg<Tab>
          className={c.seg}
          label="Project brief"
          mode="tabs"
          value={tab}
          onChange={setTab}
          options={(Object.keys(TAB_LABEL) as Tab[]).map((v) => ({ value: v, label: TAB_LABEL[v], controls: PANEL_ID }))}
        />
        <div id={PANEL_ID} role="tabpanel" aria-label={TAB_LABEL[tab]} aria-live="polite" className={c.card}>
          <div key={tab} className={cx(s.swapBlock, c.inner)}>
            <p className={c.cardP}>{text}</p>
            {tab !== "solution" && (
              <div className={c.cardTag}>
                {tab === "challenge" ? <span className={c.tag}>From the brief</span> : <Aim />}
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function Rows({ items, risk }: { items: { name: string; gloss: string }[]; risk?: boolean }) {
  return (
    <ul className={c.list}>
      {items.map((it, i) => (
        <Reveal as="li" key={it.name} delay={i * STAG.base}>
          <span className={c.name}>
            {!risk && (
              <span className={c.num} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
            )}
            {it.name}
            {risk && <Chip tone="ghost">Risk</Chip>}
          </span>
          <span className={c.gloss}>{it.gloss}</span>
        </Reveal>
      ))}
    </ul>
  );
}

export default function Context() {
  return (
    <SectionShell
      id="context"
      headline="Small fleets ran on *slow desktop tools,* so I designed for the phone."
      prose={[
        "The brief: small and micro fleet operators tracked up to 300,000 L of annual fuel spend in slow desktop tools.",
        "Success depended on testing with real users and on connecting legacy systems.",
      ]}
    >
      <div className={c.stack}>
        <Brief />
        <div className={c.cols}>
          <div>
            <h3 className={c.colH}>Objectives</h3>
            <Rows items={OBJECTIVES} />
          </div>
          <div>
            <h3 className={c.colH}>Risks</h3>
            <Rows items={RISKS} risk />
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
