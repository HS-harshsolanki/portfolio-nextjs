"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { roughRect } from "../art/rough";
import { COPY, STATIONS, type Station, type Tag } from "./routeData";

const EASE = [0.23, 1, 0.32, 1] as const;
const INK = "#252222";

// An offset-shadow ink card for one station: caps label, Lora name, role, one dry line.
export function StationCard({ s, index, accent = false, className = "" }: { s: Station; index: number; accent?: boolean; className?: string }) {
  const last = index === STATIONS.length - 1;
  return (
    <div
      className={`relative rounded-[14px] border-2 border-night bg-cream p-5 ${
        accent || last ? "shadow-[6px_6px_0_#E4572E]" : "shadow-[6px_6px_0_#252222]"
      } ${className}`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="landing-label text-vermilion">{s.years}</p>
        <p className="landing-label text-night/40">{last ? "↗" : `0${index}`}</p>
      </div>
      <h3 className="mt-2 font-serif text-[clamp(26px,2.1vw,32px)] leading-[1.05] tracking-[-0.01em]">{s.name}</h3>
      <p className="mt-1.5 font-sans text-[12.5px] leading-snug text-night/60">{s.role}</p>
      <p className="mt-4 border-l-2 border-vermilion pl-3 font-serif text-[16px] italic leading-snug text-night/85 [text-wrap:pretty]">{s.line}</p>
    </div>
  );
}

// Small own-artwork glyphs, drawn from simple strokes (32 x 32).
const GLYPHS: Record<Exclude<Tag["glyph"], "lang">, string[]> = {
  music: ["M12.5 24.5a3.6 3 0 10-7.2 0 3.6 3 0 007.2 0z", "M12.5 24.5V7l14-3v17.2", "M26.5 21.2a3.6 3 0 10-7.2 0 3.6 3 0 007.2 0z"],
  badminton: ["M11 27a5 3.2 0 0010 0", "M11 27L7 8", "M21 27l4-19", "M16 27V8", "M6.5 8Q16 3.5 25.5 8"],
  cricket: ["M8 27L19 12l4 3L12 29z", "M19 12l2.4-3.4", "M24 25a3 3 0 106 0 3 3 0 00-6 0z"],
  travel: ["M3.5 18L28.5 5.5 22.5 27l-6-7.5z", "M16.5 19.5L28.5 5.5"],
};

function Glyph({ g }: { g: Tag["glyph"] }) {
  if (g === "lang") {
    return (
      <span className="flex h-[32px] items-center gap-[2px] font-serif text-[20px] leading-none" aria-hidden="true">
        A<span className="text-vermilion">अ</span>
      </span>
    );
  }
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke={INK} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GLYPHS[g].map((d, i) => (
        <path key={i} d={d} />
      ))}
      <circle cx={28} cy={4} r={1.6} fill="#E4572E" stroke="none" />
    </svg>
  );
}

// A side-stop hanging off the route: a hand-inked chip. Hover, focus or tap shows a dry note.
export function TagChip({ t, seed, inline = false }: { t: Tag; seed: number; inline?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${t.name}. ${t.note}`}
        onClick={() => setOpen((o) => !o)}
        onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className={`group relative flex flex-col items-center justify-center gap-1 text-night transition-[transform] duration-200 ease-out active:scale-[0.97] ${
          inline ? "h-[64px] min-w-[84px] px-3" : "h-[68px] w-[68px]"
        } [@media(hover:hover)]:hover:-translate-y-[2px]`}
      >
        <svg viewBox="0 0 68 68" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <path d={roughRect(68, 68, seed, 1.5, 9)} transform="translate(3.5 3.5)" fill={INK} />
          <path d={roughRect(68, 68, seed, 1.5, 9)} fill="#F7F7EF" stroke={INK} strokeWidth={2.2} />
        </svg>
        <span className="relative">
          <Glyph g={t.glyph} />
        </span>
        <span className="landing-label relative text-[9px] tracking-[0.12em] text-night/70">{inline ? t.name : t.short}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: 0.2, ease: EASE }}
            className={`pointer-events-none z-40 rounded-[10px] border-2 border-night bg-cream px-3 py-2 font-serif text-[14px] italic leading-snug shadow-[4px_4px_0_#E4572E] ${
              inline ? "mt-3 w-full max-w-[300px]" : "absolute left-[calc(100%+12px)] top-1/2 w-[210px] -translate-y-1/2"
            }`}
          >
            {t.note}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const linkCls =
  "relative inline-block font-serif text-[18px] after:absolute after:inset-x-0 after:-bottom-1 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-night after:transition-transform after:duration-200 after:ease-out [@media(hover:hover)]:hover:after:scale-x-100";

export function Cta({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-7 gap-y-4 ${className}`}>
      <a
        href={COPY.resumeHref}
        download
        className="inline-block rounded-[10px] border-2 border-night bg-cream px-6 py-3 font-serif text-[clamp(18px,1.6vw,22px)] shadow-[6px_6px_0_#252222] transition-[transform,box-shadow] duration-150 ease-out active:translate-x-[3px] active:translate-y-[3px] active:shadow-[3px_3px_0_#252222] [@media(hover:hover)]:hover:-translate-x-[2px] [@media(hover:hover)]:hover:-translate-y-[2px] [@media(hover:hover)]:hover:shadow-[8px_8px_0_#252222]"
      >
        {COPY.resume} <span aria-hidden="true">↓</span>
      </a>
      <a href={COPY.linkedin} target="_blank" rel="noopener noreferrer" className={linkCls}>
        LinkedIn
      </a>
      <a href={COPY.email} className={linkCls}>
        Email
      </a>
    </div>
  );
}
