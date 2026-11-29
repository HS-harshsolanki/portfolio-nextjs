"use client";

import { useLayoutEffect, useRef } from "react";
import LandingNav from "@/components/landing/LandingNav";
import Closing from "@/components/landing/Closing";
import s from "./fm.module.css";
import Chrome, { useActiveSection, useInk, type PrevLink } from "./Chrome";
import Hero from "./Hero";
import NextCase from "./NextCase";
import { LightboxProvider } from "./Lightbox";
import { useReducedMotionSafe } from "./motion";
import Context from "./sections/Context";
import Research from "./sections/Research";
import Competitors from "./sections/Competitors";
import Interviews from "./sections/Interviews";
import Users from "./sections/Users";
import Service from "./sections/Service";
import Define from "./sections/Define";
import Design from "./sections/Design";
import Validation from "./sections/Validation";
import Reflection from "./sections/Reflection";

export default function FleetPage({ prev, next }: { prev: PrevLink | null; next: { title: string; href: string } }) {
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
          <Research />
          <Competitors />
          <Interviews />
          <Users />
          <Service />
          <Define />
          <Design />
          <Validation />
          <Reflection />
          <NextCase next={next} prev={prev} />
        </main>
        <Closing />
      </LightboxProvider>
    </div>
  );
}
