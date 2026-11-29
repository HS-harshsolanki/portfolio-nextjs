"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import ThemeSection from "@/components/landing/ThemeSection";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { STEPS } from "./copy";
import { LeadArt, ShapedArt, WorkArt } from "./PlateArt";
import PhotoSlot from "./PhotoSlot";
import styles from "./about.module.css";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const wipe = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

const stepFor = (p: number) => (p >= 0.74 ? 2 : p >= 0.38 ? 1 : 0);

// Module-level transform callbacks: stable identities, nothing allocated per render.
const wipe1 = (p: number) => wipe(p, 0.3, 0.45);
const wipe2 = (p: number) => wipe(p, 0.67, 0.82);
const toClip = (v: number) => `inset(${((1 - v) * 100).toFixed(2)}% -14px ${(-14 * v).toFixed(1)}px -14px round 16px)`;
const toScale = (v: number) => 1.06 - 0.06 * v;
const toDim0 = ([a, b]: number[]) => 0.12 * a + 0.06 * b;
const toDim1 = (v: number) => 0.12 * v;
const toG0 = (v: number) => 1 - clamp01(v / 0.12);
const toG1 = ([a, b]: number[]) => clamp01((a - 0.55) / 0.35) * (1 - clamp01(b / 0.12));
const toG2 = (v: number) => clamp01((v - 0.55) / 0.35);
const toFill = (p: number) => clamp01(p);

export default function PinnedChapter() {
  const ref = useRef<HTMLDivElement>(null);
  const { progress, reduced } = useSceneProgress(ref, 1);
  const [step, setStep] = useState(0);

  // furthest step reached: each plate draws itself once, the first time its step comes in
  const [reached, setReached] = useState(0);
  useMotionValueEvent(progress, "change", (p) => {
    const s = stepFor(p);
    setStep(s);
    setReached((r) => Math.max(r, s));
  });

  const w1 = useTransform(progress, wipe1);
  const w2 = useTransform(progress, wipe2);
  const clip1 = useTransform(w1, toClip);
  const clip2 = useTransform(w2, toClip);
  const scale1 = useTransform(w1, toScale);
  const scale2 = useTransform(w2, toScale);
  const dim0 = useTransform([w1, w2], toDim0);
  const dim1 = useTransform(w2, toDim1);
  const g0 = useTransform(w1, toG0);
  // a plate's caption only appears once its wipe has mostly covered the previous plate
  const g1 = useTransform([w1, w2], toG1);
  const g2 = useTransform(w2, toG2);
  const fill = useTransform(progress, toFill);
  // fade the progress bar out as the pinned stage releases, so it is not left stranded
  const { scrollYProgress: release } = useScroll({ target: ref, offset: ["end end", "end 88%"] });
  const barOpacity = useTransform(release, (v) => 1 - clamp01(v));

  const shown = reduced ? -1 : step; // reduced: every step is shown, stacked

  return (
    <ThemeSection theme="light" id="shaped" anchor="shaped" label="What shaped me">
      <div ref={ref} className={styles.s3}>
        <div className={styles.stage3}>
          <div className={styles.s3text}>
            {STEPS.map((s, i) => {
              const on = shown === -1 || shown === i;
              return (
                <motion.div
                  key={s.title}
                  className={`${styles.step} ${on ? styles.stepOn : ""}`}
                  initial={false}
                  animate={{ opacity: on ? 1 : 0, y: on ? 0 : shown > i ? -14 : 18 }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { duration: on ? 0.4 : 0.25, ease: EASE_OUT_EXPO }
                  }
                  aria-hidden={!on}
                >
                  <span className={styles.eb}>{s.eyebrow}</span>
                  <span className={styles.big}>0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </motion.div>
              );
            })}
          </div>
          <div className={styles.plates}>
            <PhotoSlot n={4} className={`${styles.plate} ${styles.plate0}`} dim={reduced ? undefined : dim0} guideOpacity={reduced ? undefined : g0} art={<ShapedArt on />} />
            <PhotoSlot
              n={5}
              reveal={false}
              className={`${styles.plate} ${styles.plate1}`}
              figureStyle={reduced ? undefined : { clipPath: clip1 }}
              imgScale={reduced ? undefined : scale1}
              dim={reduced ? undefined : dim1}
              guideOpacity={reduced ? undefined : g1}
              art={<LeadArt on={reduced || reached >= 1} />}
            />
            <PhotoSlot
              n={6}
              reveal={false}
              className={`${styles.plate} ${styles.plate2}`}
              figureStyle={reduced ? undefined : { clipPath: clip2 }}
              imgScale={reduced ? undefined : scale2}
              guideOpacity={reduced ? undefined : g2}
              art={<WorkArt on={reduced || reached >= 2} />}
            />
          </div>
          <motion.div className={styles.bar3} aria-hidden="true" style={reduced ? undefined : { opacity: barOpacity }}>
            <span className={styles.eb}>0{step + 1} / 03</span>
            <div className={styles.track}>
              <motion.div className={styles.fill} style={{ scaleX: fill }} />
            </div>
          </motion.div>
        </div>
      </div>
    </ThemeSection>
  );
}
