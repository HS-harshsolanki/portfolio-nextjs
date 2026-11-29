"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import { OFF_CLOCK } from "./copy";
import { MusicCard, PlayersCard, TravelCard } from "./Interests";
import PhotoSlot from "./PhotoSlot";
import { Fade, RevealLines } from "./Reveal";
import styles from "./about.module.css";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
function Word({ children, x }: { children: string; x?: MotionValue<number> }) {
  return (
    <motion.div className={styles.word} style={x ? { x } : undefined}>
      {children}
    </motion.div>
  );
}
const toE = (p: number) => clamp01((p - 0.04) / 0.92);
const DWELL = 0.12; // share of each segment held at rest, per side

// Shared by the strip and the words: segment index, glide progress t (0..1 between
// the two dwells) and its sine in-out eased value k.
function glide(v: number, n: number): { seg: number; t: number; k: number } | null {
  if (n < 1) return null;
  const seg = Math.min(n - 1, Math.floor(v * n));
  const t = clamp01((v * n - seg - DWELL) / (1 - 2 * DWELL));
  return { seg, t, k: 0.5 - 0.5 * Math.cos(Math.PI * t) };
}
const SIDE = "0px -12% 0px -12%";

// Horizontal strip driven by vertical scroll, like the skills train.
export default function OffTheClock() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dims = useRef({ travel: 0, vw: 1440, tops: [0, 0, 0, 0], stops: [0, 0, 0, 0] });
  const { progress } = useSceneProgress(ref, 1);
  const [idx, setIdx] = useState(1);

  useEffect(() => {
    const measure = () => {
      const t = trackRef.current;
      if (!t) return;
      // On phones the last stop rests on the gutter like the others: give the track
      // end padding so the final panel can travel that far.
      t.style.paddingRight = "";
      const lastEl = t.querySelector<HTMLElement>("[data-pn]:last-child");
      if (window.innerWidth <= 760 && lastEl) {
        const g = t.querySelector<HTMLElement>("[data-pn]")?.offsetLeft ?? 0;
        const need = lastEl.offsetLeft - g + window.innerWidth - t.scrollWidth;
        if (need > 0) t.style.paddingRight = `${need + parseFloat(getComputedStyle(t).paddingRight || "0")}px`;
      }
      const isPhone = window.innerWidth <= 760;
      const travel = Math.max(0, t.scrollWidth - window.innerWidth);
      const tops = Array.from(t.querySelectorAll<HTMLElement>("[data-pn]")).map((p) => p.offsetLeft);
      // Rest positions: each panel sits exactly on the page gutter (panel 0 already does).
      const gutter = tops[0] ?? 0;
      const stops = tops.map((l, k) => (k === tops.length - 1 && !isPhone ? travel : Math.min(travel, Math.max(0, l - gutter))));
      dims.current = { vw: window.innerWidth, travel, tops, stops };
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  const e = useTransform(progress, toE);
  // Scroll maps to the strip in dwell-and-glide steps, so every panel comes to rest
  // fully on screen at the gutter instead of being caught half cropped.
  const x = useTransform(e, (v) => {
    const { stops } = dims.current;
    const g = glide(v, stops.length - 1);
    if (!g) return 0;
    return -(stops[g.seg] + (stops[g.seg + 1] - stops[g.seg]) * g.k);
  });
  // The words drift a little during a glide only, and sit flush with their card at
  // every rest stop, so a panel is never caught with its heading clipped.
  const wordX = useTransform(e, (v) => {
    const g = glide(v, dims.current.stops.length - 1);
    if (!g) return 0;
    return -Math.sin(Math.PI * g.t) * Math.min(32, dims.current.vw * 0.022);
  });

  // The intro panel fades out fast at the start of the first glide, before the first
  // card reaches it, so its text never reads as clipped fragments.
  const introOpacity = useTransform(e, (v) => {
    const g = glide(v, dims.current.stops.length - 1);
    if (!g || g.seg > 0) return g && g.seg > 0 ? 0 : 1;
    return 1 - clamp01(g.t / 0.3);
  });

  // The record in the Music card turns as the strip scrolls.
  const spin = useTransform(e, [0, 1], [0, 540]);

  useMotionValueEvent(e, "change", (v) => {
    const n = dims.current.stops.length - 1;
    setIdx(Math.max(1, Math.min(n, Math.round(v * n))));
  });

  return (
    <section
      id="offclock"
      aria-label="Off the clock"
      className="relative z-10 bg-cream text-night"
    >
      <motion.div ref={ref} className={styles.s5}>
        <div className={styles.stage5}>
          <motion.div ref={trackRef} className={styles.tr} style={reduced ? undefined : { x }}>
            <motion.div data-pn className={`${styles.pn} ${styles.pn0}`} style={reduced ? undefined : { opacity: introOpacity }}>
              <Fade>
                <span className={`${styles.eb} ${styles.v}`}>{OFF_CLOCK.eyebrow}</span>
              </Fade>
              <h2 className={styles.hl}>
                <RevealLines lines={[OFF_CLOCK.lines[0], <>in hand, <em key="m">camera out.</em></>]} />
              </h2>
              <Fade as="p" delay={0.26} className={styles.body}>
                {OFF_CLOCK.body}
              </Fade>
            </motion.div>
            <div data-pn className={`${styles.pn} ${styles.pn1}`}>
              <span className={styles.eb}>01</span>
              <Word x={reduced ? undefined : wordX}>Music</Word>
              <MusicCard spin={reduced ? undefined : spin} />
            </div>
            <div data-pn className={`${styles.pn} ${styles.pn2}`}>
              <span className={styles.eb}>02</span>
              <Word x={reduced ? undefined : wordX}>Badminton</Word>
              <div className={styles.plw}>
                <PhotoSlot n={9} margin={SIDE} />
                <PlayersCard />
              </div>
            </div>
            <div data-pn className={`${styles.pn} ${styles.pn4}`}>
              <span className={styles.eb}>03 · Through my lens</span>
              <Word x={reduced ? undefined : wordX}>Travel</Word>
              <TravelCard />
            </div>
          </motion.div>
          <div className={styles.bar5} aria-hidden="true">
            <span className={`${styles.eb} ${styles.act}`}>{OFF_CLOCK.words[idx - 1]}</span>
            <div className={styles.t}>
              <motion.div className={styles.f} style={{ scaleX: e }} />
              <b style={{ left: "33.333%" }} />
              <b style={{ left: "66.667%" }} />
            </div>
            <span className={styles.eb}>0{idx} / 03</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
