"use client";

import { useState } from "react";
import SectionShell from "../SectionShell";
import { Footnote, Reveal, Seg } from "../Desk";
import CycleDiagram from "./CycleDiagram";
import { MOVES, NEEDS, QUESTIONS, QUESTIONS_INTRO } from "../data";
import f from "../fm.module.css";
import x from "./interviews.module.css";

const SR: React.CSSProperties = { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" };
const OPTIONS = MOVES.map((m, i) => ({ value: String(i), label: (<><span aria-hidden="true">{i + 1}</span><span style={SR}>{m.name}</span></>) }));

export default function Interviews() {
  const [move, setMove] = useState("0");
  const cur = MOVES[Number(move)];

  return (
    <SectionShell
      id="interviews"
      headline="Seven SME managers described *the same four needs.*"
      tone="night"
      prose={["The discovery framework had ten questions."]}
    >
      <div className={x.grid}>
        <div className={x.left}>
        <Reveal className={`${f.cardDk} ${x.panel}`}>
          <h3 className={`${f.verm} landing-label ${x.panelHd}`}>Four needs</h3>
          <ol className={x.needs}>
            {NEEDS.map((n, i) => (
              <Reveal as="li" key={n} className={x.need} delay={i * 0.06}>
                <span className={x.num} aria-hidden="true">{i + 1}</span>
                <span>{n}</span>
              </Reveal>
            ))}
          </ol>
          <Footnote>Paraphrased from the interviews.</Footnote>
        </Reveal>
        <div className={x.movesHd}>
          <Seg
            mode="pressed"
            label="Five moves in the cycle"
            options={OPTIONS}
            value={move}
            onChange={setMove}
            className={x.moves}
          />
          <p className={x.line} aria-live="polite">
            <span key={move} className={f.swap}>
              <b>Move {Number(move) + 1} of 5: {cur.name}</b>
              {cur.line}
            </span>
          </p>
          <p className={x.note}>
            The cycle is synthesised from the interviews.
          </p>
        </div>
        </div>

        <div className={x.right}>
          <Reveal className={x.plateWrap}>
            <CycleDiagram value={move} onChange={setMove} />
          </Reveal>
        </div>
      </div>

      <Reveal>
        <details
          className={x.more}
          onToggle={() => {
            if (typeof window !== "undefined") window.dispatchEvent(new Event("resize"));
          }}
        >
          <summary className={x.sum}>
            <span>Open the ten discovery questions</span>
            <span className={x.arrow} aria-hidden="true" />
          </summary>
          <div className={x.moreBody}>
            <p className={x.intro}>{QUESTIONS_INTRO}</p>
            <ol className={x.qs}>
              {QUESTIONS.map((q, i) => (
                <li key={q} className={`${x.q} ${f.tkIn}`} style={{ "--d": `${i * 0.04}s` } as React.CSSProperties}>
                  <span className={x.num} aria-hidden="true">{i + 1}</span>
                  <span>{q}</span>
                </li>
              ))}
            </ol>
          </div>
        </details>
      </Reveal>
    </SectionShell>
  );
}
