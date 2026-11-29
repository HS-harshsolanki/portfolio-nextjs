"use client";

import { useState } from "react";
import SectionShell from "../SectionShell";
import { Reveal } from "../Desk";
import cn from "../chapternew.module.css";
import S01ProblemCards from "./S01ProblemCards";
import S01ProblemCalc from "./S01ProblemCalc";
import { PRICE_DEFAULT_LAKH } from "./S01ProblemData";

export default function S01Problem() {
  // One sample price drives both the first card and the calculator.
  const [lakh, setLakh] = useState(PRICE_DEFAULT_LAKH);
  return (
    <SectionShell
      id="problem"
      tone="cream"
      prose={[
        "Buying from an owner should be the simple route. In practice a broker sits in the middle, listings outlive the homes they describe, and a phone number posted once is harvested for good. That is the premise ChapterNew starts from, drawn from its own product copy rather than market research.",
      ]}
    >
      <div className={cn.stackBlk}>
        <S01ProblemCards lakh={lakh} />
        <Reveal>
          <S01ProblemCalc lakh={lakh} onChange={setLakh} />
        </Reveal>
      </div>
    </SectionShell>
  );
}
