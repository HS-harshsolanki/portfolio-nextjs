"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import ThemeSection from "@/components/landing/ThemeSection";
import { OPENING } from "./copy";
import PhotoSlot from "./PhotoSlot";
import { Arrow, Fade, RevealLines } from "./Reveal";
import { stableVh } from "./viewport";
import styles from "./about.module.css";

export default function Opening() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  // text drifts up slightly over the first screen; the scroll hint fades out
  const textY = useTransform(scrollY, (y) => {
    const vh = stableVh();
    return -0.06 * vh * Math.min(1, Math.max(0, y / vh));
  });
  const hintOpacity = useTransform(scrollY, [0, 40], [1, 0]);

  return (
    <ThemeSection theme="light" id="opening" label="Hello" className={styles.s1}>
      <motion.div className={styles.s1t} style={reduced ? undefined : { y: textY }}>
        <Fade immediate>
          <span className={styles.eb}>{OPENING.eyebrow}</span>
        </Fade>
        <h1>
          <RevealLines
            immediate
            delay={0.04}
            lines={[OPENING.lines[0], <>I&rsquo;m <em>Harsh.</em></>]}
          />
        </h1>
        <Fade immediate delay={0.14} as="p" className={styles.strap}>
          {OPENING.strap}
        </Fade>
      </motion.div>
      <div className={styles.s1ph}>
        <PhotoSlot n={1} par={0.08} />
      </div>
      <motion.div className={`${styles.hint} ${styles.eb}`} style={{ opacity: hintOpacity }} aria-hidden="true">
        Scroll <Arrow down />
      </motion.div>
    </ThemeSection>
  );
}
