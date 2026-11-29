"use client";

import { useId, useState } from "react";
import SectionShell from "../SectionShell";
import d from "./dashboard.module.css";
import s from "../of.module.css";
import LevelBoard from "./diagrams/LevelBoard";
import { Reveal, SampleData, Seg } from "../Desk";
import ZoomFrame, { type ZoomShot } from "./ZoomFrame";
import Tick from "./Tick";
import { DASH_BOXES, DASH_CLIP, DASH_CROP, LEVEL_FIGURES } from "./levelFigures";
import { useLightbox } from "../Lightbox";
import { STAG, useReducedMotionSafe } from "../motion";
import { DESIGN_NOTES, SHOTS, DESIGN_NOTES_LABEL, LEVELS, LEVEL_IDS, WHY_A11Y, WHY_ROWS, type LevelId } from "../data";
import { useLevel } from "../level";

const PANEL = "of-dash-panel";
const OPTIONS = LEVEL_IDS.map((id) => ({ value: id, label: LEVELS[id].name, controls: PANEL }));

const ZSHOTS: ZoomShot[] = LEVEL_IDS.map((id) => ({
  key: LEVELS[id].shot,
  src: SHOTS[LEVELS[id].shot].src,
  alt: SHOTS[LEVELS[id].shot].alt,
  clipBottomPx: DASH_CLIP[id],
}));

function Frames() {
  const [level, setLevel] = useLevel();
  const { open } = useLightbox();
  const reduced = useReducedMotionSafe();
  const def = LEVELS[level];
  const fig = LEVEL_FIGURES[level];
  return (
    <div className={d.frames}>
      <div className={d.frameHead}>
        <Seg options={OPTIONS} value={level} onChange={(v: LevelId) => setLevel(v)} label="Dashboard level" />
        <div className={d.headBtns}>
          <SampleData>Prototype, sample data</SampleData>
          <button type="button" className={d.toggle} onClick={() => open("dashWidgetmap")}>
            Widget map
          </button>
        </div>
      </div>
      <p className={d.vh} aria-live="polite">{`Showing the ${def.name} dashboard`}</p>
      <div id={PANEL} role="tabpanel" aria-label={`${def.name} dashboard`} className={d.panel}>
        <ZoomFrame
          shots={ZSHOTS}
          activeKey={def.shot}
          rects={DASH_CROP}
          bar={def.login}
          highlights={DASH_BOXES[level]}
          onOpen={() => open(def.shot)}
          openLabel={`Open the full ${def.name} dashboard screenshot`}
        />
        <div className={d.row}>
          <div className={d.panelCol}>
            <p className={d.who}>Logged in as {def.login}</p>
            <p className={d.answers} style={{ margin: 0 }}>
              <b>Answers:</b>
              {def.question}
            </p>
            <p className={d.fig}>
              <Tick value={fig.v} dp={fig.dp} prefix={fig.p} suffix={fig.s ?? ""} reduced={reduced} />
              <span className={d.figLbl}>{fig.label}</span>
            </p>
            <p className={d.counts}>
              <Tick value={def.counts.transactions} reduced={reduced} /> transactions · <Tick value={def.counts.cards} reduced={reduced} /> cards used ·{" "}
              <Tick value={def.counts.alerts} reduced={reduced} /> alerts
            </p>
          </div>
          <div className={d.panelCol}>
            <h4 className={d.blockH}>Needs you today</h4>
            <ol className={d.prios} key={level}>
              {def.priorities.map((p, i) => (
                <li key={p.title} style={{ animationDelay: `${i * STAG.tight}s` }}>
                  <span className={`${d.sev} ${p.sev === "Critical" ? d.sevCrit : ""}`}>{p.sev}</span>
                  <span className={d.prioT}>{p.title}</span>
                  <span className={d.prioS}>{p.sub}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className={d.panelCol}>
            <p className={d.who}>The headline</p>
            <p className={d.sentence}>{def.sentence}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Disclosure({ label, children }: { label: string; children: React.ReactNode }) {
  const [openIt, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <button type="button" className={d.moreBtn} aria-expanded={openIt} aria-controls={id} onClick={() => setOpen((v) => !v)}>
        <span>{label}</span>
        <span className={d.moreIc} aria-hidden="true">+</span>
      </button>
      <div id={id} role="region" aria-label={label} className={`${d.moreWrap} ${openIt ? d.open : ""}`}>
        <div className={d.moreIn}>{children}</div>
      </div>
    </div>
  );
}

function Why() {
  return (
    <Disclosure label="Why this design">
      <ul className={d.why}>
        {WHY_ROWS.map((r) => (
          <li key={r.changed}>
            <span className={d.wArea}>{r.area}</span>
            <p className={d.wChanged}>{r.changed}</p>
            <p className={d.wWhy}>{r.why}</p>
          </li>
        ))}
      </ul>
      <p className={d.a11y}>{WHY_A11Y}</p>
    </Disclosure>
  );
}

export default function Dashboard() {
  return (
    <SectionShell
      id="dashboard"
      headline="The same dashboard asks *a different question* at each level."
      tone="night"
      prose={[
        "The earlier vision assumed one flat customer. OneFleet has four kinds of logged-in user, so I prototyped one catalogue of widgets that keeps its place, title and look while its data, default filter and actions change by level.",
      ]}
    >
      <div className={d.block}>
        <Reveal>
          <Frames />
        </Reveal>
      </div>
      <div className={d.block}>
        <Reveal>
          <Disclosure label="Widget catalogue: all 13 widgets by level">
            <div className={d.catalogue}>
              <LevelBoard />
            </div>
          </Disclosure>
        </Reveal>
      </div>
      <div className={d.block}>
        <h3 className={d.blockH}>Design notes</h3>
        <p className={d.hint}>{DESIGN_NOTES_LABEL}</p>
        <ul className={d.notes} aria-label="Design notes">
          {DESIGN_NOTES.map((n, i) => (
            <Reveal as="li" key={n.area} delay={i * STAG.wide}>
              <div className={`${s.card} ${s.cardDk} ${d.noteCard}`}>
                <span className={d.noteNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <p className={d.noteArea}>{n.area}</p>
                <p className={d.noteTx}>{n.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
      <div className={d.block}>
        <Reveal>
          <Why />
        </Reveal>
      </div>
    </SectionShell>
  );
}
