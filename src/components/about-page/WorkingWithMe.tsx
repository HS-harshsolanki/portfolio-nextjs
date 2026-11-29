"use client";

import ThemeSection from "@/components/landing/ThemeSection";
import { WORKING } from "./copy";
import { WorkingArt } from "./PlateArt";
import PhotoSlot from "./PhotoSlot";
import { Fade, RevealLines } from "./Reveal";
import styles from "./about.module.css";

export default function WorkingWithMe() {
  return (
    <ThemeSection theme="dark" id="working" anchor="working" label="Working with me" className={`${styles.s4} ${styles.dk}`}>
      <div className={styles.s4photo}>
        <PhotoSlot n={7} dark art={<WorkingArt on />} />
      </div>
      <div className={styles.s4text}>
        <Fade>
          <span className={`${styles.eb} ${styles.v}`}>{WORKING.eyebrow}</span>
        </Fade>
        <h2 className={styles.hl}>
          <RevealLines lines={[<>What you <em>get.</em></>]} />
        </h2>
        {WORKING.lines.map((l) => (
          <Fade key={l.h} className={styles.wl}>
            <h3>{l.h}</h3>
            <p>{l.p}</p>
          </Fade>
        ))}
        <div className={styles.ledger}>
          <Fade>
            <span className={styles.eb}>{WORKING.ledgerTitle}</span>
          </Fade>
          {WORKING.ledger.map((r, i) => (
            <Fade key={r.org} className={styles.lg} delay={i * 0.07}>
              <span className={styles.y}>{r.y}</span>
              <b className={`${styles.pill} ${r.now ? styles.pillNow : ""}`}>
                {r.org}
                {r.now ? <i /> : null}
              </b>
              <span>{r.note}</span>
            </Fade>
          ))}
        </div>
      </div>
    </ThemeSection>
  );
}
