"use client";

import { PhoneBezel } from "../Frames";
import g from "../chapternew.module.css";
import { RevealGroup, RevealItem } from "../motionKit";
import { NEXT } from "./S11SystemData";
import s from "./S11System.module.css";

/** What is next: two plain cards, always visible, and the phone that exists today. */
export default function S11SystemNext() {
  return (
    <div className={s.blk}>
      <h3 className={s.h3}>What is next</h3>
      <RevealGroup className={s.closing}>
        <ol className={s.next}>
          {NEXT.map((n, i) => (
            <RevealItem as="li" i={i} key={n.t}>
              <div className={`${g.card} ${g.lift} ${s.nextCard}`}>
                <span className={g.cardHead}>{`0${i + 1}`}</span>
                <b>{n.t}</b>
                <span className={s.why}>{n.why}</span>
              </div>
            </RevealItem>
          ))}
        </ol>
        <RevealItem i={2} className={s.phone}>
          <PhoneBezel shot="mHome" caption="The mobile site today." />
        </RevealItem>
      </RevealGroup>
    </div>
  );
}
