"use client";

import Link from "next/link";
import SectionShell from "../SectionShell";
import { Reveal } from "../Desk";
import { SCALE } from "../data";
import ScaleField from "./diagrams/ScaleField";
import s from "../of.module.css";
import c from "./scale.module.css";

const BENCH = "Usability benchmarks and Mixpanel";
const RESULT_TILES: readonly { v: string; label: string; src?: string; link?: { href: string; label: string } }[] = [
  { v: "20%", label: "faster task completion on core workflows", src: BENCH },
  { v: "35%", label: "faster decisions on core workflows", src: BENCH },
  { v: "$7M+", label: "estimated cost impact from the roadmap work I co-led", src: "bp business estimate" },
  { v: "~10%", label: "less platform customisation, leading bpCore", link: { href: "/work/bpcore", label: "bpCore case study" } },
];

export default function Scale() {
  return (
    <SectionShell
      id="scale"
      headline="Half a million customers means *small* changes land big."
      tone="cream"
      prose={[
        "These numbers show the size of the surface a design decision lands on.",
      ]}
    >
      <div className={c.body}>
        <p className="sr-only">
          {SCALE.customers} customers. {SCALE.transactions} across Europe. About 24 transactions per customer a month: 12M divided by 500K. An average hides the spread.
        </p>
        <Reveal>
          <ScaleField />
        </Reveal>

        <ul className={c.stats} aria-label="Scale figures">
          <Reveal as="li" className={`${s.card} ${c.stat}`}>
            <span className={c.num}>{SCALE.customers}</span>
            <span className={c.lbl}>customers</span>
          </Reveal>
          <Reveal as="li" className={`${s.card} ${c.stat}`} delay={0.06}>
            <span className={c.num}>{SCALE.transactions.replace(" a month", "")}</span>
            <span className={c.lbl}>transactions a month across Europe</span>
          </Reveal>
          <Reveal as="li" className={`${s.card} ${c.stat}`} delay={0.12}>
            <span className={c.num}>~24</span>
            <span className={c.lbl}>transactions per customer a month</span>
            <p className={c.note}>12M divided by 500K. An average hides the spread.</p>
          </Reveal>
        </ul>

        <div>
          <h3 className={c.resHead}>Results</h3>
          <ul className={c.results}>
            {RESULT_TILES.map((r, i) => (
              <Reveal as="li" key={r.v} className={c.tileLi} delay={i * 0.05}>
                <article className={`${s.card} ${c.tile}`}>
                  <span className={c.v}>{r.v}</span>
                  <span className={c.lbl}>{r.label}</span>
                  {r.link && (
                    <Link href={r.link.href} className={c.link}>
                      {r.link.label}
                    </Link>
                  )}
                  {r.src && <p className={c.src}>{r.src}</p>}
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}
