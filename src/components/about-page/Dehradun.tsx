"use client";

import ThemeSection from "@/components/landing/ThemeSection";
import { DEHRADUN } from "./copy";
import Creature from "./Creature";
import { DehradunMap } from "./Maps";
import PhotoSlot from "./PhotoSlot";
import { Fade, RevealLines } from "./Reveal";
import styles from "./about.module.css";

export default function Dehradun() {
  return (
    <ThemeSection theme="light" id="dehradun" label="Where from" className={styles.s2}>
      <div className={styles.s2t}>
        <Fade>
          <span className={`${styles.eb} ${styles.v}`}>{DEHRADUN.eyebrow}</span>
        </Fade>
        <h2 className={styles.hxl}>
          <RevealLines lines={[DEHRADUN.lines[0], DEHRADUN.lines[1], <em key="e">{DEHRADUN.lines[2]}</em>]} />
        </h2>
        <Fade as="p" className={styles.body}>
          {DEHRADUN.body}
        </Fade>
        <Fade as="p" delay={0.09} className={styles.dev}>
          <span lang="hi">{DEHRADUN.devanagari}</span>
        </Fade>
      </div>
      <div className={styles.s2p}>
        <PhotoSlot n={2} ridge par={0.07} className={styles.s2a} style={{ ["--fy" as string]: "60%" }}>
          <Creature left="85%" top="67.5%" />
        </PhotoSlot>
        <PhotoSlot n={3} tiny className={styles.s2b} art={<DehradunMap />} />
      </div>
    </ThemeSection>
  );
}
