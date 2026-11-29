"use client";

import Link from "next/link";
import SectionShell from "../SectionShell";
import s from "../of.module.css";
import d from "./deepdives.module.css";
import { Reveal } from "../Desk";
import { DEEP_DIVES, OTHER_WORK } from "../data";

export default function DeepDives() {
  return (
    <SectionShell
      id="deepdives"
      headline="Related work *has its own pages*."
      tone="cream"
      prose={[
        "Restriction profiles is a OneFleet feature with its own case study, so I link it here rather than repeat it, alongside the design system and the mobile app that OneFleet builds on.",
      ]}
    >
      <ul className={d.pair}>
        {DEEP_DIVES.map((x, i) => (
          <Reveal as="li" key={x.href} className={d.item} delay={i * 0.08}>
            <Link href={x.href} className={`${s.card} ${d.card}`} aria-label={`${x.name} case study: ${x.title}. ${x.status}`}>
              <span className={d.shot}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.image.src} width={x.image.w} height={x.image.h} alt={x.image.alt} loading="lazy" decoding="async" />
                <span className={d.dot} aria-hidden="true" />
              </span>
              <span className={d.body}>
                <span className={`landing-label ${d.sub}`}>{x.subtitle}</span>
                <span className={d.title}>{x.title}</span>
                <span className={d.sum}>{x.summary}</span>
                <span className={d.status}>{x.status}</span>
                <span className={d.go}>
                  <span>Read the case study</span>
                  <span className={d.arrow} aria-hidden="true">→</span>
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
      <Reveal className={d.muted}>
        <p className="landing-label">Related, but separate</p>
        <ul>
          {OTHER_WORK.map((w) => (
            <li key={w.href}>
              <Link href={w.href}>{w.label}</Link>
              <span className={s.footnote}>{` is ${w.note}.`}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </SectionShell>
  );
}
