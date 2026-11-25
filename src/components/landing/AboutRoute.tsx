"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import ThemeSection from "./ThemeSection";
import { ItemArt, MobilePortrait, SceneBackdrop, ACC, GOLD, INK } from "./art/DeskArt";

// THE DESK.
// An illustrated desk with a pinboard above it. Every pinned item and desk
// object is a real button that opens a short note card. The résumé is just one
// object on the desk. Desktop: absolutely positioned scene (LAYOUT below).
// Mobile / narrow: portrait + a 2-column grid of sticker tiles.

// ---------------------------------------------------------------------------
// All visible copy lives here.
// ---------------------------------------------------------------------------
interface NoteCopy {
  id: string;
  object: string;
  label: string;
  headline: string;
  body: string;
  micro: string;
}

const COPY = {
  eyebrow: "The desk",
  headline: "What is pinned above my desk",
  intro: "Poke around. Each pin opens a short note. None of them is a CV.",
  hint1: "Pins open notes.",
  hint2: "Try the notebook first.",
  caption: "That is the whole board. The rest is a conversation.",
  portraitAlt:
    "Minimal illustration of a faceless figure seated at a desk, with a notebook, headphones and a pinboard of notes and stickers above.",
  // Chrome strings (not in the brief's copy list).
  counter: (n: number) => `${n} of 10 opened`, // DRAFT
  close: "Close note", // DRAFT
  download: "Download the résumé (PDF)",
  readStory: "Read the full story",
  linkedin: "LinkedIn",
  email: "Email",
  // Pinned-sticker texts (shown on the board itself).
  stickerTag: "Dehradun", // DRAFT
  stickerEn: "English", // DRAFT
  stickerHi: "हिन्दी", // DRAFT
  stickerPass: "Boarding pass", // DRAFT
  stickerSticky: "Hmm.", // DRAFT
  items: [
    {
      id: "dehradun",
      object: "map pin",
      label: "where I'm from",
      headline: "Dehradun, at the foot of the mountains.",
      body: "Foothills of the Himalayas, a valley called the Doon, cooler mornings, monsoons that mean it. Litchi season. A clock tower in the centre of town. Most cities lose the comparison.", // DRAFT
      micro: "Cooler mornings. Always.", // DRAFT
    },
    {
      id: "languages",
      object: "speech bubbles",
      label: "two languages",
      headline: "Two languages, one dry sense of humour.",
      body: "I work in English and think in both. Hindi is where the jokes land properly. Translation costs roughly one laugh per sentence.", // DRAFT
      micro: "Lost in translation, occasionally.", // DRAFT
    },
    {
      id: "travel",
      object: "boarding pass",
      label: "travel",
      headline: "Different cities, same human problems.",
      body: "Government projects in Singapore. A fleet platform across six EU markets. Different rules, different languages, same human frustrations. I love travel partly for that.",
      micro: "Boarding in ten minutes.", // DRAFT
    },
    {
      id: "wince",
      object: "red sticky note",
      label: "makes me wince",
      headline: "Solutions proposed before the problem.",
      body: "I wince when a meeting jumps to a layout before anyone can say what is broken. Screens are cheap. Agreement on the problem is not.", // DRAFT
      micro: 'Please define "intuitive".', // DRAFT
    },
    {
      id: "proud",
      object: "gold star",
      label: "oddly proud",
      headline: "I read the error messages.",
      body: "Oddly proud of this: I check the unglamorous states. Empty, error, loading, offline. Users often meet them before the hero screen. They deserve good copy too.", // DRAFT
      micro: "Edge cases are people.", // DRAFT
    },
    {
      id: "why-design",
      object: "notebook",
      label: "why design",
      headline: "I like fixing things that annoy people.",
      body: "Design was the job where noticing a small irritation counted as work. I never stopped noticing. Now I get paid to do something about it, which beats muttering at doors.", // DRAFT
      micro: "Notices the door handle.", // DRAFT
    },
    {
      id: "music",
      object: "headphones",
      label: "music",
      headline: "Headphones on is a working method.",
      body: "Music runs under most of my work. Good for focus, bad for hearing my name. I have stopped apologising for the second part.", // DRAFT
      micro: "Do not tap shoulder.", // DRAFT
    },
    {
      id: "badminton",
      object: "racket + shuttlecock",
      label: "badminton",
      headline: "Fast rallies, no room for ego.",
      body: "Badminton rewards quick decisions and honest footwork. The shuttle does not care about seniority. Neither does the net. I find that restful.", // DRAFT
      micro: "Smash first, discuss later.", // DRAFT
    },
    {
      id: "cricket",
      object: "ball + bat",
      label: "cricket",
      headline: "Patience, practised over five days.",
      body: "Cricket taught me that a slow session can be the right one. Useful for roadmaps. Also for explaining lbw to anyone who stays still.", // DRAFT
      micro: "Howzat.", // DRAFT
    },
    {
      id: "resume",
      object: "folder",
      label: "résumé",
      headline: "The formal version, in one file.",
      body: "Everything else here is the human version. This folder holds the formal one: titles, dates, the usual. It is short. It has no hobbies section.", // DRAFT
      micro: "Fits on a desk.", // DRAFT
    },
  ] as NoteCopy[],
};

const RESUME_URL = "/HarshSolanki_Resume.pdf";
const LINKEDIN_URL = "https://www.linkedin.com/in/harshsolanki-hs/";
const EMAIL_URL = "mailto:harsh.solanki17@gmail.com";
const EASE = [0.23, 1, 0.32, 1] as const;
const AUTO_OPEN_MS = 1800;
const AUTO_OPEN_ID = "why-design";
const TOTAL = COPY.items.length;

// HAND-TUNED positions, in % of the scene box (x, y = centre; w = width).
// `kind` decides drop-in (pins) vs slide-up (desk objects). Nudge freely.
interface Slot {
  x: number;
  y: number;
  w: number;
  kind: "pin" | "desk";
  rot: number;
}
const LAYOUT: Record<string, Slot> = {
  dehradun: { x: 13, y: 30, w: 11, kind: "pin", rot: -3 },
  languages: { x: 31, y: 23, w: 17, kind: "pin", rot: 2 },
  travel: { x: 51, y: 28, w: 17, kind: "pin", rot: -2 },
  wince: { x: 69, y: 24, w: 11, kind: "pin", rot: 3 },
  proud: { x: 86, y: 31, w: 10, kind: "pin", rot: -2 },
  "why-design": { x: 11, y: 76, w: 14, kind: "desk", rot: 0 },
  music: { x: 25, y: 72, w: 13, kind: "desk", rot: 0 },
  badminton: { x: 72, y: 73, w: 13, kind: "desk", rot: 0 },
  cricket: { x: 84, y: 77, w: 11, kind: "desk", rot: 0 },
  resume: { x: 93.5, y: 77, w: 10, kind: "desk", rot: 0 },
};

// Where a note card lands in the scene (% of the scene box).
const CARD_TOP = 8;
const CARD_W = 34;
const CARD_H_EST = 44;

const pinVariants: Variants = {
  hidden: { opacity: 0, y: -18, scale: 1.1 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, delay: i * 0.09, ease: EASE },
  }),
};

const deskVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.55 + i * 0.08, ease: EASE },
  }),
};

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

// ---------------------------------------------------------------------------
// Pinned stickers (HTML so the text stays crisp and >= 12px)
// ---------------------------------------------------------------------------
function PinHead({ delay }: { delay: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-2 left-1/2 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-night bg-vermilion"
    >
      <motion.span
        className="absolute left-[2px] top-[2px] block h-1 w-1 rounded-full bg-cream"
        animate={{ opacity: [0, 0.95, 0] }}
        transition={{ duration: 2.4, delay, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
      />
    </span>
  );
}

function Sticker({ id }: { id: string }) {
  const shell = "border-2 border-night bg-cream shadow-[3px_3px_0_#252222]";
  switch (id) {
    case "dehradun":
      return (
        <span className={`flex items-center gap-1.5 rounded-md ${shell} px-2.5 py-2`}>
          <svg aria-hidden="true" viewBox="0 0 20 24" className="h-4 w-4 shrink-0">
            <path d="M10 22 Q2 13 2 8.5 A8 8 0 0 1 18 8.5 Q18 13 10 22 Z" fill={ACC} stroke={INK} strokeWidth="1.8" />
            <circle cx="10" cy="8.5" r="2.6" fill="#F7F7EF" stroke={INK} strokeWidth="1.5" />
          </svg>
          <span className="font-serif text-[14px] font-semibold leading-none">{COPY.stickerTag}</span>
        </span>
      );
    case "languages":
      return (
        <span className="relative block h-[3.4rem] w-full">
          <span className={`absolute left-0 top-0 rounded-[14px_14px_14px_3px] ${shell} px-3 py-1.5 font-serif text-[14px] font-semibold leading-none`}>
            {COPY.stickerEn}
          </span>
          <span className="absolute bottom-0 right-0 rotate-2 rounded-[14px_14px_3px_14px] border-2 border-night bg-vermilion px-3 py-1.5 font-serif text-[15px] font-semibold leading-none text-cream shadow-[3px_3px_0_#252222]">
            {COPY.stickerHi}
          </span>
        </span>
      );
    case "travel":
      return (
        <span className={`flex items-stretch rounded-md ${shell}`}>
          <span className="flex flex-1 items-center gap-1.5 px-2.5 py-2">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
              <path d="M2 14 L21 6 Q23 5.5 22.5 7.5 L14 19 L12 14 Z M12 14 L8 20" fill={ACC} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            <span className="landing-label text-[12px] font-bold uppercase leading-tight tracking-wide">{COPY.stickerPass}</span>
          </span>
          <span aria-hidden="true" className="flex w-7 items-center justify-center gap-[2px] border-l-2 border-dashed border-night px-1">
            {[8, 12, 8, 14, 10].map((h, i) => (
              <span key={i} className="block w-[2px] bg-night" style={{ height: h + 6 }} />
            ))}
          </span>
        </span>
      );
    case "wince":
      return (
        <span
          className="relative block aspect-square bg-vermilion p-2 shadow-[3px_3px_0_#252222]"
          style={{ border: `2px solid ${INK}`, clipPath: "polygon(0 0,100% 0,100% 74%,74% 100%,0 100%)" }}
        >
          <span className="block font-serif text-[15px] font-semibold italic leading-tight text-cream">{COPY.stickerSticky}</span>
          <svg aria-hidden="true" viewBox="0 0 60 12" className="mt-1 block w-3/4">
            <path d="M2 6 Q8 0 14 6 T26 6 T38 6 T50 6" fill="none" stroke="#F7F7EF" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </span>
      );
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 100 100" className="block h-auto w-full overflow-visible drop-shadow-[3px_3px_0_#252222]">
          <path
            d="M 50 6 L 62 36 L 94 38 L 69 58 L 78 90 L 50 72 L 22 90 L 31 58 L 6 38 L 38 36 Z"
            fill={GOLD}
            stroke={INK}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <path d="M 38 36 L 50 18" stroke="#F7F7EF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
  }
}

// ---------------------------------------------------------------------------
// Note card body (shared by desktop card and mobile inline note)
// ---------------------------------------------------------------------------
function ResumeActions() {
  const link =
    "landing-label text-[13px] underline decoration-night/40 underline-offset-4 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion [@media(hover:hover)]:hover:text-vermilion [@media(hover:hover)]:hover:decoration-vermilion";
  return (
    <div className="mt-4 flex flex-col gap-3">
      <a
        href={RESUME_URL}
        download
        className="landing-label inline-flex w-fit items-center rounded-full border-2 border-night bg-vermilion px-5 py-2.5 text-[13px] font-bold text-cream shadow-[3px_3px_0_#252222] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion [@media(hover:hover)]:hover:bg-night"
      >
        {COPY.download}
      </a>
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        <Link href="/about" className={link}>
          {COPY.readStory}
        </Link>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={link}>
          {COPY.linkedin}
        </a>
        <a href={EMAIL_URL} className={link}>
          {COPY.email}
        </a>
      </div>
    </div>
  );
}

function NoteBody({ item, onClose, tilt }: { item: NoteCopy; onClose: () => void; tilt: number }) {
  return (
    <div
      className="relative rounded-[6px] border-2 border-night bg-cream p-5 pt-6 text-night shadow-[6px_6px_0_#252222]"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <PinHead delay={0} />
      <button
        type="button"
        onClick={onClose}
        aria-label={COPY.close}
        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-night bg-cream transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion [@media(hover:hover)]:hover:bg-vermilion [@media(hover:hover)]:hover:text-cream"
      >
        <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3">
          <path d="M2 2 L10 10 M10 2 L2 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <p className="landing-label pr-9 text-[12px] font-bold uppercase tracking-[0.14em] text-vermilion">{item.label}</p>
      <h3 className="mt-2 font-serif text-[20px] font-semibold leading-snug md:text-[22px]">{item.headline}</h3>
      <p className="mt-2.5 text-[14px] leading-relaxed text-night/80">{item.body}</p>
      <p className="mt-3 -rotate-1 font-serif text-[15px] italic text-vermilion">
        <span aria-hidden="true">~ </span>
        {item.micro}
      </p>
      {item.id === "resume" && <ResumeActions />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// The section
// ---------------------------------------------------------------------------
export default function AboutRoute() {
  const reduced = !!useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sceneRef, { once: true, amount: 0.35 });

  const [openId, setOpenId] = useState<string | null>(null);
  const [opened, setOpened] = useState<string[]>([]);
  const [acted, setActed] = useState(false);
  const [pulse, setPulse] = useState(false);
  const actedRef = useRef(false);
  const pulsedRef = useRef(false);

  const items = COPY.items;
  const openItem = items.find((it) => it.id === openId) ?? null;
  const nonResumeOpened = opened.filter((id) => id !== "resume").length;
  const allNine = nonResumeOpened >= TOTAL - 1;

  const markActed = useCallback(() => {
    if (actedRef.current) return;
    actedRef.current = true;
    setActed(true);
  }, []);

  const openNote = useCallback((id: string) => {
    setOpenId(id);
    setOpened((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const focusItem = useCallback((id: string) => {
    const nodes = rootRef.current?.querySelectorAll<HTMLElement>(`[data-item="${id}"]`);
    nodes?.forEach((n) => {
      if (n.offsetParent !== null) n.focus();
    });
  }, []);

  const closeNote = useCallback(
    (refocus: boolean) => {
      if (refocus && openId) {
        const id = openId;
        requestAnimationFrame(() => focusItem(id));
      }
      setOpenId(null);
    },
    [focusItem, openId],
  );

  const toggle = (id: string) => {
    markActed();
    if (openId === id) closeNote(false);
    else openNote(id);
  };

  // Esc closes.
  useEffect(() => {
    if (!openId) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") closeNote(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, closeNote]);

  // Any user input cancels the idle auto-open.
  useEffect(() => {
    const onInput = () => markActed();
    window.addEventListener("pointerdown", onInput);
    window.addEventListener("keydown", onInput);
    return () => {
      window.removeEventListener("pointerdown", onInput);
      window.removeEventListener("keydown", onInput);
    };
  }, [markActed]);

  // After 1.8s of nothing, open the notebook once (desktop scene only: the
  // scene is display:none on mobile so it never reports in view there).
  useEffect(() => {
    if (!inView || reduced || acted) return;
    const t = window.setTimeout(() => {
      if (!actedRef.current) openNote(AUTO_OPEN_ID);
    }, AUTO_OPEN_MS);
    return () => window.clearTimeout(t);
  }, [inView, reduced, acted, openNote]);

  // Nine non-résumé notes read: pulse the folder once.
  useEffect(() => {
    if (allNine && !pulsedRef.current) {
      pulsedRef.current = true;
      setPulse(true);
    }
  }, [allNine]);

  const onArrowKeys = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
    if (!keys.includes(e.key)) return;
    const target = e.target as HTMLElement;
    if (!target.dataset.item) return;
    const all = Array.from(rootRef.current?.querySelectorAll<HTMLElement>("[data-item]") ?? []).filter(
      (n) => n.offsetParent !== null,
    );
    const idx = all.indexOf(target);
    if (idx < 0) return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    all[(idx + dir + all.length) % all.length]?.focus();
  };

  const onSceneClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!openId) return;
    if ((e.target as HTMLElement).closest("button,a,[data-note]")) return;
    closeNote(false);
  };

  const hintText = allNine
    ? COPY.caption
    : !acted && inView && opened.length === 0
      ? COPY.hint2
      : COPY.hint1;

  // ---- desktop card placement ----
  const slot = openId ? LAYOUT[openId] : null;
  const cardLeft = slot ? (slot.x < 50 ? 57 : 9) : 9;
  const originX = slot ? clamp(((slot.x - cardLeft) / CARD_W) * 100, -30, 130) : 50;
  const originY = slot ? clamp(((slot.y - CARD_TOP) / CARD_H_EST) * 100, -30, 140) : 50;

  const renderResumeRing = (id: string) =>
    id === "resume" && pulse && !reduced ? (
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-[14px] border-[3px] border-vermilion"
        initial={{ opacity: 0.9, scale: 0.96 }}
        animate={{ opacity: 0, scale: 1.2 }}
        transition={{ duration: 0.9, ease: EASE }}
      />
    ) : null;

  let pinIndex = 0;
  let deskIndex = 0;

  return (
    <ThemeSection theme="light" id="about" label="About" className="px-5 py-20 md:px-10 md:py-28">
      <div ref={rootRef} onKeyDown={onArrowKeys} className="mx-auto max-w-[1180px]">
        {/* header */}
        <header className="max-w-[720px]">
          <p className="landing-label text-[13px] font-bold uppercase tracking-[0.18em] text-vermilion">{COPY.eyebrow}</p>
          <h2 className="mt-3 font-serif text-[clamp(30px,4.6vw,56px)] font-semibold leading-[1.06] tracking-tight">
            {COPY.headline}
          </h2>
          <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-night/75 md:text-[17px]">{COPY.intro}</p>
        </header>

        {/* ===================== DESKTOP SCENE ===================== */}
        <div
          ref={sceneRef}
          onClick={onSceneClick}
          onPointerMove={markActed}
          className="relative mt-10 hidden aspect-[16/9] w-full overflow-hidden rounded-[18px] border-2 border-night bg-cream shadow-[8px_8px_0_#252222] md:block"
        >
          <SceneBackdrop blink={!reduced} />
          <span className="sr-only">{COPY.portraitAlt}</span>

          {items.map((it) => {
            const s = LAYOUT[it.id];
            const isPin = s.kind === "pin";
            const idx = isPin ? pinIndex++ : deskIndex++;
            const isOpen = openId === it.id;
            return (
              <motion.div
                key={it.id}
                className="absolute"
                style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%`, x: "-50%", y: "-50%" }}
              >
                <motion.div
                  custom={idx}
                  variants={isPin ? pinVariants : deskVariants}
                  initial={reduced ? "show" : "hidden"}
                  animate={inView || reduced ? "show" : "hidden"}
                >
                  <motion.button
                    type="button"
                    data-item={it.id}
                    aria-expanded={isOpen}
                    aria-controls="desk-note"
                    aria-label={`${it.label}, ${it.object}`}
                    onClick={() => toggle(it.id)}
                    whileHover={
                      reduced
                        ? undefined
                        : isPin
                          ? { rotate: [0, -3, 3, -1.5, 0], transition: { duration: 0.45 } }
                          : { y: -4, transition: { duration: 0.22 } }
                    }
                    className="group relative block w-full rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion"
                  >
                    {isPin && <PinHead delay={0.6 + idx * 0.7} />}
                    {isPin ? (
                      <span className="block" style={{ transform: `rotate(${s.rot}deg)` }}>
                        <Sticker id={it.id} />
                      </span>
                    ) : (
                      <ItemArt id={it.id} idle={!reduced && inView} />
                    )}
                    {renderResumeRing(it.id)}
                    <span
                      aria-hidden="true"
                      className={`landing-label pointer-events-none absolute left-1/2 top-full z-20 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded bg-night px-2 py-0.5 text-[12px] font-bold text-cream opacity-0 transition-opacity duration-150 group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100 ${isOpen ? "!opacity-0" : ""}`}
                    >
                      {it.label}
                    </span>
                  </motion.button>
                </motion.div>
              </motion.div>
            );
          })}

          {/* note card region (live) */}
          <div id="desk-note" aria-live="polite" className="pointer-events-none absolute inset-0 z-30">
            <AnimatePresence mode="wait">
              {openItem && slot && (
                <motion.div
                  key={openItem.id}
                  data-note
                  className="pointer-events-auto absolute"
                  style={{
                    left: `${cardLeft}%`,
                    top: `${CARD_TOP}%`,
                    width: `${CARD_W}%`,
                    minWidth: 260,
                    maxWidth: 400,
                    transformOrigin: `${originX}% ${originY}%`,
                  }}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
                  animate={
                    reduced
                      ? { opacity: 1, transition: { duration: 0.15 } }
                      : { opacity: 1, scale: 1, transition: { type: "spring", duration: 0.45, bounce: 0.2 } }
                  }
                  exit={{ opacity: 0, scale: reduced ? 1 : 0.96, transition: { duration: 0.15 } }}
                >
                  <NoteBody item={openItem} onClose={() => closeNote(true)} tilt={reduced ? 0 : slot.x < 50 ? 1 : -1} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ===================== MOBILE ===================== */}
        <div className="mt-8 md:hidden">
          <MobilePortrait blink={!reduced} label={COPY.portraitAlt} />
          <div aria-live="polite" className="mt-6 grid grid-cols-2 gap-3">
            {items.map((it, i) => {
              const isOpen = openId === it.id;
              const rowEnd = i % 2 === 1 || i === items.length - 1;
              const rowStart = i - (i % 2);
              const openIdx = openId ? items.findIndex((x) => x.id === openId) : -1;
              const noteInRow = openItem && openIdx >= rowStart && openIdx <= i && rowEnd;
              return (
                <div key={it.id} className="contents">
                  <button
                    type="button"
                    data-item={it.id}
                    aria-expanded={isOpen}
                    aria-controls="tile-note"
                    onClick={() => toggle(it.id)}
                    className={`relative flex min-h-[72px] items-center gap-3 rounded-[10px] border-2 border-night p-3 text-left transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion ${
                      isOpen ? "bg-vermilion/10 shadow-[3px_3px_0_#E4572E]" : "bg-cream shadow-[3px_3px_0_#252222]"
                    }`}
                  >
                    <span className="block w-12 shrink-0">
                      <ItemArt id={it.id} />
                    </span>
                    <span className="landing-label text-[13px] font-bold leading-tight">{it.label}</span>
                    {renderResumeRing(it.id)}
                  </button>
                  {noteInRow && openItem && (
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={openItem.id}
                        id="tile-note"
                        data-note
                        className="col-span-2"
                        initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } }}
                        exit={{ opacity: 0, transition: { duration: 0.15 } }}
                      >
                        <NoteBody item={openItem} onClose={() => closeNote(true)} tilt={0} />
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* counter + hint / caption */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="landing-label text-[12px] font-bold uppercase tracking-[0.14em] text-night/70">
            {COPY.counter(opened.length)}
          </p>
          <p role="status" className={`font-serif text-[15px] italic ${allNine ? "text-vermilion" : "text-night/60"}`}>
            {hintText}
          </p>
        </div>

        {/* always-visible download + links */}
        <div className="mt-8 flex flex-col gap-4 border-t-2 border-night/15 pt-6 sm:flex-row sm:items-center sm:gap-8">
          <a
            href={RESUME_URL}
            download
            className="landing-label inline-flex w-fit items-center rounded-full border-2 border-night bg-vermilion px-6 py-3 text-[14px] font-bold text-cream shadow-[4px_4px_0_#252222] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion [@media(hover:hover)]:hover:bg-night"
          >
            {COPY.download}
          </a>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              { label: COPY.readStory, href: "/about", internal: true },
              { label: COPY.linkedin, href: LINKEDIN_URL, internal: false },
              { label: COPY.email, href: EMAIL_URL, internal: false },
            ].map((l) => {
              const cls =
                "landing-label text-[14px] font-bold underline decoration-night/40 underline-offset-4 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion [@media(hover:hover)]:hover:text-vermilion [@media(hover:hover)]:hover:decoration-vermilion";
              return l.internal ? (
                <Link key={l.label} href={l.href} className={cls}>
                  {l.label}
                </Link>
              ) : (
                <a
                  key={l.label}
                  href={l.href}
                  className={cls}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {l.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </ThemeSection>
  );
}
