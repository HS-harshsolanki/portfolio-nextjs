"use client";

import { useLayoutEffect, useRef } from "react";
import LandingNav from "@/components/landing/LandingNav";
import Closing from "@/components/landing/Closing";
import s from "./of.module.css";
import Chrome, { useActiveSection, useInk, type PrevLink } from "./Chrome";
import Hero from "./Hero";
import NextCase from "./NextCase";
import { LightboxProvider } from "./Lightbox";
import { useReducedMotionSafe } from "./motion";
import Context from "./sections/Context";
import Scale from "./sections/Scale";
import Dashboard from "./sections/Dashboard";
import Transactions from "./sections/Transactions";
import Filters from "./sections/Filters";
import Cards from "./sections/Cards";
import Gaps from "./sections/Gaps";
import DeepDives from "./sections/DeepDives";
import Edges from "./sections/Edges";
import ClosingQuote from "./ClosingQuote";

export default function OneFleetPage({ prev, next }: { prev: PrevLink | null; next: { title: string; href: string } }) {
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
          <Scale />
          <Dashboard />
          <Transactions />
          <Filters />
          <Cards />
          <Gaps />
          <DeepDives />
          <Edges />
          <NextCase next={next} prev={prev} />
          <ClosingQuote />
        </main>
        <Closing />
      </LightboxProvider>
    </div>
  );
}
