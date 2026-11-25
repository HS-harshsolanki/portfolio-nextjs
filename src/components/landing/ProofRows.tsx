"use client";

import { useRef } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import ThemeSection from "./ThemeSection";

// Impact as a pinned, dark scene. Each headline figure takes over the screen and
// counts up as you scroll, next to a hand-drawn picture of what it means. The
// last chapter counts the four secondary figures up together. Figures are the
// ones already published on this site; none are new.
const N = 5;
const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 3);

function useLocal(p: MotionValue<number>, i: number) {
  return useTransform(p, [i / N, (i + 1) / N], [0, 1]);
}

function Count({
  p,
  to,
  fmt,
  className,
  a = 0.1,
  b = 0.6,
}: {
  p: MotionValue<number>;
  to: number;
  fmt: (n: number) => string;
  className?: string;
  a?: number;
  b?: number;
}) {
  const v = useTransform(p, [a, b], [0, to], { ease: EASE_OUT });
  const text = useTransform(v, (n) => fmt(Math.round(n)));
  return <motion.span className={className}>{text}</motion.span>;
}

/* ---------- little hand-drawn pictures, all scrubbed by the chapter's progress ---------- */

function DotCell({ p, idx, total }: { p: MotionValue<number>; idx: number; total: number }) {
  const start = 0.1 + (idx / total) * 0.5;
  const opacity = useTransform(p, [start, start + 0.05], [0.12, 1]);
  const col = idx % 24;
  const row = Math.floor(idx / 24);
  const hot = idx > total - 12;
  return <motion.circle cx={8 + col * 15} cy={8 + row * 15} r={3.6} fill={hot ? "#E4572E" : "#F7F7EF"} style={{ opacity }} />;
}
function DotField({ p }: { p: MotionValue<number> }) {
  const total = 24 * 10;
  return (
    <svg viewBox="0 0 360 150" className="w-full" aria-hidden="true">
      {Array.from({ length: total }).map((_, i) => (
        <DotCell key={i} p={p} idx={i} total={total} />
      ))}
    </svg>
  );
}

function StreamDot({ p, base, speed, y, hot }: { p: MotionValue<number>; base: number; speed: number; y: number; hot: boolean }) {
  const cx = useTransform(p, (v) => (base + v * speed * 360) % 360);
  return <motion.circle cx={base % 360} cy={y} r={hot ? 5 : 3.6} fill={hot ? "#E4572E" : "#F7F7EF"} style={{ cx }} />;
}
function Streams({ p }: { p: MotionValue<number> }) {
  return (
    <svg viewBox="0 0 360 150" className="w-full" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r}>
          <line x1={0} x2={360} y1={16 + r * 30} y2={16 + r * 30} stroke="#F7F7EF" strokeOpacity={0.18} strokeWidth={1.4} />
          {[0, 1, 2, 3, 4, 5].map((d) => (
            <StreamDot key={d} p={p} base={d * 60 + r * 17} speed={1.4 + r * 0.45} y={16 + r * 30} hot={d === 2 && r % 2 === 0} />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Bar({ p, i }: { p: MotionValue<number>; i: number }) {
  const scaleY = useTransform(p, [0.1 + i * 0.06, 0.28 + i * 0.06], [0, 1], { ease: EASE_OUT });
  const h = 30 + i * 15;
  return (
    <motion.rect
      x={14 + i * 42}
      y={150 - h}
      width={30}
      height={h}
      rx={3}
      fill={i === 7 ? "#E4572E" : "#F7F7EF"}
      fillOpacity={i === 7 ? 1 : 0.85}
      style={{ scaleY, originY: 1 }}
    />
  );
}
function Bars({ p }: { p: MotionValue<number> }) {
  return (
    <svg viewBox="0 0 360 150" className="w-full overflow-visible" aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => (
        <Bar key={i} p={p} i={i} />
      ))}
    </svg>
  );
}

function Compare({ p }: { p: MotionValue<number> }) {
  const after = useTransform(p, [0.12, 0.6], [1, 0.8], { ease: EASE_OUT });
  const draw = useTransform(p, [0.05, 0.3], [0, 1]);
  return (
    <svg viewBox="0 0 360 150" className="w-full" aria-hidden="true">
      <text x={0} y={30} fontSize={12} fill="#F7F7EF" fillOpacity={0.6} style={{ fontFamily: "var(--font-lato), sans-serif", letterSpacing: "0.14em" }}>
        BEFORE
      </text>
      <motion.rect x={0} y={40} width={360} height={26} rx={13} fill="#F7F7EF" fillOpacity={0.35} style={{ scaleX: draw, originX: 0 }} />
      <text x={0} y={102} fontSize={12} fill="#E4572E" style={{ fontFamily: "var(--font-lato), sans-serif", letterSpacing: "0.14em" }}>
        AFTER
      </text>
      <motion.rect x={0} y={112} width={360} height={26} rx={13} fill="#E4572E" style={{ scaleX: after, originX: 0 }} />
    </svg>
  );
}

/* ---------- chapters ---------- */

interface Big {
  label: string;
  to: number;
  fmt: (n: number) => string;
  caption: string;
  art: (p: MotionValue<number>) => React.ReactNode;
}
const BIG: Big[] = [
  { label: "Customers", to: 500, fmt: (n) => `${n}K+`, caption: "customers on the platform my teams design for.", art: (p) => <DotField p={p} /> },
  { label: "Volume", to: 12, fmt: (n) => `~${n}M`, caption: "transactions flowing through it every month.", art: (p) => <Streams p={p} /> },
  { label: "Revenue", to: 7, fmt: (n) => `$${n}M+`, caption: "attributed revenue. The method was agreed with the product and commercial teams before it was reported.", art: (p) => <Bars p={p} /> },
  { label: "Speed", to: 20, fmt: (n) => `${n}%`, caption: "faster task completion.", art: (p) => <Compare p={p} /> },
];

function BigChapter({ i, p, c }: { i: number; p: MotionValue<number>; c: Big }) {
  const local = useLocal(p, i);
  const opacity = useTransform(local, [0, 0.12, 0.86, 1], [0, 1, 1, 0]);
  const y = useTransform(local, [0, 0.12, 0.86, 1], [40, 0, 0, -40]);
  return (
    <motion.div style={{ opacity, y }} className="pointer-events-none absolute inset-0 flex items-center px-6 md:px-14">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-16">
        <div>
          <p className="landing-label mb-6 text-vermilion">{c.label}</p>
          <Count
            p={local}
            to={c.to}
            fmt={c.fmt}
            className="block font-serif text-[clamp(88px,19vw,300px)] leading-[1] tracking-[-0.04em] text-cream"
          />
          <p className="mt-7 max-w-[34ch] font-sans text-[clamp(15px,1.4vw,19px)] leading-relaxed text-cream/75">{c.caption}</p>
        </div>
        <div className="mx-auto w-full max-w-[460px]">{c.art(local)}</div>
      </div>
    </motion.div>
  );
}

const SMALL = [
  { to: 1, fmt: (n: number) => `${n}M+`, label: "users on NICE CXone" },
  { to: 3, fmt: (n: number) => `${n}×`, label: "team capacity" },
  { to: 0, fmt: (n: number) => `${n}`, label: "compliance errors at FIS" },
  { to: 60, fmt: (n: number) => `${n}%`, label: "less handoff friction" },
];
function Small({ p, s }: { p: MotionValue<number>; s: (typeof SMALL)[number] }) {
  return (
    <div className="border-t border-cream/25 pt-5">
      <Count p={p} to={s.to} fmt={s.fmt} a={0.15} b={0.55} className="block font-serif text-[clamp(52px,8vw,120px)] leading-none text-cream" />
      <p className="landing-label mt-3 text-cream/60">{s.label}</p>
    </div>
  );
}
function SmallChapter({ p }: { p: MotionValue<number> }) {
  const local = useLocal(p, N - 1);
  const opacity = useTransform(local, [0, 0.14], [0, 1]);
  const y = useTransform(local, [0, 0.14], [40, 0]);
  return (
    <motion.div style={{ opacity, y }} className="pointer-events-none absolute inset-0 flex items-center px-6 md:px-14">
      <div className="mx-auto w-full max-w-[1240px]">
        <p className="landing-label mb-8 text-vermilion">And along the way</p>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 md:gap-x-10">
          {SMALL.map((s) => (
            <Small key={s.label} p={local} s={s} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function RailDot({ p, i }: { p: MotionValue<number>; i: number }) {
  const o = useTransform(p, [(i - 0.3) / N, i / N, (i + 1) / N, (i + 1.3) / N], [0.25, 1, 1, i === N - 1 ? 1 : 0.25]);
  return <motion.span style={{ opacity: o }} className="block h-2 w-2 rounded-full bg-cream" />;
}

export default function ProofRows() {
  const ref = useRef<HTMLDivElement>(null);
  const { progress, reduced } = useSceneProgress(ref, 0.5);

  if (reduced) {
    return (
      <ThemeSection theme="dark" anchor="proof" label="Impact in numbers" className="px-6 py-28">
        <div className="mx-auto max-w-[1100px]">
          <p className="landing-label mb-3 text-vermilion">Impact</p>
          <h2 className="mb-12 text-[clamp(28px,4vw,52px)]">Numbers I&rsquo;m happy to be asked about.</h2>
          <ul className="grid gap-10 md:grid-cols-2">
            {[...BIG.map((b) => [b.fmt(b.to), b.caption]), ...SMALL.map((s) => [s.fmt(s.to), s.label])].map(([v, l]) => (
              <li key={l} className="border-t border-cream/25 pt-5">
                <span className="block font-serif text-[clamp(56px,8vw,110px)] leading-none">{v}</span>
                <span className="mt-2 block font-sans text-sm text-cream/70">{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </ThemeSection>
    );
  }

  return (
    <ThemeSection theme="dark" anchor="proof" label="Impact in numbers">
      <div ref={ref} className="relative h-[520svh] md:h-[600svh]">
        <div className="scene-pin">
          <p className="landing-label absolute left-0 right-0 top-[11svh] text-center text-cream/55">
            Impact · numbers I&rsquo;m happy to be asked about
          </p>
          {BIG.map((c, i) => (
            <BigChapter key={c.label} i={i} p={progress} c={c} />
          ))}
          <SmallChapter p={progress} />
          <div className="absolute right-5 top-1/2 flex -translate-y-1/2 flex-col gap-3 md:right-8" aria-hidden="true">
            {Array.from({ length: N }).map((_, i) => (
              <RailDot key={i} p={progress} i={i} />
            ))}
          </div>
          <p className="absolute bottom-6 left-0 right-0 px-6 text-center font-sans text-[12px] text-cream/45">
            Each figure is explained, with how it was measured, on its case-study page.
          </p>
        </div>
      </div>
    </ThemeSection>
  );
}
