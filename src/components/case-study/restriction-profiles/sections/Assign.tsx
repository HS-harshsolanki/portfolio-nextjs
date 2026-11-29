"use client";

import SectionShell from "../SectionShell";
import { Reveal } from "../Desk";
import { ASSIGN } from "../data";
import AssignClash from "./diagrams/AssignClash";
import AssignBulk from "./diagrams/AssignBulk";
import a from "./diagrams/assign.module.css";

export default function Assign() {
  return (
    <SectionShell
      id="assign"
      headline="Assigning a rule should show the *result* before it reaches many cards"
      prose={ASSIGN.prose}
      wide={
        <>
          <Reveal className={a.block}>
            <AssignClash />
          </Reveal>
          <Reveal className={a.block}>
            <AssignBulk />
          </Reveal>
        </>
      }
    />
  );
}
