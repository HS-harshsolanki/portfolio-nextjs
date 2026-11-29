"use client";

import ThemeSection from "@/components/landing/ThemeSection";
import { LAST } from "./copy";
import { PuneMap } from "./Maps";
import PhotoSlot from "./PhotoSlot";
import { Arrow, Fade, RevealLines } from "./Reveal";
import styles from "./about.module.css";

export default function LastSpread() {
  return (
    <ThemeSection theme="light" id="next" label={LAST.eyebrow} className={styles.s6}>
      <Fade>
        <span className={`${styles.eb} ${styles.v}`}>{LAST.eyebrow}</span>
      </Fade>
      <h2 className={styles.hxl}>
        <RevealLines lines={[...LAST.lines]} />
      </h2>
      <div className={styles.s6photo}>
        <PhotoSlot n={13} art={<PuneMap />} />
      </div>
      <Fade delay={0.12}>
        <a className={styles.lnk} href={LAST.resumeHref} download>
          {LAST.resumeLabel} <Arrow down />
        </a>
      </Fade>
    </ThemeSection>
  );
}
