"use client";

import { useLayoutEffect, useRef } from "react";
import LandingNav from "@/components/landing/LandingNav";
import Closing from "@/components/landing/Closing";
import s from "./rp.module.css";
import Chrome, { useActiveSection, useInk, type PrevLink } from "./Chrome";
import Hero from "./Hero";
import NextCase from "./NextCase";
import { LightboxProvider } from "./Lightbox";
import { useReducedMotionSafe } from "./motion";
import Problem from "./sections/Problem";
import Research from "./sections/Research";
import Users from "./sections/Users";
import Define from "./sections/Define";
import Decisions from "./sections/Decisions";
import Screens from "./sections/Screens";
import Assign from "./sections/Assign";
import Validation from "./sections/Validation";
import Reflection from "./sections/Reflection";

export default function RpPage({ prev, next }: { prev: PrevLink | null; next: { title: string; href: string } }) {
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
          <Problem />
          <Research />
          <Users />
          <Define />
          <Decisions />
          <Screens />
          <Assign />
          <Validation />
          <Reflection />
          <NextCase next={next} prev={prev} />
        </main>
        <Closing />
      </LightboxProvider>
    </div>
  );
}
