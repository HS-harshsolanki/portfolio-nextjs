"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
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

function CargoPanel({ open, still, onClose }: { open: Open; still: boolean; onClose: () => void }) {
  const car = CARS[open.i];
  const sub = TRAIN_SKILLS[car.label];
  return (
    <motion.div
      role="dialog"
      aria-label={`${car.label}: what is inside`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      className="absolute inset-x-0 top-[9svh] z-30 mx-auto flex max-w-[1060px] flex-col items-center px-6 text-center"
    >
      <p className="landing-label text-vermilion">Inside the car · {car.label}</p>
      <h3 className="mt-3 max-w-[22ch] font-serif text-[clamp(26px,3.6vw,50px)] font-normal leading-[1.15] [text-wrap:balance]">
        {sub.tagline}
      </h3>
      <ul className="mt-7 flex flex-wrap justify-center gap-3">
        {sub.items.map((t, i) => (
          <Chip key={`${open.i}-${t}`} text={t} i={i} origin={open.origin} still={still} />
        ))}
      </ul>
      <button
        type="button"
        onClick={onClose}
        className="landing-label mt-7 text-night/55 transition-colors duration-150 [@media(hover:hover)]:hover:text-vermilion"
      >
        Close ✕ <span className="hidden sm:inline">· Esc</span>
      </button>
    </motion.div>
  );
}

export default function SkillsTrain() {
  const ref = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const { progress, reduced } = useSceneProgress(ref, 1);
  const prefersReduced = useReducedMotion();
  const [dims, setDims] = useState({ vw: 1440, tw: 5000 });
  const [open, setOpen] = useState<Open | null>(null);
  const still = !!(prefersReduced || reduced);

  useEffect(() => {
    const m = () => setDims({ vw: window.innerWidth, tw: trainRef.current?.scrollWidth ?? 5000 });
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const pick = useCallback((i: number, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    setOpen((cur) => (cur?.i === i ? null : { i, origin: { x: r.left + r.width / 2, y: r.top + r.height * 0.4 } }));
  }, []);

  // Rolls in from the right and stops with the last crate in view (like the reference),
  // leaving the rest of the pinned scroll for the creature to rise and be played with.
  const x = useTransform(progress, [0.1, 0.78], [0, -(dims.tw + dims.vw * 0.16)]);
  const reveal = useTransform(progress, [0.7, 0.82], [0, 1]);
  const spin = useTransform(x, (v) => v / 0.262); // wheel radius ≈ 15 → degrees

  const carButton = (c: (typeof CARS)[number], i: number, s: typeof spin, r: typeof reveal) => (
    <motion.button
      key={c.label}
      type="button"
      aria-label={`${c.label}: show what's inside`}
      aria-expanded={open?.i === i}
      onClick={(e) => pick(i, e.currentTarget)}
      animate={{ y: open?.i === i ? -10 : 0 }}
      whileHover={still ? undefined : { y: open?.i === i ? -10 : -6 }}
      whileTap={still ? undefined : { scale: 0.985 }}
      transition={{ type: "spring", duration: 0.35, bounce: 0.3 }}
      className="block shrink-0 cursor-pointer rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
    >
      <TrainCar kind={c.kind} label={c.label} index={i} spin={s} reveal={r} />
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

  return (
    <ThemeSection theme="light" id="skills" label="Skills">
      <div ref={ref} className="relative h-[330svh] md:h-[425svh]">
        <div
          className="scene-pin"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(null);
          }}
        >
          <motion.h2
            animate={{ opacity: open ? 0 : 1, y: open ? -14 : 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-x-0 top-[12svh] mx-auto max-w-[980px] px-6 text-center font-serif text-[clamp(22px,3.1vw,44px)] font-normal leading-[1.4] [text-wrap:pretty]"
          >
            {STATEMENT}
          </motion.h2>
          <motion.p
            animate={{ opacity: open ? 0 : 1 }}
            className="landing-label pointer-events-none absolute inset-x-0 top-[37svh] text-center text-night/50"
          >
            Click a car to see what&rsquo;s inside
          </motion.p>

          <AnimatePresence mode="wait">
            {open && <CargoPanel key={open.i} open={open} still={false} onClose={() => setOpen(null)} />}
          </AnimatePresence>

          <div className="absolute bottom-[14svh] left-0 right-0">
            <motion.div ref={trainRef} style={{ x, left: "100%" }} className="absolute bottom-0 flex w-max items-end">
              {CARS.map((c, i) => carButton(c, i, spin, reveal))}
            </motion.div>
          </div>
        </div>
      </div>
    </ThemeSection>
  );
}
