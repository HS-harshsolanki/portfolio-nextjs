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
import StepArt from "./art/StepArt";
import ThemeSection from "./ThemeSection";

// "Decisions made early are cheap" as something you can feel: a cost-of-change
// curve with a pin. It starts at Launch (expensive) and slides back to Research
// when the section arrives; drag it, click a stage, use the arrow keys or the Next
// button. Each stage states one habit and shows where it repeated across five
// employers ("Seen at"). The curve is qualitative on purpose: no invented
// multipliers, and every evidence line traces to the experience and project data.
type ArtIndex = 0 | 1 | 2 | 3 | 4 | 5;

interface Evidence {
  co: string;
  line: string;
}
interface Stage {
  name: string;
  art: ArtIndex;
  title: string;
  line: string;
  points: string[];
  tell: string;
  seen: Evidence[];
}

const STAGES: Stage[] = [
  {
    name: "Brief",
    art: 2,
    title: "Name the real problem first",
    line: "The brief is usually a symptom wearing a deadline.",
    points: ["Name the structural cause, not the symptom", "Tie the work to one measurable outcome", "Agree success metrics with product early"],
    tell: "“Before anyone opens Figma, we argue about the question.”",
    seen: [
      { co: "bp", line: "Defined success metrics alongside PMs, before engineering began." },
      { co: "NICE", line: "Traced slow tasks to a platform grown by acquisition, never designed as a system." },
      { co: "FIS", line: "Framed it as sequencing, not scope: compliance requirements stayed fixed." },
    ],
  },
  {
    name: "Research",
    art: 0,
    title: "Watch the work, not the meeting",
    line: "People describe their job badly. Watching it is cheaper.",
    points: ["Observe people in their working environment", "Map real decision sequences before touching forms", "Find where users differ, then design for it"],
    tell: "“We went and watched. It was less comfortable, and more useful.”",
    seen: [
      { co: "bp", line: "Contextual inquiry with fleet managers across 6 European markets, UK versus German." },
      { co: "NICE", line: "Observed agents under live call conditions, not in labs." },
      { co: "FIS", line: "Mapped underwriters' real decision sequence against the regulatory checklist order." },
      { co: "Infosys", line: "Designed for 10K+ field engineers on the KONE account." },
    ],
  },
  {
    name: "Scope",
    art: 3,
    title: "Decide the sequence, then defend it",
    line: "What goes first matters more than what goes in.",
    points: ["Set the order of work before the work", "Fix what cannot move, then flex the rest", "Make the trade-off while it is still cheap"],
    tell: "“We said no to a screen. It was the right no.”",
    seen: [
      { co: "NICE", line: "Pushed to define the shared interaction model before any team designed screens." },
      { co: "FIS", line: "Kept every compliance field and audit requirement. Sequencing was the intervention." },
      { co: "bp", line: "Shaped scope with PMs before engineering started, where trade-offs cost least." },
    ],
  },
  {
    name: "Design",
    art: 1,
    title: "One model, many users",
    line: "Consistency is a decision made once, not screen by screen.",
    points: ["Define shared patterns before individual screens", "Show only what each decision needs", "Hold one model across roles and markets"],
    tell: "“Nobody asked for consistency. Everyone noticed when it arrived.”",
    seen: [
      { co: "NICE", line: "Shared grammar for search, filter, selection and actions across five user roles." },
      { co: "FIS", line: "Progressive disclosure on loan origination, built around the underwriter's decisions." },
      { co: "bp", line: "One interaction model across 6 markets, without per-market variants." },
    ],
  },
  {
    name: "Build",
    art: 4,
    title: "Build the system that outlasts you",
    line: "A system only counts if it still holds after launch.",
    points: ["Build foundations before components", "Govern contributions so teams ship without waiting", "Track adoption instead of assuming it"],
    tell: "“If it needs me to stay coherent, it is not a system.”",
    seen: [
      { co: "bp", line: "bpCore: semantic tokens before components, cutting design-to-engineering handoff friction by 60%." },
      { co: "NICE", line: "Governed component library with a contribution model, tripling team capacity without new hires." },
      { co: "FIS", line: "Compliance officers reviewed every iteration, alongside usability testing with loan officers." },
    ],
  },
  {
    name: "Launch",
    art: 5,
    title: "Measure what changed",
    line: "Shipping is a checkpoint. The numbers are the verdict.",
    points: ["Agree the metric before launch, then report it", "Report results the business already tracks", "Attribute honestly, and show the method"],
    tell: "“The dashboard is the only reviewer who doesn't flatter us.”",
    seen: [
      { co: "bp", line: "$7M+ attributed revenue and 20% faster task completion, method agreed with commercial teams." },
      { co: "NICE", line: "15% faster task completion and 15% CSAT improvement, tracked across pilot client deployments." },
      { co: "FIS", line: "Zero compliance errors post-launch, with 20% less operator training time." },
      { co: "Cognizant", line: "Singapore Government work that ranked as a top-3 digital initiative." },
    ],
  },
];
const LAST = STAGES.length - 1;

const CURVE = (t: number) => Math.pow(t, 2.4);
const mood = (t: number) => (t < 0.2 ? "Cheap" : t < 0.5 ? "Still fair" : t < 0.8 ? "Getting expensive" : "Painful");
const EASE = [0.23, 1, 0.32, 1] as const;
const pinTop = (v: number) => `${(1 - (0.06 + 0.84 * CURVE(Math.min(1, Math.max(0, v))))) * 100}%`;

function Tick({ delay, reduced }: { delay: number; reduced: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className="mt-[3px] h-4 w-4 shrink-0" aria-hidden="true">
      <motion.path
        d="M2.5 8.5 L6.5 12.5 L13.5 3.5"
        fill="none"
        stroke="#E4572E"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduced ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, delay, ease: EASE }}
      />
    </svg>
  );
}

// "Seen at": the same habit, proven at each employer. Click a company to read its line.
function SeenAt({ seen, reduced }: { seen: Evidence[]; reduced: boolean }) {
  const [i, setI] = useState(0);
  const cur = seen[Math.min(i, seen.length - 1)];
  return (
    <div className="mb-4">
      <p className="landing-label mb-2 text-night/50">Seen at</p>
      <div className="mb-2 flex flex-wrap gap-2" role="tablist" aria-label="Employers where this showed up">
        {seen.map((s, k) => (
          <button
            key={s.co}
            role="tab"
            type="button"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={`landing-label rounded-full border-2 border-night px-3 py-1 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] ${
              k === i ? "bg-night text-cream" : "text-night [@media(hover:hover)]:hover:bg-night/10"
            }`}
          >
            {s.co}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={cur.co}
          role="tabpanel"
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.08 } }}
          transition={{ duration: 0.2, ease: EASE }}
          className="min-h-[3.2em] font-sans text-[14px] leading-snug text-night/80"
        >
          {cur.line}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export default function HowILeadScene() {
  const reduced = !!useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.45 });
  const touched = useRef(false);
  const dragRef = useRef(false);
  const [engaged, setEngaged] = useState(false); // user has interacted at least once
  const [dragging, setDragging] = useState(false);
  const [hoverStage, setHoverStage] = useState<number | null>(null);

  const t = useMotionValue(1); // 0 = Brief, 1 = Launch
  const st = useSpring(t, { stiffness: 260, damping: 28, mass: 0.6 });
  const [stage, setStage] = useState(LAST);

  const engage = useCallback(() => {
    touched.current = true;
    setEngaged(true);
  }, []);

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

  const fracFromX = useCallback((clientX: number) => {
    const r = trackRef.current?.getBoundingClientRect();
    if (!r) return 0;
    return Math.min(1, Math.max(0, (clientX - r.left) / r.width));
  }, []);

  const goStage = (i: number) => {
    engage();
    animate(t, i / LAST, { type: "spring", duration: 0.55, bounce: 0.25 });
  };

  // geometry
  const left = useTransform(st, (v) => `${Math.min(1, Math.max(0, v)) * 100}%`);
  const top = useTransform(st, pinTop);
  const fillW = useTransform(st, (v) => Math.min(1, Math.max(0, v)) * 1000);
  const fillOpacity = useTransform(st, [0, 1], [0.18, 0.5]);

  const cur = stage / LAST;
  const S = STAGES[stage];
  const showGhost = hoverStage !== null && hoverStage !== stage && !dragging;

  return (
    <ThemeSection theme="light" id="lead" label="How I lead" className="px-6 py-[clamp(72px,10vw,140px)]">
      <div ref={sectionRef} className="mx-auto max-w-[1160px]">
        <p className="landing-label mb-4 text-center text-night/55">How I lead</p>
        <h2 className="mx-auto mb-3 max-w-[1160px] text-center text-[clamp(30px,4.5vw,68px)] leading-[1.06] tracking-[-0.03em]">
          <span className="md:whitespace-nowrap">Decisions made early are cheap.</span>
          <span className="block text-vermilion">I like cheap.</span>
        </h2>
        <p className="mx-auto mb-[clamp(28px,4vw,52px)] max-w-[56ch] text-center font-serif text-[clamp(17px,1.6vw,22px)] italic text-night/70">
          Same habit, five employers: settle the cheap decisions first.
        </p>

        <div className="grid items-stretch gap-6 md:grid-cols-[1.02fr_1fr] md:gap-8">
          {/* LEFT: the curve + stage control, one panel */}
          <div className="flex flex-col rounded-[16px] border-2 border-night bg-cream p-5 shadow-[6px_6px_0_#252222] md:p-6">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <p className="landing-label text-night/55">Cost of changing your mind</p>
              <motion.p
                key={mood(cur)}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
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
              aria-valuetext={S.name}
              onPointerDown={(e) => {
                engage();
                dragRef.current = true;
                setDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                t.set(fracFromX(e.clientX));
              }}
              onPointerMove={(e) => {
                if (dragRef.current) {
                  t.set(fracFromX(e.clientX));
                } else if (e.pointerType === "mouse") {
                  setHoverStage(Math.round(fracFromX(e.clientX) * LAST));
                }
              }}
              onPointerLeave={() => setHoverStage(null)}
              onPointerUp={(e) => {
                dragRef.current = false;
                setDragging(false);
                t.set(Math.round(fracFromX(e.clientX) * LAST) / LAST);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowUp") goStage(Math.min(LAST, stage + 1));
                if (e.key === "ArrowLeft" || e.key === "ArrowDown") goStage(Math.max(0, stage - 1));
              }}
              className={`relative aspect-[10/7] w-full flex-1 touch-none select-none rounded-[10px] bg-night/[0.035] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion ${
                dragging ? "cursor-grabbing" : "cursor-grab"
              }`}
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
                  <line key={i} x1={(i / LAST) * 1000} x2={(i / LAST) * 1000} y1={0} y2={500} stroke="#252222" strokeOpacity={i === hoverStage ? 0.3 : 0.08} strokeDasharray="4 6" />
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

              {/* hover preview: a ghost pin on the stage you're pointing at */}
              <AnimatePresence>
                {showGhost && hoverStage !== null && (
                  <motion.div
                    key="ghost"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    transition={{ duration: 0.15 }}
                    style={{ left: `${(hoverStage / LAST) * 100}%`, top: pinTop(hoverStage / LAST) }}
                    className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <span className="block h-5 w-5 rounded-full border-2 border-dashed border-night/60 bg-cream/80" />
                    <span className="landing-label absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-night px-2 py-1 text-cream">
                      {STAGES[hoverStage].name}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* the pin, with its "drag me" cues until you've touched anything */}
              <motion.div style={{ left, top }} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2">
                {!engaged && !reduced && (
                  <>
                    <motion.span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 -ml-6 -mt-6 h-12 w-12 rounded-full border-2 border-vermilion"
                      animate={{ scale: [0.6, 1.5], opacity: [0.7, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                    />
                    <motion.span
                      aria-hidden="true"
                      className="landing-label absolute -top-10 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-vermilion px-3 py-1 text-cream"
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <span aria-hidden="true">←</span> Drag me <span aria-hidden="true">→</span>
                    </motion.span>
                  </>
                )}
                <span className="absolute inset-0 -m-3 rounded-full bg-vermilion/25" />
                <span
                  className={`relative block h-6 w-6 rounded-full border-[3px] border-night bg-vermilion shadow-[2px_2px_0_#252222] transition-transform duration-150 ${
                    dragging ? "scale-110" : ""
                  }`}
                />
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
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHoverStage(i)}
                  onPointerLeave={() => setHoverStage(null)}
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
            <motion.p
              key={engaged ? "after" : "before"}
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className={`landing-label mt-3 text-center ${engaged ? "text-night/45" : "text-vermilion"}`}
            >
              {engaged ? "Slide the pin. Watch the cost climb." : "Your turn: slide the pin"}
            </motion.p>
          </div>

          {/* RIGHT: the habit at this stage, and where it showed up */}
          <div className="flex flex-col rounded-[16px] border-2 border-night bg-cream p-5 shadow-[6px_6px_0_#E4572E] md:p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={stage}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.12 } }}
                transition={{ duration: 0.3, ease: EASE }}
                className="flex flex-1 flex-col"
              >
                <p className="landing-label mb-3 text-vermilion">
                  {String(stage + 1).padStart(2, "0")} · {S.name}
                </p>
                <h3 className="mb-2 text-[clamp(24px,2.4vw,34px)] leading-[1.1]">{S.title}</h3>
                <p className="mb-3 font-serif text-[clamp(17px,1.5vw,21px)] italic leading-snug text-night/80">{S.line}</p>

                <div className="mx-auto mb-3 w-full max-w-[380px] overflow-hidden rounded-[10px] border border-night/15 bg-cream">
                  <StepArt key={S.art} step={S.art} />
                </div>

                <ul className="mb-4 space-y-1.5">
                  {S.points.map((p, i) => (
                    <li key={p} className="flex gap-3 font-sans text-[14px] leading-snug text-night/80">
                      <Tick delay={0.25 + i * 0.12} reduced={reduced} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <SeenAt key={stage} seen={S.seen} reduced={reduced} />

                <p className="mb-4 border-l-2 border-vermilion pl-3 font-serif text-[15px] italic leading-snug text-night/65">{S.tell}</p>

                <button
                  type="button"
                  onClick={() => goStage(stage === LAST ? 0 : stage + 1)}
                  className="landing-label group mt-auto inline-flex items-center gap-2 self-start rounded-full border-2 border-night px-4 py-2 transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] [@media(hover:hover)]:hover:bg-night [@media(hover:hover)]:hover:text-cream"
                >
                  {stage === LAST ? "Back to the brief" : `Next stage: ${STAGES[stage + 1].name}`}
                  <span aria-hidden="true" className="inline-block transition-transform duration-200 [@media(hover:hover)]:group-hover:translate-x-[3px]">
                    {stage === LAST ? "↺" : "→"}
                  </span>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ThemeSection>
  );
}
