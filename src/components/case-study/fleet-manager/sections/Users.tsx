"use client";

import { useEffect, useState } from "react";
import s from "../fm.module.css";
import u from "./users.module.css";
import SectionShell from "../SectionShell";
import Phone from "../Phone";
import { Footnote, Reveal, Seg, Stamp } from "./../Desk";
import { JOURNEY, PERSONA, type PhaseKey } from "../data";
import { cv, useMounted } from "../motion";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
const TILTS = [-1.5, 1, -0.8, 1.4];
const PANEL_ID = "users-journey-panel";
const TABS = JOURNEY.map((p) => ({ value: p.key, label: p.label, controls: PANEL_ID }));

function Persona() {
  const [tp, setTp] = useState(0);
  const [more, setMore] = useState(false);
  const mounted = useMounted();
  const [tick, setTick] = useState(0);
  useEffect(() => setTick(1), []);
  const t = PERSONA.touchpoints[tp];
  return (
    <Reveal>
      <article className={cx(s.card, s.cardDk, u.persona)} aria-labelledby="users-persona-name">
        <header className={u.pHead}>
          <div>
            <h3 id="users-persona-name" className={u.pName}>{PERSONA.name}</h3>
            <p className={u.pRole}>{PERSONA.role}</p>
          </div>
          <Stamp className={u.pStamp}>Sample persona</Stamp>
        </header>
        <p className={u.day}>{PERSONA.day}</p>
        <div className={u.cols}>
          <section className={cx(u.collapsible)} data-open={more}>
            <h4 className={u.colH}>Daily workflow</h4>
            <ul className={u.list}>{PERSONA.workflow.map((w) => <li key={w}>{w}</li>)}</ul>
          </section>
          <section>
            <h4 className={u.colH}>Goals and needs</h4>
            <ul className={u.list}>{PERSONA.goals.map((w) => <li key={w}>{w}</li>)}</ul>
          </section>
          <section className={u.collapsible} data-open={more}>
            <h4 className={u.colH}>Pain points</h4>
            <ul className={u.list}>{PERSONA.pains.map((w) => <li key={w}>{w}</li>)}</ul>
          </section>
        </div>
        <button type="button" className={u.more} aria-expanded={more} onClick={() => setMore((v) => !v)}>
          {more ? "Less" : "More: workflow and pain points"}
        </button>
        <div className={u.tpWrap}>
          <h4 className={u.colH}>Touchpoints</h4>
          <div role="group" aria-label="Touchpoints" className={u.tpRow}>
            {PERSONA.touchpoints.map((p, i) => (
              <button
                key={p.name}
                type="button"
                className={cx(u.tp, mounted && tick > 0 && s.tkIn)}
                style={cv({ "--d": `${i * 0.06}s`, "--tilt": `${TILTS[i % TILTS.length]}deg` })}
                aria-pressed={i === tp}
                onClick={() => setTp(i)}
              >
                {p.name}
              </button>
            ))}
          </div>
          <p className={u.tpLine} aria-live="polite">
            <span key={tp} className={s.swap}>{t.name}: {t.line}</span>
          </p>
        </div>
      </article>
    </Reveal>
  );
}

function Tasks({ tasks }: { tasks: string[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? tasks : tasks.slice(0, 2);
  return (
    <>
      <ol className={u.tasks}>{shown.map((x) => <li key={x}>{x}</li>)}</ol>
      {tasks.length > 2 && (
        <button type="button" className={u.more} aria-expanded={all} onClick={() => setAll((v) => !v)}>
          {all ? "Fewer tasks" : `All ${tasks.length} tasks`}
        </button>
      )}
    </>
  );
}

function Journey() {
  const [phase, setPhase] = useState<PhaseKey>("first");
  const [view, setView] = useState<"challenges" | "opportunities">("challenges");
  const p = JOURNEY.find((x) => x.key === phase) ?? JOURNEY[0];
  const list = view === "challenges" ? p.challenges : p.opportunities;
  return (
    <Reveal className={u.journey}>
      <div className={u.jHead}>
        <h3 className={cx(u.jKick, "landing-label")}>Journey, four phases</h3>
        <Seg options={TABS} value={phase} onChange={setPhase} label="Journey phase" />
      </div>
      <div id={PANEL_ID} role="tabpanel" aria-label={`${p.label} phase`} aria-live="polite" className={u.panel}>
        <div className={u.crop} aria-hidden="true">
          {p.screen ? <Phone key={p.screen} screen={p.screen} width={150} /> : <div className={u.noScreen}>No screen for this phase</div>}
        </div>
        <div key={p.key} className={cx(s.swapBlock, u.body)}>
          <div className={u.block}>
            <h4>Tasks</h4>
            <Tasks key={p.key} tasks={p.tasks} />
          </div>
          <div className={u.block}>
            <div className={u.tHeadRow}>
              <div role="group" aria-label="Show challenges or opportunities" className={u.tog}>
                <button type="button" className={u.togBtn} aria-pressed={view === "challenges"} onClick={() => setView("challenges")}>Challenges</button>
                <button type="button" className={u.togBtn} aria-pressed={view === "opportunities"} onClick={() => setView("opportunities")}>Opportunities</button>
              </div>
            </div>
            <ul key={view} className={cx(u.items, s.swapBlock)} data-kind={view === "challenges" ? "ch" : "opp"} style={{ marginTop: 14 }}>
              {list.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <Footnote>The journey is synthesised from existing research. Troubleshooting is in the full map.</Footnote>
    </Reveal>
  );
}

export default function Users() {
  return (
    <SectionShell
      id="users"
      headline="The owner-manager *starts on a phone.*"
      prose={["Olivia is a constructed persona, synthesised from existing research and my interviews.", "The journey has five phases; four are shown, troubleshooting is in the full map."]}
    >
      <Persona />
      <Journey />
    </SectionShell>
  );
}
