"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { FocusEvent } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import type { CarSkills } from "@/data/trainSkills";

const EASE = [0.23, 1, 0.32, 1] as const;
const SOFT_SPRING = { type: "spring", duration: 0.4, bounce: 0.2 } as const;

type Skill = CarSkills["items"][number];

/* ------------------------------------------------------------------ */
/* Chip                                                                */
/* ------------------------------------------------------------------ */

interface ChipProps {
  skill: Skill;
  i: number;
  origin: { x: number; y: number };
  still: boolean;
  active: boolean;
  onActivate: (i: number) => void;
  onDeactivate: (i: number) => void;
}

// A sub-skill. The <li> flies out of the car on a staggered spring and settles tilted;
// the inner layer straightens and lifts on hover / focus / tap while its hard shadow grows.
function Chip({ skill, i, origin, still, active, onActivate, onDeactivate }: ChipProps) {
  const ref = useRef<HTMLLIElement>(null);
  const controls = useAnimationControls();
  const tilt = still ? 0 : ((i * 37) % 7) - 3;

  useLayoutEffect(() => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    if (still) {
      controls.set({ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 });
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
  }, [origin.x, origin.y, still, controls, i, tilt]);

  const lifted = active && !still;

  return (
    <motion.li ref={ref} initial={{ opacity: 0 }} animate={controls} className="list-none">
      <motion.div
        animate={{ rotate: lifted ? -tilt : 0, y: lifted ? -3 : 0 }}
        transition={SOFT_SPRING}
        className="relative"
      >
        <motion.span
          aria-hidden="true"
          animate={{ x: lifted ? 6 : 3, y: lifted ? 6 : 3 }}
          transition={SOFT_SPRING}
          className="absolute inset-0 rounded-full bg-night"
        />
        <button
          type="button"
          aria-describedby={undefined}
          aria-pressed={active}
          onPointerEnter={(e) => e.pointerType === "mouse" && onActivate(i)}
          onPointerLeave={(e) => e.pointerType === "mouse" && onDeactivate(i)}
          onFocus={() => onActivate(i)}
          onBlur={() => onDeactivate(i)}
          onClick={() => onActivate(i)}
          className="relative min-h-[44px] cursor-pointer rounded-full border-2 border-night bg-cream px-5 py-2 font-serif text-[clamp(15px,1.5vw,21px)] leading-none text-night transition-colors duration-150 [@media(hover:hover)]:hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion aria-pressed:bg-white"
        >
          {skill.text}
        </button>
      </motion.div>
    </motion.li>
  );
}

/* ------------------------------------------------------------------ */
/* CargoPanel                                                          */
/* ------------------------------------------------------------------ */

export interface CargoPanelProps {
  index: number;
  total: number;
  label: string;
  skills: CarSkills;
  origin: { x: number; y: number };
  still: boolean;
  onHoldChange: (held: boolean) => void;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function CargoPanel({ index, total, label, skills, origin, still, onHoldChange }: CargoPanelProps) {
  const [activeI, setActiveI] = useState<number | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [held, setHeld] = useState(false);

  const pointerIn = useRef(false);
  const focusIn = useRef(false);
  const reported = useRef(false);
  const releaseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdCb = useRef(onHoldChange);
  holdCb.current = onHoldChange;

  const report = useCallback((next: boolean) => {
    if (reported.current === next) return;
    reported.current = next;
    setHeld(next);
    holdCb.current(next);
  }, []);

  const sync = useCallback(() => {
    if (releaseTimer.current) {
      clearTimeout(releaseTimer.current);
      releaseTimer.current = null;
    }
    if (pointerIn.current || focusIn.current) {
      report(true);
    } else {
      releaseTimer.current = setTimeout(() => report(false), 150);
    }
  }, [report]);

  useEffect(
    () => () => {
      if (releaseTimer.current) clearTimeout(releaseTimer.current);
      if (reported.current) {
        reported.current = false;
        holdCb.current(false);
      }
    },
    [],
  );

  const activate = useCallback((i: number) => {
    setActiveI(i);
    setHasInteracted(true);
  }, []);
  const deactivate = useCallback((i: number) => setActiveI((cur) => (cur === i ? null : cur)), []);

  const proof = activeI !== null ? skills.items[activeI]?.proof : undefined;
  const captionKey = proof ? `p-${activeI}` : !hasInteracted ? "hint" : "none";

  const captionMotion = still
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.15 } }
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -4 },
        transition: { duration: 0.2, ease: EASE },
      };

  return (
    <div
      className="pointer-events-auto mx-auto flex w-full max-w-[1060px] flex-col items-center px-6 text-center"
      onPointerEnter={() => {
        pointerIn.current = true;
        sync();
      }}
      onPointerLeave={() => {
        pointerIn.current = false;
        sync();
      }}
      onFocus={() => {
        focusIn.current = true;
        sync();
      }}
      onBlur={(e: FocusEvent<HTMLDivElement>) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        focusIn.current = false;
        sync();
      }}
    >
      <p className="landing-label text-vermilion">
        {pad(index + 1)} / {pad(total)} · {label}
      </p>
      <h3 className="mt-3 max-w-[22ch] font-serif text-[clamp(26px,3.6vw,50px)] font-normal leading-[1.15] [text-wrap:balance]">
        {skills.tagline}
      </h3>

      <ul aria-label={`${label} skills`} className="mt-7 flex flex-wrap justify-center gap-x-3 gap-y-4 p-0">
        {skills.items.map((s, i) => (
          <Chip
            key={`${index}-${s.text}`}
            skill={s}
            i={i}
            origin={origin}
            still={still}
            active={activeI === i}
            onActivate={activate}
            onDeactivate={deactivate}
          />
        ))}
      </ul>

      {/* Fixed-height caption so nothing below or above jumps. */}
      <div aria-live="polite" className="mt-6 flex min-h-[64px] w-full max-w-[640px] items-start justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {captionKey === "hint" && (
            <motion.p
              key="hint"
              {...captionMotion}
              className="flex items-center gap-2 font-sans text-[14px] leading-snug text-night/60"
            >
              <span aria-hidden="true" className="relative flex h-2 w-2">
                {!still && (
                  <motion.span
                    className="absolute inset-0 rounded-full bg-vermilion"
                    animate={{ opacity: [0.7, 0, 0.7], scale: [1, 2.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                <span className="relative h-2 w-2 rounded-full bg-vermilion" />
              </span>
              Hover or tap a skill to see where I used it
            </motion.p>
          )}
          {proof && (
            <motion.p
              key={captionKey}
              {...captionMotion}
              className="flex max-w-[56ch] items-start gap-2 text-left font-serif text-[clamp(15px,1.3vw,18px)] leading-snug text-night"
            >
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" className="mt-[0.3em] shrink-0 text-vermilion">
                <path d="M2 7h9M7.5 3L11.5 7l-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{proof}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="flex h-7 items-center">
        <AnimatePresence>
          {held && (
            <motion.span
              key="held"
              initial={{ opacity: 0, scale: still ? 1 : 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.2, ease: EASE }}
              className="landing-label inline-flex items-center gap-1.5 rounded-full border-2 border-night bg-cream px-3 py-1 text-night"
            >
              <svg aria-hidden="true" width="11" height="12" viewBox="0 0 11 12" className="text-vermilion">
                <rect x="1" y="5" width="9" height="6" rx="1" fill="currentColor" />
                <path d="M3 5V3.5a2.5 2.5 0 0 1 5 0V5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              Held while you read
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* TrainMap                                                            */
/* ------------------------------------------------------------------ */

export interface TrainMapProps {
  labels: string[];
  active: number | null;
  onJump: (i: number) => void;
  still: boolean;
}

// "PAYMENTS & INVOICING" -> "Payments & Invoicing"; short acronyms (AI) stay upper-case.
const titleCase = (s: string) =>
  s.replace(/[A-Z]+/g, (w) => (w.length <= 2 ? w : w[0] + w.slice(1).toLowerCase()));

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg aria-hidden="true" width="8" height="12" viewBox="0 0 8 12">
      <path
        d={dir === "prev" ? "M6.5 1.5L2 6l4.5 4.5" : "M1.5 1.5L6 6l-4.5 4.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TrainMap({ labels, active, onJump, still }: TrainMapProps) {
  const n = labels.length;
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [tip, setTip] = useState<number | null>(null);
  const [focusIdx, setFocusIdx] = useState<number | null>(null);
  const [interacted, setInteracted] = useState(false);
  const [nudge, setNudge] = useState(false);
  const nudged = useRef(false);

  const touch = useCallback(() => setInteracted(true), []);

  // One-time nudge so the control reads as interactive.
  useEffect(() => {
    if (still || interacted || nudged.current || active === null) return;
    const t = setTimeout(() => {
      nudged.current = true;
      setNudge(true);
    }, 1200);
    return () => clearTimeout(t);
  }, [still, interacted, active]);

  const jump = (i: number) => {
    touch();
    onJump(Math.min(n - 1, Math.max(0, i)));
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = Math.min(n - 1, i + 1);
    else if (e.key === "ArrowLeft") next = Math.max(0, i - 1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    touch();
    btnRefs.current[next]?.focus();
  };

  const roving = focusIdx ?? active ?? 0;
  const cur = active === null ? "--" : pad(active + 1);

  return (
    <div className="flex w-[min(92vw,720px)] items-center justify-center gap-3 sm:gap-4">
      <p className="landing-label shrink-0 text-night [font-variant-numeric:tabular-nums]">
        <span className="sr-only">Car </span>
        <span aria-live="polite">{cur}</span> / {pad(n)}
      </p>

      <button
        type="button"
        aria-label="Previous car"
        disabled={active === null || active <= 0}
        onClick={() => jump((active ?? 0) - 1)}
        className="hidden h-11 w-8 shrink-0 items-center justify-center rounded-full text-night transition-colors duration-150 disabled:opacity-30 sm:flex [@media(hover:hover)]:enabled:hover:text-vermilion focus-visible:outline focus-visible:outline-2 focus-visible:outline-vermilion"
      >
        <Chevron dir="prev" />
      </button>

      <div role="group" aria-label="Train cars" className="relative flex min-w-0 items-center">
        {labels.map((label, i) => {
          const isActive = active === i;
          const isNudge = isActive && nudge && !still;
          return (
            <motion.button
              key={label}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              type="button"
              layout={still ? false : "position"}
              aria-label={`${pad(i + 1)} ${titleCase(label)}`}
              aria-current={isActive ? "true" : undefined}
              tabIndex={roving === i ? 0 : -1}
              onClick={() => jump(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  touch();
                  setTip(i);
                }
              }}
              onPointerLeave={(e) => e.pointerType === "mouse" && setTip((t) => (t === i ? null : t))}
              onFocus={(e) => {
                setFocusIdx(i);
                if (e.currentTarget.matches(":focus-visible")) setTip(i);
              }}
              onBlur={() => {
                setFocusIdx(null);
                setTip((t) => (t === i ? null : t));
              }}
              transition={SOFT_SPRING}
              className="group relative flex h-11 shrink-0 cursor-pointer items-center justify-center px-[3px] focus-visible:outline-none"
            >
              <span
                aria-hidden="true"
                className="relative flex h-5 items-center justify-center group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-vermilion"
                style={{ borderRadius: 999 }}
              >
                {isActive ? (
                  <motion.span
                    layoutId={still ? undefined : "train-map-active"}
                    transition={SOFT_SPRING}
                    className="absolute inset-0 rounded-full border-2 border-night bg-vermilion"
                    style={{ borderRadius: 999 }}
                  />
                ) : (
                  <span className="absolute inset-0 rounded-full border-2 border-night bg-cream transition-colors duration-150 [@media(hover:hover)]:group-hover:bg-night" />
                )}
                <motion.span
                  animate={isNudge ? { x: [0, 2, -2, 0] } : { x: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  onAnimationComplete={() => isNudge && setNudge(false)}
                  className={`relative block text-center font-sans text-[10px] font-bold leading-none text-cream [font-variant-numeric:tabular-nums] ${
                    isActive ? "min-w-[26px] px-1" : "w-2"
                  }`}
                >
                  {isActive ? i + 1 : ""}
                </motion.span>
              </span>

              <AnimatePresence>
                {tip === i && (
                  <motion.span
                    role="presentation"
                    initial={{ opacity: 0, y: still ? 0 : 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.18, ease: EASE }}
                    className={`pointer-events-none absolute bottom-full z-10 mb-0.5 whitespace-nowrap rounded-md border-2 border-night bg-cream px-2 py-1 font-sans text-[12px] leading-none text-night shadow-[2px_2px_0_#252222] ${
                      i === 0 ? "left-0" : i === n - 1 ? "right-0" : "left-1/2 -translate-x-1/2"
                    }`}
                  >
                    {titleCase(label)}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      <button
        type="button"
        aria-label="Next car"
        disabled={active !== null && active >= n - 1}
        onClick={() => jump(active === null ? 0 : active + 1)}
        className="hidden h-11 w-8 shrink-0 items-center justify-center rounded-full text-night transition-colors duration-150 disabled:opacity-30 sm:flex [@media(hover:hover)]:enabled:hover:text-vermilion focus-visible:outline focus-visible:outline-2 focus-visible:outline-vermilion"
      >
        <Chevron dir="next" />
      </button>
    </div>
  );
}
