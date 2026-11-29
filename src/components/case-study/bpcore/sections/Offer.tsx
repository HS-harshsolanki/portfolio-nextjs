"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { LayoutGroup, animate, motion } from "framer-motion";
import SectionShell from "../SectionShell";
import s from "../bpcore.module.css";
import o from "./offer.module.css";
import { Chip, Plate, Reveal } from "../Desk";
import { SHOTS } from "../data";
import { EASE_SPRING, EASE_UI, useReducedMotionSafe } from "../motion";
import { roughLine, roughRect } from "../../../landing/art/rough";

/* Copy is limited to what the Helix "What you'll get" screen states. */
const ITEMS = [
  {
    id: "kits",
    num: "01",
    name: "UI kits",
    text: "User Interface (UI) kits are a collection of ready-to-use atoms, molecules and organisms that make designers' work easier, faster and more consistent.",
    chip: null as string | null,
  },
  {
    id: "patterns",
    num: "02",
    name: "Pattern library",
    text: "A pattern is a global solution to a usability problem. It is made up of a combination of components, for example, navigation or social media. Our pattern libraries are located in Storybook.",
    chip: "Access pattern libraries",
  },
  {
    id: "docs",
    num: "03",
    name: "Documentation",
    text: "This includes a quick start guide and image composition book. These will be provided during onboarding.",
    chip: "Coming soon",
  },
] as const;
type ItemId = (typeof ITEMS)[number]["id"];

const DOC_QUOTE = ITEMS[2].text;

/* ───────────────────────── 1. stacked tabs ───────────────────────── */

function PriceTabs() {
  const [id, setId] = useState<ItemId>("kits");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const item = ITEMS.find((i) => i.id === id)!;
  const idx = ITEMS.findIndex((i) => i.id === id);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = ITEMS.length;
    let t = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") t = (i + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") t = (i - 1 + n) % n;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = n - 1;
    if (t < 0) return;
    e.preventDefault();
    setId(ITEMS[t].id);
    refs.current[t]?.focus();
  };

  return (
    <div className={o.price}>
      <div role="tablist" aria-label="What you get from bpCore" aria-orientation="vertical" className={o.tabs}>
        {ITEMS.map((it, i) => {
          const on = it.id === id;
          return (
            <button
              key={it.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-t${i}`}
              aria-selected={on}
              aria-controls={`${uid}-p`}
              tabIndex={on ? 0 : -1}
              className={o.tab}
              onClick={() => setId(it.id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className={o.tabNum}>{it.num}</span>
              {it.name}
            </button>
          );
        })}
      </div>
      <div id={`${uid}-p`} role="tabpanel" aria-labelledby={`${uid}-t${idx}`} className={o.panel}>
        <div key={id} className={`${s.swapBlock} ${o.panelTxt}`}>
          <h3>{item.name}</h3>
          <p>{item.text}</p>
          {item.id === "patterns" && (
            <div className={o.chipRow}>
              <span className={o.chipLbl}>Button on the page</span>
              <Chip tone="verm" tilt={-2}>{item.chip}</Chip>
            </div>
          )}
          {item.id === "docs" && (
            <div className={o.chipRow}>
              <span className={o.chipLbl}>Button on the page</span>
              <button type="button" aria-disabled="true" className={o.soon} onClick={(e) => e.preventDefault()}>
                Coming soon
              </button>
            </div>
          )}
        </div>
        <Plate
          className={o.panelPlate}
          dark
          shot={SHOTS.offer}
          caption="What you'll get from bpCore on Helix."
        />
      </div>
    </div>
  );
}

/* ───────────────────────── 2. kanban ───────────────────────── */

type Lane = "tray" | "page" | "soon";
const NOTE_TILT: Record<ItemId, number> = { kits: -2, patterns: 1.5, docs: -1 };
const LANES: { id: Lane; title: string }[] = [
  { id: "tray", title: "Listed on the page" },
  { id: "page", title: "On the page" },
  { id: "soon", title: "Coming soon" },
];

function Kanban() {
  const reduced = useReducedMotionSafe();
  const [pos, setPos] = useState<Record<ItemId, Lane>>({ kits: "tray", patterns: "tray", docs: "tray" });
  const [sorted, setSorted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const sort = () => {
    if (busy) return;
    setBusy(true);
    const steps: [ItemId, Lane][] = [["kits", "page"], ["patterns", "page"], ["docs", "soon"]];
    steps.forEach(([k, lane], i) => {
      timers.current.push(
        window.setTimeout(() => {
          setPos((p) => ({ ...p, [k]: lane }));
          if (i === steps.length - 1) {
            setBusy(false);
            setSorted(true);
            setMsg("Two on the page, one coming soon");
          }
        }, reduced ? 0 : i * 160)
      );
    });
  };
  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPos({ kits: "tray", patterns: "tray", docs: "tray" });
    setSorted(false);
    setBusy(false);
    setMsg("Three notes listed, none sorted");
  };

  return (
    <div className={o.block}>
      <div className={o.kbBar}>
        <button type="button" className={`${s.pill} ${o.kbBtn}`} onClick={sorted ? reset : sort} disabled={busy} aria-busy={busy}>
          {sorted ? "Reset" : "Sort as the page shows them"}
        </button>
      </div>
      <p className={o.srOnly} role="status" aria-live="polite">{msg}</p>
      <LayoutGroup id="offer-kb">
        <div className={o.kb}>
          {LANES.map((l) => {
            const here = ITEMS.filter((it) => pos[it.id] === l.id);
            return (
              <section key={l.id} aria-labelledby={`kb-${l.id}`} className={`${o.lane} ${l.id === "soon" ? o.laneSoon : ""}`}>
                <div className={o.laneHead}>
                  <h3 id={`kb-${l.id}`}>{l.title}</h3>
                  <span key={here.length} className={o.count} aria-label={`${here.length} notes`}>{here.length}</span>
                </div>
                <ul className={o.notes}>
                  {here.map((it) => (
                    <motion.li
                      key={it.id}
                      layoutId={`note-${it.id}`}
                      className={`${o.note} ${l.id === "soon" ? o.noteSoon : ""}`}
                      style={{ rotate: NOTE_TILT[it.id] }}
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 22 }}
                    >
                      {it.name}
                    </motion.li>
                  ))}
                </ul>
                {here.length === 0 && <p className={o.empty}>Empty</p>}
              </section>
            );
          })}
        </div>
      </LayoutGroup>
    </div>
  );
}

/* ───────────────────────── 3. hide vs show compare ───────────────────────── */

const SLOT_W = 136;
const SLOT_X = [14, 172, 330];
const CARD_Y = 20;
const CARD_H = 250;

function Card({ i, seed, last, hatchId }: { i: number; seed: number; last?: boolean; hatchId: string }) {
  const x = SLOT_X[i];
  const name = ITEMS[i].name;
  return (
    <g transform={`translate(${x} ${CARD_Y})`} fill="none" stroke="#252222" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d={roughRect(SLOT_W, CARD_H, seed, 1.6, 10)} />
      <path d={roughRect(SLOT_W, CARD_H, seed + 40, 2.2, 10)} opacity={0.35} strokeWidth={1.6} />
      <path d={roughRect(SLOT_W - 28, 84, seed + 7, 1.2, 6)} transform="translate(14 14)" />
      <path d={roughLine(26, 104, 56, 76, seed + 1)} opacity={0.55} />
      <path d={roughLine(56, 76, 80, 96, seed + 2)} opacity={0.55} />
      <path d={roughLine(80, 96, 108, 70, seed + 3)} opacity={0.55} />
      <text x={14} y={138} className={o.svgTxt} stroke="none">{name}</text>
      <path d={roughLine(14, 154, SLOT_W - 22, 154, seed + 4)} opacity={0.5} />
      <path d={roughLine(14, 168, SLOT_W - 44, 168, seed + 5)} opacity={0.5} />
      {last ? (
        <>
          <rect x={1} y={1} width={SLOT_W - 2} height={CARD_H - 2} rx={10} fill={`url(#${hatchId})`} stroke="none" />
          <path d={roughRect(SLOT_W - 28, 34, seed + 9, 1, 8)} transform="translate(14 196)" stroke="#E4572E" strokeDasharray="5 4" />
          <text x={SLOT_W / 2} y={217} textAnchor="middle" className={o.svgLbl} stroke="none">Coming soon</text>
        </>
      ) : (
        <path d={roughRect(SLOT_W - 28, 34, seed + 9, 1, 8)} transform="translate(14 196)" />
      )}
    </g>
  );
}

function Schematic({ show, hatchId }: { show: boolean; hatchId: string }) {
  return (
    <svg viewBox="0 0 480 290" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={hatchId} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="#252222" strokeOpacity="0.22" strokeWidth="2" />
        </pattern>
      </defs>
      <Card i={0} seed={101} hatchId={hatchId} />
      <Card i={1} seed={202} hatchId={hatchId} />
      {show && <Card i={2} seed={303} last hatchId={hatchId} />}
      {/* the one vermilion element in the hide picture: a pin on the first card */}
      {!show && <circle cx={SLOT_X[0] + SLOT_W - 14} cy={CARD_Y + 14} r={5} fill="#E4572E" stroke="#252222" strokeWidth={1.6} />}
    </svg>
  );
}

function valueText(v: number) {
  if (v >= 95) return "Hide version only: two cards, Documentation left out";
  if (v <= 5) return "Show version only: three cards, Documentation marked Coming soon";
  if (v >= 60) return `Mostly the hide version, ${v} percent: two cards`;
  if (v <= 40) return `Mostly the show version, ${v} percent: three cards, the third marked Coming soon`;
  return `Halfway, ${v} percent: hide version on the left, show version on the right`;
}

function Compare() {
  const reduced = useReducedMotionSafe();
  const hatchId = `hatch-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const box = useRef<HTMLDivElement>(null);
  const inp = useRef<HTMLInputElement>(null);
  const ctl = useRef<{ stop: () => void } | null>(null);
  const touched = useRef(false);
  const [v, setV] = useState(50);

  const write = useCallback((n: number) => {
    const c = Math.max(0, Math.min(100, n));
    box.current?.style.setProperty("--x", `${c}%`);
    if (inp.current) inp.current.value = String(c);
    setV(Math.round(c));
  }, []);

  const stopAnim = () => {
    ctl.current?.stop();
    ctl.current = null;
  };
  const snapTo = (target: number) => {
    stopAnim();
    touched.current = true;
    if (reduced) return write(target);
    ctl.current = animate(v, target, { duration: 0.5, ease: [...EASE_SPRING] as [number, number, number, number], onUpdate: write });
  };

  // one wiggle on first view, never under reduced motion, cancelled by any input
  useEffect(() => {
    const el = box.current;
    if (!el || reduced || typeof IntersectionObserver === "undefined") return;
    let dead = false;
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting) || touched.current) return;
        io.disconnect();
        const seq = [38, 62, 50];
        let from = 50;
        const run = async (k: number) => {
          if (dead || touched.current || k >= seq.length) return;
          const to = seq[k];
          await new Promise<void>((res) => {
            ctl.current = animate(from, to, { duration: 0.32, ease: [...EASE_UI] as [number, number, number, number], onUpdate: write, onComplete: () => res() });
          });
          from = to;
          run(k + 1);
        };
        run(0);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      dead = true;
      io.disconnect();
      stopAnim();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, write]);

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      stopAnim();
      touched.current = true;
      write(v - 5);
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      stopAnim();
      touched.current = true;
      write(v + 5);
    }
  };

  return (
    <div className={o.block}>
      <div className={`${o.cmpWrap} ${o.paper}`}>
        <div ref={box} className={o.cmp} style={{ "--x": "50%" } as CSSProperties}>
          <div className={o.layer}>
            <Schematic show={false} hatchId={`${hatchId}a`} />
          </div>
          <div className={`${o.layer} ${o.layerShow}`}>
            <Schematic show hatchId={`${hatchId}b`} />
          </div>
          <span className={`${o.tag} ${o.tagL}`}>Hide</span>
          <span className={`${o.tag} ${o.tagR}`}>Show</span>
          <input
            ref={inp}
            className={o.inp}
            type="range"
            min={0}
            max={100}
            step={1}
            defaultValue={50}
            aria-label="Compare hiding the card with showing Coming soon"
            aria-valuetext={valueText(v)}
            onInput={(e) => {
              stopAnim();
              touched.current = true;
              write(Number((e.target as HTMLInputElement).value));
            }}
            onPointerDown={() => {
              stopAnim();
              touched.current = true;
            }}
            onKeyDown={onKey}
          />
          <span className={o.line} aria-hidden="true" />
          <span className={o.grip} aria-hidden="true">{"↔"}</span>
        </div>
        <div className={o.snap}>
          <button type="button" className={`${s.pill} ${o.snapBtn}`} aria-pressed={v >= 95} onClick={() => snapTo(100)}>
            Hide
            <small>Hide the card until it is ready (2 cards)</small>
          </button>
          <button type="button" className={`${s.pill} ${o.snapBtn}`} aria-pressed={v <= 5} onClick={() => snapTo(0)}>
            Show
            <small>Show it with a disabled &lsquo;Coming soon&rsquo; button (3 cards)</small>
          </button>
        </div>
      </div>
      <div className={o.verdict}>
        <p>
          The page shows it as Coming soon.
        </p>
        <blockquote className={o.quote}>{DOC_QUOTE}</blockquote>
      </div>
    </div>
  );
}

/* ───────────────────────── section ───────────────────────── */

export default function Offer() {
  return (
    <SectionShell
      id="offer"
      tone="green"
      headline="Helix offers three things, and shows the *one that is not ready*."
      prose={[
        "Documentation is marked Coming soon.",
      ]}
    >
      <div className={o.stack}>
        <Reveal className={o.block}>
          <PriceTabs />
        </Reveal>

        <Reveal className={o.block}>
          <div className={o.blockHead}>
            <h3 className={o.blockTitle}>Sort the offer</h3>
          </div>
          <Kanban />
        </Reveal>

        <Reveal className={o.block}>
          <div className={o.blockHead}>
            <h3 className={o.blockTitle}>Hide or show</h3>
          </div>
          <p className="landing-label" style={{ marginBottom: 12 }}>The Hide version is hypothetical</p>
          <Compare />
        </Reveal>
      </div>
    </SectionShell>
  );
}
