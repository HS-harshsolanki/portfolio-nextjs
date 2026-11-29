"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import s from "./rp.module.css";
import { HERO } from "./data";
import { InkPath, Lines, Pin, Plate, Reveal, Tape } from "./Desk";
import { useLightbox } from "./Lightbox";
import { cv, isFinePointer, useReducedMotionSafe, wipeState } from "./motion";

/** Seeded scribble under "once". Fixed so SSR and client agree. */
const SCRIBBLE = "M 4 8 Q 26 3.5 48 7 T 92 6 T 138 7.5";
/** Arrow from the Group layer down to the Card. Fixed geometry. */
const ARROW = "M 10 6 Q 58 14 52 96 Q 50 120 40 138 M 28 128 L 40 139 L 54 130";

export default function Hero() {
  // Lines start at .55s behind the wipe; with no wipe (back-navigation) they start at once.
  const t0 = wipeState.played ? 0 : 0.55;
  const reduced = useReducedMotionSafe();
  return (
    <header id="overview" className={`${s.section} ${s.hero}`} aria-labelledby="overview-h">
      <div className={s.wrap}>
        <div className={s.heroGrid}>
          <div className={s.heroTxt}>
            <p className={s.kicker}>
              <span className={s.kickerDot} aria-hidden="true" />
              <span className="landing-label">Case study</span>
            </p>
            <h1 id="overview-h" className={s.h1} tabIndex={-1} aria-label={HERO.h1Plain}>
              <span aria-hidden="true">
                <Lines
                  immediate
                  delay={t0}
                  lines={[
                    <span key="a">
                      Write the rule{" "}
                      <span className={s.strikeWrap}>
                        <em>once</em>,
                        <svg className={s.strike} viewBox="0 0 140 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                          <InkPath d={SCRIBBLE} verm width={3} delay={t0 + 1.1} dur={0.5} />
                        </svg>
                      </span>
                    </span>,
                    "apply it to many cards",
                  ]}
                />
              </span>
            </h1>
            <Reveal className={s.dekWrap}>
              <p className={s.dek}>{HERO.dek}</p>
              <p className={s.heroPill}>
                <span className={`${s.stamp} ${s.stampInk}`}>{HERO.statusPill}</span>
              </p>
            </Reveal>
          </div>
          <Cascade />
        </div>

        <Stats />

        <Reveal className={s.facts} as="ul">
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

/* ───────────── cascade stack: the profile list in front, two ghost levels behind ───────────── */

function Cascade() {
  const reduced = useReducedMotionSafe();
  const [pinned, setPinned] = useState(false);
  const [hot, setHot] = useState(false);
  const fan = pinned || hot;
  const fine = useRef(false);
  useEffect(() => {
    fine.current = isFinePointer();
  }, []);
  const c = HERO.cascade;
  const { open } = useLightbox();
  return (
    <div
      className={s.cascade}
      data-fan={fan ? "" : undefined}
      onPointerEnter={() => fine.current && !reduced && setHot(true)}
      onPointerLeave={() => setHot(false)}
      onFocus={() => !reduced && setHot(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHot(false);
      }}
    >
      <div className={`${s.ghostFrame} ${s.ghostGroup}`} aria-hidden="true">
        <span className={s.ghostTag}>{c.layers[0]}</span>
        <i className={s.ghostBar} style={{ width: "58%" }} />
        <i className={s.ghostBar} style={{ width: "40%" }} />
      </div>
      <div className={`${s.ghostFrame} ${s.ghostAccount}`} aria-hidden="true">
        <span className={s.ghostTag}>{c.layers[1]}</span>
        <i className={s.ghostBar} style={{ width: "50%" }} />
        <i className={s.ghostBar} style={{ width: "34%" }} />
      </div>
      <div className={s.cascadeFront}>
        <Plate shot="listHero" eager />
        <span className={s.cardChip} aria-hidden="true">
          <span className={s.cardChipDot} />
          {c.layers[2]}
        </span>
      </div>
      <svg className={s.cascadeArrow} viewBox="0 0 70 145" aria-hidden="true" focusable="false">
        <InkPath d={ARROW} verm width={2.6} dur={0.7} play={fan} />
      </svg>
      <span className={s.cascadeArrowTxt} aria-hidden="true">{c.arrow}</span>
      <div className={s.cascadeBar}>
        <button type="button" className={s.pill} aria-pressed={pinned} onClick={() => setPinned((v) => !v)}>
          {pinned ? c.toggleOff : c.toggleOn}
        </button>
        <button type="button" className={s.pill} onClick={() => open("listHero")}>
          View full size
        </button>
        <p className={s.cascadeCap} aria-live="polite">{fan ? c.caption : "Three levels, one rule: group, account, card."}</p>
      </div>
    </div>
  );
}

/* ───────────── stats strip with count-up ───────────── */

function Count({ n }: { n: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotionSafe();
  const [v, setV] = useState(n);
  useLayoutEffect(() => {
    if (!reduced) setV(0);
  }, [reduced]);
  useEffect(() => {
    const el = ref.current?.closest("li");
    if (!el || reduced) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t) / 1300);
          setV(Math.round(n * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [n, reduced]);
  return (
    <span ref={ref} className={s.statN}>
      <span className="sr-only">{n}</span>
      <span aria-hidden="true" className={s.statGhost}>{n}</span>
      <span aria-hidden="true">{v}</span>
    </span>
  );
}

function Stats() {
  return (
    <div>
      <Reveal as="ul" className={s.stats}>
        {HERO.stats.map((st) => (
          <li key={st.label}>
            <Count n={st.n} />
            <span className={s.statL}>{st.label}</span>
          </li>
        ))}
      </Reveal>
      <p className={s.footnote}>{HERO.statsChip}.</p>
    </div>
  );
}
