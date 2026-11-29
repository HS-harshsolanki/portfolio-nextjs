"use client";

import SectionShell from "../SectionShell";
import b from "./S03Browse.module.css";
import s from "../chapternew.module.css";
import { Reveal } from "../Desk";
import { RevealGroup, RevealItem } from "../motionKit";
import S03BrowseDemo from "./S03BrowseDemo";

const DECISION = [
  { k: "Decision", v: "Rules first, Claude second. A plain parser reads the sentence in the browser, so search never waits on a model. Claude takes a second pass only when the rules find too little." },
  { k: "Alternative I rejected", v: "Sending every search to the model. It adds a delay to the most common action on the site and ties search to a service I do not control." },
  { k: "Cost", v: "A rule parser misses unusual phrasing. So the reading is shown back as filters the buyer can see and correct, instead of being hidden." },
];

export default function S03Browse() {
  return (
    <SectionShell
      id="browse"
      tone="night"
      headline="Search the way *you would tell a friend*"
      prose={["Buyers describe a home in a sentence: size, city, budget, in lakh or crore. The filters fill themselves in, and the buyer stays in charge of them."]}
    >
      <Reveal id="demo-search" className={`${b.block} ${b.anchor}`}>
        <h3 className={b.h3}>A sentence in, filters and homes out</h3>
        <S03BrowseDemo />
      </Reveal>

      <RevealGroup className={`${b.decide} ${b.decideGrid}`}>
        {DECISION.map((d, i) => (
          <RevealItem key={d.k} i={i} className={`${s.cardDk} ${b.dCard}`}>
            <span className={b.bar} aria-hidden="true" />
            <h4>{d.k}</h4>
            <p>{d.v}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </SectionShell>
  );
}
