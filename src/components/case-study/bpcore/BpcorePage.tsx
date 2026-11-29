"use client";

import { useLayoutEffect, useRef } from "react";
import LandingNav from "@/components/landing/LandingNav";
import Closing from "@/components/landing/Closing";
import s from "./bpcore.module.css";
import Chrome, { useActiveSection, useInk, type PrevLink } from "./Chrome";
import Hero from "./Hero";
import NextCase from "./NextCase";
import { LightboxProvider } from "./Lightbox";
import { useReducedMotionSafe } from "./motion";
import Context from "./sections/Context";
import Pages from "./sections/Pages";
import Route from "./sections/Route";
import Loop from "./sections/Loop";
import StageCard from "./sections/StageCard";
import Methods from "./sections/Methods";
import Learn from "./sections/Learn";
import Offer from "./sections/Offer";
import Storybook from "./sections/Storybook";
import Scale from "./sections/Scale";
import Reflection from "./sections/Reflection";

export default function BpcorePage({ prev, next }: { prev: PrevLink | null; next: { title: string; href: string } }) {
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLElement>(null);
  const reduced = useReducedMotionSafe();
  const ink = useInk(rail);
  const active = useActiveSection();

  // Hidden-until-revealed styling only applies after hydration, so SSR is never blank.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    el.classList.add(s.jsReveal);
    return () => el.classList.remove(s.jsReveal);
  }, [reduced]);

  return (
    <div ref={root} className={`landing relative ${s.root}`} style={{ "--m": "40px" } as React.CSSProperties}>
      <LightboxProvider>
        <LandingNav ink={ink} />
        <Chrome prev={prev} railRef={rail} active={active} />
        <main id="main-content" className="relative">
          <Hero />
          <Context />
          <Pages />
          <Route />
          <Loop />
          <StageCard />
          <Methods />
          <Learn />
          <Offer />
          <Storybook />
          <Scale />
          <Reflection />
          <NextCase next={next} prev={prev} />
        </main>
        <Closing />
      </LightboxProvider>
    </div>
  );
}
