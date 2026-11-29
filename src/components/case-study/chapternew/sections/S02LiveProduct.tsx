"use client";

import SectionShell from "../SectionShell";
import { Reveal } from "../Desk";
import { RevealGroup, RevealItem } from "../motionKit";
import { useState } from "react";
import { PhoneBezel } from "../Frames";
import g from "../chapternew.module.css";
import s from "./S02LiveProduct.module.css";
import S02LiveProductMap from "./S02LiveProductMap";
import S02LiveProductFit from "./diagrams/S02LiveProductFit";
import { ROLES } from "./S02LiveProductData";

/** Section 02, Product: my role, the capability map, and how the pieces fit together. */
export default function S02LiveProduct() {
  const [lane, setLane] = useState<number | null>(null);
  return (
    <SectionShell
      id="live-product"
      prose={[
        "ChapterNew is mine from the first idea to the last line: the product thinking, the design and the engineering, built with Claude. It is an owner-to-buyer marketplace for India, live at chapternew.com.",
        "Pick a lane to see what it powers, then any capability to watch a small sample of it work.",
      ]}
      wide={
        <div className={`${g.bodyCol} ${g.stackBlk}`}>
          <RevealGroup as="ul" className={`${g.cols3} ${s.roles}`}>
            {ROLES.map((r, i) => (
              <RevealItem as="li" key={r.title} i={i} className={`${g.card} ${s.role}`}>
                <span className={s.roleK}>{r.k}</span>
                <h3 className={s.roleT}>{r.title}</h3>
                <p className={s.roleP}>{r.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className={s.fitRow}>
            <PhoneBezel shot="mHome" caption="The homepage on a phone." className={s.phone} />
            <S02LiveProductFit lane={lane} onLane={setLane} />
          </Reveal>
          <S02LiveProductMap lane={lane} onLane={setLane} />
        </div>
      }
    />
  );
}
