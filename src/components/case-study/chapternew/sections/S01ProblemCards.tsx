"use client";

import cn from "../chapternew.module.css";
import { RevealGroup, RevealItem, RollNumber } from "../motionKit";
import { PAINS, brokerFee, formatInr, formatWords } from "./S01ProblemData";
import s from "./S01Problem.module.css";

/** Three familiar frustrations. Card 01 reads the calculator's price live; 02 and 03 point to the Trust demo. */
export default function S01ProblemCards({ lakh }: { lakh: number }) {
  const { price, low, high } = brokerFee(lakh);
  return (
    <RevealGroup as="ul" className={s.grid}>
      {PAINS.map((x, i) => (
        <RevealItem key={x.num} as="li" i={i} className={s.cell}>
          <div className={`${cn.card} ${cn.lift} ${s.card}`}>
            <p className={cn.cardHead}>
              <span>{x.tag}</span>
              <span className={cn.num}>{x.num}</span>
            </p>
            <h3 className={s.title}>{x.title}</h3>
            {i === 0 ? (
              <p className={s.live}>
                <span className={s.liveLab}>On {formatWords(price)}</span>
                <span className={s.liveVal}>
                  <RollNumber value={low} format={formatInr} />
                  <span aria-hidden="true"> to </span>
                  <span className="sr-only"> to </span>
                  <RollNumber value={high} format={formatInr} />
                </span>
              </p>
            ) : (
              <p className={s.live}>
                <span className={s.liveLab}>{i === 1 ? "Once a home is sold" : "Until the owner accepts"}</span>
                <span className={s.liveVal}>
                  {i === 1 ? "Closed to new requests" : (
                    <>
                      <span aria-hidden="true">+91 98••• ••210</span>
                      <span className="sr-only">Phone number hidden</span>
                    </>
                  )}
                </span>
              </p>
            )}
            <p className={s.answer}>
              <span aria-hidden="true">→ </span>
              {x.answer}
            </p>
            {i === 0 ? (
              <a className={cn.textLink} href="#problem-calc">Change the price below</a>
            ) : (
              <a className={cn.textLink} href="#demo-consent">See it in Trust</a>
            )}
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
