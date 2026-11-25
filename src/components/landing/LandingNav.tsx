"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "How I lead", href: "#lead" },
  { label: "What I do", href: "#do" },
  { label: "About & résumé", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

// Fixed bar + full-screen menu. The menu opens as a circle growing from the
// button (origin-aware), closes faster than it opens, and traps focus.
export default function LandingNav() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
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
      <header className="fixed inset-x-0 top-0 z-50 pointer-events-none mix-blend-difference">
        <div className="flex items-center justify-between px-6 md:px-10 h-16 text-white">
          <a
            href="#top"
            className="pointer-events-auto font-serif text-lg font-medium tracking-[-0.01em]"
            aria-label="Harsh Solanki, back to top"
          >
            Harsh Solanki
          </a>

          <div className="pointer-events-auto flex items-center gap-5 md:gap-8">
          <a
            href="/HarshSolanki_Resume.pdf"
            download
            className="landing-label group inline-flex items-center gap-1.5 border-b border-current pb-0.5 transition-opacity duration-150 [@media(hover:hover)]:hover:opacity-70"
          >
            Résumé
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 ease-out [@media(hover:hover)]:group-hover:translate-y-[2px]"
            >
              ↓
            </span>
          </a>
          <button
            ref={btnRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="pointer-events-auto landing-label group relative h-6 overflow-hidden"
          >
            {/* text-roll on hover (gated to real hover devices in CSS below) */}
            <span className="block transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:-translate-y-full">
              Menu
            </span>
            <span
              aria-hidden="true"
              className="absolute left-0 top-full block transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:-translate-y-full"
            >
              Menu
            </span>
          </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] bg-night text-cream flex flex-col"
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
            transition={{ duration: reduce ? 0.15 : 0.55, ease: EASE_OUT }}
          >
            <div className="flex items-center justify-between px-6 md:px-10 h-16">
              <span className="font-serif text-lg font-medium">Harsh Solanki</span>
              <button
                type="button"
                onClick={close}
                className="landing-label"
                aria-label="Close menu"
              >
                Close ✕
              </button>
            </div>

            <nav
              aria-label="Landing sections"
              className="flex-1 flex flex-col justify-center px-6 md:px-10 gap-2 md:gap-4"
            >
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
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
                </motion.a>
              ))}
            </nav>

            <div className="px-6 md:px-10 pb-8 flex flex-wrap gap-x-8 gap-y-2 landing-label text-mist">
              <a href="/HarshSolanki_Resume.pdf" download className="hover:text-cream transition-colors duration-200">
                Résumé ↓
              </a>
              <a href="mailto:harsh.solanki17@gmail.com" className="hover:text-cream transition-colors duration-200">
                harsh.solanki17@gmail.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
