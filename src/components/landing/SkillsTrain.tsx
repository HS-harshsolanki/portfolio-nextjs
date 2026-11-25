"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import TrainCar, { type CarKind } from "./art/TrainCar";
import ThemeSection from "./ThemeSection";

// Labels are the real skills from skills.ts, shortened to fit a wagon.
const CARS: { label: string; kind: CarKind }[] = [
  { label: "DESIGN LEADERSHIP", kind: "loco" },
  { label: "ENTERPRISE PRODUCTS", kind: "container" },
  { label: "PAYMENTS & INVOICING", kind: "hopper" },
  { label: "FLEET SYSTEMS", kind: "tanker" },
  { label: "DESIGN SYSTEMS", kind: "boxcar" },
  { label: "SERVICE DESIGN", kind: "gondola" },
  { label: "COMPLIANCE UX", kind: "sign" },
  { label: "USER RESEARCH", kind: "container" },
  { label: "STAKEHOLDERS", kind: "tanker" },
  { label: "DESIGN ENGINEERING", kind: "hopper" },
  { label: "AI-ASSISTED DESIGN", kind: "crate" },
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
  // Rolls in from the right and stops with the last crate in view (like the reference),
  // leaving the rest of the pinned scroll for the creature to rise and be played with.
  const x = useTransform(progress, [0.1, 0.78], [0, -(dims.tw + dims.vw * 0.16)]);
  const reveal = useTransform(progress, [0.7, 0.82], [0, 1]);
  const spin = useTransform(x, (v) => v / 0.262); // wheel radius ≈ 15 → degrees

  if (prefersReduced || reduced) {
    return (
      <ThemeSection theme="light" id="skills" label="Skills" className="py-24">
        <h2 className="mx-auto mb-12 max-w-[900px] px-6 text-center font-serif text-[clamp(26px,3.6vw,48px)] leading-[1.2] [text-wrap:balance]">
          Five employers, three industries and thirteen years have left me with an unusually versatile skill set. It needs a train.
        </h2>
        <div
          role="region"
          aria-label="Skills, scrollable"
          tabIndex={0}
          className="flex overflow-x-auto px-6 pb-6"
        >
          {CARS.map((c, i) => (
            <TrainCar key={c.label} kind={c.kind} label={c.label} index={i} spin={spinStill} reveal={revealStill} />
          ))}
        </div>
      </ThemeSection>
    );
  }

  return (
    <ThemeSection theme="light" id="skills" label="Skills">
      <div ref={ref} className="relative h-[330svh] md:h-[425svh]">
        <div className="scene-pin">
          <h2 className="absolute inset-x-0 top-[12svh] mx-auto max-w-[980px] px-6 text-center font-serif text-[clamp(22px,3.1vw,44px)] font-normal leading-[1.4] [text-wrap:pretty]">
            Five employers, three industries and thirteen years have left me with an unusually versatile skill set. It needs a train.
          </h2>
          <div className="absolute bottom-[14svh] left-0 right-0">
            <motion.div
              ref={trainRef}
              style={{ x, left: "100%" }}
              className="absolute bottom-0 flex w-max items-end"
            >
              {CARS.map((c, i) => (
                <TrainCar key={c.label} kind={c.kind} label={c.label} index={i} spin={spin} reveal={reveal} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </ThemeSection>
  );
}

// A constant MotionValue-like for the static row (wheels at rest).
import { motionValue } from "framer-motion";
const spinStill = motionValue(0);
const revealStill = motionValue(1);
