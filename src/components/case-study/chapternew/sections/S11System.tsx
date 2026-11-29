"use client";

import SectionShell from "../SectionShell";
import g from "../chapternew.module.css";
import S11SystemTokens from "./S11SystemTokens";
import S11SystemCalls from "./S11SystemCalls";
import S11SystemNext from "./S11SystemNext";
import S11SystemClose from "./S11SystemClose";

const PROSE = [
  "ChapterNew is live at chapternew.com and waiting for its first listings. This case study covers how it was built and the decisions behind it.",
];

export default function S11System() {
  return (
    <SectionShell id="system" tone="cream" prose={PROSE}>
      <div className={g.stackBlk}>
        <S11SystemCalls />
        <S11SystemTokens />
        <S11SystemNext />
        <S11SystemClose />
      </div>
    </SectionShell>
  );
}
