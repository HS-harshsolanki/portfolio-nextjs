"use client";

import SectionShell from "../SectionShell";
import r from "./route.module.css";
import RouteBoard from "./Route.Board";
import RoutePlayer from "./Route.Player";

/** Section 03: route board and flow player. */
export default function Route() {
  return (
    <SectionShell
      id="route"
      headline="Each need has *a home*."
      prose={["Pick a need. The board lights where it lives."]}
    >
      <div className={r.stack}>
        <RouteBoard />
        <RoutePlayer />
      </div>
    </SectionShell>
  );
}
