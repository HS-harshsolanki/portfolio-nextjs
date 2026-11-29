"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, easeInOut, motion, useMotionValueEvent, useTransform } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import { TRAIN_SKILLS } from "@/data/trainSkills";
import TrainCar, { type CarKind } from "./art/TrainCar";
import { CargoPanel, TrainMap } from "./TrainCargo";
import ThemeSection from "./ThemeSection";
import { backdropInk } from "./ScrollBackdrop";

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
const P1 = 0.84;
const HOLD_AT = 0.5; // share of each car slot spent moving; the rest holds centred
const EASE_CSS = `cubic-bezier(${EASE_OUT_EXPO.join(",")})`;
const LABELS = CARS.map((c) => c.label);

const STATEMENT =
  "Five employers, three industries and thirteen years have built a broad, connected skill set. Each car covers one area.";

interface Open {
  i: number;
  origin: { x: number; y: number };
  fast: boolean; // reached by fast scrolling: render the panel at once, no fly-out
}

const FAST_WINDOW_MS = 250;
const FAST_VELOCITY = 5200; // px/s of train travel
const MIN_VH_CHANGE = 120; // ignore height-only resizes (mobile URL bar) below this

export default function SkillsTrain() {
  const ref = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const { progress, reduced } = useSceneProgress(ref, 1);
  const prefersReduced = useReducedMotion();
  const [dims, setDims] = useState({ vw: 1440, vh: 900 });
  const [open, setOpen] = useState<Open | null>(null);
  const [sceneOn, setSceneOn] = useState(false);
  // True when the open panel grows down into the "Now reading" cue; the cue then hides.
  const [tight, setTight] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const still = !!(prefersReduced || reduced);

  // Measure once per real resize: ResizeObserver, coalesced to one rAF, and height-only
  // changes under MIN_VH_CHANGE (mobile URL bar) are ignored. Height comes from the 100svh
  // pin, which is stable, not window.innerHeight.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = pinRef.current?.clientHeight || window.innerHeight;
      setDims((p) => {
        const keepH = p.vw === vw && Math.abs(p.vh - vh) < MIN_VH_CHANGE;
        const nh = keepH ? p.vh : vh;
        return p.vw === vw && p.vh === nh ? p : { vw, vh: nh };
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", schedule);
      return () => {
        window.removeEventListener("resize", schedule);
        cancelAnimationFrame(raf);
      };
    }
    const ro = new ResizeObserver(schedule);
    if (pinRef.current) ro.observe(pinRef.current);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [still]);

  // The reading point sits at the screen centre. The train rolls in from the right and
  // stops with the LAST car (the crate) centred on it, whatever the screen width, so the
  // final car always opens and the creature has room to rise.
  // Car width is derived analytically (not measured) so every car rests exactly centred: the
  // active car scales to 1.04, so it plus 16px gutters must fit the viewport.
  const cw = Math.max(240, Math.min(560, dims.vw * 0.84, (dims.vw - 32) / 1.04));
  const tw = cw * CARS.length;
  const focusX = dims.vw * 0.5;
  const travel = dims.vw + tw - cw * 0.5 - focusX;
  // The train is already rolling in (first car partly on screen) while the statement is up.
  const startOff = Math.min(dims.vw * 0.55, travel * 0.5);
  // The train dwells with each car exactly centred on the reading point, then rolls to the next:
  // per car slot, the first half of the scroll moves, the second half holds.
  const { xIn, xOut } = useMemo(() => {
    const n = CARS.length;
    const s = P1 / n;
    const xi: number[] = [0];
    const xo: number[] = [-startOff];
    for (let i = 0; i < n; i++) {
      const d = dims.vw + (i + 0.5) * cw - focusX;
      xi.push(i * s + s * HOLD_AT, (i + 1) * s);
      xo.push(-d, -d);
    }
    return { xIn: xi, xOut: xo };
  }, [dims.vw, cw, focusX, startOff]);
  const x = useTransform(progress, xIn, xOut, { ease: easeInOut });
  const reveal = useTransform(progress, [0.78, 0.9], [0, 1]);
  // The statement arrives while the backdrop is still ink: follow it so it is never dark-on-dark.
  const statementInk = useTransform(backdropInk, [0, 1], ["#252222", "#F7F7EF"]);
  const spin = useTransform(x, (v) => v / 0.262); // wheel radius ≈ 15 → degrees

  // Whichever car crosses the reading point opens, with its sub-skills flying out of it.
  // While the reader is hovering or focused inside the panel the car is HELD open, so the
  // panel never changes under their cursor; it catches up the moment they let go.
  const lastIdx = useRef<number | null>(null);
  const held = useRef(false);
  const heldIdx = useRef<number | null>(null);
  const heldScrollY = useRef(0);
  const [epoch, setEpoch] = useState(0); // bumps to remount the panel after a forced release
  const posOf = useCallback((xv: number) => (focusX - dims.vw - xv) / cw, [focusX, dims.vw, cw]);
  const lastChange = useRef({ t: 0, idx: null as number | null });
  const sync = useCallback(
    (xv: number) => {
      const pos = posOf(xv);
      const idx = pos < 0 ? null : Math.min(CARS.length - 1, Math.floor(pos));
      if (idx === lastIdx.current) return;
      const prev = lastChange.current;
      const now = performance.now();
      const fast =
        Math.abs(x.getVelocity()) > FAST_VELOCITY ||
        (now - prev.t < FAST_WINDOW_MS && prev.idx !== null && idx !== null && Math.abs(idx - prev.idx) > 1);
      lastChange.current = { t: now, idx };
      lastIdx.current = idx;
      setOpen(idx === null ? null : { i: idx, origin: { x: focusX, y: dims.vh * 0.62 }, fast });
    },
    [focusX, dims.vh, posOf, x]
  );
  // The hold is only for small reading pauses. Anything bigger drops it and re-syncs at once,
  // and the panel is remounted so its own pointer/focus state cannot keep claiming a hold.
  const forceRelease = useCallback(() => {
    if (!held.current) return;
    held.current = false;
    heldIdx.current = null;
    setEpoch((e) => e + 1);
    sync(x.get());
  }, [sync, x]);
  useMotionValueEvent(x, "change", (xv) => {
    if (!held.current) {
      sync(xv);
      return;
    }
    const pos = posOf(xv);
    const idx = Math.floor(pos);
    const h = heldIdx.current;
    if (pos < 0 || pos >= CARS.length || h === null || Math.abs(idx - h) > 1) forceRelease();
  });
  // One progress handler does both the edge release and the "scrolled far away" release;
  // scrollY is read once, and only while a hold is active.
  useMotionValueEvent(progress, "change", (p) => {
    if (!held.current) return;
    if (p < 0.02 || p > 0.98 || Math.abs(window.scrollY - heldScrollY.current) > dims.vh * 0.4) forceRelease();
  });
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => {
      setSceneOn(e.isIntersecting);
      if (!e.isIntersecting) forceRelease();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [forceRelease, still]);
  const onHoldChange = useCallback(
    (h: boolean) => {
      held.current = h;
      if (h) {
        heldIdx.current = lastIdx.current;
        heldScrollY.current = window.scrollY;
      } else {
        heldIdx.current = null;
        sync(x.get());
      }
    },
    [sync, x]
  );
  const active = open?.i ?? null;
  const openIdx = open?.i ?? null;
  useEffect(() => {
    const panel = panelRef.current;
    const cue = cueRef.current;
    if (openIdx === null || !panel || !cue || typeof ResizeObserver === "undefined") {
      setTight(false);
      return;
    }
    let raf = 0;
    const check = () => {
      raf = 0;
      const pb = panel.getBoundingClientRect().bottom;
      const ct = cue.getBoundingClientRect().top;
      setTight(pb > ct - 6);
    };
    const ro = new ResizeObserver(() => {
      if (!raf) raf = requestAnimationFrame(check);
    });
    ro.observe(panel);
    ro.observe(pinRef.current ?? panel);
    check();
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [openIdx]);

  // Jump the scroll so car i sits on the reading point (car click or map click).
  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    held.current = false;
    heldIdx.current = null;
    const pr = (P1 / CARS.length) * (i + (1 + HOLD_AT) / 2); // middle of car i's hold
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + pr * (el.offsetHeight - dims.vh), behavior: prefersReduced ? "auto" : "smooth" });
  };

  const carButton = (c: (typeof CARS)[number], i: number) => (
    <button
      key={c.label}
      type="button"
      aria-label={`${c.label}: scroll to this car`}
      aria-current={active === i ? "true" : undefined}
      onClick={() => jump(i)}
      style={{
        transformOrigin: "50% 100%",
        transform: active === i ? "scale(1.04)" : "scale(1)",
        opacity: active === null || active === i ? 1 : 0.42,
        transition: `transform 360ms ${EASE_CSS}, opacity 260ms ${EASE_CSS}`,
      }}
      className="block shrink-0 cursor-pointer rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
    >
      <TrainCar kind={c.kind} label={c.label} index={i} spin={spin} reveal={reveal} />
    </button>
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

  const carH = `${cw * 0.5417}px`;
  return (
    <ThemeSection theme="light" id="skills" label="Skills">
      <div ref={ref} className="relative h-[340svh] md:h-[420svh]">
        <div ref={pinRef} className="scene-pin">
          {/* mode="wait": the statement fully exits before the panel mounts, so they are never visible together. */}
          <AnimatePresence initial={false} mode="wait">
            {open === null ? (
              <motion.h2
                key="statement"
                style={{ color: statementInk }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.08 } }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className="pointer-events-none absolute inset-x-0 top-[12svh] mx-auto max-w-[980px] px-6 text-center font-serif text-[clamp(22px,3.1vw,44px)] font-normal leading-[1.4] [text-wrap:pretty]"
              >
                {STATEMENT}
              </motion.h2>
            ) : (
              <motion.div
                key={`car-${open.i}-${epoch}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: open.fast ? 0 : 0.08 } }}
                transition={{ duration: open.fast ? 0 : 0.16, ease: "easeOut" }}
                ref={panelRef}
                className="pointer-events-none absolute inset-x-0 top-[9svh] z-30"
              >
                <CargoPanel
                  index={open.i}
                  total={CARS.length}
                  label={CARS[open.i].label}
                  skills={TRAIN_SKILLS[CARS[open.i].label]}
                  origin={open.origin}
                  fast={open.fast}
                  still={false}
                  onHoldChange={onHoldChange}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* the reading point */}
          <div
            aria-hidden="true"
            ref={cueRef}
            className={`pointer-events-none absolute z-20 -translate-x-1/2 transition-opacity duration-200 ${open === null || tight ? "opacity-0" : ""}`}
            style={{ left: focusX, bottom: `calc(14svh + ${carH} + 18px)` }}
          >
            <div className="flex flex-col items-center gap-1 text-vermilion">
              <span className={`landing-label ${open === null ? "" : "opacity-0"}`}>Now reading</span>
              <motion.svg
                width="14"
                height="10"
                viewBox="0 0 14 10"
                animate={sceneOn ? { y: [0, 4, 0] } : { y: 0 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <path d="M1 1 L7 9 L13 1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </motion.svg>
            </div>
          </div>

          {/* The edge-fade mask needs a real box: it spans from the top of the pin down to the
              track line, so the cars (and the creature rising out of the last car) sit inside it.
              A zero-height wrapper masks everything out. */}
          <div className="pointer-events-none absolute inset-x-0 top-0 bottom-[14svh] [mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent)]">
            <motion.div
              ref={trainRef}
              style={{ x, left: "100%", ["--car-w" as string]: `${cw}px` }}
              transformTemplate={(_, generated) => (generated === "none" ? "translateZ(0)" : `${generated} translateZ(0)`)}
              className="pointer-events-auto absolute bottom-0 flex w-max items-end will-change-transform"
            >
              {CARS.map((c, i) => carButton(c, i))}
            </motion.div>
          </div>

          {/* mini-map: every car at a glance, click to jump */}
          <div
            className={`absolute bottom-[3svh] left-1/2 z-30 -translate-x-1/2 transition-opacity duration-200 ${open === null ? "pointer-events-none opacity-0" : ""}`}
          >
            <TrainMap labels={LABELS} active={active} onJump={jump} still={false} />
          </div>
        </div>
      </div>
    </ThemeSection>
  );
}
