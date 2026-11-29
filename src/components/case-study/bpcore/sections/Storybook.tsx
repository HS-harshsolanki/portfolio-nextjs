"use client";

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import SectionShell from "../SectionShell";
import s from "../bpcore.module.css";
import x from "./storybook.module.css";
import { Chip, Plate, Reveal, Seg, Tape } from "../Desk";
import { SHOTS, type ShotKey } from "../data";

/* ───────── verbatim data (Harsh's own sidebar count) ───────── */

const TIERS = [
  {
    id: "foundations",
    label: "Foundations",
    items: ["Grids and spacing", "Typography", "Shapes", "Iconography", "Sizing", "Borders and strokes", "Colors", "Elevation and shadows", "Opacity", "Imagery", "Accessibility", "Design tokens"],
  },
  {
    id: "components",
    label: "Components",
    items: [
      "Accordions", "Alerts", "Avatars", "Badges and chips", "Breadcrumbs", "Buttons", "Button groups", "Cards", "Carousels", "Checkboxes", "Collapse",
      "Date and time pickers", "Drawers", "Dropdowns", "Forms", "Inputs and input groups", "List groups", "Logos", "Modals", "Multi selects", "Navbars", "Navs",
      "Number spinners", "Offcanvas", "Pagination", "Popovers", "Progress bars", "Radio buttons", "Selects", "Sliders", "Spinners", "Steps wizard", "Switches",
      "Tables", "Tabs", "DarkModeToggle", "Toasts", "Tooltips", "Trees", "Typeaheads", "Validation",
    ],
  },
  {
    id: "blocks",
    label: "Blocks",
    items: ["Bento", "Calls to action (CTAs)", "Cards", "Carousels", "Footers", "Forms", "Functional layouts", "Heroes", "Icon stacks", "Image stacks", "Pricing", "Splits", "Text layouts"],
  },
  {
    id: "dataviz",
    label: "Data Viz",
    items: ["Area", "Bars", "Composed", "Lines", "Pies", "Radars", "Radial bars", "Scatter", "Treemaps", "Foundations"],
  },
] as const;
type TierId = (typeof TIERS)[number]["id"];

const HOME = ["Welcome", "For designers", "For developers", "Changelog", "FAQs", "Contribute", "Glossary", "Contact us"];

const LEDE = "bpCore is a system designed to guide us towards our ambition of achieving net zero.";
const PRINCIPLES = [
  { t: "Sustainable", q: "bpCore has been designed to make a positive impact, putting people and our planet first." },
  { t: "Accessible and inclusive", q: "Regardless of ability or background, our experiences are created with everyone in mind." },
  { t: "Evolutionary", q: "We're always looking to test, iterate and improve, so bpCore stays relevant and reusable." },
  { t: "Collaborative", q: "We encourage feedback and collaboration because design is a constant, ongoing process." },
];
const HEAD_START =
  "Based on atomic design and built on the most prolific open-source libraries, bpCore is our single source of truth. It gives our designers and developers an out-of-the-box, fully maintained and reusable solution.";
const PLATFORMS = ["React", "Angular", "Flutter", "Android", "Apple", "Salesforce", "SAP", "Power BI"];

const GALLERY: { key: ShotKey; caption: string; tilt: number; tape?: boolean }[] = [
  { key: "principles", caption: "Why bpCore, listing its principles", tilt: -0.8 },
  { key: "orbit", caption: "Head start, with supported platforms", tilt: 0.8, tape: true },
  { key: "whyBpcore", caption: "Why use bpCore, three benefits", tilt: -0.6 },
];

/* ───────── helpers ───────── */

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setOn(true);
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

const hit = (name: string, q: string) => !q || name.toLowerCase().includes(q);

function Entry({ name, q, i, pop }: { name: string; q: string; i: number; pop: boolean }) {
  const on = !!q && hit(name, q);
  const miss = !!q && !on;
  return (
    <li
      className={[x.entry, miss && x.miss, pop && x.pop].filter(Boolean).join(" ")}
      style={pop ? ({ "--d": `${Math.min(i, 24) * 12}ms` } as CSSProperties) : undefined}
    >
      {on ? <mark className={x.mark}>{name}</mark> : name}
    </li>
  );
}

/* ───────── block 1: tier tabs with search ───────── */

function TierSearch() {
  const uid = useId();
  const panelId = `${uid}-panel`;
  const [tier, setTier] = useState<TierId>("components");
  const [raw, setRaw] = useState("");
  const [all, setAll] = useState(false);
  const [pop, setPop] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const q = raw.trim().toLowerCase();
  const cur = TIERS.find((t) => t.id === tier)!;

  const options = useMemo(
    () =>
      TIERS.map((t) => ({
        value: t.id,
        controls: panelId,
        label: (
          <>
            {t.label}
            <span className={x.count}>{t.items.length}</span>
          </>
        ),
      })),
    [panelId]
  );

  const readout = all
    ? q
      ? `${TIERS.reduce((n, t) => n + t.items.filter((i) => hit(i, q)).length, 0)} of ${TIERS.reduce((n, t) => n + t.items.length, 0)} across all four tiers`
      : `${TIERS.reduce((n, t) => n + t.items.length, 0)} entries across all four tiers`
    : q
      ? `${cur.items.filter((i) => hit(i, q)).length} of ${cur.items.length} in ${cur.label}`
      : `${cur.items.length} entries in ${cur.label}`;

  return (
    <div>
      <div className={x.tabsRow}>
        <div className={all ? x.tabsOff : undefined}>
          <Seg
            options={options}
            value={tier}
            label="Storybook tiers"
            mode="tabs"
            onChange={(v) => {
              setTier(v);
              setAll(false);
              setPop((n) => n + 1);
            }}
          />
        </div>
        <Chip tone="ink" tilt={-2}>bpCore React 11.0.51</Chip>
      </div>

      <div className={x.tools}>
        <label className={x.field}>
          <span className={x.fieldLbl}>{all ? "Find entries in all four" : `Find entries in ${cur.label}`}</span>
          <input
            ref={inputRef}
            className={x.input}
            type="text"
            inputMode="search"
            autoComplete="off"
            spellCheck={false}
            value={raw}
            placeholder="Try “button” or “card”"
            onChange={(e) => setRaw(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape" && raw) {
                e.preventDefault();
                e.stopPropagation();
                setRaw("");
              }
            }}
          />
          {raw && (
            <button
              type="button"
              className={x.clear}
              aria-label="Clear search"
              onClick={() => {
                setRaw("");
                inputRef.current?.focus();
              }}
            >
              ×
            </button>
          )}
        </label>
        <label className={x.check}>
          <input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} />
          Search all four
        </label>
      </div>

      <p className={x.readout} role="status" aria-live="polite">
        {readout} Counts are taken from the Storybook sidebar.
      </p>

      <div
        id={panelId}
        className={x.panel}
        role={all ? "region" : "tabpanel"}
        aria-label={all ? "All four tiers" : cur.label}
        tabIndex={0}
      >
        {all ? (
          <div className={x.groups}>
            {(() => {
              const g = TIERS.map((t) => ({ t, items: t.items.filter((i) => hit(i, q)) })).filter((g) => g.items.length);
              if (!g.length) return <p className={x.none}>No entries match “{raw.trim()}”.</p>;
              return g.map(({ t, items }) => (
                <div key={t.id} className={x.group}>
                  <h3>
                    {t.label} · {items.length}
                  </h3>
                  <ul className={x.cloud}>
                    {items.map((n, i) => (
                      <Entry key={n + i} name={n} q={q} i={i} pop={false} />
                    ))}
                  </ul>
                </div>
              ));
            })()}
          </div>
        ) : (
          <ul className={x.cloud} key={`${tier}-${pop}`}>
            {cur.items.map((n, i) => (
              <Entry key={n + i} name={n} q={q} i={i} pop={pop > 0} />
            ))}
          </ul>
        )}
      </div>
      <p className={x.home}>
        <b>Home, outside the tiers</b>
        {HOME.join(", ")}.
      </p>
    </div>
  );
}

/* ───────── block 2: principles on plain night ───────── */

function Principles() {
  const [ref, on] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={[x.night, s.dark, on && x.in].filter(Boolean).join(" ")}>
      <Reveal as="p" className={x.lede}>
        {LEDE}
      </Reveal>
      <h3 className={x.gridHead}>
        Quotes from bpCore Storybook
      </h3>
      <ul className={x.princ}>
        {PRINCIPLES.map((p, i) => (
          <li key={p.t}>
            <article className={x.pCard} style={{ "--i": i } as CSSProperties}>
              <div className={x.pHead}>
                <h3 className={x.pTitle}>{p.t}</h3>
              </div>
              <figure style={{ margin: 0, display: "contents" }}>
                <blockquote className={x.pQuote}>
                  <p>{p.q}</p>
                </blockquote>
                <figcaption>
                  <cite className={x.pCite}>bp, bpCore Storybook</cite>
                </figcaption>
              </figure>
            </article>
          </li>
        ))}
      </ul>
      <div className={x.head}>
        <article className={x.pCard} style={{ "--i": 4 } as CSSProperties}>
          <div className={x.pHead}>
            <h3 className={x.pTitle}>Head start</h3>
          </div>
          <figure style={{ margin: 0, display: "contents" }}>
            <blockquote className={`${x.pQuote} ${x.headQ}`}>
              <p>{HEAD_START}</p>
            </blockquote>
            <figcaption>
              <cite className={x.pCite}>bp, bpCore Storybook</cite>
            </figcaption>
          </figure>
          <ul className={x.plats} aria-label="Platforms bpCore supports">
            {PLATFORMS.map((p, i) => (
              <li key={p}>
                <Chip tilt={[-2, 1.5, -1, 2, -1.5, 1, -2, 1.5][i]}>{p}</Chip>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}

/* ───────── block 3: gallery ───────── */

function Gallery() {
  return (
    <ul className={x.gal}>
      {GALLERY.map((g) => {
        const shot = SHOTS[g.key];
        return (
          <li key={g.key}>
            <Reveal>
              <div className={x.tilt} style={{ "--tilt": `${g.tilt}deg` } as CSSProperties}>
                {g.tape && <Tape className={x.tape} />}
                <Plate shot={shot} caption={g.caption} />
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

export default function Storybook() {
  return (
    <SectionShell
      id="bpcore"
      headline="The Storybook is *four tiers*, on an atomic design base."
    >
      <Reveal className={x.block}>
        <TierSearch />
      </Reveal>
      <div className={x.block}>
        <Principles />
      </div>
      <div className={x.block}>
        <Gallery />
      </div>
    </SectionShell>
  );
}
