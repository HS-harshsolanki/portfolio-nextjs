"use client";

import SectionShell from "../SectionShell";
import c from "./cards.module.css";
import { Footnote, Plate, Reveal, Tape } from "../Desk";
import { CAPTURE_NOTES } from "../data";
import ColumnLab from "./ColumnLab";

export default function Cards() {
  return (
    <SectionShell
      id="cards"
      headline="Let people choose columns, *but only seven*."
      tone="cream"
      prose={[
        "The cards and transactions tables let people choose their own columns, with a limit of seven, some columns locked as required, and a clear way back to the default.",
      ]}
    >
      <div className={c.stack}>
        <Reveal>
          <ColumnLab />
        </Reveal>

        <div>
          <div className={c.capture}>
            <Reveal className={c.rel}>
              <Tape className={c.tapeA} />
              <Plate shot="cardsCols" caption="The Columns popover at the limit, as captured from the prototype." />
            </Reveal>
            <Reveal>
              <h3 className={c.notesH}>What is on screen</h3>
              <ol className={c.notes}>
                {CAPTURE_NOTES.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </Reveal>
          </div>
          <div className={c.pair}>
            <Reveal><Plate shot="cardsList" /></Reveal>
            <Reveal><Plate shot="colsTx" /></Reveal>
          </div>
          <Footnote>The table and chooser above are rebuilt from the prototype&rsquo;s column names. Cell values are sample values.</Footnote>
        </div>
      </div>
    </SectionShell>
  );
}
