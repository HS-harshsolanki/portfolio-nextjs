"use client";

import { Fragment, type ReactNode } from "react";
import s from "./rp.module.css";
import { sectionById } from "./data";
import { Lines, Reveal } from "./Desk";
import { splitEm } from "./motion";

/**
 * Section frame. Reads number and label from SECTIONS so rail, crumb and header cannot drift.
 * `tone`: "cream" (default), "night" (ONLY Interviews), "green" (ONLY the closing Reflection band).
 * Children go in the body column (offset 90px at 900px and up). Use `wide` for full-width children.
 */
export default function SectionShell({
  id,
  headline,
  prose,
  tone = "cream",
  children,
  wide,
  className,
}: {
  id: string;
  /** "Plain text with one *italic phrase*." */
  headline: string;
  prose?: ReactNode[];
  tone?: "cream" | "night" | "green";
  children?: ReactNode;
  wide?: ReactNode;
  className?: string;
}) {
  const sec = sectionById(id);
  const dark = tone !== "cream";
  // One italic phrase per headline: split into masked lines by the author with "|" if needed.
  const lines = headline.split("|").map((l, i) => (
    <span key={i}>
      {splitEm(l).map((p, j) => (p.em ? <em key={j}>{p.t}</em> : <span key={j}>{p.t}</span>))}
    </span>
  ));
  const label = headline.replace(/[*|]/g, "");
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      data-ink={dark ? "dark" : undefined}
      className={[s.section, tone === "night" && s.night, tone === "green" && s.green, className].filter(Boolean).join(" ")}
    >
      <div className={s.wrap}>
        <header className={s.shHead}>
          <Reveal className={s.shNum}>
            <span className={`${s.verm} landing-label`}>{sec.num} · {sec.label}</span>
            <span className={s.ghost} aria-hidden="true">{sec.num}</span>
          </Reveal>
          <h2 id={`${id}-h`} className={s.h2} tabIndex={-1} aria-label={label}>
            <span aria-hidden="true">
              <Lines lines={lines} />
            </span>
          </h2>
        </header>
        <div className={s.shBody}>
          {prose && prose.length > 0 && (
            <Reveal className={s.prose}>
              <p>
                {prose.map((p, i) => (
                  <Fragment key={i}>
                    {i > 0 && " "}
                    {p}
                  </Fragment>
                ))}
              </p>
            </Reveal>
          )}
          {children}
        </div>
        {wide}
      </div>
    </section>
  );
}
