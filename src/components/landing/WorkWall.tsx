"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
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
const CARDS: Card[] = [others[0], ...feature, ...others.slice(1)];
const N = CARDS.length;
const K = N - 1;

function Backdrop({ c }: { c: Card }) {
  if (c.image) {
    return (
      <div className="absolute inset-0 overflow-hidden bg-night">
        <Image
          src={c.image.src}
          alt=""
          fill
          sizes="100vw"
          quality={40}
          className="scale-125 object-cover"
          style={{ filter: "blur(70px) brightness(0.55) saturate(1.5)" }}
        />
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
        backgroundImage:
          `radial-gradient(65% 65% at 76% 26%, ${TINT[c.href] ?? "#E4572E"}b0, transparent), radial-gradient(55% 60% at 16% 86%, ${TINT[c.href] ?? "#E4572E"}55, transparent)`,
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
  const clipPath = useTransform(p, [(i - 0.5) / K, (i - 0.1) / K], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);
  const hidden = !still && i !== active;
  const num = String(i + 1).padStart(2, "0");
  return (
    <motion.div
      style={still || i === 0 ? undefined : { clipPath }}
      aria-hidden={hidden || undefined}
      className={still ? "relative h-svh" : "absolute inset-0"}
    >
      <Backdrop c={c} />
      <div className="absolute inset-0">
        {/* card */}
        <Link
          href={c.href}
          tabIndex={hidden ? -1 : 0}
          aria-label={`${c.short}: view project`}
          className="group absolute left-1/2 top-[19svh] aspect-[4/3] w-[min(80vw,52svh)] -translate-x-1/2 overflow-hidden rounded-[10px] bg-cream shadow-[0_39px_70px_-30px_rgba(0,0,0,0.7)] md:left-[24%] md:top-1/2 md:w-[min(40vw,76svh)] md:-translate-x-0 md:-translate-y-1/2"
        >
          {c.image ? (
            <Image
              src={c.image.src}
              alt={c.image.alt}
              fill
              sizes="(min-width:768px) 40vw, 80vw"
              className="object-cover object-top transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center bg-[#E9E8E0] text-night">
              <span className="font-serif text-[clamp(72px,11vw,170px)] leading-none">{c.stat?.value}</span>
              <span className="landing-label mt-4 text-night/60">{c.stat?.label}</span>
            </div>
          )}
        </Link>

        {/* index + title */}
        <div className="absolute inset-x-6 bottom-[16svh] md:inset-x-auto md:bottom-auto md:left-[66%] md:right-8 md:top-1/2 md:-translate-y-[60%]">
          <p className="landing-label mb-3 text-cream/70">[{num}]</p>
          <h3 className="font-serif text-[clamp(34px,4vw,62px)] leading-[1.05] tracking-[-0.02em] text-cream">{c.short}</h3>
          <p className="mt-3 max-w-[34ch] font-sans text-[13px] leading-relaxed text-cream/60">{c.meta}</p>
        </div>

        {/* tags + link */}
        <div className="absolute inset-x-6 bottom-[6svh] flex items-end justify-between gap-6 md:left-[66%] md:right-8">
          <ul className="landing-label space-y-1 text-cream/75">
            {c.tags.slice(0, 4).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <Link
            href={c.href}
            tabIndex={hidden ? -1 : 0}
            className="landing-label shrink-0 text-cream underline-offset-4 transition-colors duration-200 [@media(hover:hover)]:hover:text-vermilion [@media(hover:hover)]:hover:underline"
          >
            View project ↗
          </Link>
        </div>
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
      <div ref={ref} style={{ height: `${100 + K * 120}svh` }} className="relative">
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
                    <span className={`h-5 w-[3px] rounded-full transition-colors duration-200 ${i === active ? "bg-vermilion" : "bg-transparent"}`} />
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
