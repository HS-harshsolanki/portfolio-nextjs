"use client";

import { useRef } from "react";
import {
  cubicBezier,
  motion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import InkCard from "@/components/landing/art/InkCard";
import { useSceneProgress } from "@/hooks/useSceneProgress";

// Reference mechanic: the hero is a tall wrapper with a sticky scene whose
// playhead is driven by scroll, active from 24% to 75% of the travel.
// Our scene: eight hand-inked interface cards start scattered around the
// headline and pull into one ruled row ("design that holds at scale"), then a
// hand-drawn underline draws beneath "scale".
const START = 0.24;
const END = 0.75;
const settle = cubicBezier(0.33, 1, 0.68, 1);

// Where each card starts, relative to its final slot (vw / vh / degrees / scale).
const SCATTER = [
  { dx: -34, dy: -64, r: -14, s: 1.25 },
  { dx: 16, dy: -78, r: 9, s: 0.9 },
  { dx: -8, dy: -50, r: -6, s: 1.1 },
  { dx: 26, dy: -62, r: 13, s: 1.3 },
  { dx: -24, dy: -40, r: 8, s: 0.95 },
  { dx: 20, dy: -70, r: -11, s: 1.15 },
  { dx: -36, dy: -52, r: 15, s: 1 },
  { dx: 30, dy: -46, r: -9, s: 1.2 },
];

// Each headline word starts slightly off-axis and settles into line, so the
// headline itself "holds" together as the scene plays (the reference's headline
// is part of its animation, not a static title).
const WORDS = [
  { w: "I", dx: -2, dy: -3, r: -7 },
  { w: "turn", dx: 1.5, dy: 3, r: 6 },
  { w: "piles", dx: -1.5, dy: -2.5, r: 5 },
  { w: "of", dx: 2, dy: 3, r: -7 },
  { w: "screens", dx: -1, dy: -3, r: 4 },
  { w: "into", dx: 2, dy: 2.5, r: -5 },
  { w: "products", dx: -1.5, dy: 3, r: 5 },
  { w: "people", dx: 1.5, dy: -2.5, r: -4 },
];

function Word({
  text,
  dx,
  dy,
  r,
  progress,
}: {
  text: string;
  dx: number;
  dy: number;
  r: number;
  progress: MotionValue<number>;
}) {
  const x = useTransform(progress, [START, END], [`${dx}vw`, "0vw"], { ease: settle });
  const y = useTransform(progress, [START, END], [`${dy}vh`, "0vh"], { ease: settle });
  const rotate = useTransform(progress, [START, END], [r, 0], { ease: settle });
  return (
    <motion.span style={{ x, y, rotate }} className="inline-block">
      {text}
    </motion.span>
  );
}

function Card({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const sc = SCATTER[i];
  const x = useTransform(progress, [START, END], [`${sc.dx}vw`, "0vw"], { ease: settle });
  const y = useTransform(progress, [START, END], [`${sc.dy}vh`, "0vh"], { ease: settle });
  const rotate = useTransform(progress, [START, END], [sc.r, 0], { ease: settle });
  const scale = useTransform(progress, [START, END], [sc.s, 1], { ease: settle });
  return (
    <motion.div
      style={{ x, y, rotate, scale }}
      className={`flex-1 min-w-0 ${i > 3 ? "hidden md:block" : ""}`}
    >
      <InkCard
        variant={i}
        seed={11 + i * 7}
        className="w-full h-auto max-h-[24svh] text-night drop-shadow-[0_18px_22px_rgba(37,34,34,0.12)]"
      />
    </motion.div>
  );
}

export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { progress, reduced } = useSceneProgress(ref, 1);

  // Underline under "trust." draws after the cards have settled.
  const draw = useTransform(progress, [0.7, 0.9], [0, 1]);
  const hint = useTransform(progress, [0, 0.06], [1, 0]);

  // Decorative pointer parallax on the cards (spring, small).
  const px = useSpring(0, { stiffness: 100, damping: 10 });
  const onMove = (e: React.PointerEvent) => {
    if (reduced) return;
    px.set(((e.clientX / window.innerWidth) - 0.5) * 14);
  };

  return (
    <div
      id="top"
      data-anchor="hero"
      ref={ref}
      onPointerMove={onMove}
      className={reduced ? "relative z-10 bg-cream text-night" : "relative z-10 h-[230svh] text-night md:h-[300svh]"}
    >
      <div className={reduced ? "relative min-h-[100svh]" : "scene-pin"}>
        <div className="relative h-full min-h-[100svh] flex flex-col px-6 md:px-10 pt-24">
          <p className="landing-label text-night/70 text-center">
            Harsh Solanki · Design Lead
          </p>

          <div className="flex-1 flex items-center justify-center">
            <h1 className="relative z-10 text-center font-serif text-night text-[clamp(44px,8vw,128px)] leading-[1.02] tracking-[-0.03em] max-w-[15ch] md:max-w-[17ch]">
              {WORDS.map((w) => (
                <span key={w.w}>
                  <Word text={w.w} dx={w.dx} dy={w.dy} r={w.r} progress={progress} />{" "}
                </span>
              ))}
              <span className="relative inline-block">
                trust.
                <svg
                  viewBox="0 0 300 24"
                  className="absolute left-0 right-0 -bottom-2 md:-bottom-3 w-full h-auto text-vermilion"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M4 14 C 40 4, 70 22, 110 12 S 190 4, 230 14 S 280 8, 296 12"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    style={{ pathLength: draw }}
                  />
                </svg>
              </span>
            </h1>
          </div>

          {/* The row the cards settle into */}
          <motion.div
            style={{ x: px }}
            className="flex gap-2 md:gap-3 pb-6 md:pb-8 items-end"
          >
            {SCATTER.map((_, i) => (
              <Card key={i} i={i} progress={progress} />
            ))}
          </motion.div>

          <motion.p
            style={{ opacity: hint }}
            className="landing-label text-night/60 absolute left-1/2 -translate-x-1/2 bottom-2 md:bottom-3"
            aria-hidden="true"
          >
            Scroll ↓
          </motion.p>
        </div>
      </div>
    </div>
  );
}
