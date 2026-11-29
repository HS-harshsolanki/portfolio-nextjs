"use client";

import SectionShell from "../SectionShell";
import s from "../of.module.css";
import t from "./transactions.module.css";
import { SHOTS, TX_LEVELS, TX_LEVEL_LABEL, TX_LEVEL_NOTE, type LevelId, type ShotKey } from "../data";
import { Chip, Plate, Reveal, Seg } from "../Desk";
import { useLevel } from "../level";
import { useLightbox } from "../Lightbox";
import ZoomFrame, { type ZoomShot } from "./ZoomFrame";
import { TX_BOXES_BY_LEVEL, TX_CROP } from "./levelFigures";
import InsightScrolly from "./InsightScrolly";

const MORE: readonly ShotKey[] = ["fmMap", "fmTable", "fmCombine", "colsTx"];
const TX_IDS = TX_LEVELS.map((l) => l.id) as readonly string[];

const TX_ZSHOTS: ZoomShot[] = TX_LEVELS.map((l) => ({ key: l.shot, src: SHOTS[l.shot].src, alt: SHOTS[l.shot].alt }));

function LevelTabs() {
  const { open } = useLightbox();
  const [level, setLevel] = useLevel();
  // The shared store also has "account", which this page does not have a lens for: show Issuer.
  const id = (TX_IDS.includes(level) ? level : "issuer") as (typeof TX_LEVELS)[number]["id"];
  const cur = TX_LEVELS.find((l) => l.id === id) ?? TX_LEVELS[0];
  return (
    <div className={t.levels}>
      <div className={t.levelsHead}>
        <Seg
          label="User level for the all-transactions screen"
          className={t.segLevel}
          value={id}
          onChange={(v) => setLevel(v as LevelId)}
          options={TX_LEVELS.map((l) => ({ value: l.id, label: l.name, controls: "tx-level-panel" }))}
        />
        <Chip tone="ghost">{TX_LEVEL_LABEL}</Chip>
      </div>
      <div id="tx-level-panel" role="tabpanel" aria-label={`${cur.name} lens`} aria-live="polite" className={t.levelPanel}>
        <div className={t.levelGrid}>
          <ZoomFrame
            shots={TX_ZSHOTS}
            activeKey={cur.shot}
            rects={TX_CROP}
            bar={cur.lens}
            highlights={TX_BOXES_BY_LEVEL[cur.id]}
            onOpen={() => open(cur.shot)}
            openLabel={`Open the full ${cur.name} all-transactions screenshot`}
          />
          <dl key={cur.id} className={`${s.swapBlock} ${t.levelDl}`}>
            <div>
              <dt className="landing-label">Lens question</dt>
              <dd className={t.q}>{cur.question}</dd>
            </div>
            <div>
              <dt className="landing-label">Default grouping</dt>
              <dd>{cur.grouping}</dd>
            </div>
            <div>
              <dt className="landing-label">Summary sentence</dt>
              <dd>{cur.summary}</dd>
            </div>
          </dl>
        </div>
      </div>
      <p className={s.footnote}>{TX_LEVEL_NOTE}</p>
    </div>
  );
}

export default function Transactions() {
  return (
    <SectionShell
      id="transactions"
      headline="All transactions becomes *a short work queue*."
      tone="cream"
      prose={[
        "The all-transactions prototype opens with a plain-language summary and a ranked Needs attention list before it shows rows. Each number in the summary links to the rows below, and the period compares itself with the previous one.",
      ]}
      wide={
        <div className={t.body}>
          <Reveal>
            <InsightScrolly />
          </Reveal>
          <Reveal>
            <h3 className={t.h3}>What changes by level</h3>
            <LevelTabs />
          </Reveal>
          <Reveal>
            <details className={t.more}>
              <summary className="landing-label">More screens from the same prototype set</summary>
              <ul className={t.gallery}>
                {MORE.map((k) => (
                  <li key={k}>
                    <Plate shot={k} caption={SHOTS[k].caption} />
                  </li>
                ))}
              </ul>
            </details>
          </Reveal>
        </div>
      }
    />
  );
}
