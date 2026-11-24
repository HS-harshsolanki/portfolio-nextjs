"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import TrainCar, { type CarKind } from "./art/TrainCar";
import ThemeSection from "./ThemeSection";

// Labels are the real skills from skills.ts, shortened to fit a wagon.
const CARS: { label: string; kind: CarKind }[] = [
  { label: "Design leadership", kind: "cab" },
  { label: "Enterprise products", kind: "box" },
  { label: "Payments & invoicing", kind: "box" },
  { label: "Fleet systems", kind: "box" },
  { label: "Design systems", kind: "box" },
  { label: "Service design", kind: "box" },
  { label: "Compliance UX", kind: "box" },
  { label: "User research", kind: "box" },
  { label: "Stakeholders", kind: "box" },
  { label: "Design engineering", kind: "box" },
  { label: "AI-assisted design", kind: "crate" },
];

export default function SkillsTrain() {
  const ref = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const { progress, reduced } = useSceneProgress(ref, 1);
  const prefersReduced = useReducedMotion();
  const [dims, setDims] = useState({ vw: 1440, tw: 5000 });

  useEffect(() => {
    const m = () =>
      setDims({ vw: window.innerWidth, tw: trainRef.current?.scrollWidth ?? 5000 });
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);

  // 18% → 86% of the scene, as in the reference's wagon timeline.
  const x = useTransform(progress, [0.18, 0.86], [0, -(dims.vw + dims.tw)]);
  const spin = useTransform(x, (v) => v / 0.35); // wheel radius ≈ 20 → degrees

  if (prefersReduced || reduced) {
    return (
      <ThemeSection theme="light" id="skills" label="Skills" className="py-24">
        <h2 className="mx-auto mb-12 max-w-[900px] px-6 text-center font-serif text-[clamp(26px,3.6vw,48px)] leading-[1.2] [text-wrap:balance]">
          What I bring to a hard problem.
        </h2>
        <div
          role="region"
          aria-label="Skills, scrollable"
          tabIndex={0}
          className="flex overflow-x-auto px-6 pb-6"
        >
          {CARS.map((c, i) => (
            <TrainCar key={c.label} kind={c.kind} label={c.label} index={i} spin={spinStill} />
          ))}
        </div>
      </ThemeSection>
    );
  }

  return (
    <ThemeSection theme="light" id="skills" label="Skills">
      <div ref={ref} className="relative h-[330svh] md:h-[425svh]">
        <div className="scene-pin">
          <h2 className="absolute inset-x-0 top-[14svh] mx-auto max-w-[900px] px-6 text-center font-serif text-[clamp(24px,3.6vw,48px)] leading-[1.2] [text-wrap:balance]">
            A versatile skill set, carried on one line from research to release.
          </h2>
          <div className="absolute bottom-[14svh] left-0 right-0">
            <motion.div
              ref={trainRef}
              style={{ x, left: "100%" }}
              className="absolute bottom-0 flex w-max items-end"
            >
              {CARS.map((c, i) => (
                <TrainCar key={c.label} kind={c.kind} label={c.label} index={i} spin={spin} />
              ))}
            </motion.div>
            <div className="absolute inset-x-0 bottom-[-6px] h-[3px] bg-night/80" />
          </div>
        </div>
      </div>
    </ThemeSection>
  );
}

// A constant MotionValue-like for the static row (wheels at rest).
import { motionValue } from "framer-motion";
const spinStill = motionValue(0);
