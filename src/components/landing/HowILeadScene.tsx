"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { leadership } from "@/data/leadership";
import ThemeSection from "./ThemeSection";

// The reference's "how I work": a slim header sticks to the top with a
// scroll-linked progress bar and a step title that changes, while blocks
// scroll underneath. Same mechanic, our leadership steps and real screens.
const SHOTS = [
  { src: "/images/work/fm-requirements.png", w: 1148, h: 1300, alt: "Fleet manager app: the requirements the first research round produced (design artefact)." },
  { src: "/images/work/rs-create-products.png", w: 2880, h: 1800, alt: "OneFleet: the product-rules step of creating a restriction profile (prototype screen, sample data)." },
  { src: "/images/work/sr-journey-grouped.png", w: 2880, h: 1800, alt: "OneFleet search panel with results grouped by entity (prototype screen, sample data)." },
  { src: "/images/work/rs-list.png", w: 2880, h: 1800, alt: "OneFleet restriction profiles list (prototype screen, sample data)." },
];

function StepTitle({ i, n, progress }: { i: number; n: number; progress: MotionValue<number> }) {
  const a = 0.05 + (0.92 * i) / n;
  const b = 0.05 + (0.92 * (i + 1)) / n;
  const first = i === 0;
  const last = i === n - 1;
  const opacity = useTransform(progress, [a - 0.02, a + 0.02, b - 0.02, b + 0.02], [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useTransform(progress, [a - 0.02, a + 0.02, b - 0.02, b + 0.02], [first ? 0 : 14, 0, 0, last ? 0 : -14]);
  return (
    <motion.p style={{ opacity, y }} className="absolute inset-0 flex items-center font-serif text-[clamp(18px,2.4vw,32px)] leading-tight">
      <span className="landing-label mr-4 hidden text-night/50 sm:inline">0{i + 1}</span>
      {leadership[i].title}
    </motion.p>
  );
}

function Block({ i }: { i: number }) {
  const step = leadership[i];
  const shot = SHOTS[i % SHOTS.length];
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [80, -80]);
  const textY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-30, 30]);
  return (
    <div
      ref={ref}
      className={`mx-auto grid max-w-[1180px] items-center gap-10 px-6 md:min-h-[100svh] md:grid-cols-2 md:gap-16 ${
        i % 2 ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      <motion.div style={{ y: textY }}>
        <p className="landing-label mb-3 text-night/50">
          Step 0{i + 1} · {step.source}
        </p>
        <h3 className="mb-4 text-[clamp(26px,3vw,40px)]">{step.title}</h3>
        <p className="max-w-[46ch] font-sans text-[15px] leading-relaxed text-night/75">{step.body}</p>
      </motion.div>
      <motion.div
        style={{ y: imgY }}
        className="overflow-hidden rounded-[10px] bg-white shadow-[0_39px_54px_-28px_rgba(0,0,0,0.5)]"
      >
        <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(min-width:768px) 560px, 92vw" className="h-auto w-full" />
      </motion.div>
    </div>
  );
}

export default function HowILeadScene() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = leadership.length;
  const scaleX = useTransform(scrollYProgress, [0.05, 0.97], [0, 1]);
  const headY = useTransform(scrollYProgress, [0, 0.03], [-120, 0]);
  const headOpacity = useTransform(scrollYProgress, [0, 0.03], [0, 1]);

  return (
    <ThemeSection theme="light" id="lead" label="How I lead" className="pb-24">
      <div className="mx-auto max-w-[900px] px-6 pb-20 pt-[clamp(80px,12vw,160px)] text-center">
        <p className="landing-label mb-4 text-night/60">How I lead</p>
        <h2 className="text-[clamp(30px,4.4vw,60px)] [text-wrap:balance]">
          Design that decides early, not design that decorates late.
        </h2>
      </div>

      <div ref={ref} className="relative">
        {reduced ? null : (
          <motion.div
            style={{ y: headY, opacity: headOpacity }}
            className="sticky top-0 z-20 h-[88px] bg-cream shadow-[0_8px_24px_-18px_rgba(0,0,0,0.45)] md:h-[130px]"
          >
            <motion.div style={{ scaleX }} className="absolute inset-x-0 top-0 h-[3px] origin-left bg-vermilion" />
            <div className="relative mx-auto h-full max-w-[1180px] px-6">
              {leadership.map((_, i) => (
                <StepTitle key={i} i={i} n={n} progress={scrollYProgress} />
              ))}
            </div>
          </motion.div>
        )}
        <div className="space-y-16 pt-16 md:space-y-0 md:pt-0">
          {leadership.map((_, i) => (
            <Block key={i} i={i} />
          ))}
        </div>
      </div>
    </ThemeSection>
  );
}
