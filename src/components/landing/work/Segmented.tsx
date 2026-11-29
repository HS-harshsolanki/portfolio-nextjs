"use client";

import { useRef, type KeyboardEvent } from "react";
import { motion } from "framer-motion";

// The pill-shaped stage control from "How I lead", as a reusable tablist: night thumb on a cream track,
// shared-layout spring, arrow keys, roving tabindex. Below md the active button paints its own thumb.
export default function Segmented({
  items,
  short,
  value,
  onChange,
  layoutId,
  label,
  panelId,
  idPrefix,
}: {
  items: readonly string[];
  short?: readonly string[];
  value: number;
  onChange: (i: number) => void;
  layoutId: string;
  label: string;
  panelId: string;
  idPrefix: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const last = items.length - 1;
    let n = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = value >= last ? 0 : value + 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = value <= 0 ? last : value - 1;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = last;
    if (n < 0) return;
    e.preventDefault();
    onChange(n);
    refs.current[n]?.focus();
  };
  return (
    <div role="tablist" aria-label={label} onKeyDown={onKey} className="relative grid grid-cols-3 gap-0.5 rounded-[20px] border-2 border-night bg-cream p-1 lg:flex lg:gap-0 lg:rounded-full">
      {items.map((name, i) => (
        <button
          key={name}
          ref={(el) => {
            refs.current[i] = el;
          }}
          id={`${idPrefix}-${i}`}
          role="tab"
          type="button"
          aria-selected={i === value}
          aria-controls={panelId}
          tabIndex={i === value ? 0 : -1}
          onClick={() => onChange(i)}
          className={`landing-label relative z-10 flex min-h-[44px] min-w-0 flex-1 lg:flex-auto items-center justify-center rounded-full px-2 py-2 text-center text-[11px] leading-tight tracking-[0.08em] transition-colors duration-200 active:scale-[0.96] lg:whitespace-nowrap lg:tracking-[0.1em] ${
            i === value ? "bg-night text-cream lg:bg-transparent" : "text-night/55 [@media(hover:hover)]:hover:text-night"
          }`}
        >
          {i === value && (
            <motion.span layoutId={layoutId} transition={{ type: "spring", duration: 0.4, bounce: 0.2 }} className="absolute inset-0 -z-10 hidden rounded-full bg-night lg:block" />
          )}
          {short ? (
            <>
              <span className="lg:hidden">{short[i]}</span>
              <span className="hidden lg:inline">{name}</span>
            </>
          ) : (
            name
          )}
        </button>
      ))}
    </div>
  );
}
