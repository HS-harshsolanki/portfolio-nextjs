"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  cubicBezier,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/case-studies";
import type { WorkImage } from "@/types";
import { useSceneProgress } from "@/hooks/useSceneProgress";
import ThemeSection from "./ThemeSection";

// Work as a full-screen pinned scene: the background is a heavily blurred copy
// of the current project, a card sits left, the index/title/tags sit right, and
// the next project wipes in from the bottom edge as you scroll. A left-hand
// index lets you jump straight to a project.
interface Card {
  href: string;
  short: string;
  title: string;
  meta: string;
  tags: string[];
  image?: WorkImage;
  stat?: { value: string; label: string };
}

// Each project gets its own mood colour for the blurred backdrop.
const TINT: Record<string, string> = {
  "/work/onefleet": "#2f7d4f",
  "/work/search": "#3f6fb0",
  "/work/restriction-profiles": "#8a5a2b",
  "/work/fleet-manager": "#1f8a55",
  "/work/nice-cxone": "#2a4fb8",
  "/work/fis": "#b4532a",
  "/work/bpcore": "#1f8f58",
};

const SHORT: Record<string, string> = {
  "/work/onefleet": "OneFleet",
  "/work/search": "Search",
  "/work/restriction-profiles": "Restriction profiles",
  "/work/fleet-manager": "Fleet manager",
  "/work/nice-cxone": "NICE CXone",
  "/work/fis": "FIS Compliance",
  "/work/bpcore": "bpCore",
};

const feature = caseStudies.map<Card>((c) => ({
  href: `/work/${c.slug}`,
  short: SHORT[`/work/${c.slug}`] ?? c.title,
  title: c.title,
  meta: c.subtitle,
  tags: c.tags,
  image: c.image,
}));
const others = projects.map<Card>((p) => ({
  href: p.pageUrl ?? `/work/${p.slug}`,
  short: SHORT[p.pageUrl ?? ""] ?? p.title,
  title: p.title,
  meta: `${p.subtitle} · ${p.period}`,
  tags: p.tags,
  image: p.image,
  stat: p.primaryStat,
}));

// OneFleet first (the main body of work), then the three focused studies, then the rest.
const ALL: Card[] = [others[0], ...feature, ...others.slice(1)];
// Search, NICE CXone and FIS are being reworked one by one; hidden here for now
// (their case-study pages and other links are untouched).
const HIDDEN = new Set(["/work/search", "/work/nice-cxone", "/work/fis"]);
const CARDS: Card[] = ALL.filter((c) => !HIDDEN.has(c.href));
const N = CARDS.length;
const K = N - 1;

// The wipe accelerates and settles (ease-in-out) rather than moving linearly,
// and everything on the slide is staggered off the same reveal value so it reads
// as one choreographed move.
const WIPE = cubicBezier(0.77, 0, 0.175, 1);
const SETTLE = cubicBezier(0.23, 1, 0.32, 1);

function Backdrop({ c, drift }: { c: Card; drift: MotionValue<number> }) {
  const scale = useTransform(drift, [0, 1], [1.38, 1.24]);
  if (c.image) {
    return (
      <div className="absolute inset-0 overflow-hidden bg-night">
        <motion.div className="absolute inset-0" style={{ scale }}>
          <Image
            src={c.image.src}
            alt=""
            fill
            sizes="100vw"
            quality={40}
            className="object-cover"
            style={{ filter: "blur(70px) brightness(0.55) saturate(1.5)" }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-night/45" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(70% 70% at 78% 24%, ${TINT[c.href] ?? "#E4572E"}aa, transparent), radial-gradient(60% 70% at 12% 90%, ${TINT[c.href] ?? "#E4572E"}66, transparent)`,
          }}
        />
      </div>
    );
  }
  return (
    <div
      className="absolute inset-0 bg-night"
      style={{
        backgroundImage: `radial-gradient(65% 65% at 76% 26%, ${TINT[c.href] ?? "#E4572E"}b0, transparent), radial-gradient(55% 60% at 16% 86%, ${TINT[c.href] ?? "#E4572E"}55, transparent)`,
      }}
    />
  );
}

function Slide({
  c,
  i,
  p,
  active,
  still,
}: {
  c: Card;
  i: number;
  p: MotionValue<number>;
  active: number;
  still: boolean;
}) {
  // r: this slide's reveal (0 → 1). out: how far the NEXT slide has covered this one.
  const r = useTransform(p, [(i - 0.5) / K, (i - 0.1) / K], [i === 0 ? 1 : 0, 1], { clamp: true });
  const out = useTransform(p, [(i + 0.5) / K, (i + 0.9) / K], [0, 1], { clamp: true });
  const eased = useTransform(r, (v) => WIPE(v));

  const clipPath = useTransform(eased, (v) => `inset(${(1 - v) * 100}% 0% 0% 0%)`);
  const edgeY = useTransform(eased, (v) => `${(1 - v) * 100}svh`);
  const edgeOpacity = useTransform(r, [0, 0.06, 0.94, 1], [0, 1, 1, 0]);

  // Entering: card rises and settles; title, meta, tags follow in turn.
  const cardIn = useTransform(r, (v) => 1 - SETTLE(Math.min(1, v * 1.15)));
  const cardY = useTransform([cardIn, out] as MotionValue<number>[], ([a, o]: number[]) => a * 90 - o * 50);
  const cardScale = useTransform(cardIn, (a) => 1 - a * 0.06);
  const titleIn = useTransform(r, (v) => 1 - SETTLE(Math.max(0, Math.min(1, (v - 0.18) / 0.82))));
  const metaIn = useTransform(r, (v) => 1 - SETTLE(Math.max(0, Math.min(1, (v - 0.3) / 0.7))));
  const tagsIn = useTransform(r, (v) => 1 - SETTLE(Math.max(0, Math.min(1, (v - 0.42) / 0.58))));
  const titleY = useTransform([titleIn, out] as MotionValue<number>[], ([a, o]: number[]) => a * 46 - o * 30);
  const metaY = useTransform(metaIn, (a) => a * 34);
  const tagsY = useTransform(tagsIn, (a) => a * 26);
  const titleOp = useTransform([titleIn, out] as MotionValue<number>[], ([a, o]: number[]) => (1 - a) * (1 - o * 0.9));
  const metaOp = useTransform(metaIn, (a) => 1 - a);
  const tagsOp = useTransform(tagsIn, (a) => 1 - a);
  const cardOutOnly = useTransform(out, (o) => -o * 50);
  const drift = useTransform(p, [(i - 0.5) / K, (i + 0.5) / K], [0, 1], { clamp: true });

  const hidden = !still && i !== active;
  const num = String(i + 1).padStart(2, "0");
  const motionOff = still || i === 0;
  return (
    <motion.div
      style={still ? undefined : i === 0 ? undefined : { clipPath }}
      aria-hidden={hidden || undefined}
      className={still ? "relative h-svh" : "absolute inset-0"}
    >
      <Backdrop c={c} drift={drift} />
      {!still && i > 0 && (
        <motion.div
          aria-hidden="true"
          style={{ y: edgeY, opacity: edgeOpacity }}
          className="absolute left-0 right-0 top-0 z-10 h-[2px] bg-vermilion"
        />
      )}
      <div className="absolute inset-0">
        {/* card */}
        <motion.div
          style={still ? undefined : i === 0 ? { y: cardOutOnly } : { y: cardY, scale: cardScale }}
          className="absolute left-1/2 top-[19svh] w-[min(80vw,52svh)] -translate-x-1/2 md:left-[24%] md:top-1/2 md:w-[min(40vw,76svh)] md:-translate-x-0 md:-translate-y-1/2"
        >
          <Link
            href={c.href}
            tabIndex={hidden ? -1 : 0}
            aria-label={`${c.short}: view project`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-[10px] bg-cream shadow-[0_39px_70px_-30px_rgba(0,0,0,0.7)]"
          >
            {c.image ? (
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                sizes="(min-width:768px) 40vw, 80vw"
                className="object-cover object-top transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.04]"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center bg-[#E9E8E0] text-night">
                <span className="font-serif text-[clamp(72px,11vw,170px)] leading-none">{c.stat?.value}</span>
                <span className="landing-label mt-4 text-night/60">{c.stat?.label}</span>
              </div>
            )}
          </Link>
        </motion.div>

        {/* index + title */}
        <div className="absolute inset-x-6 bottom-[16svh] md:inset-x-auto md:bottom-auto md:left-[66%] md:right-8 md:top-1/2 md:-translate-y-[60%]">
          <p className="landing-label mb-3 text-cream/70">[{num}]</p>
          <motion.h3
            style={motionOff ? undefined : { y: titleY, opacity: titleOp }}
            className="font-serif text-[clamp(34px,4vw,62px)] leading-[1.05] tracking-[-0.02em] text-cream"
          >
            {c.short}
          </motion.h3>
          <motion.p
            style={motionOff ? undefined : { y: metaY, opacity: metaOp }}
            className="mt-3 max-w-[34ch] font-sans text-[13px] leading-relaxed text-cream/60"
          >
            {c.meta}
          </motion.p>
        </div>

        {/* tags + link */}
        <motion.div
          style={motionOff ? undefined : { y: tagsY, opacity: tagsOp }}
          className="absolute inset-x-6 bottom-[6svh] flex items-end justify-between gap-6 md:left-[66%] md:right-8"
        >
          <ul className="landing-label space-y-1 text-cream/75">
            {c.tags.slice(0, 4).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <Link
            href={c.href}
            tabIndex={hidden ? -1 : 0}
            className="group landing-label shrink-0 text-cream transition-colors duration-200 [@media(hover:hover)]:hover:text-vermilion"
          >
            View project{" "}
            <span className="inline-block transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-x-[3px] [@media(hover:hover)]:group-hover:-translate-y-[3px]">
              ↗
            </span>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function WorkWall() {
  const ref = useRef<HTMLDivElement>(null);
  const prefers = useReducedMotion();
  const { progress, reduced } = useSceneProgress(ref, 0);
  const [active, setActive] = useState(0);
  const still = !!(prefers || reduced);

  useMotionValueEvent(progress, "change", (v) => {
    setActive(Math.min(K, Math.max(0, Math.round(v * K))));
  });

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (i / K) * travel, behavior: prefers ? "auto" : "smooth" });
  };

  if (still) {
    return (
      <ThemeSection theme="dark" id="work" anchor="work" label="Selected work">
        <div className="px-6 pb-8 pt-24 text-center">
          <p className="landing-label mb-3 text-cream/60">Selected work</p>
          <h2 className="mx-auto max-w-[820px] text-[clamp(30px,4.6vw,60px)]">
            A few things I&rsquo;ve led, shipped, and still think about.
          </h2>
        </div>
        {CARDS.map((c, i) => (
          <Slide key={c.href} c={c} i={i} p={progress} active={i} still />
        ))}
      </ThemeSection>
    );
  }

  return (
    <ThemeSection theme="dark" id="work" anchor="work" label="Selected work">
      <div ref={ref} style={{ height: `${100 + K * 140}svh` }} className="relative">
        <div className="scene-pin bg-night">
          {CARDS.map((c, i) => (
            <Slide key={c.href} c={c} i={i} p={progress} active={active} still={false} />
          ))}

          <div className="pointer-events-none absolute inset-x-0 top-[9svh] z-20 text-center">
            <p className="landing-label text-cream/70">Selected work</p>
            <p className="mt-1 font-serif text-[clamp(16px,1.6vw,22px)] text-cream/90">
              A few things I&rsquo;ve led, shipped, and still think about.
            </p>
          </div>

          <nav aria-label="Projects" className="absolute left-6 top-[30svh] z-20 hidden md:block md:left-10">
            <ul className="space-y-3">
              {CARDS.map((c, i) => (
                <li key={c.href}>
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    className={`landing-label flex items-center gap-3 text-left transition-colors duration-200 ${
                      i === active ? "text-cream" : "text-cream/45 [@media(hover:hover)]:hover:text-cream/80"
                    }`}
                    aria-current={i === active ? "true" : undefined}
                  >
                    <span className="relative h-5 w-[3px]">
                      {i === active && (
                        <motion.span
                          layoutId="work-indicator"
                          transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
                          className="absolute inset-0 rounded-full bg-vermilion"
                        />
                      )}
                    </span>
                    <span className="text-cream/50">{String(i + 1).padStart(2, "0")}</span>
                    {c.short}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </ThemeSection>
  );
}
