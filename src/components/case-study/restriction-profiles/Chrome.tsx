"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValue, type MotionValue } from "framer-motion";
import s from "./rp.module.css";
import { SECTIONS, type SectionDef } from "./data";
import { scrollToElement, useReducedMotionSafe, wipeState } from "./motion";

/** Fixed chrome height: 64px site nav plus the 36px crumb. */
const BARS = 100;

export interface PrevLink {
  title: string;
  href: string;
}

/** Active section id, from the one SECTIONS array. rootMargin matches the spec. */
export function useActiveSection(): string {
  const [active, setActive] = useState(SECTIONS[0].id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTIONS.forEach((x) => {
      const el = document.getElementById(x.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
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
}

export default function Chrome({ prev, railRef, active }: { prev: PrevLink | null; railRef: React.RefObject<HTMLElement>; active: string }) {
  const cur: SectionDef = SECTIONS.find((x) => x.id === active) ?? SECTIONS[0];
  const onRail = useCallback((e: React.MouseEvent, id: string) => {
    e.preventDefault();
    jumpTo(id);
    history.replaceState(null, "", `#${id}`);
  }, []);
  return (
    <>
      <Wipe />
      <Progress />
      <div className={s.crumb} data-crumb>
        <div className={s.crumbIn}>
          <Link href="/#work" className={s.crumbBack}>
            <span aria-hidden="true">←</span> Back to work
          </Link>
          <span className={s.crumbMid} aria-hidden="true">
            Case study · bp · Restriction profiles
            {cur.num !== "00" && " · "}
            {cur.num !== "00" && (
              <span key={cur.id} className={s.swap}>
                {cur.num} {cur.label}
              </span>
            )}
          </span>
          {prev ? (
            <Link href={prev.href} className={s.crumbPrev} aria-label={`Previous case study: ${prev.title}`} title={prev.title}>
              Previous case study
            </Link>
          ) : (
            <span />
          )}
        </div>
      </div>
      <nav ref={railRef} className={s.rail} aria-label="Case study sections">
        <ol>
          {SECTIONS.map((x) => (
            <li key={x.id}>
              <a href={`#${x.id}`} onClick={(e) => onRail(e, x.id)} aria-current={active === x.id ? "true" : undefined}>
                <i aria-hidden="true" />
                <span>
                  {x.num !== "00" ? `${x.num} ` : ""}
                  {x.label}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
