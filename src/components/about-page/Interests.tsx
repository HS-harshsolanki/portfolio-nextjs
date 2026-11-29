"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, type MotionValue, type Variants } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import { OFF_CLOCK } from "./copy";
import styles from "./about.module.css";

// Illustrated cards for the "Off the clock" strip: what Harsh listens to, the players
// he admires, and his travel photographs. Same frame, ink and single vermilion accent as the photo
// cards, so they sit in the strip as one set.
const FIGURE: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
};
const SIDE = "0px -12% 0px -12%";

function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.figure
      className={`${styles.ph} ${className}`}
      {...(reduced ? {} : { variants: FIGURE, initial: "hidden", whileInView: "visible", viewport: { once: true, margin: SIDE, amount: 0.2 } })}
    >
      <div className={`${styles.frame} ${styles.ic}`}>
        {children}
        <i className={styles.grain} />
      </div>
    </motion.figure>
  );
}

/** Music: an "On repeat" list under a record that turns as the strip scrolls. */
export function MusicCard({ spin }: { spin?: MotionValue<number> }) {
  return (
    <Card>
      <motion.svg className={styles.vinyl} viewBox="0 0 200 200" aria-hidden="true" style={spin ? { rotate: spin } : undefined}>
        <circle cx="100" cy="100" r="98" fill="#252222" />
        {[88, 80, 72, 64, 56, 48].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#f7f7ef" strokeOpacity={0.14} strokeWidth={1} />
        ))}
        {/* a sheen and a label mark, so the turn is visible */}
        <path d="M100 14 A86 86 0 0 1 172 54" fill="none" stroke="#f7f7ef" strokeOpacity={0.42} strokeWidth={3} strokeLinecap="round" />
        <circle cx="100" cy="100" r="31" fill="#e4572e" />
        <path d="M84 92 h22 M84 100 h14" stroke="#252222" strokeWidth={3} strokeLinecap="round" />
        <circle cx="100" cy="100" r="3.4" fill="#f7f7ef" />
      </motion.svg>
      <div className={styles.mList}>
        <span className={styles.eb}>On repeat</span>
        <ol>
          {OFF_CLOCK.music.map((m, i) => (
            <li key={m}>
              <span className={styles.mN} aria-hidden="true">0{i + 1}</span>
              <span className={styles.mT}>{m}</span>
            </li>
          ))}
        </ol>
      </div>
    </Card>
  );
}

/** Badminton: the players Harsh admires, as a tag pinned to the corner of his photo. */
export function PlayersCard() {
  return (
    <Card className={styles.players}>
      <div className={styles.plBody}>
        <span className={styles.eb}>Players I admire</span>
        <ul>
          {OFF_CLOCK.players.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <svg className={styles.plShuttle} viewBox="0 0 40 40" aria-hidden="true">
          <path d="M8 6 L30 22 M8 6 L20 31 M8 6 L26 28" stroke="#252222" strokeWidth={2.2} strokeLinecap="round" />
          <path d="M30 22 Q29 30 20 31" fill="none" stroke="#252222" strokeWidth={2.2} strokeLinecap="round" />
          <circle cx="29" cy="30" r="6" fill="#e4572e" stroke="#252222" strokeWidth={2} />
        </svg>
      </div>
    </Card>
  );
}

// Travel, shot by Harsh: a deck of prints in a viewfinder. Tap or swipe the top print to
// send it to the back, or pick a place to bring its print to the top.
const POSES = [
  { x: "0%", y: "0%", rotate: -2.5 },
  { x: "-15%", y: "2%", rotate: -8 },
  { x: "14%", y: "3%", rotate: 6.5 },
  { x: "-27%", y: "5%", rotate: -13 },
  { x: "26%", y: "6%", rotate: 11 },
];
const OUT = { x: "92%", y: "-4%", rotate: 16 };

export function TravelCard() {
  const reduced = useReducedMotion();
  const places = OFF_CLOCK.travel;
  const n = places.length;
  const [order, setOrder] = useState<number[]>(() => places.map((_, i) => i));
  const [leaving, setLeaving] = useState<number | null>(null);
  const busy = useRef(false);
  const top = order[0];

  const next = () => {
    if (busy.current) return;
    if (reduced) {
      setOrder((o) => [...o.slice(1), o[0]]);
      return;
    }
    busy.current = true;
    setLeaving(order[0]);
    window.setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
      busy.current = false;
    }, 240);
  };
  const bring = (i: number) => {
    if (busy.current || i === order[0]) return;
    setOrder((o) => [i, ...o.filter((x) => x !== i)]);
  };

  return (
    <div className={styles.trv}>
      <Card className={styles.trvCard}>
        <svg className={styles.trvFinder} viewBox="0 0 160 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M6 18 V6 H18 M142 6 H154 V18 M154 82 V94 H142 M18 94 H6 V82" fill="none" stroke="#252222" strokeWidth={1.6} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </svg>
        <span className={styles.trvRec} aria-hidden="true">
          <i /> {String(top + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <motion.div className={styles.deck} onPanEnd={(_, info) => Math.abs(info.offset.x) > 50 && next()}>
          {places.map((p, i) => {
            const depth = order.indexOf(i);
            const isTop = depth === 0;
            const pose = leaving === i ? OUT : POSES[depth] ?? POSES[POSES.length - 1];
            return (
              <motion.button
                key={p.id}
                type="button"
                className={styles.print}
                style={{ zIndex: n - depth }}
                initial={false}
                animate={{ ...pose, scale: leaving === i ? 1 : 1 - depth * 0.035 }}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 28 }}
                onClick={isTop ? next : () => bring(i)}
                tabIndex={isTop ? 0 : -1}
                aria-hidden={isTop ? undefined : true}
                aria-label={isTop ? `${p.place}, ${p.country}. Show the next print.` : undefined}
              >
                <span className={styles.printImg}>
                  <Image src={`/images/about/travel/${p.id}.jpg`} alt={isTop ? p.alt : ""} fill sizes="(max-width: 760px) 50vw, 18vw" draggable={false} />
                </span>
                <span className={styles.printCap}>
                  {p.place}, <span>{p.country}</span>
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </Card>
      <div className={styles.trvPlaces} role="group" aria-label="Pick a place">
        {places.map((p, i) => (
          <button key={p.id} type="button" className={styles.trvChip} aria-pressed={top === i} onClick={() => bring(i)}>
            {p.place}
          </button>
        ))}
      </div>
    </div>
  );
}
