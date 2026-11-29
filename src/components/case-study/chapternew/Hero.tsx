"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { roughStrike } from "@/components/landing/art/rough";
import s from "./chapternew.module.css";
import h from "./hero.module.css";
import { HERO, SHOTS, SITE_URL, type ShotKey } from "./data";
import { InkPath, Lines, Reveal } from "./Desk";
import { jumpTo } from "./Chrome";
import { CountUp, RevealGroup, RevealItem, useInViewOnce } from "./motionKit";
import { useReducedMotionSafe, wipeState } from "./motion";

const FIRST_HOLD = 1500;
const HOLD = 2200;

/** Four real product screens in one browser plate. Plays one pass, rests on Home. Pause, Replay, dots and Shuffle. */
function HeroVisual({ t0 }: { t0: number }) {
  const reduced = useReducedMotionSafe();
  const [beat, setBeat] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const [phone, setPhone] = useState(0);
  const loop = HERO.loop;
  const wrapRef = useRef<HTMLDivElement>(null);
  const seen = useInViewOnce(wrapRef, 0.3);

  // Autoplay once the plate is on screen. Reduced motion never autoplays.
  useEffect(() => {
    if (seen && !reduced && !done) setPlaying(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, reduced]);

  useEffect(() => {
    if (!playing) return;
    const wait = beat === 0 ? FIRST_HOLD + t0 * 1000 : HOLD;
    const id = window.setTimeout(() => {
      if (beat >= loop.length - 1) {
        // one pass finished: settle on Home
        setBeat(0);
        setPlaying(false);
        setDone(true);
      } else setBeat(beat + 1);
    }, wait);
    return () => window.clearTimeout(id);
  }, [playing, beat, loop.length, t0]);

  const toggle = useCallback(() => {
    if (playing) return setPlaying(false);
    if (done) {
      setDone(false);
      setBeat(0);
    }
    setPlaying(true);
  }, [playing, done]);

  const jump = (i: number) => {
    setPlaying(false);
    setBeat(i);
  };

  return (
    <div ref={wrapRef} className={h.visual}>
      <div className={h.stage}>
        <figure className={h.browser} aria-label="Four screens of the live ChapterNew site">
          <span className={`${s.tape} ${h.tape}`} aria-hidden="true" />
          <span className={h.bar} aria-hidden="true">
            <i /><i /><i />
            <span className={h.url}>chapternew.com</span>
          </span>
          <span className={h.screens}>
            {loop.map((l, i) => {
              const sh = SHOTS[l.shot as ShotKey];
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={l.shot} src={sh.src} alt={sh.alt} width={sh.w} height={sh.h} data-on={i === beat} aria-hidden={i === beat ? undefined : true} loading={i === 0 ? "eager" : "lazy"} decoding="async" draggable={false} />
              );
            })}
          </span>
        </figure>
        <div className={h.phone} aria-hidden="true">
          <span className={`${s.pin} ${h.pin}`} />
          <span className={h.phoneScreen}>
            {HERO.phone.map((p, i) => {
              const sh = SHOTS[p.shot as ShotKey];
              // eslint-disable-next-line @next/next/no-img-element
              return <img key={p.shot} src={sh.src} alt="" width={sh.w} height={sh.h} data-on={i === phone} loading="lazy" decoding="async" draggable={false} />;
            })}
          </span>
        </div>
      </div>
      <div className={h.controls}>
        <button type="button" className={`${s.pill} ${h.ctl}`} onClick={toggle}>
          {playing ? "Pause" : done ? "Replay" : "Play"}
        </button>
        <span className={h.dots} role="group" aria-label="Choose a screen">
          {loop.map((l, i) => (
            <button key={l.shot} type="button" className={h.dotBtn} aria-label={l.label} aria-current={i === beat ? "true" : undefined} onClick={() => jump(i)} />
          ))}
        </span>
        <span className={h.beat} aria-live="off">{loop[beat].label}</span>
        <button type="button" className={`${s.pill} ${h.ctl}`} onClick={() => setPhone((p) => (p + 1) % HERO.phone.length)} aria-label={`Shuffle the phone screen, now ${HERO.phone[phone].label}`}>
          Shuffle <span aria-hidden="true">↻</span>
        </button>
      </div>
    </div>
  );
}

function Proof() {
  return (
    <Reveal className={h.meter}>
      <ul className={h.proof} aria-label="At a glance">
        {HERO.stats.map((st, i) => (
          <li key={st.label}>
            <strong>
              {st.pre}
              <CountUp value={st.n} delay={300 + i * 70} duration={1100} />
              {st.post && <small>{st.post}</small>}
            </strong>
            <span>{st.label}</span>
          </li>
        ))}
      </ul>
      <p className={s.footnote}>{HERO.statsNote}</p>
    </Reveal>
  );
}

const TILTS = [-1.5, 0.8, 0];

export default function Hero() {
  // Lines start at .55s behind the wipe; with no wipe (back-navigation) they start at once.
  const t0 = wipeState.played ? 0 : 0.55;
  return (
    <header id="overview" className={`${s.section} ${h.hero}`} aria-labelledby="overview-h">
      <div className={s.wrap}>
        <div className={h.grid}>
          <div className={h.txt}>
            <p className={h.kicker}>
              <i className={h.dot} aria-hidden="true" />
              <span className="landing-label">Case study</span>
              <span className={`${s.stamp} ${s.stampDash}`}>{HERO.pill}</span>
            </p>
            <h1 id="overview-h" className={h.h1} tabIndex={-1} aria-label={HERO.h1Plain}>
              <span aria-hidden="true">
                <Lines
                  immediate
                  delay={t0}
                  lines={[
                    "A home without brokers.",
                    <span key="b">
                      So I built{" "}
                      <span className={h.strikeWrap}>
                        <em>the whole thing.</em>
                        <svg className={h.strike} viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true">
                          <InkPath d={roughStrike(4, 7, 396, 11, 1.5, 1.4)} verm width={3} delay={t0 + 1.1} dur={0.5} />
                        </svg>
                      </span>
                    </span>,
                  ]}
                />
              </span>
            </h1>
            <Reveal className={h.dekWrap} delay={t0 + 0.25}>
              <p className={h.dek}>{HERO.dek}</p>
              <p className={s.footnote}>{HERO.footnote}</p>
            </Reveal>
          </div>

          <Reveal delay={t0 + 0.4} style={{ gridArea: "visual", minWidth: 0 }}>
            <HeroVisual t0={t0} />
          </Reveal>

          <Reveal className={h.ctas} delay={t0 + 0.3}>
            <a
              className={`${s.pill} ${s.pillVerm}`}
              href="#live-product"
              onClick={(e) => {
                e.preventDefault();
                jumpTo(document.getElementById("capability-map") ? "capability-map" : "live-product");
              }}
            >
              {HERO.ctas.map} <span aria-hidden="true">↓</span>
            </a>
            <a className={s.pill} href={SITE_URL} target="_blank" rel="noopener noreferrer">
              {HERO.ctas.visit} <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Reveal>
        </div>

        <p className={h.scrollHint} aria-hidden="true">
          <span className="landing-label">Scroll</span>
          <span>↓</span>
        </p>

        <Proof />

        <Reveal>
          <dl className={h.facts}>
            {HERO.facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <RevealGroup className={h.tldr}>
          {HERO.tldr.map((t, i) => (
            <RevealItem key={t.h} i={i}>
              <div className={`${h.tl} ${i === 2 ? h.tlNight : ""}`} style={{ "--tilt": `${TILTS[i]}deg` } as React.CSSProperties}>
                {i < 2 && <span className={`${s.tape} ${h.tlTape}`} aria-hidden="true" />}
                <p className={h.tlH}>{t.h}</p>
                <p>{t.p}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </header>
  );
}
