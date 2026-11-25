"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useTransform } from "framer-motion";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import { TRAIN_SKILLS } from "@/data/trainSkills";
import TrainCar, { type CarKind } from "./art/TrainCar";
import { CargoPanel, TrainMap } from "./TrainCargo";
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
const LABELS = CARS.map((c) => c.label);

const STATEMENT =
  "Five employers, three industries and thirteen years have left me with an unusually versatile skill set. It needs a train.";

interface Open {
  i: number;
  origin: { x: number; y: number };
}

export default function SkillsTrain() {
  const ref = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const { progress, reduced } = useSceneProgress(ref, 1);
  const prefersReduced = useReducedMotion();
  const [dims, setDims] = useState({ vw: 1440, vh: 900, tw: 5000 });
  const [open, setOpen] = useState<Open | null>(null);
  const still = !!(prefersReduced || reduced);

  useEffect(() => {
    const m = () =>
      setDims({ vw: window.innerWidth, vh: window.innerHeight, tw: trainRef.current?.scrollWidth ?? 5000 });
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);

  // The reading point sits at the screen centre. The train rolls in from the right and
  // stops with the LAST car (the crate) centred on it, whatever the screen width, so the
  // final car always opens and the creature has room to rise.
  const cw = dims.tw / CARS.length;
  const focusX = dims.vw * 0.5;
  const travel = dims.vw + dims.tw - cw * 0.5 - focusX;
  const x = useTransform(progress, [0.1, 0.78], [0, -travel]);
  const reveal = useTransform(progress, [0.7, 0.82], [0, 1]);
  const spin = useTransform(x, (v) => v / 0.262); // wheel radius ≈ 15 → degrees

  // Whichever car crosses the reading point opens, with its sub-skills flying out of it.
  // While the reader is hovering or focused inside the panel the car is HELD open, so the
  // panel never changes under their cursor; it catches up the moment they let go.
  const lastIdx = useRef<number | null>(null);
  const held = useRef(false);
  const sync = useCallback(
    (xv: number) => {
      const pos = (focusX - dims.vw - xv) / cw;
      const idx = pos < 0 ? null : Math.min(CARS.length - 1, Math.floor(pos));
      if (idx === lastIdx.current) return;
      lastIdx.current = idx;
      setOpen(idx === null ? null : { i: idx, origin: { x: focusX, y: dims.vh * 0.62 } });
    },
    [focusX, dims.vw, dims.vh, cw]
  );
  useMotionValueEvent(x, "change", (xv) => {
    if (!held.current) sync(xv);
  });
  const onHoldChange = useCallback(
    (h: boolean) => {
      held.current = h;
      if (!h) sync(x.get());
    },
    [sync, x]
  );
  const active = open?.i ?? null;

  // Jump the scroll so car i sits on the reading point (car click or map click).
  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    held.current = false;
    const frac = (dims.vw + (i + 0.5) * cw - focusX) / travel; // 0..1 along the train's travel
    const pr = 0.1 + 0.68 * Math.min(1, Math.max(0, frac));
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + pr * (el.offsetHeight - dims.vh), behavior: prefersReduced ? "auto" : "smooth" });
  };

  const carButton = (c: (typeof CARS)[number], i: number) => (
    <motion.button
      key={c.label}
      type="button"
      aria-label={`${c.label}: scroll to this car`}
      aria-current={active === i ? "true" : undefined}
      onClick={() => jump(i)}
      animate={{ scale: active === i ? 1.04 : 1, opacity: active === null || active === i ? 1 : 0.42 }}
      style={{ transformOrigin: "50% 100%" }}
      transition={{ type: "spring", duration: 0.5, bounce: 0.28 }}
      className="block shrink-0 cursor-pointer rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
    >
      <TrainCar kind={c.kind} label={c.label} index={i} spin={spin} reveal={reveal} />
    </motion.button>
  );

  if (still) {
    return (
      <ThemeSection theme="light" id="skills" label="Skills" className="py-24">
        <h2 className="mx-auto mb-12 max-w-[900px] px-6 text-center font-serif text-[clamp(26px,3.6vw,48px)] leading-[1.2] [text-wrap:balance]">
          {STATEMENT}
        </h2>
        <ul className="mx-auto grid max-w-[1100px] gap-8 px-6 md:grid-cols-2">
          {CARS.map((c) => (
            <li key={c.label}>
              <p className="landing-label mb-1 text-vermilion">{c.label}</p>
              <p className="mb-2 font-serif text-xl">{TRAIN_SKILLS[c.label].tagline}</p>
              <ul className="space-y-1 font-sans text-sm text-night/75">
                {TRAIN_SKILLS[c.label].items.map((it) => (
                  <li key={it.text}>
                    <span className="text-night">{it.text}</span>
                    {it.proof ? <span className="text-night/60">: {it.proof}</span> : null}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </ThemeSection>
    );
  }

  const carH = `calc(min(84vw,560px) * 0.5417)`;
  return (
    <ThemeSection theme="light" id="skills" label="Skills">
      <div ref={ref} className="relative h-[380svh] md:h-[470svh]">
        <div className="scene-pin">
          <motion.h2
            animate={{ opacity: active === null ? 1 : 0, y: active === null ? 0 : -14 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-x-0 top-[12svh] mx-auto max-w-[980px] px-6 text-center font-serif text-[clamp(22px,3.1vw,44px)] font-normal leading-[1.4] [text-wrap:pretty]"
          >
            {STATEMENT}
          </motion.h2>

          <AnimatePresence mode="wait">
            {open && (
              <motion.div
                key={open.i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                className="pointer-events-none absolute inset-x-0 top-[9svh] z-30"
              >
                <CargoPanel
                  index={open.i}
                  total={CARS.length}
                  label={CARS[open.i].label}
                  skills={TRAIN_SKILLS[CARS[open.i].label]}
                  origin={open.origin}
                  still={false}
                  onHoldChange={onHoldChange}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* the reading point */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-20 -translate-x-1/2"
            style={{ left: focusX, bottom: `calc(14svh + ${carH} + 18px)` }}
          >
            <div className="flex flex-col items-center gap-1 text-vermilion">
              <span className="landing-label">Now reading</span>
              <motion.svg
                width="14"
                height="10"
                viewBox="0 0 14 10"
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <path d="M1 1 L7 9 L13 1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </motion.svg>
            </div>
          </div>

          <div className="absolute bottom-[14svh] left-0 right-0">
            <motion.div ref={trainRef} style={{ x, left: "100%" }} className="absolute bottom-0 flex w-max items-end">
              {CARS.map((c, i) => carButton(c, i))}
            </motion.div>
          </div>

          {/* mini-map: every car at a glance, click to jump */}
          <div className="absolute bottom-[3svh] left-1/2 z-30 -translate-x-1/2">
            <TrainMap labels={LABELS} active={active} onJump={jump} still={false} />
          </div>
        </div>
      </div>
    </ThemeSection>
  );
}
