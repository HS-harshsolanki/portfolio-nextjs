"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ThemeSection from "./ThemeSection";
import { Plate } from "./art/DeskArt";

// THE DESK, PLATE 01.
// A top-down flat-lay drawn as a catalogue plate: ten objects, two hands
// sketching in a notebook, numbered callouts. Desktop pairs the plate with a
// museum-label caption column and an index; mobile shows a cropped plate and a
// numbered list that expands in place. The résumé is one object of ten.

// ---------------------------------------------------------------------------
// All visible copy lives here. `// DRAFT` marks invented lines (never shown).
// ---------------------------------------------------------------------------
interface NoteCopy {
  id: string;
  numeral: string;
  label: string; // museum label (and the plate button's accessible name)
  index: string; // short name for the index list
  caption: string;
  headline: string;
  body: string;
  margin: string;
}

const COPY = {
  eyebrow: "Off the Clock",
  headline: "The desk, from above.",
  intro: "Ten things, from above. Pick a number.",
  closing: "That is the desk. The record is in the folder.",
  resumeLink: "Open the full record",
  sectionNote: "Nothing here is a credential. It is how I think when no brief is open.",
  portraitAlt:
    "Top-down illustration of a desk: a notebook with two hands sketching, and nine objects arranged around it.",
  titleBlock: "THE DESK · PLATE 01 · NOT TO SCALE",
  indexLink: "Index", // DRAFT
  linkedin: "LinkedIn",
  email: "Email",
  indexTitle: "Index", // DRAFT
  items: [
    {
      id: "why-design",
      numeral: "01",
      label: "Field Notebook",
      index: "Why I design", // DRAFT
      caption: "Pencil, not pen.",
      headline: "I like problems with consequences.",
      body: "Design is where taste meets constraint. I am drawn to work where a decision lands on real people and real money, and where being wrong is expensive enough to make you careful.",
      margin: "Start with the question.",
    },
    {
      id: "dehradun",
      numeral: "02",
      label: "Origin",
      index: "Where I am from", // DRAFT
      caption: "Dehradun, in the foothills.",
      headline: "Where I learned to be unhurried.",
      body: "I am from Dehradun. A smaller place teaches you to notice who is in the room and how they are doing. I still start there, before opening a screen or a spreadsheet.",
      margin: "Pace is a design decision.",
    },
    {
      id: "languages",
      numeral: "03",
      label: "Two Languages",
      index: "Two languages", // DRAFT
      caption: "English and Hindi.",
      headline: "Two languages, two ways to be exact.",
      body: "I work in English and think in both. Moving between them makes you hear what a sentence actually claims. It is useful training for interface copy and for stakeholder rooms.",
      margin: "Translation is editing.",
    },
    {
      id: "music",
      numeral: "04",
      label: "Listening",
      index: "Music", // DRAFT
      caption: "Headphones, on most days.",
      headline: "Music is how I find the tempo.",
      body: "I work to music, usually with a steady pulse and little vocal noise. It sets the pace of a day. Systems work and review work both go better with a rhythm underneath.",
      margin: "Quiet is also a choice.",
    },
    {
      id: "badminton",
      numeral: "05",
      label: "Badminton",
      index: "Badminton", // DRAFT
      caption: "Racquet, shuttle, quick feet.",
      headline: "Footwork decides the rally.",
      body: "I play badminton. The point is usually won before the shot, in how early you are in position. I think delivery works the same way: preparation is most of the skill.",
      margin: "Early beats fast.",
    },
    {
      id: "cricket",
      numeral: "06",
      label: "Cricket",
      index: "Cricket", // DRAFT
      caption: "A bat and a long afternoon.",
      headline: "A game that rewards patience.",
      body: "I follow and play cricket. It is a sport of long stretches and small decisions, where one over can turn a day. It has made me comfortable with slow work and with waiting for the right ball.",
      margin: "Leave the good ones alone.",
    },
    {
      id: "travel",
      numeral: "07",
      label: "Travel",
      index: "Travel", // DRAFT
      caption: "Passport, boarding pass, notes.",
      headline: "Other markets correct your assumptions.",
      body: "I have worked on Singapore Government services and across six European markets. Each time, something I took as obvious turned out to be local. I now travel to be corrected as much as to see.",
      margin: "Defaults are local.",
    },
    {
      id: "wince",
      numeral: "08",
      label: "Pet Peeve",
      index: "What makes me wince", // DRAFT
      caption: "Circled in pencil.",
      headline: "Misaligned by two pixels, defended for weeks.",
      body: "Interfaces shipped with a known flaw because nobody owned the detail. The cost is small each time and large in total. I wince at it because the fix was usually cheaper than the meeting.",
      margin: "Own the last mile.",
    },
    {
      id: "proud",
      numeral: "09",
      label: "Quiet Pride",
      index: "What I am proud of", // DRAFT
      caption: "Unglamorous, and still standing.",
      headline: "Work nobody notices because it works.",
      body: "I am proudest of the parts users never mention: a form that does not fail, a rule that is consistent, a system someone else can extend without asking me. Invisible is the goal.",
      margin: "Success is not remarked on.",
    },
    {
      id: "resume",
      numeral: "10",
      label: "The Record",
      index: "The record", // DRAFT
      caption: "Thirteen years, in order.",
      headline: "The full account, without the commentary.",
      body: "Cognizant, Infosys, FIS, NICE, bp. Thirteen years of design across payments, contact centres and enterprise systems, led at team and platform level. The folder has the dates and the detail.",
      margin: "Every claim has a source.",
    },
  ] as NoteCopy[],
};

const RESUME_URL = "/HarshSolanki_Resume.pdf";
const LINKEDIN_URL = "https://www.linkedin.com/in/harshsolanki-hs/";
const EMAIL_URL = "mailto:harsh.solanki17@gmail.com";
const EASE = [0.25, 0.1, 0.25, 1] as const;
const ITEMS = COPY.items;
const LABELS: Record<string, string> = Object.fromEntries(ITEMS.map((it) => [it.id, it.label]));

// Hand-tuned type colours (Grey1 is the secondary text colour on the plate).
const GREY1 = "text-[#6E6A66]";
const RULE = "border-[#B9B5AC]";
const RULE60 = "border-[#B9B5AC]/60";

// ---------------------------------------------------------------------------
// Links
// ---------------------------------------------------------------------------
const linkBase =
  "landing-label inline-flex w-fit items-center gap-2 border-b border-night pb-[3px] text-[11px] font-semibold tracking-[0.14em] text-night transition-colors duration-150 [@media(hover:hover)]:hover:border-vermilion [@media(hover:hover)]:hover:text-vermilion";

function RecordLink() {
  return (
    <a href={RESUME_URL} download className={linkBase}>
      {COPY.resumeLink}
      <svg aria-hidden="true" viewBox="0 0 14 10" className="h-[9px] w-[13px]" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 5h11M8.5 1.5 12 5 8.5 8.5" />
      </svg>
    </a>
  );
}

function ContactRow() {
  const cls = `landing-label text-[11px] font-medium tracking-[0.14em] ${GREY1} transition-colors duration-150 [@media(hover:hover)]:hover:text-night`;
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={cls}>
        {COPY.linkedin}
      </a>
      <a href={EMAIL_URL} className={cls}>
        {COPY.email}
      </a>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Note body (desktop caption column + mobile inline)
// ---------------------------------------------------------------------------
function NoteMargin({ text }: { text: string }) {
  return (
    <p className={`mt-5 flex items-baseline gap-3 font-serif text-[15px] italic leading-snug ${GREY1}`}>
      <span aria-hidden="true" className="relative top-[-4px] block h-px w-3 shrink-0 bg-[#B9B5AC]" />
      {text}
    </p>
  );
}

function NoteBody({ item, mobile }: { item: NoteCopy; mobile?: boolean }) {
  return (
    <div>
      {!mobile && <p className={`font-serif text-[15px] italic leading-snug ${GREY1}`}>{item.caption}</p>}
      <p className="landing-label mt-3 text-[10.5px] font-semibold tracking-[0.14em] text-vermilion">{item.label}</p>
      <h3 className="mt-2.5 font-serif text-[22px] font-normal leading-[1.25] tracking-[-0.01em] text-night md:text-[24px]">
        {item.headline}
      </h3>
      <p className={`mt-3 font-serif text-[16px] leading-[1.7] ${GREY1}`}>{item.body}</p>
      <NoteMargin text={item.margin} />
      {item.id === "resume" && (
        <div className="mt-6 flex flex-col gap-4">
          <RecordLink />
          <ContactRow />
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// The section
// ---------------------------------------------------------------------------
export default function AboutRoute() {
  const reduced = !!useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [opened, setOpened] = useState<string[]>([]);
  const [everSelected, setEverSelected] = useState(false);

  const selected = ITEMS.find((it) => it.id === selectedId) ?? null;
  const allOpened = opened.length >= ITEMS.length;

  const select = useCallback((id: string) => {
    setEverSelected(true);
    setSelectedId((prev) => (prev === id ? null : id));
    setOpened((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const focusItem = useCallback((id: string) => {
    const nodes = rootRef.current?.querySelectorAll<HTMLElement>(`[data-item="${id}"]`);
    nodes?.forEach((n) => {
      if (n.offsetParent !== null) n.focus();
    });
  }, []);

  const clear = useCallback(
    (refocus: boolean) => {
      if (refocus && selectedId) {
        const id = selectedId;
        requestAnimationFrame(() => focusItem(id));
      }
      setSelectedId(null);
    },
    [focusItem, selectedId],
  );

  // Esc returns to the default state.
  useEffect(() => {
    if (!selectedId) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") clear(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId, clear]);

  // Mobile: keep the expanded note in view.
  useEffect(() => {
    if (!selectedId) return;
    const t = window.setTimeout(() => {
      const el = rootRef.current?.querySelector<HTMLElement>(`[data-mnote="${selectedId}"]`);
      if (el && el.offsetParent !== null) el.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
    }, 80);
    return () => window.clearTimeout(t);
  }, [selectedId, reduced]);

  // Arrow keys move between objects in numerical order.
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

  const plateCommon = {
    selectedId,
    hoverId,
    onHover: setHoverId,
    onSelect: select,
    everSelected,
    reduced,
    labels: LABELS,
    ariaLabel: COPY.portraitAlt,
    titleBlock: COPY.titleBlock,
  };

  const fadeIn = {
    initial: { opacity: 0, y: reduced ? 0 : 6 },
    animate: { opacity: 1, y: 0, transition: { duration: reduced ? 0.12 : 0.32, delay: reduced ? 0 : 0.06, ease: EASE } },
    exit: { opacity: 0, transition: { duration: reduced ? 0.12 : 0.14, ease: EASE } },
  };

  return (
    <ThemeSection theme="light" id="about" label="About" className="px-5 py-20 md:px-10 md:py-28">
      <div ref={rootRef} onKeyDown={onArrowKeys} className="mx-auto max-w-[1180px]">
        {/* header */}
        <header className="max-w-[720px]">
          <p className={`landing-label text-[12px] font-semibold tracking-[0.18em] ${GREY1}`}>{COPY.eyebrow}</p>
          <h2 className="mt-3 font-serif text-[clamp(30px,4.6vw,56px)] font-normal leading-[1.06] tracking-tight">
            {COPY.headline}
          </h2>
        </header>

        {/* ===================== DESKTOP: plate + caption column ===================== */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-[1fr_312px]">
          <Plate variant="desktop" {...plateCommon} />

          <aside className={`flex flex-col border-l ${RULE} pl-8`}>
            {/* selected note / default state */}
            <div aria-live="polite" className="relative min-h-[330px]">
              <AnimatePresence mode="wait" initial={false}>
                {selected ? (
                  <motion.div key={selected.id} {...fadeIn}>
                    <div className="flex items-start justify-between">
                      <span className="font-serif text-[72px] font-light leading-none text-night" aria-hidden="true">
                        {selected.numeral}
                      </span>
                      <button
                        type="button"
                        onClick={() => clear(true)}
                        className={`landing-label mt-1 text-[11px] font-medium tracking-[0.14em] ${GREY1} underline decoration-[#B9B5AC] underline-offset-4 transition-colors duration-150 [@media(hover:hover)]:hover:text-night`}
                      >
                        {COPY.indexLink}
                      </button>
                    </div>
                    <div className="mt-3 h-px w-full bg-night" />
                    <NoteBody item={selected} />
                  </motion.div>
                ) : (
                  <motion.div key="default" {...fadeIn}>
                    <p className={`font-serif text-[24px] font-normal italic leading-[1.3] tracking-[-0.01em] ${GREY1}`}>
                      {COPY.intro}
                    </p>
                    <div className="mt-8 flex flex-col gap-4">
                      <RecordLink />
                      <ContactRow />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* index, always visible */}
            <nav aria-label={COPY.indexTitle} className="mt-6">
              <ol className={`border-b ${RULE60}`}>
                {ITEMS.map((it) => {
                  const active = selectedId === it.id;
                  const hovered = hoverId === it.id;
                  return (
                    <li key={it.id} className={`border-t ${RULE60}`}>
                      <button
                        type="button"
                        data-row={it.id}
                        aria-current={active ? "true" : undefined}
                        onClick={() => select(it.id)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setHoverId(it.id);
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType === "mouse") setHoverId(null);
                        }}
                        className={`landing-label relative flex h-7 w-full items-center gap-4 text-left text-[11px] font-medium tracking-[0.12em] transition-colors duration-150 ${
                          active || hovered ? "text-night" : "text-[#6E6A66]/70"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-[17px] top-1/2 block h-3 w-[2px] bg-vermilion"
                          style={{
                            opacity: active ? 1 : 0,
                            transform: `translateY(-50%) scaleY(${active ? 1 : 0.6})`,
                            transition: "opacity 180ms cubic-bezier(0.25,0.1,0.25,1), transform 180ms cubic-bezier(0.25,0.1,0.25,1)",
                          }}
                        />
                        <span className="w-5 shrink-0">{it.numeral}</span>
                        <span>{it.index}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <p
                className={`mt-4 min-h-[22px] font-serif text-[14px] italic ${GREY1} transition-opacity duration-300`}
                style={{ opacity: allOpened ? 1 : 0 }}
                aria-hidden={!allOpened}
              >
                {COPY.closing}
              </p>
            </nav>
          </aside>
        </div>

        {/* ===================== MOBILE: cropped plate + numbered list ===================== */}
        <div className="mt-8 lg:hidden">
          <Plate variant="mobile" {...plateCommon} />

          <ul className={`mt-6 border-b ${RULE}`}>
            {ITEMS.map((it) => {
              const open = selectedId === it.id;
              return (
                <li key={it.id} className={`border-t ${RULE}`}>
                  <button
                    type="button"
                    data-row={it.id}
                    aria-expanded={open}
                    onClick={() => select(it.id)}
                    className="relative flex min-h-[48px] w-full items-center gap-4 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-3 top-1/2 block h-3 w-[2px] bg-vermilion"
                      style={{ opacity: open ? 1 : 0, transform: "translateY(-50%)", transition: "opacity 180ms ease" }}
                    />
                    <span className={`landing-label w-6 shrink-0 text-[10.5px] font-semibold tracking-[0.14em] ${open ? "text-vermilion" : "text-night"}`}>
                      {it.numeral}
                    </span>
                    <span className={`landing-label flex-1 text-[11px] font-medium tracking-[0.12em] ${open ? "text-night" : GREY1}`}>
                      {it.index}
                    </span>
                    <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 shrink-0 text-night" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
                      <path d="M1.5 6h9" />
                      {!open && <path d="M6 1.5v9" />}
                    </svg>
                  </button>
                  <div aria-live="polite">
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          key={it.id}
                          data-mnote={it.id}
                          initial={{ opacity: 0, y: reduced ? 0 : 6 }}
                          animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0.12 : 0.32, ease: EASE } }}
                          exit={{ opacity: 0, transition: { duration: reduced ? 0.12 : 0.14, ease: EASE } }}
                          className="pb-6 pt-1"
                        >
                          <NoteBody item={it} mobile />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </li>
              );
            })}
          </ul>
          {allOpened && <p className={`mt-4 font-serif text-[14px] italic ${GREY1}`}>{COPY.closing}</p>}
        </div>

        {/* section note + always-visible record link */}
        <div className={`mt-10 flex flex-col gap-5 border-t ${RULE} pt-6 sm:flex-row sm:items-center sm:justify-between`}>
          <p className={`max-w-[520px] font-serif text-[14px] italic leading-relaxed ${GREY1}`}>{COPY.sectionNote}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <RecordLink />
            <ContactRow />
          </div>
        </div>
      </div>
    </ThemeSection>
  );
}
