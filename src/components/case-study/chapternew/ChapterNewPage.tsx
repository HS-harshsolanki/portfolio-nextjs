"use client";

import { useLayoutEffect, useRef } from "react";
import LandingNav from "@/components/landing/LandingNav";
import Closing from "@/components/landing/Closing";
import s from "./chapternew.module.css";
import Chrome, { useActiveSection, useInk, type PrevLink } from "./Chrome";
import Hero from "./Hero";
import NextCase from "./NextCase";
import { LightboxProvider } from "./Lightbox";
import { useReducedMotionSafe } from "./motion";
import S01Problem from "./sections/S01Problem";
import S02LiveProduct from "./sections/S02LiveProduct";
import S03Browse from "./sections/S03Browse";
import S04Sell from "./sections/S04Sell";
import S06Consent from "./sections/S06Consent";
import S09AiBuild from "./sections/S09AiBuild";
import S11System from "./sections/S11System";

export default function ChapterNewPage({ prev, next }: { prev: PrevLink | null; next: { title: string; href: string } }) {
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
    <div ref={root} className={`landing relative ${s.cn}`} style={{ "--m": "40px" } as React.CSSProperties}>
      <LightboxProvider>
        <LandingNav ink={ink} />
        <Chrome prev={prev} railRef={rail} active={active} />
        <main id="main-content" className="relative">
          <Hero />
          <S01Problem />
          <S02LiveProduct />
          <S03Browse />
          <S04Sell />
          <S06Consent />
          <S09AiBuild />
          <S11System />
          <NextCase next={next} prev={prev} />
        </main>
        <Closing />
      </LightboxProvider>
    </div>
  );
}
