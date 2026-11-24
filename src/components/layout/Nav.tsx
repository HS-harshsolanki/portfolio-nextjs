"use client";

import { useEffect, useState, useRef } from "react";

const NAV_LINKS = [
  { label: "Work",       href: "/#work"       },
  { label: "How I lead", href: "/#lead"       },
  { label: "About",      href: "/#about"      },
  { label: "Experience", href: "/#experience" },
  { label: "Contact",    href: "/#contact"    },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on ESC + focus trap when open
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && mobileOpen && menuRef.current) {
        const focusable = Array.from(
          menuRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [mobileOpen]);

  // Lock body scroll + move focus into menu when open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (mobileOpen && menuRef.current) {
      const first = menuRef.current.querySelector<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      first?.focus();
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const closeMenu = () => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
      <header
        className={[
          "fixed top-0 left-0 right-0 z-[50] h-[var(--nav-h)]",
          "section-px",
          "flex items-center justify-between",
          "transition-[border-color,background-color] duration-300",
          scrolled || mobileOpen
            ? "bg-surface-primary/95 backdrop-blur-xl border-b border-border-light"
            : "bg-transparent border-b border-transparent",
        ].join(" ")}
      >
        {/* Logo */}
        <a
          href="/"
          className="text-sm font-medium text-ink-primary tracking-[-0.02em] hover:text-ink-secondary transition-colors duration-200"
          aria-label="Harsh Solanki — back to homepage"
          onClick={() => mobileOpen && closeMenu()}
        >
          Harsh Solanki
        </a>

        {/* Nav links — desktop only */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-8 list-none">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-200 tracking-[-0.01em]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right side: Resume CTA + mobile toggle */}
        <div className="flex items-center gap-5">
          <a
            href="/HarshSolanki_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-200 tracking-[-0.01em]"
            aria-label="View resume (opens in new tab)"
          >
            Resume
            <span aria-hidden="true"> ↗</span>
          </a>

          {/* Mobile menu button — visible below md */}
          <button
            ref={menuButtonRef}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <span
              className={[
                "w-5 h-px bg-ink-primary transition-transform duration-200 origin-center",
                mobileOpen ? "rotate-45 translate-y-[3px]" : "",
              ].join(" ")}
              aria-hidden="true"
            />
            <span
              className={[
                "w-5 h-px bg-ink-primary transition-opacity duration-200",
                mobileOpen ? "opacity-0" : "",
              ].join(" ")}
              aria-hidden="true"
            />
            <span
              className={[
                "w-5 h-px bg-ink-primary transition-transform duration-200 origin-center",
                mobileOpen ? "-rotate-45 -translate-y-[3px]" : "",
              ].join(" ")}
              aria-hidden="true"
            />
          </button>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className={[
          "fixed inset-0 top-[52px] z-[49] bg-surface-primary/98 backdrop-blur-xl md:hidden",
          "flex flex-col section-px pt-8 pb-12",
          "transition-opacity duration-200",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
      >
        <nav aria-label="Mobile primary navigation">
          <ul className="flex flex-col list-none space-y-0">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href} className="border-b border-border-light">
                <a
                  href={href}
                  onClick={closeMenu}
                  className="block py-5 text-3xl font-extralight text-ink-primary tracking-[-0.03em] hover:text-accent transition-colors duration-200"
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile contact links */}
        <div className="mt-10 flex flex-col gap-4">
          <a
            href="mailto:harsh.solanki17@gmail.com"
            className="text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-200"
            tabIndex={mobileOpen ? 0 : -1}
          >
            harsh.solanki17@gmail.com
          </a>
          <a
            href="/HarshSolanki_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-200"
            aria-label="View resume (opens in new tab)"
            tabIndex={mobileOpen ? 0 : -1}
          >
            Resume
            <span aria-hidden="true"> ↗</span>
          </a>
        </div>
      </div>
    </>
  );
}
