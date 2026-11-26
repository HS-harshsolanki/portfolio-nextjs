"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import Thread from "./Thread";
import { Cta, StationCard, TagChip } from "./Cards";
import { COPY, LAST_STATION, STATIONS, TAGS } from "./routeData";

// Mobile / reduced-motion route: the line runs straight down the page, Thread rides the
// left rail beside whichever station is mid-screen (sticky), side-stops are tap chips.
// With reduced motion nothing scrubs: the full line is inked and Thread is parked at the fork.
export default function RouteVertical({ still }: { still: boolean }) {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.55", "end 0.55"] });
  const fixed = useMotionValue(1);
  const fill = useTransform(still ? fixed : scrollYProgress, [0, 1], [0, 1]);
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(1);
  const lookW = useMotionValue(0.4);
  const reveal = still ? undefined : { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "0px 0px -12% 0px" } };

  return (
    <div className="mx-auto w-full max-w-[760px] px-6 pb-24 pt-24 md:px-10 md:pt-32">
      <motion.header variants={fadeUp} {...reveal}>
        <p className="landing-label text-night/55">{COPY.eyebrow}</p>
        <h2 className="mt-3 text-[clamp(38px,9vw,64px)] leading-[1.02] tracking-[-0.03em]">{COPY.headline}</h2>
        <p className="mt-2 font-serif text-[clamp(17px,2.4vw,22px)] italic text-night/55">{COPY.aside}</p>
        <p className="landing-label mt-6 text-night/45">{COPY.meta}</p>
        <p className="mt-2 max-w-[34ch] font-serif text-[17px] italic leading-snug text-night/75">{COPY.thread}</p>
      </motion.header>

      <ol ref={listRef} className="relative mt-12">
        {/* the line: faint full route, inked as you scroll */}
        <span aria-hidden="true" className="absolute bottom-0 left-[35px] top-2 w-[2px] rounded-full bg-night/20" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: fill }}
          className="absolute bottom-0 left-[34px] top-2 w-[4px] origin-top rounded-full bg-night"
        />
        {!still && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[72px]">
            <div className="sticky top-[44svh] flex justify-center">
              <div className="-translate-y-[60%]">
                <Thread className="block h-auto w-[60px] overflow-visible" look={{ x: lookX, y: lookY, w: lookW }} />
              </div>
            </div>
          </div>
        )}

        {STATIONS.map((s, i) => {
          const tags = TAGS.filter((t) => t.station === i);
          const fork = i === LAST_STATION;
          return (
            <motion.li key={s.id} variants={fadeUp} {...reveal} className="relative grid grid-cols-[72px_1fr] pb-10 last:pb-0">
              <span aria-hidden="true" className="relative">
                <span
                  className={`absolute left-[35px] top-5 block h-[20px] w-[20px] -translate-x-1/2 rounded-full border-[3.5px] border-night ${
                    fork ? "bg-vermilion" : "bg-cream"
                  }`}
                />
              </span>
              <div>
                <StationCard s={s} index={i} className="max-w-[420px]" />
                {tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {tags.map((t, k) => (
                      <TagChip key={t.id} t={t} seed={41 + i * 5 + k} inline />
                    ))}
                  </div>
                )}
                {fork && (
                  <>
                    <div className="mt-8">
                      <Cta />
                    </div>
                    {still && (
                      <div className="mt-8 flex">
                        <Thread className="block h-auto w-[132px] overflow-visible" />
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
