"use client";

import SectionShell from "../SectionShell";
import { USERS } from "../data";
import UsersLens from "./diagrams/UsersLens";
import UsersBlueprint from "./diagrams/UsersBlueprint";

export default function Users() {
  return (
    <SectionShell
      id="users"
      headline="Three people touch a rule,|and each needs to *see* something different"
      prose={[USERS.intro, "The blueprint is synthesised. Card sync status, rule source labels and the audit trail are concepts."]}
    >
      <UsersLens />
      <UsersBlueprint />
    </SectionShell>
  );
}
