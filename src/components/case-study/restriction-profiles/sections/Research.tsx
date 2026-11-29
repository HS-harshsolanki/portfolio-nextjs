"use client";

import SectionShell from "../SectionShell";
import { RESEARCH } from "../data";
import ResearchLens from "./diagrams/ResearchLens";

export default function Research() {
  return (
    <SectionShell id="research" headline="Everyone describes what a rule can limit;|nobody described *reviewing a change* first" prose={RESEARCH.prose}>
      <ResearchLens />
    </SectionShell>
  );
}
