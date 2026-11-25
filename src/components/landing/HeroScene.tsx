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

// "trust." is earned, not typed: it starts as an empty outline, each letter inks
// in one after another as the cards line up, then a hand-drawn ring and a tick
// are drawn around it (scroll-linked, so scrubbing back un-trusts it).
function TrustLetter({ ch, i, progress }: { ch: string; i: number; progress: MotionValue<number> }) {
  const a = 0.5 + i * 0.045;
  const b = a + 0.1;
  const fill = useTransform(progress, [a, b], ["rgba(37,34,34,0)", "rgba(37,34,34,1)"]);
  const outline = useTransform(progress, [a, b], ["2.5px #252222", "0px #252222"]);
  const y = useTransform(progress, [a, b], ["0.14em", "0em"], { ease: settle });
  const rotate = useTransform(progress, [a, b], [i % 2 ? 8 : -8, 0], { ease: settle });
  return (
    <motion.span
      className="inline-block"
      style={{ color: fill, WebkitTextStroke: outline, y, rotate }}
    >
      {ch}
    </motion.span>
  );
}

function TrustWord({ progress }: { progress: MotionValue<number> }) {
  const ring = useTransform(progress, [0.78, 0.92], [0, 1]);
  const tick = useTransform(progress, [0.9, 0.99], [0, 1]);
  return (
    <span className="relative inline-block">
      {"trust.".split("").map((c, i) => (
        <TrustLetter key={i} ch={c} i={i} progress={progress} />
      ))}
      <svg
        viewBox="0 0 400 160"
        className="pointer-events-none absolute -left-[8%] -top-[14%] h-[130%] w-[116%] text-vermilion"
        fill="none"
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M60 30 C 150 6, 300 4, 372 40 C 404 70, 372 128, 280 144 C 190 158, 60 150, 26 108 C 0 70, 40 40, 112 24"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          style={{ pathLength: ring }}
        />
      </svg>
      <svg
        viewBox="0 0 60 60"
        className="pointer-events-none absolute -right-[16%] -top-[34%] h-[46%] w-auto text-vermilion"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <motion.path
          d="M6 32 L22 50 L54 8"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength: tick }}
        />
      </svg>
    </span>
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
              <TrustWord progress={progress} />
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
