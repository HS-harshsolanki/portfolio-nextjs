"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import { TRAIN_SKILLS } from "@/data/trainSkills";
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

const STATEMENT =
  "Five employers, three industries and thirteen years have left me with an unusually versatile skill set. It needs a train.";

interface Open {
  i: number;
  origin: { x: number; y: number };
}

// One sub-skill "crate". It flies out of the clicked car to its place in the
// panel on a spring (staggered), then sits there slightly tilted.
function Chip({ text, i, origin, still }: { text: string; i: number; origin: { x: number; y: number }; still: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const controls = useAnimationControls();
  const tilt = ((i * 37) % 7) - 3;

  useLayoutEffect(() => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    if (still) {
      controls.set({ opacity: 1, x: 0, y: 0, scale: 1, rotate: tilt });
      return;
    }
    controls.set({
      opacity: 0,
      x: origin.x - (r.left + r.width / 2),
      y: origin.y - (r.top + r.height / 2),
      scale: 0.2,
      rotate: tilt * 9,
    });
    controls.start({
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: tilt,
      transition: { type: "spring", stiffness: 190, damping: 15, delay: 0.04 + i * 0.07 },
    });
  }, [origin, still, controls, i, tilt]);

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0 }}
      animate={controls}
      className="rounded-full border-2 border-night bg-cream px-5 py-2 font-serif text-[clamp(15px,1.5vw,21px)] leading-none text-night shadow-[3px_3px_0_#252222]"
    >
      {text}
    </motion.li>
  );
}

function CargoPanel({ open, still }: { open: Open; still: boolean }) {
  const car = CARS[open.i];
  const sub = TRAIN_SKILLS[car.label];
  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`${car.label}: what is inside`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      className="pointer-events-none absolute inset-x-0 top-[9svh] z-30 mx-auto flex max-w-[1060px] flex-col items-center px-6 text-center"
    >
      <p className="landing-label text-vermilion">
        {String(open.i + 1).padStart(2, "0")} / {String(CARS.length).padStart(2, "0")} · {car.label}
      </p>
      <h3 className="mt-3 max-w-[22ch] font-serif text-[clamp(26px,3.6vw,50px)] font-normal leading-[1.15] [text-wrap:balance]">
        {sub.tagline}
      </h3>
      <ul className="mt-7 flex flex-wrap justify-center gap-3">
        {sub.items.map((t, i) => (
          <Chip key={`${open.i}-${t}`} text={t} i={i} origin={open.origin} still={still} />
        ))}
      </ul>
    </motion.div>
  );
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
  const lastIdx = useRef<number | null>(null);
  useMotionValueEvent(x, "change", (xv) => {
    const pos = (focusX - dims.vw - xv) / cw;
    const idx = pos < 0 ? null : Math.min(CARS.length - 1, Math.floor(pos));
    if (idx === lastIdx.current) return;
    lastIdx.current = idx;
    setOpen(idx === null ? null : { i: idx, origin: { x: focusX, y: dims.vh * 0.62 } });
  });
  const active = open?.i ?? null;

  // Click a car to scroll straight to it.
  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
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
              <p className="font-sans text-sm text-night/70">{TRAIN_SKILLS[c.label].items.join(" · ")}</p>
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

          <AnimatePresence mode="wait">{open && <CargoPanel key={open.i} open={open} still={false} />}</AnimatePresence>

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
        </div>
      </div>
    </ThemeSection>
  );
}
