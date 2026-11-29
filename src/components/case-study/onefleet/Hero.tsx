"use client";

import Link from "next/link";
import s from "./of.module.css";
import { HERO } from "./data";
import { InkPath, Lines, Pin, Reveal, Tape } from "./Desk";
import { cv, useReducedMotionSafe, wipeState } from "./motion";
import ThreeDesks from "./ThreeDesks";
import { roughStrike } from "@/components/landing/art/rough";

export default function Hero() {
  // Lines start at .55s behind the wipe; with no wipe (back-navigation) they start at once.
  const t0 = wipeState.played ? 0 : 0.55;
  const reduced = useReducedMotionSafe();
  return (
    <header id="overview" className={`${s.section} ${s.hero}`} aria-labelledby="overview-h">
      <div className={s.wrap}>
        <div className={s.heroGrid2}>
          <div className={s.heroTxt}>
            <p className={s.kicker}>
              <span className={s.kickerDot} aria-hidden="true" />
              <span className="landing-label">Case study</span>
              <span className={`${s.stamp} ${s.stampDash}`}>{HERO.pill}</span>
            </p>
            <h1 id="overview-h" className={s.h1} tabIndex={-1} aria-label={HERO.h1Plain}>
              <span aria-hidden="true">
                <Lines
                  immediate
                  delay={t0}
                  lines={[
                    "One platform for",
                    <span key="e" className={s.strikeWrap}>
                      <em>500K+ customers.</em>
                      <svg className={s.strike} viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true">
                        <InkPath d={roughStrike(4, 7, 396, 11, 1.5, 1.4)} verm width={3} delay={t0 + 1.1} dur={0.5} />
                      </svg>
                    </span>,
                  ]}
                />
              </span>
            </h1>
            <Reveal className={s.dekWrap}>
              <p className={s.dek}>{HERO.dek}</p>
            </Reveal>
          </div>
          <ThreeDesks />
        </div>

        <Reveal as="ul" className={s.statsIn}>
          {HERO.stats.map((st) => (
            <li key={st.label} className={s.statTile}>
              <span className={s.statV}>{st.v}</span>
              <span className={s.statL}>{st.label}</span>
            </li>
          ))}
        </Reveal>

        <Reveal className={`${s.facts} ${s.heroFacts}`} as="ul">
          {HERO.facts.map((m) => (
            <li key={m.label}>
              <span className="landing-label">{m.label}</span>
              <span className={s.factV}>{m.value}</span>
            </li>
          ))}
        </Reveal>

        <div className={s.tldr}>
          {HERO.tldr.map((t, i) => (
            <Reveal key={i} as="article" className={`${s.tl} ${i === 2 ? s.tlNight : ""}`} style={cv({ "--tilt": `${[-1.5, 0.8, 0][i]}deg` })}>
              {i < 2 ? <Tape className={s.tlTape} /> : <Pin className={s.tlPin} />}
              <h2 className={s.tlH}>{t.h}</h2>
              <p>{t.p}</p>
              {"link" in t && t.link ? (
                <p>
                  <Link href={t.link.href} className={s.textLink}>
                    {t.link.label}
                  </Link>
                </p>
              ) : null}
            </Reveal>
          ))}
        </div>

        {!reduced && (
          <p className={s.scrollHint} aria-hidden="true">
            <span className="landing-label">Scroll</span>
            <span className={s.scrollArrow}>↓</span>
          </p>
        )}
      </div>
    </header>
  );
}
