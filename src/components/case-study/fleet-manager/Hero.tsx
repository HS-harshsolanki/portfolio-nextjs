"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import s from "./fm.module.css";
import { HERO, SHOTS } from "./data";
import { Footnote, InkPath, Lines, Pin, Reveal, Tape } from "./Desk";
import { useLightbox } from "./Lightbox";
import { cv, isFinePointer, useReducedMotionSafe, wipeState } from "./motion";
import Phone from "./Phone";
import { roughStrike } from "@/components/landing/art/rough";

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
              <span className={`${s.stamp} ${s.stampDash}`}>{HERO.pill}</span>
            </p>
            <h1 id="overview-h" className={s.h1} tabIndex={-1} aria-label={HERO.h1Plain}>
              <span aria-hidden="true">
                <Lines
                  immediate
                  delay={t0}
                  lines={[
                    "A fleet manager",
                    <span key="e" className={s.strikeWrap}>
                      in your <em>pocket.</em>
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
              <Footnote>{HERO.footnote}</Footnote>
            </Reveal>
          </div>
          <Phones t0={t0} />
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

/* ───────────── four phones, each scrolling its own screen ───────────── */

function Phones({ t0 }: { t0: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const { open } = useLightbox();
  const [paused, setPaused] = useState(false);
  const [off, setOff] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !isFinePointer()) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", String((e.clientX / window.innerWidth - 0.5) * 2));
        el.style.setProperty("--my", String((e.clientY / window.innerHeight - 0.5) * 2));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, [reduced]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOff(!e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={s.phones}
      style={{ "--fall": `${t0 + 0.35}s` } as CSSProperties}
      data-paused={paused ? "" : undefined}
      data-offscreen={off ? "" : undefined}
    >
      <p className="sr-only">{HERO.phonesSr}</p>
      {HERO.phones.map((p, i) => (
        <div key={p.key} className={s.phoneF} data-k={p.key}>
          <button
            type="button"
            className={s.phoneBtn}
            style={cv({ "--i": i })}
            aria-label={`Open ${SHOTS[p.key].name.toLowerCase()} at full size`}
            onClick={() => open(p.key)}
          >
            <Phone screen={p.key} roll={!reduced} dur={p.dur} eager />
          </button>
        </div>
      ))}
      {!reduced && (
        <button type="button" className={`${s.pill} ${s.phonePause}`} aria-pressed={paused} onClick={() => setPaused((v) => !v)}>
          {paused ? "Play" : "Pause"}
        </button>
      )}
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
