"use client";

import s from "./of.module.css";
import { CLOSING_QUOTE } from "./data";
import { Reveal } from "./Desk";

/** Closing band (ink). One fixed line, a principle and not a result. Follows NextCase, so never adjacent to the green band. */
export default function ClosingQuote() {
  return (
    <section className={`${s.section} ${s.night} ${s.closeQ}`} data-ink="dark" aria-label="Closing note">
      <div className={s.wrap}>
        <Reveal as="blockquote" className={s.closeBq}>
          <p>{CLOSING_QUOTE.text}</p>
          <footer className="landing-label">{CLOSING_QUOTE.cite}</footer>
        </Reveal>
      </div>
    </section>
  );
}
