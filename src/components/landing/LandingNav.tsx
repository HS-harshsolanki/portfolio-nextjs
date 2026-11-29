"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, animate, motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { useReducedMotion } from "@/components/landing/useReducedMotionSafe";
import { DUR, EASE, scrollToElement, scrollToY } from "@/lib/motion";
import { backdropInk } from "./ScrollBackdrop";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "How I lead", href: "#lead" },
  { label: "What I do", href: "#do" },
  { label: "About me", href: "/about" },
  { label: "Contact", href: "#contact" },
];

const MotionLink = motion.create(Link);

const EASE_OUT = EASE.out;

// Fixed bar + full-screen menu. The menu opens as a circle growing from the
// button (origin-aware), closes faster than it opens, and traps focus.
export default function LandingNav({ ink }: { ink?: MotionValue<number> | null } = {}) {
  // On inner pages the bar paints its own backdrop that follows the page theme
  // (cream, or ink while the page is dark), so content never prints through it.
  const pathname = usePathname();
  const isHome = pathname === "/";
  const reduce = useReducedMotion();
  const zero = useMotionValue(0);
  // Home: follow the page backdrop. Inner pages: follow the page's own value, eased
  // over a short tween so the cream/ink swap is a quick fade, not a hard snap.
  const source = ink ?? (isHome ? backdropInk : zero);
  const eased = useMotionValue(source.get());
  useEffect(() => {
    if (isHome) return;
    eased.set(source.get());
    let controls: ReturnType<typeof animate> | null = null;
    const off = source.on("change", (v) => {
      controls?.stop();
      controls = reduce ? null : animate(eased, v, { duration: 0.28, ease: EASE.out });
      if (reduce) eased.set(v);
    });
    return () => {
      off();
      controls?.stop();
    };
  }, [isHome, source, eased, reduce]);
  const barInk = isHome ? source : eased;
  const barBg = useTransform(barInk, [0, 1], ["rgb(247,247,239)", "rgb(37,34,34)"]);
  const barFg = useTransform(barInk, [0, 1], ["#252222", "#F7F7EF"]);
  const [open, setOpen] = useState(false);
  const [panelAnimating, setPanelAnimating] = useState(false);

  const onHashClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (href === "#top") {
      scrollToY(0);
      history.replaceState(null, "", window.location.pathname);
      return;
    }
    const el = document.getElementById(href.slice(1));
    if (!el) return;
    scrollToElement(el);
    history.replaceState(null, "", href);
  }, []);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    btnRef.current?.focus();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(
      () => panelRef.current?.querySelector<HTMLElement>("a,button")?.focus(),
      60
    );
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !panelRef.current) return;
      const f = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])")
      );
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        style={{ backgroundColor: barBg, color: barFg }}
      >
        <div
          className={`flex items-center justify-between h-16 ${isHome ? "px-6 md:px-10" : ""}`}
          style={isHome ? undefined : { paddingInline: "var(--m, 40px)" }}
        >
          {isHome ? (
            <a
              href="#top"
              onClick={onHashClick}
              className="pointer-events-auto font-serif text-lg font-medium tracking-[-0.01em]"
              aria-label="Harsh Solanki, back to top"
            >
              Harsh Solanki
            </a>
          ) : (
            <Link
              href="/"
              className="pointer-events-auto font-serif text-lg font-medium tracking-[-0.01em]"
              aria-label="Harsh Solanki, back to home"
            >
              Harsh Solanki
            </Link>
          )}

          <div className="pointer-events-auto flex items-center gap-5 md:gap-8">
          <a
            href="/HarshSolanki_Resume.pdf"
            download
            className="landing-label group inline-flex min-h-11 items-center gap-1.5 transition-opacity duration-150 [@media(hover:hover)]:hover:opacity-70"
          >
            <span className="inline-flex items-center gap-1.5 border-b border-current pb-0.5">
            Résumé
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-y-[2px]"
            >
              ↓
            </span>
            </span>
          </a>
          <button
            ref={btnRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="pointer-events-auto landing-label group relative inline-flex h-11 min-w-11 items-center justify-center"
          >
            {/* text-roll on hover (gated to real hover devices in CSS below) */}
            <span className="relative block h-6 overflow-hidden">
            <span className="block transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:-translate-y-full">
              Menu
            </span>
            <span
              aria-hidden="true"
              className="absolute left-0 top-full block transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:-translate-y-full"
            >
              Menu
            </span>
            </span>
          </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className={`fixed inset-0 z-[60] bg-night text-cream flex flex-col overscroll-contain ${
              panelAnimating ? "will-change-[clip-path]" : ""
            }`}
            onAnimationStart={() => setPanelAnimating(true)}
            onAnimationComplete={() => setPanelAnimating(false)}
            initial={
              reduce
                ? { opacity: 0 }
                : { clipPath: "circle(0px at calc(100% - 56px) 32px)" }
            }
            animate={
              reduce
                ? { opacity: 1 }
                : { clipPath: "circle(150% at calc(100% - 56px) 32px)" }
            }
            exit={
              reduce
                ? { opacity: 0 }
                : { clipPath: "circle(0px at calc(100% - 56px) 32px)" }
            }
            transition={{ duration: reduce ? 0.15 : DUR.scene * 0.6, ease: EASE_OUT }}
          >
            <div className="flex items-center justify-between px-6 md:px-10 h-16">
              <span className="font-serif text-lg font-medium">Harsh Solanki</span>
              <button
                type="button"
                onClick={close}
                className="landing-label inline-flex min-h-11 min-w-11 items-center justify-end"
                aria-label="Close menu"
              >
                Close ✕
              </button>
            </div>

            <nav
              aria-label="Site sections"
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain flex flex-col justify-center px-6 md:px-10 gap-2 md:gap-4 py-4"
            >
              {LINKS.map((l, i) => {
                const isPage = l.href.startsWith("/");
                const href = isPage || isHome ? l.href : `/${l.href}`;
                const Item = isHome && !isPage ? motion.a : MotionLink;
                return (
                <Item
                  key={l.href}
                  href={href}
                  aria-current={isPage && pathname === l.href ? "page" : undefined}
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                    setOpen(false);
                    if (isHome && !isPage) onHashClick(e);
                  }}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: DUR.reveal,
                    ease: EASE_OUT,
                    delay: reduce ? 0 : 0.18 + i * 0.06,
                  }}
                  className="group inline-flex items-baseline gap-4 font-serif text-5xl md:text-7xl font-medium tracking-[-0.02em] leading-tight"
                >
                  <span className="[@media(hover:hover)]:group-hover:text-vermilion transition-colors duration-200">
                    {l.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-3xl md:text-5xl text-vermilion transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:translate-x-3"
                  >
                    →
                  </span>
                </Item>
                );
              })}
            </nav>

            <div className="px-6 md:px-10 pb-8 flex flex-wrap gap-x-8 gap-y-1 landing-label text-mist">
              <a href="/HarshSolanki_Resume.pdf" download className="inline-flex min-h-11 items-center hover:text-cream transition-colors duration-200">
                Résumé ↓
              </a>
              <a href="mailto:harsh.solanki17@gmail.com" className="inline-flex min-h-11 items-center hover:text-cream transition-colors duration-200">
                harsh.solanki17@gmail.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
