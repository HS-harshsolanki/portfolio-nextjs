"use client";

import SectionShell from "../SectionShell";
import s from "../bpcore.module.css";
import r from "./reflection.module.css";
import { Lines, Reveal } from "../Desk";
import { EMAIL } from "../data";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");

const COVERED = "Helix structure and content as shipped; bpCore structure as published in Storybook and on Helix.";

export default function Reflection() {
  return (
    <>
      <SectionShell
        id="role-and-results"
        headline="The two products *point at each other*."
        prose={[
          "The link between them is visible in the screens. Helix explains how bp designs and sends people to bpCore. bpCore is what they build with.",
          "Leading bpCore by aligning design with system capabilities cut platform customisation by about 10%. The principle: design with the system, not around it.",
        ]}
      >
        <div className={r.stack}>
          <Reveal>
            <div className={s.card}>
              <p>{COVERED}</p>
              <p>
                Happy to walk through the process, team and research on a call.{" "}
                <a className={s.textLink} href={`mailto:${EMAIL}`}>
                  Get in touch
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </SectionShell>

      {/* 4. closing quote band */}
      <section className={cx(s.section, s.green, r.band)} style={{ padding: "clamp(72px, 10vh, 112px) 0" }} data-ink="dark" aria-label="Closing principle">
        <div className={s.wrap}>
          <blockquote className={r.quote}>
            <p className={r.qText}>
              <Lines lines={["Design with the system,", <span key="l2"><em>not around it.</em></span>]} />
            </p>
            <Reveal as="div" className={r.qCite}>
              <span className={r.qDot} aria-hidden="true" />
              <cite>Working principle</cite>
            </Reveal>
          </blockquote>
        </div>
      </section>
    </>
  );
}
