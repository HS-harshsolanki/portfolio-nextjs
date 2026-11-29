"use client";

import SectionShell from "../SectionShell";
import { Reveal } from "../Desk";
import v from "./S04Sell.module.css";
import S04SellStepper from "./S04SellStepper";
import S04SellScore from "./S04SellScore";
import S04SellBench from "./S04SellBench";
import S04SellDecisions from "./S04SellDecisions";
import S04SellAudit from "./S04SellAudit";

const Head = ({ title, sub }: { title: string; sub: string }) => (
  <div className={v.bh}>
    <h3>{title}</h3>
    <p>{sub}</p>
  </div>
);

export default function S04Sell() {
  return (
    <SectionShell
      id="sell"
      tone="cream"
      prose={[
        <>Posting is the part an owner has to finish, so every choice here favours finishing. Three decisions shaped it, each with something I gave up.</>,
      ]}
    >
      <Reveal className={v.block}>
        <Head title="Three decisions" sub="What I chose, what I turned down, what it cost." />
        <S04SellDecisions />
      </Reveal>

      <Reveal className={v.block}>
        <Head title="Six steps" sub="Tap a step." />
        <S04SellStepper />
      </Reveal>

      <Reveal className={v.block}>
        <Head title="Quality score" sub="Out of 100, across six areas. Move the sliders." />
        <S04SellScore />
      </Reveal>

      <Reveal className={v.block}>
        <Head title="The AI writer" sub="Four tones. Pick one." />
        <S04SellBench />
      </Reveal>

      <Reveal className={v.block}>
        <Head title="Design audit" sub="One fix, before and after." />
        <S04SellAudit />
      </Reveal>
    </SectionShell>
  );
}
