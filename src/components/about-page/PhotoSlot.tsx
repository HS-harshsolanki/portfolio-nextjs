"use client";

import { useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionStyle, type MotionValue, type Variants } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { photo, photoSrc } from "./photos";
import Fallback from "./Fallback";
import styles from "./about.module.css";

const FIGURE: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
};
const IMG: Variants = {
  hidden: { scale: 1.06 },
  visible: { scale: 1, transition: { duration: 0.7, ease: EASE_OUT_EXPO } },
};

const RIDGE = (
  <svg className={styles.ridge} viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">
    <rect width="600" height="400" fill="#e4572e" fillOpacity={0.06} />
    <ellipse cx="450" cy="120" rx="36" ry="36" fill="#e4572e" />
    <path d="M0 230 L70 196 L150 214 L230 168 L320 192 L400 150 L480 182 L600 160 L600 400 L0 400Z" fill="rgba(37,34,34,.07)" />
    <path d="M0 262 L90 226 L170 246 L260 200 L340 230 L430 196 L520 224 L600 206 L600 400 L0 400Z" fill="rgba(37,34,34,.14)" />
    <path d="M0 300 L80 270 L200 290 L300 252 L400 278 L470 242 L520 238 L548 216 L560 216 L600 232 L600 400 L0 400Z" fill="rgba(37,34,34,.26)" stroke="#252222" strokeWidth={2.4} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
  </svg>
);

export interface PhotoSlotProps {
  n: number;
  className?: string;
  dark?: boolean;
  tiny?: boolean;
  ridge?: boolean;
  /** parallax amplitude for the picture inside the frame (fraction of frame height) */
  par?: number;
  /** false: the slot does not reveal itself (its parent drives it) */
  reveal?: boolean;
  /** viewport margin for the reveal (horizontal strips use a negative side margin) */
  margin?: string;
  /** scrubbed image scale and dimming (pinned plate stack) */
  imgScale?: MotionValue<number>;
  dim?: MotionValue<number>;
  /** opacity of the caption chip (pinned stack: outgoing captions fade before the next plate covers them) */
  guideOpacity?: MotionValue<number>;
  figureStyle?: MotionStyle;
  style?: CSSProperties;
  children?: ReactNode; // the creature
  /** illustrated art shown instead of the placeholder while no photo is present */
  art?: ReactNode;
}

// Owns the scroll tracker, so only slots that actually parallax register one.
function ParallaxArt({ target, amp, children }: { target: RefObject<HTMLElement | null>; amp: number; children: ReactNode }) {
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${amp * 85}%`, `${-amp * 85}%`]);
  return (
    <motion.div className={`${styles.art} ${styles.artPar}`} style={{ y, willChange: "transform" }}>
      {children}
    </motion.div>
  );
}

export default function PhotoSlot({
  n,
  className = "",
  dark,
  tiny,
  ridge,
  par,
  reveal = true,
  margin = "0px 0px -8% 0px",
  imgScale,
  dim,
  figureStyle,
  style,
  children,
  art: artIn,
}: PhotoSlotProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const meta = photo(n);
  const amp = reduced ? 0 : par ?? 0;

  const art = (
    <>
      {meta.present ? (
        <Image
          src={photoSrc(n)}
          alt={meta.alt}
          fill
          priority={meta.priority}
          sizes={meta.sizes ?? "(max-width: 760px) 100vw, 50vw"}
          style={{ objectFit: "cover", objectPosition: `${meta.fx ?? 50}% ${meta.fy ?? 50}%` }}
        />
      ) : artIn ? (
        artIn
      ) : ridge || n === 2 ? (
        RIDGE
      ) : (
        <Fallback n={n} />
      )}
      {children}
    </>
  );

  const cls = [styles.ph, dark ? styles.phDk : "", tiny ? styles.tiny : "", className].join(" ");
  const useVariants = reveal && !reduced;
  const imgMotion = imgScale
    ? { style: { scale: imgScale } as MotionStyle }
    : useVariants
      ? { variants: IMG }
      : {};

  return (
    <motion.figure
      ref={ref}
      className={cls}
      aria-hidden={meta.present ? undefined : true}
      style={{ ...style, ...figureStyle }}
      {...(useVariants
        ? { variants: FIGURE, initial: "hidden", whileInView: "visible", viewport: { once: true, margin, amount: 0.2 } }
        : {})}
    >
      <div className={styles.frame}>
        <motion.div className={styles.img} {...imgMotion}>
          {amp ? (
            <ParallaxArt target={ref} amp={amp}>
              {art}
            </ParallaxArt>
          ) : (
            <div className={styles.art}>{art}</div>
          )}
        </motion.div>
        {meta.present ? <i className={styles.grade} /> : null}
        <i className={styles.grain} />
        {dim ? <motion.i className={styles.dim} style={{ opacity: dim }} /> : null}
      </div>
    </motion.figure>
  );
}
