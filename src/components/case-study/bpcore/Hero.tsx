"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import s from "./bpcore.module.css";
import { SHOTS, STAGES, type Shot } from "./data";
import { InkPath, Lines, Pin, Reveal, Footnote } from "./Desk";
import { useLightbox } from "./Lightbox";
import { cv, isFinePointer, useReducedMotionSafe, wipeState } from "./motion";
import { roughEllipse, roughLine, roughStrike } from "@/components/landing/art/rough";

const TLDR_TITLE = "At a glance";
const TLDR_TEXT = "bpCore at scale: 32 UI libraries, 85,000+ components, 280+ projects. Leading it: about 10% less platform customisation.";

export default function Hero() {
  // Lines start at .55s behind the wipe; with no wipe (back-navigation) they start at once.
  const t0 = wipeState.played ? 0 : 0.55;
  return (
    <header id="overview" className={`${s.section} ${s.hero}`} aria-labelledby="overview-h">
      <div className={s.wrap}>
        <div className={s.heroGrid}>
          <div className={s.heroTxt}>
            <p className={s.kicker}>
              <span className={s.kickerDot} aria-hidden="true" />
              <span className="landing-label">Case study</span>
              <span className={`${s.stamp} ${s.stampDash}`}>Internal</span>
            </p>
            <h1 id="overview-h" className={s.h1} tabIndex={-1} aria-label="I led and designed bp's design hub, and I lead its design system.">
              <span aria-hidden="true">
                <Lines
                  immediate
                  delay={t0}
                  lines={[
                    "I led and designed bp’s design hub,",
                    "and I lead",
                    <span key="e" className={s.strikeWrap}>
                      <em>its design system</em>.
                      <svg className={s.strike} viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true">
                        <InkPath d={roughStrike(4, 7, 396, 11, 1.5, 1.4)} verm width={3} delay={t0 + 1.1} dur={0.5} />
                      </svg>
                    </span>,
                  ]}
                />
              </span>
            </h1>
            <Reveal className={s.dekWrap}>
              <p className={s.dek}>Helix teaches the method. bpCore is what you build with.</p>
              <Footnote>Schematics are redrawn from the screens.</Footnote>
            </Reveal>
          </div>
          <Fan t0={t0} />
        </div>

        <Strip />

        <div className={s.tldr}>
          <Reveal as="article" className={`${s.tl} ${s.tlNight}`} style={cv({ "--tilt": "0deg" })}>
            <Pin className={s.tlPin} />
            <h2 className={s.tlH}>{TLDR_TITLE}</h2>
            <p>{TLDR_TEXT}</p>
          </Reveal>
        </div>
      </div>
    </header>
  );
}

/* ───────────── fan of three browser windows ───────────── */

function Frame({ shot, caption, cls, eager }: { shot: Shot; caption: string; cls: string; eager?: boolean }) {
  const { register, open } = useLightbox();
  const id = useId();
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => register({ id, el: ref, shot, caption }), [register, id, shot, caption]);
  return (
    <div className={`${s.fanF} ${cls}`}>
      <button ref={ref} type="button" className={s.fanBtn} aria-label={`Open ${shot.alt} at full size`} onClick={() => open(id)}>
        <span className={s.fanBar} aria-hidden="true">
          <i />
          <i />
          <i className={s.fanBarV} />
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot.src} alt="" width={shot.w} height={shot.h} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
      </button>
    </div>
  );
}

function Fan({ t0 }: { t0: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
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
  return (
    <div ref={ref} className={s.fan} style={{ "--fall": `${t0 + 0.35}s` } as CSSProperties}>
      <Frame shot={SHOTS.framework} caption="Helix, Design thinking page." cls={s.fanL} />
      <Frame shot={SHOTS.whyBpcore} caption="Helix, Explore bpCore page." cls={s.fanR} />
      <Frame shot={SHOTS.welcome} caption="bpCore Storybook, Welcome page." cls={s.fanC} eager />
    </div>
  );
}

/* ───────────── stage strip: seven circles, a pin that walks them ───────────── */

const X0 = 70;
const DX = 116;
const CY = 64;

function Strip() {
  const reduced = useReducedMotionSafe();
  const wrap = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [held, setHeld] = useState(false);
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useState(2);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setSeen(true);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    const vis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  const walking = !reduced && seen && inView && visible && !held && !paused;
  useEffect(() => {
    if (!walking) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % STAGES.length), 900);
    return () => clearInterval(t);
  }, [walking]);

  useEffect(() => {
    const sc = scroller.current;
    if (!sc) return;
    const edge = () => {
      sc.toggleAttribute("data-l", sc.scrollLeft > 4);
      sc.toggleAttribute("data-r", sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 4);
    };
    edge();
    sc.addEventListener("scroll", edge, { passive: true });
    window.addEventListener("resize", edge);
    return () => {
      sc.removeEventListener("scroll", edge);
      window.removeEventListener("resize", edge);
    };
  }, []);

  const pinIdx = reduced ? 2 : idx;
  useEffect(() => {
    const sc = scroller.current;
    if (!sc || held || sc.scrollWidth <= sc.clientWidth) return;
    const left = Math.max(0, ((X0 + pinIdx * DX) / 840) * sc.scrollWidth - sc.clientWidth / 2);
    sc.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
  }, [pinIdx, held, reduced]);
  return (
    <div
      ref={wrap}
      className={s.strip}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false);
      }}
    >
      <p className="sr-only">Seven stages from Initiate to Test.</p>
      <div ref={scroller} className={s.stripScroll} role="group" tabIndex={0} aria-label="Stage track, scrolls sideways">
        <svg className={s.stripSvg} viewBox="0 0 840 170" role="presentation" aria-hidden="true">
          {STAGES.map((n, i) => {
            const cx = X0 + i * DX;
            const emp = n === "Empathize";
            return (
              <g key={n}>
                {i < STAGES.length - 1 && (
                  <>
                    <InkPath d={roughLine(cx + 28, CY, cx + DX - 28, CY, 30 + i, 1.4)} dash="1 7" width={2.4} delay={0.3 + i * 0.07} dur={0.4} play={seen} />
                  </>
                )}
                <g className={s.stripCircle} style={cv({ "--i": i })} data-on={seen ? "1" : undefined}>
                  <circle cx={cx} cy={CY} r={26} fill={emp ? "#E4572E" : "#F7F7EF"} />
                  <InkPath d={roughEllipse(cx, CY, 26, 26, 11 + i, 0.07, 2)} delay={0.1 + i * 0.07} dur={0.5} play={seen} />
                  <InkPath d={roughEllipse(cx + 0.6, CY - 0.4, 25, 25.5, 41 + i, 0.03, 2)} delay={0.2 + i * 0.07} dur={0.5} opacity={0.4} width={1.6} play={seen} />
                  <text x={cx} y={CY + 6} textAnchor="middle" className={s.stripNum} fill={emp ? "#F7F7EF" : "#252222"}>{i + 1}</text>
                </g>
                <text x={cx} y={CY + 52} textAnchor="middle" className={s.stripLbl} data-cur={pinIdx === i ? "1" : undefined}>{n}</text>
              </g>
            );
          })}
          {/* return arc, Test back towards Empathize: my illustration */}
          <InkPath d={`M ${X0 + 6 * DX} ${CY - 30} C ${X0 + 6 * DX - 30} ${CY - 74}, ${X0 + 2 * DX + 30} ${CY - 74}, ${X0 + 2 * DX + 6} ${CY - 31}`} dash="2 7" width={2} opacity={0.6} delay={1.0} dur={1.4} play={seen} />
          <path d={`M ${X0 + 2 * DX + 14} ${CY - 40} L ${X0 + 2 * DX + 5} ${CY - 30} L ${X0 + 2 * DX + 18} ${CY - 28}`} fill="none" stroke="#252222" strokeWidth={2} strokeLinecap="round" opacity={seen ? 0.6 : 0} style={{ transition: "opacity .3s 2s" }} />
          <g className={s.stripPin} style={{ transform: `translateX(${X0 + pinIdx * DX}px)`, opacity: seen ? 1 : 0 }}>
            <path d={`M 0 ${CY - 30} l -7 -14 a 8 8 0 1 1 14 0 z`} fill="#E4572E" stroke="#252222" strokeWidth={2} strokeLinejoin="round" />
            <circle cx={0} cy={CY - 49} r={2.6} fill="#F7F7EF" />
          </g>
        </svg>
      </div>
      <div className={s.stripFoot}>
        <p className={s.stripName} aria-hidden="true">
          <span className="landing-label">{String(pinIdx + 1).padStart(2, "0")}</span> <span key={pinIdx} className={s.swap}>{STAGES[pinIdx]}</span>
        </p>
        {!reduced && (
          <button type="button" className={s.pill} aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
            {paused ? "Play" : "Pause"}
          </button>
        )}
      </div>
    </div>
  );
}
