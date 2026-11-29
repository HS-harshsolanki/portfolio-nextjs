"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValue, type MotionValue } from "framer-motion";
import s from "./chapternew.module.css";
import c from "./chrome.module.css";
import { Sheet } from "./ChromeParts";
import { OVERVIEW, SECTIONS, SITE_URL, type SectionDef } from "./data";
import { scrollToElement, useReducedMotionSafe, wipeState } from "./motion";

/** Fixed chrome height: 64px nav + 36px crumb. */
const BARS = 100; // site nav 64 + crumb 36

export interface PrevLink {
  title: string;
  href: string;
}

/** Active section id, from the one SECTIONS array. rootMargin matches the spec. */
export function useActiveSection(): string {
  const [active, setActive] = useState(OVERVIEW.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          // Past the last numbered section (next-case strip, contact, footer) no label is active.
          const nextTop = document.getElementById("next")?.getBoundingClientRect().top ?? Infinity;
          const pastEnd = nextTop < window.innerHeight * 0.6;
          setActive(pastEnd || e.target.id === "next" || e.target.id === "contact" ? "" : e.target.id);
        }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    [OVERVIEW.id, ...SECTIONS.map((x) => x.id), "next", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    // The next-case strip sits near the page bottom and may never cross the observer band,
    // so clear the label once its top is in the upper 60% of the viewport.
    const next = document.getElementById("next");
    const onScroll = () => {
      if (next && next.getBoundingClientRect().top < window.innerHeight * 0.6) setActive("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return active;
}

/**
 * Nav ink: a 0/1 MotionValue, written only when it flips, from testing y=32 against
 * [data-ink="dark"] bands. Also flags the rail (ref) when the viewport centre is over a dark band.
 * Pass `ink` to <LandingNav ink={ink}/>.
 */
export function useInk(railRef: React.RefObject<HTMLElement>): MotionValue<number> {
  const ink = useMotionValue(0);
  useEffect(() => {
    let raf = 0;
    let last = 0;
    let lastRail = false;
    const over = (y: number) =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-ink="dark"]')).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom > y;
      });
    const update = () => {
      const v = over(BARS + 1) ? 1 : 0;
      if (v !== last) {
        last = v;
        ink.set(v);
        document.querySelector("[data-crumb]")?.toggleAttribute("data-dark", v === 1);
      }
      const rd = over(window.innerHeight / 2);
      if (rd !== lastRail) {
        lastRail = rd;
        railRef.current?.toggleAttribute("data-dark", rd);
      }
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [ink, railRef]);
  useEffect(() => {
    const el = document.documentElement;
    const prev = el.style.scrollPaddingTop;
    el.style.scrollPaddingTop = `${BARS}px`;
    return () => {
      el.style.scrollPaddingTop = prev;
    };
  }, []);
  return ink;
}

function Wipe() {
  const reduced = useReducedMotionSafe();
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (reduced || wipeState.played) return;
    setShow(true);
    const t = setTimeout(() => {
      wipeState.played = true;
      setShow(false);
    }, 1100);
    return () => clearTimeout(t);
  }, [reduced]);
  if (!show) return null;
  return (
    <div className={s.wipe} aria-hidden="true">
      <span className={s.wipeMark}>Harsh Solanki</span>
    </div>
  );
}

function Progress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return <div ref={bar} className={s.progress} aria-hidden="true" />;
}

/** Focus a section heading after jumping to it. Headings carry tabindex=-1 (see SectionShell). */
export function jumpTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  scrollToElement(el);
  const h = el.querySelector<HTMLElement>("h1, h2");
  window.setTimeout(() => h?.focus({ preventScroll: true }), 650);
  // Demos get a short outline pulse on arrival (CSS removes it under reduced motion). Whole sections do not.
  if (!el.matches("section, header")) {
    window.setTimeout(() => el.setAttribute("data-pulse", "true"), 450);
    window.setTimeout(() => el.removeAttribute("data-pulse"), 1150);
  }
}

export default function Chrome({ prev, railRef, active }: { prev: PrevLink | null; railRef: React.RefObject<HTMLElement>; active: string }) {
  void prev;
  const cur: SectionDef | null = SECTIONS.find((x) => x.id === active) ?? null;
  const go = useCallback((id: string) => {
    jumpTo(id);
    history.replaceState(null, "", `#${id}`);
  }, []);
  const onRail = useCallback(
    (e: React.MouseEvent, id: string) => {
      e.preventDefault();
      go(id);
    },
    [go]
  );
  return (
    <>
      <a href="#overview-h" className={c.skip} onClick={(e) => { e.preventDefault(); jumpTo("overview"); }}>
        Skip to case study
      </a>
      <Wipe />
      <Progress />
      <div className={s.crumb} data-crumb>
        <div className={c.crumbIn}>
          <Link href="/#work" className={s.crumbBack}>
            <span aria-hidden="true">←</span> Back to work
          </Link>
          <span className={c.crumbMid} aria-hidden="true">
            Case study · Personal product · ChapterNew
            {cur && " · "}
            {cur && (
              <span key={cur.id} className={c.fade}>
                {cur.num} {cur.label}
              </span>
            )}
          </span>
          <span className={c.crumbR}>
            <a href={SITE_URL} className={c.crumbBtn} target="_blank" rel="noopener noreferrer" aria-label="Visit chapternew.com, opens the live site in a new tab">
              Visit chapternew.com <span aria-hidden="true">↗</span>
            </a>
          </span>
        </div>
      </div>
      <nav ref={railRef} className={c.rail} aria-label="Case study sections">
        <ol>
          {[OVERVIEW, ...SECTIONS].map((x) => (
            <li key={x.id}>
              <a href={`#${x.id}`} onClick={(e) => onRail(e, x.id)} aria-current={active === x.id ? "true" : undefined}>
                <i aria-hidden="true" />
                <span>
                  {x.num ? `${x.num} ` : ""}
                  {x.label}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <Sheet cur={cur} onGo={go} />
    </>
  );
}
