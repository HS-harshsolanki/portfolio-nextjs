"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { leadership } from "@/data/leadership";
import StepArt from "./art/StepArt";
import ThemeSection from "./ThemeSection";

// "Decisions made early are cheap" as something you can feel: a cost-of-change
// curve with a pin. It starts at Launch (expensive) and slides back to the Brief
// when the section arrives; drag it, click a stage, or use the arrow keys. At each
// stage it shows what I do there, using the four leadership steps and real screens.
// The curve is qualitative on purpose: no invented multipliers.
const STAGES = [
  { name: "Brief", step: 2 },
  { name: "Research", step: 0 },
  { name: "Scope", step: 3 },
  { name: "Design", step: 1 },
  { name: "Build", step: -1 },
  { name: "Launch", step: -2 },
];
const LAST = STAGES.length - 1;


const LATE = [
  { title: "Now it's rework", body: "By build, every change touches design, code and tests. This is where I protect what was already decided." },
  { title: "Still fixable. Just not cheap.", body: "After launch, a change means customers notice. Everything I do earlier is aimed at not being here." },
];

// One-sentence lead for each step; the full case-study wording sits behind "The full story".
const LEAD_LINE: Record<number, string> = {
  2: "Design wrote the roadmap with product, not after it.",
  0: "Six markets, one interaction model.",
  3: "The shared model came first. Contested then, consistent now.",
  1: "bpCore existed before the first product screen.",
};

const CURVE = (t: number) => Math.pow(t, 2.4);
const mood = (t: number) => (t < 0.2 ? "Cheap" : t < 0.5 ? "Still fair" : t < 0.8 ? "Getting expensive" : "Painful");

export default function HowILeadScene() {
  const reduced = !!useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.45 });
  const touched = useRef(false);
  const dragging = useRef(false);

  const t = useMotionValue(1); // 0 = Brief, 1 = Launch
  const st = useSpring(t, { stiffness: 260, damping: 28, mass: 0.6 });
  const [stage, setStage] = useState(LAST);

  useEffect(() => {
    const sync = () => setStage(Math.round(Math.min(1, Math.max(0, t.get())) * LAST));
    return t.on("change", sync);
  }, [t]);

  // On arrival: slide the pin from Launch back to Research, as if making the decision earlier.
  useEffect(() => {
    if (!inView || touched.current) return;
    if (reduced) {
      t.set(1 / LAST);
      return;
    }
    const c = animate(t, 1 / LAST, { duration: 1.9, ease: [0.77, 0, 0.175, 1], delay: 0.5 });
    return () => c.stop();
  }, [inView, reduced, t]);

  const setFromX = useCallback(
    (clientX: number, snap: boolean) => {
      const r = trackRef.current?.getBoundingClientRect();
      if (!r) return;
      let v = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
      if (snap) v = Math.round(v * LAST) / LAST;
      t.set(v);
    },
    [t]
  );

  const goStage = (i: number) => {
    touched.current = true;
    animate(t, i / LAST, { type: "spring", duration: 0.55, bounce: 0.25 });
  };

  // geometry
  const left = useTransform(st, (v) => `${Math.min(1, Math.max(0, v)) * 100}%`);
  const top = useTransform(st, (v) => `${(1 - (0.06 + 0.84 * CURVE(Math.min(1, Math.max(0, v))))) * 100}%`);
  const fillW = useTransform(st, (v) => Math.min(1, Math.max(0, v)) * 1000);
  const fillOpacity = useTransform(st, [0, 1], [0.18, 0.5]);

  const step = STAGES[stage].step;
  const lead = step >= 0 ? leadership[step] : null;
  const late = step < 0 ? LATE[-step - 1] : null;
  const cur = stage / LAST;

  return (
    <ThemeSection theme="light" id="lead" label="How I lead" className="px-6 py-[clamp(72px,10vw,140px)]">
      <div ref={sectionRef} className="mx-auto max-w-[1160px]">
        <p className="landing-label mb-4 text-center text-night/55">How I lead</p>
        <h2 className="mx-auto mb-[clamp(28px,4vw,56px)] max-w-[1160px] text-center text-[clamp(30px,4.5vw,68px)] leading-[1.06] tracking-[-0.03em]">
          <span className="md:whitespace-nowrap">Decisions made early are cheap.</span>
          <span className="block text-vermilion">I like cheap.</span>
        </h2>

        <div className="grid items-stretch gap-6 md:grid-cols-[1.08fr_1fr] md:gap-8">
          {/* LEFT: the curve + stage control, one panel */}
          <div className="flex flex-col rounded-[16px] border-2 border-night bg-cream p-5 shadow-[6px_6px_0_#252222] md:p-6">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <p className="landing-label text-night/55">Cost of changing your mind</p>
              <motion.p
                key={mood(cur)}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="font-serif text-[clamp(20px,1.9vw,26px)] italic"
                style={{ color: cur > 0.5 ? "#E4572E" : "#252222" }}
                aria-live="polite"
              >
                {mood(cur)}
              </motion.p>
            </div>

            <div
              ref={trackRef}
              role="slider"
              tabIndex={0}
              aria-label="Project stage"
              aria-valuemin={0}
              aria-valuemax={LAST}
              aria-valuenow={stage}
              aria-valuetext={STAGES[stage].name}
              onPointerDown={(e) => {
                touched.current = true;
                dragging.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                setFromX(e.clientX, false);
              }}
              onPointerMove={(e) => dragging.current && setFromX(e.clientX, false)}
              onPointerUp={(e) => {
                dragging.current = false;
                setFromX(e.clientX, true);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowUp") goStage(Math.min(LAST, stage + 1));
                if (e.key === "ArrowLeft" || e.key === "ArrowDown") goStage(Math.max(0, stage - 1));
              }}
              className="relative aspect-[10/7] w-full flex-1 cursor-grab touch-none select-none rounded-[10px] bg-night/[0.035] active:cursor-grabbing focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion"
            >
              <svg viewBox="0 0 1000 500" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <defs>
                  <clipPath id="lead-fill">
                    <motion.rect x={0} y={0} height={500} style={{ width: fillW }} />
                  </clipPath>
                </defs>
                {[1, 2, 3, 4].map((g) => (
                  <line key={g} x1={0} x2={1000} y1={g * 100} y2={g * 100} stroke="#252222" strokeOpacity={0.07} />
                ))}
                {STAGES.map((_, i) => (
                  <line key={i} x1={(i / LAST) * 1000} x2={(i / LAST) * 1000} y1={0} y2={500} stroke="#252222" strokeOpacity={0.08} strokeDasharray="4 6" />
                ))}
                <motion.path
                  d={`M0 500 ${Array.from({ length: 41 }, (_, k) => `L${(k / 40) * 1000} ${500 - (0.06 + 0.84 * CURVE(k / 40)) * 500}`).join(" ")} L1000 500 Z`}
                  fill="#E4572E"
                  style={{ opacity: fillOpacity }}
                  clipPath="url(#lead-fill)"
                />
                <path
                  d={`M0 ${500 - 0.06 * 500} ${Array.from({ length: 40 }, (_, k) => `L${((k + 1) / 40) * 1000} ${500 - (0.06 + 0.84 * CURVE((k + 1) / 40)) * 500}`).join(" ")}`}
                  fill="none"
                  stroke="#252222"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <motion.div style={{ left, top }} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2">
                <span className="absolute inset-0 -m-3 rounded-full bg-vermilion/25" />
                <span className="relative block h-6 w-6 rounded-full border-[3px] border-night bg-vermilion shadow-[2px_2px_0_#252222]" />
              </motion.div>
              <p className="landing-label pointer-events-none absolute bottom-3 left-4 text-night/40">Cheap</p>
              <p className="landing-label pointer-events-none absolute right-4 top-3 text-night/40">Costly</p>
            </div>

            {/* segmented stage control */}
            <div role="group" aria-label="Project stages" className="relative mt-4 flex rounded-full border-2 border-night bg-cream p-1">
              {STAGES.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => goStage(i)}
                  aria-current={i === stage ? "step" : undefined}
                  className={`landing-label relative z-10 flex-1 rounded-full px-1 py-2 text-center transition-colors duration-200 ${
                    i === stage ? "text-cream" : "text-night/55 [@media(hover:hover)]:hover:text-night"
                  }`}
                >
                  {i === stage && (
                    <motion.span
                      layoutId="lead-pill"
                      transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
                      className="absolute inset-0 -z-10 rounded-full bg-night"
                    />
                  )}
                  {s.name}
                </button>
              ))}
            </div>
            <p className="landing-label mt-3 text-center text-night/40">Drag the pin or pick a stage</p>
          </div>

          {/* RIGHT: what I do at this stage */}
          <div className="flex flex-col rounded-[16px] border-2 border-night bg-cream p-5 shadow-[6px_6px_0_#E4572E] md:p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={stage}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.12 } }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="flex flex-1 flex-col"
              >
                <p className="landing-label mb-3 text-vermilion">
                  {String(stage + 1).padStart(2, "0")} · {STAGES[stage].name}
                </p>
                {lead ? (
                  <>
                    <h3 className="mb-2 text-[clamp(24px,2.4vw,34px)] leading-[1.1]">{lead.title}</h3>
                    <p className="mb-4 font-serif text-[clamp(17px,1.5vw,21px)] italic leading-snug text-night/80">
                      {LEAD_LINE[step]}
                    </p>
                    <div className="mb-4 overflow-hidden rounded-[10px] border border-night/15 bg-cream">
                      <StepArt key={step} step={step as 0 | 1 | 2 | 3} />
                    </div>
                    <details className="group mt-auto">
                      <summary className="landing-label flex cursor-pointer list-none items-center gap-2 text-night/60 transition-colors duration-150 [@media(hover:hover)]:hover:text-vermilion">
                        <span className="inline-block transition-transform duration-200 group-open:rotate-45">+</span>
                        The full story
                      </summary>
                      <p className="mt-3 max-w-[52ch] font-sans text-[14px] leading-relaxed text-night/70">{lead.body}</p>
                    </details>
                  </>
                ) : (
                  late && (
                    <>
                      <h3 className="mb-3 text-[clamp(24px,2.4vw,34px)] leading-[1.1]">{late.title}</h3>
                      <p className="max-w-[46ch] font-sans text-[15px] leading-relaxed text-night/75">{late.body}</p>
                    </>
                  )
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ThemeSection>
  );
}
