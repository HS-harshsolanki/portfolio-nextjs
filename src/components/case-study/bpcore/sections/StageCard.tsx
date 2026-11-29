"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import SectionShell from "../SectionShell";
import s from "../bpcore.module.css";
import c from "./StageCard.module.css";
import { Chip, InkPath, Reveal, Tape } from "../Desk";
import { SHOTS } from "../data";
import { onLayout, useReducedMotionSafe } from "../motion";

/** Card text is verbatim from the Apply design thinking screenshot (bp spellings kept). */
interface Card {
  stage: string;
  title: string;
  guide: string;
  link: string;
  methods: [string, string, string];
  /** Hand-drawn icon strokes, viewBox 0 0 120 120. */
  icon: string[];
  dot: [number, number];
  /** Band of this card in helix-apply-design-thinking-stages.png (2000x3185), measured px. */
  band: [number, number];
}

const IMG_H = 3185;

const CARDS: readonly Card[] = [
  {
    stage: "Empathize",
    title: "Start by empathizing with users",
    guide:
      "You will have already determined the scope of the product and mobilized your team. Now it’s time to build empathy for your users to deeply understand their needs and challenges. Embed sustainability into your information gathering to make caring for the planet a key priority.",
    link: "Explore the Empathize stage",
    methods: ["Reframe the brief", "User interviews", "Current state ecosystem"],
    icon: ["M60 98 C30 76 20 58 24 44 C28 30 48 28 60 44 C72 28 92 30 96 44 C100 58 90 76 60 98 Z"],
    dot: [96, 22],
    band: [48, 642],
  },
  {
    stage: "Define",
    title: "Define the problem",
    guide:
      "Build upon your research and turn the insights into a problem statement and vision of what you want to achieve. This will help you prioritize challenges and focus on what is most important to users.",
    link: "Explore the Define stage",
    methods: ["Personas", "Influence for behaviour change", "Problem or needs statement"],
    icon: ["M34 30 H66 Q74 30 74 38 V86 Q74 94 66 94 H42 Q34 94 34 86 Z", "M58 72 L88 42 L96 50 L66 80 L54 84 Z"],
    dot: [24, 100],
    band: [714, 1267],
  },
  {
    stage: "Ideate",
    title: "Ideate solutions",
    guide:
      "Bring the team together to investigate ways to creatively solve the problem. Use your ideas to explore possible journeys, identify new features and better understand technical and sustainability considerations.",
    link: "Explore the Ideate stage",
    methods: ["How might we?", "Experience based roadmaps", "Future scenario"],
    icon: ["M60 22 C42 22 34 38 38 52 C41 62 48 66 48 76 H72 C72 66 79 62 82 52 C86 38 78 22 60 22 Z", "M50 84 H70 M52 93 H68"],
    dot: [100, 96],
    band: [1339, 1891],
  },
  {
    stage: "Prototype",
    title: "Build quick prototypes",
    guide:
      "These are inexpensive models of what you want to build, and can be as simple as a paper sketch. The goal is to explore what works and what doesn’t. Define what you want to learn from your prototype before you enter the Test stage.",
    link: "Explore the Prototype stage",
    methods: ["Paper or whiteboard prototypes", "Storyboard", "Roleplaying"],
    icon: ["M24 58 H72 V94 H24 Z", "M34 94 L50 68 L66 94", "M70 44 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0"],
    dot: [20, 30],
    band: [1964, 2516],
  },
  {
    stage: "Test",
    title: "Test your ideas",
    guide:
      "Try your prototypes with users to find out what needs refining or improving. This isn’t the final phase of the process. Use the testing insights to iterate on the previous stages, then test again to validate the changes. This can be repeated, as needed.",
    link: "Explore the Test stage",
    methods: ["Surveys", "Lab usability testing", "Focus groups"],
    icon: ["M32 62 C30 44 50 34 74 38 M64 28 L76 38 L64 48", "M88 58 C90 76 70 86 46 82 M56 72 L44 82 L56 92"],
    dot: [96, 100],
    band: [2589, 3141],
  },
];

const PARTS = [
  { name: "Icon", text: "A line icon for the stage." },
  { name: "Verb-led title", text: "Starts with what to do: Start, Define, Ideate, Build, Test." },
  { name: "Guidance", text: "A short paragraph on what the stage is for." },
  { name: "Explore link", text: "A link into the stage." },
  { name: "Key methods", text: "Three methods to start with." },
] as const;

const SHOT = SHOTS.stages;
/** Midpoints between neighbouring bands, as fractions of the image height. */
const EDGES = CARDS.slice(0, -1).map((cd, i) => (cd.band[1] + CARDS[i + 1].band[0]) / 2 / IMG_H);

function Icon({ card, play }: { card: Card; play: boolean }) {
  return (
    <svg className={c.icon} viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false">
      <g transform="translate(1.6 1.3)">
        {card.icon.map((d, i) => (
          <InkPath key={`b${i}`} d={d} opacity={0.4} width={2} dur={0.9} delay={0.1} play={play} />
        ))}
      </g>
      {card.icon.map((d, i) => (
        <InkPath key={`a${i}`} d={d} width={2.6} dur={0.9} delay={i * 0.12} play={play} />
      ))}
      <InkPath d="M26 109 C44 105 70 112 94 107" width={2} opacity={0.55} dur={0.7} delay={0.5} play={play} />
      <circle cx={card.dot[0]} cy={card.dot[1]} r="4.5" fill="#E4572E" />
    </svg>
  );
}

/* ───────────── block 1: anatomy lab ───────────── */

function Anatomy() {
  const uid = useId();
  const reduced = useReducedMotionSafe();
  const [i, setI] = useState(0);
  const [on, setOn] = useState(true);
  const [seen, setSeen] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number }[] | null>(null);
  const card = CARDS[i];

  const labRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const parts = useRef<(HTMLElement | null)[]>([]);
  const radios = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = labRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return setSeen(true);
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Markers come from the real children. Rects are taken relative to the (transforming) swap wrapper,
     then offset by its layout position, so the swapIn translate never skews them. */
  const measure = useCallback(() => {
    const body = bodyRef.current;
    if (!body) return;
    const br = body.getBoundingClientRect();
    const ox = body.offsetLeft;
    const oy = body.offsetTop;
    const next = parts.current.map((el, n) => {
      if (!el) return { x: 0, y: 0 };
      const r = el.getBoundingClientRect();
      // marker 1: top-left of the icon artwork; markers 2 to 5: one gutter, level with the first line
      if (n === 0) {
        const ir = el.querySelector("svg")?.getBoundingClientRect() ?? r;
        return { x: ox + (ir.left - br.left) + 4, y: oy + (ir.top - br.top) + 4 };
      }
      const tp = parts.current[1]?.parentElement?.getBoundingClientRect() ?? r;
      return { x: ox + (tp.left - br.left) + 18, y: oy + (r.top - br.top) + 14 };
    });
    setPos((prev) =>
      prev && prev.length === next.length && prev.every((p, k) => Math.abs(p.x - next[k].x) < 0.5 && Math.abs(p.y - next[k].y) < 0.5) ? prev : next
    );
  }, []);

  useLayoutEffect(() => {
    setPos(null);
  }, [i]);
  useEffect(() => onLayout(measure), [measure, i]);

  const onKey = (e: KeyboardEvent, idx: number) => {
    const n = CARDS.length;
    let t = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") t = (idx + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") t = (idx - 1 + n) % n;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = n - 1;
    if (t < 0) return;
    e.preventDefault();
    setI(t);
    radios.current[t]?.focus();
  };

  const showMarks = on && seen && pos;

  return (
    <Reveal className={c.block}>
      <div className={c.controls}>
        <div className={c.radios} role="radiogroup" aria-label="Stage card">
          {CARDS.map((cd, idx) => (
            <button
              key={cd.stage}
              ref={(el) => {
                radios.current[idx] = el;
              }}
              type="button"
              role="radio"
              aria-checked={idx === i}
              tabIndex={idx === i ? 0 : -1}
              className={c.radio}
              onClick={() => setI(idx)}
              onKeyDown={(e) => onKey(e, idx)}
            >
              {idx === i ? (
                <motion.span
                  layoutId={`stage-radio-${uid}`}
                  className={c.radioPill}
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                />
              ) : null}
              <span className={c.radioTxt}>{cd.stage}</span>
            </button>
          ))}
        </div>
        <button type="button" role="switch" aria-checked={on} className={c.switch} onClick={() => setOn((v) => !v)}>
          Show anatomy
          <span className={c.track} aria-hidden="true">
            <span className={c.knob} />
          </span>
        </button>
      </div>

      <div className={c.lab} ref={labRef}>
        <div className={c.stage}>
          <div className={`${s.card} ${c.card}`} ref={cardRef}>
            <div className={`${c.cardBody}`}>
              <div className={`${c.cardIn} ${s.swapBlock}`} key={card.stage} ref={bodyRef}>
                <div
                  className={c.iconPane}
                  ref={(el) => {
                    parts.current[0] = el;
                  }}
                >
                  <Tape className={c.paneTape} />
                  <Icon card={card} play={seen} />
                  <Chip className={c.paneChip} tilt={-2}>
                    {card.stage}
                  </Chip>
                </div>
                <div className={c.textPane}>
                  <h3
                    className={c.cTitle}
                    ref={(el) => {
                      parts.current[1] = el;
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={c.cGuide}
                    ref={(el) => {
                      parts.current[2] = el;
                    }}
                  >
                    {card.guide}
                  </p>
                  <span
                    className={c.cLink}
                    ref={(el) => {
                      parts.current[3] = el;
                    }}
                  >
                    {card.link}
                  </span>
                  <div
                    ref={(el) => {
                      parts.current[4] = el;
                    }}
                  >
                    <p className={c.cMethodsLabel}>Key methods</p>
                    <ul className={c.cMethods}>
                      {card.methods.map((m) => (
                        <li key={m} className={c.mChip}>
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              {showMarks ? (
                <div className={c.markers} aria-hidden="true">
                  {pos.map((p, n) => (
                    <span
                      key={`${card.stage}-${n}`}
                      className={`${c.mark} ${c.markIn}`}
                      style={{ ["--x" as string]: `${p.x}px`, ["--y" as string]: `${p.y}px`, ["--d" as string]: `${n * 0.05}s` }}
                    >
                      {n + 1}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div>
          {on ? (
            <>
              <p className={c.legendHead} id={`${uid}-lg`}>
                Anatomy of a card
              </p>
              <ol className={c.legend} aria-labelledby={`${uid}-lg`}>
                {PARTS.map((p, n) => (
                  <li className={c.lg} key={p.name} style={{ ["--d" as string]: `${n * 0.05}s` }}>
                    <span className={c.lgNum} aria-hidden="true">
                      {n + 1}
                    </span>
                    <span>
                      <span className={c.lgName}>{p.name}</span>
                      <span className={c.lgText}>{p.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
        </div>
      </div>
      <p className={c.sr} role="status" aria-live="polite">
        {`Showing the ${card.stage} card. Anatomy ${on ? "on" : "off"}.`}
      </p>
    </Reveal>
  );
}

/* ───────────── block 2: inner-scroll device ───────────── */

function Scrolly() {
  const reduced = useReducedMotionSafe();
  const scRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const lockRef = useRef(0);
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [hl, setHl] = useState<{ y: number; h: number } | null>(null);

  const spy = useCallback(() => {
    const sc = scRef.current;
    if (!sc) return;
    const atEnd = sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2;
    const frac = (sc.scrollTop + sc.clientHeight * 0.35) / sc.scrollHeight;
    let a = EDGES.findIndex((e) => frac < e);
    if (a < 0 || atEnd) a = CARDS.length - 1;
    setActive(a);
  }, []);

  useEffect(() => {
    const sc = scRef.current;
    if (!sc) return;
    let raf = 0;
    const onScroll = () => {
      if (sc.scrollTop > 4) setScrolled(true);
      if (performance.now() < lockRef.current) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(spy);
    };
    sc.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      sc.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [spy]);

  useEffect(
    () =>
      onLayout(() => {
        const el = itemRefs.current[active];
        if (el) setHl((p) => (p && p.y === el.offsetTop && p.h === el.offsetHeight ? p : { y: el.offsetTop, h: el.offsetHeight }));
        spy();
      }),
    [active, spy]
  );

  const goTo = (idx: number) => {
    const sc = scRef.current;
    const img = imgRef.current;
    if (!sc || !img) return;
    const top = Math.max(0, (img.clientHeight * CARDS[idx].band[0]) / IMG_H - 14);
    lockRef.current = performance.now() + (reduced ? 80 : 800);
    setActive(idx);
    sc.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <Reveal className={c.block}>
      <div className={c.scr}>
        <figure className={c.device}>
          <div className={c.dev}>
            <div className={c.bar} aria-hidden="true">
              <i />
              <i />
              <i />
              <span>Apply design thinking</span>
            </div>
            <div
              ref={scRef}
              className={c.scroller}
              tabIndex={0}
              role="region"
              aria-label="Scrollable screenshot of the Apply design thinking page"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img ref={imgRef} src={SHOT.src} alt={SHOT.alt} width={SHOT.w} height={SHOT.h} loading="lazy" decoding="async" draggable={false} />
            </div>
            <div className={`${c.hint} ${scrolled ? c.hintGone : ""}`} aria-hidden="true">
              Scroll inside
              <svg width="26" height="34" viewBox="0 0 26 34" fill="none">
                <path d="M13 3 C11 12 15 20 13 29" stroke="#252222" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M6 22 L13 30 L20 21" stroke="#252222" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <figcaption className={s.cap}>
            Helix, Apply design thinking.
          </figcaption>
        </figure>

        <div className={c.side}>
          <h3 className={c.sideTitle}>Pick a card</h3>
          <ul className={c.list} ref={listRef} aria-label="Stage cards on the page">
            {hl ? <span className={c.hl} aria-hidden="true" style={{ height: hl.h, transform: `translateY(${hl.y}px)` }} /> : null}
            {CARDS.map((cd, idx) => (
              <li
                key={cd.stage}
                className={c.it}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
              >
                <button type="button" className={c.itBtn} aria-current={idx === active ? "true" : undefined} onClick={() => goTo(idx)}>
                  <span className={c.itNum} aria-hidden="true">
                    {idx + 1}
                  </span>
                  <span>
                    <span className={c.itT}>{cd.title}</span>
                    <span className={c.itM}>{cd.methods.join(", ")}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

export default function StageCard() {
  return (
    <SectionShell
      id="stage"
      headline="Every stage card *repeats* the same parts."
    >
      <Anatomy />
      <Scrolly />
    </SectionShell>
  );
}
