"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/case-studies";
import type { WorkImage } from "@/types";
import ThemeSection from "./ThemeSection";

interface Card {
  href: string;
  title: string;
  meta: string;
  blurb: string;
  tags: string[];
  image?: WorkImage;
  stat?: { value: string; label: string };
}

const feature = caseStudies.map<Card>((c) => ({
  href: `/work/${c.slug}`,
  title: c.title,
  meta: c.subtitle,
  blurb: c.summary,
  tags: c.tags,
  image: c.image,
}));
const others = projects.map<Card>((p) => ({
  href: p.pageUrl ?? `/work/${p.slug}`,
  title: p.title,
  meta: `${p.subtitle} · ${p.period}`,
  blurb: p.challenge,
  tags: p.tags,
  image: p.image,
  stat: p.primaryStat,
}));

// OneFleet first (the main body of work), then the three focused studies, then the rest.
const CARDS: Card[] = [others[0], ...feature, ...others.slice(1)];

const EASE = [0.23, 1, 0.32, 1] as const;

function WorkCard({ c, i, reduced }: { c: Card; i: number; reduced: boolean }) {
  return (
    <motion.li
      initial={reduced ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EASE, delay: (i % 2) * 0.08 }}
      className={i % 2 ? "md:mt-24" : ""}
    >
      <Link
        href={c.href}
        className="group block focus-visible:outline-offset-4"
        aria-label={`${c.title}: ${c.meta}`}
      >
        <div className="relative aspect-[612/478] overflow-hidden rounded-[10px] bg-cream shadow-[0_39px_54px_-28px_rgba(0,0,0,0.5)]">
          {c.image ? (
            <Image
              src={c.image.src}
              alt=""
              fill
              sizes="(min-width:768px) 560px, 92vw"
              className={c.image.fit === "contain" ? "object-contain p-6" : "object-cover object-top"}
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center bg-[#E9E8E0] text-night">
              <span className="font-serif text-[clamp(64px,10vw,140px)] leading-none">{c.stat?.value}</span>
              <span className="landing-label mt-4 text-night/60">{c.stat?.label}</span>
            </div>
          )}
          {/* hover overlay: same mechanic as the reference (opacity only, no motion) */}
          <div className="absolute inset-0 flex flex-col justify-end gap-4 bg-night/[0.92] p-8 text-cream opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:opacity-100">
            <ul className="flex flex-wrap gap-2">
              {c.tags.map((t) => (
                <li key={t} className="landing-label rounded-full border border-cream/30 px-3 py-1 text-cream/80">
                  {t}
                </li>
              ))}
            </ul>
            <p className="line-clamp-4 font-sans text-[15px] leading-relaxed text-cream/90">{c.blurb}</p>
            <span className="landing-label inline-flex items-center gap-2 text-vermilion">
              Learn more <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
        <div className="mt-5">
          <h3 className="text-[clamp(20px,2vw,26px)] text-cream">{c.title}</h3>
          <p className="landing-label mt-1 text-cream/55">{c.meta}</p>
        </div>
      </Link>
    </motion.li>
  );
}

export default function WorkWall() {
  const reduced = !!useReducedMotion();
  return (
    <ThemeSection theme="dark" id="work" anchor="work" label="Selected work" className="px-6 pb-[clamp(80px,12vw,200px)] pt-[clamp(100px,14vw,200px)]">
      <div className="mx-auto max-w-[1296px]">
        <p className="landing-label mb-4 text-center text-cream/60">Selected work</p>
        <h2 className="mx-auto mb-[clamp(56px,8vw,120px)] max-w-[820px] text-center text-[clamp(30px,4.6vw,64px)] [text-wrap:balance]">
          A few things I&rsquo;ve led, shipped, and still think about.
        </h2>
        <ul className="grid gap-x-[72px] gap-y-16 md:grid-cols-2 md:gap-y-12">
          {CARDS.map((c, i) => (
            <WorkCard key={c.href} c={c} i={i} reduced={reduced} />
          ))}
        </ul>
      </div>
    </ThemeSection>
  );
}
