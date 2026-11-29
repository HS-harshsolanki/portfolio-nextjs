"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import SectionShell from "../SectionShell";
import d from "./Define.module.css";
import { Footnote, Reveal } from "../Desk";
import { DEFINE, LEVELS, RULE_GROUPS, type Level, type RuleGroupId } from "../data";
import { EASE_UI, STAG, useReducedMotionSafe } from "../motion";
import DefineTree from "./DefineTree";

/* ───────────── shared: radiogroup with roving tabindex ───────────── */

function Radios<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string; badge?: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = options.length;
    let t = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") t = (i + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") t = (i - 1 + n) % n;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = n - 1;
    if (t < 0) return;
    e.preventDefault();
    onChange(options[t].value);
    refs.current[t]?.focus();
  };
  return (
    <div role="radiogroup" aria-label={label} className={d.radios}>
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            className={d.radio}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className={d.dot} aria-hidden="true" />
            <span>{o.label}</span>
            {o.badge && <span className={d.noScreen}>{o.badge}</span>}
          </button>
        );
      })}
    </div>
  );
}

/* ───────────── 1. hierarchy lab ───────────── */

type SetMap = Record<string, true>;
const key = (lv: Level, rg: RuleGroupId) => `${lv}:${rg}`;
const START: SetMap = { [key("Group", "spend")]: true, [key("Account", "daytime")]: true };
const TAG: Record<Level | "none", { text: string; cls: string }> = {
  Group: { text: "From group", cls: d.tagGroup },
  Account: { text: "From account", cls: d.tagAccount },
  Card: { text: "Exception on this card", cls: d.tagCard },
  none: { text: "No rule set", cls: d.tagNone },
};

function effective(map: SetMap, rg: RuleGroupId): Level | null {
  // Lower levels win: Card, then Account, then Group.
  for (const lv of ["Card", "Account", "Group"] as Level[]) if (map[key(lv, rg)]) return lv;
  return null;
}

function Lab() {
  const [map, setMap] = useState<SetMap>(START);
  const [rg, setRg] = useState<RuleGroupId>("spend");
  const [lv, setLv] = useState<Level>("Group");

  const sets = Object.fromEntries(LEVELS.map((l) => [l, RULE_GROUPS.filter((g) => map[key(l, g.id)]).map((g) => g.id)])) as Record<Level, RuleGroupId[]>;
  const source = effective(map, rg);
  const rgName = RULE_GROUPS.find((g) => g.id === rg)!.name;
  const here = !!map[key(lv, rg)];
  const toggle = () =>
    setMap((m) => {
      const n = { ...m };
      if (n[key(lv, rg)]) delete n[key(lv, rg)];
      else n[key(lv, rg)] = true;
      return n;
    });
  const live = `Effective rule: ${rgName}, ${TAG[source ?? "none"].text.toLowerCase()}`;

  return (
    <div className={d.paper}>
      <div className={d.head}>
        <h3 className={d.title}>Try the hierarchy</h3>
        <button type="button" className={d.clear} onClick={() => setMap({})} disabled={Object.keys(map).length === 0}>
          Clear all rules
        </button>
      </div>
      <p className={d.hint} style={{ marginBottom: 18 }}>
        Pick a rule group and a level, then set or remove a rule there. The card shows where each rule comes from. Rule names are generic here, with no values.
      </p>
      <div className={d.lab}>
        <DefineTree sets={sets} selected={rg} source={source} playKey={`${rg}-${source}-${Object.keys(map).sort().join()}`} />
        <div className={d.ctrl}>
          <div className={d.row2}>
            <div>
              <p className={d.label} id="lab-rg">Rule group</p>
              <Radios
                label="Rule group"
                value={rg}
                onChange={setRg}
                options={RULE_GROUPS.map((g) => ({ value: g.id, label: g.name, badge: g.id === "odometer" ? "No screen yet" : undefined }))}
              />
            </div>
            <div>
              <p className={d.label} id="lab-lv">Set at level</p>
              <Radios label="Level" value={lv} onChange={setLv} options={LEVELS.map((l) => ({ value: l, label: l }))} />
            </div>
          </div>
          <div className={d.actions}>
            <button type="button" className={`${d.btn} ${here ? "" : d.btnVerm}`} onClick={toggle}>
              {here ? `Remove ${rgName} from ${lv}` : `Set ${rgName} at ${lv}`}
            </button>
          </div>
          <div>
            <p className={d.label}>Effective on this card</p>
            <ul className={d.result} aria-label="Effective rule per rule group">
              {RULE_GROUPS.map((g) => {
                const src = effective(map, g.id);
                const t = TAG[src ?? "none"];
                return (
                  <li key={g.id} className={`${d.resRow} ${g.id === rg ? d.resSel : ""}`}>
                    <span className={d.resName}>{g.name}</span>
                    <span key={t.text} className={`${d.tag} ${t.cls}`}>{t.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
      <div role="status" aria-live="polite" className={d.vh}>{live}</div>
      <Footnote>{DEFINE.caveat}</Footnote>
    </div>
  );
}

/* ───────────── 2. rule-group build chips ───────────── */

function Build() {
  const reduced = useReducedMotionSafe();
  const [built, setBuilt] = useState(false);
  return (
    <div className={d.paper}>
      <div className={d.head}>
        <h3 className={d.title}>One profile, up to five rule groups</h3>
        <button type="button" className={d.btn} aria-pressed={built} onClick={() => setBuilt(true)}>
          Build a profile
        </button>
        <button type="button" className={d.clear} onClick={() => setBuilt(false)} disabled={!built}>
          Reset
        </button>
      </div>
      <ul className={d.buildGrid} aria-label="Rule groups in a profile">
        {RULE_GROUPS.map((g, i) => (
          <li key={g.id} className={d.slotWrap}>
            <span className={d.slot} aria-hidden="true" />
            <motion.div
              className={`${d.rg} ${g.id === "odometer" ? d.rgOdo : ""}`}
              initial={false}
              animate={built ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : built
                    ? { type: "spring", stiffness: 320, damping: 22, delay: i * STAG.wide }
                    : { duration: 0.25, ease: EASE_UI }
              }
            >
              <span className={d.rgName}>{g.name}</span>
              <span className={d.rgDesc}>{g.desc}</span>
            </motion.div>
          </li>
        ))}
      </ul>
      <p className={d.buildMeta} aria-hidden="true">{built ? "A profile holds up to these five." : "An empty profile: five slots, nothing set."}</p>
      <div role="status" aria-live="polite" className={d.vh}>{built ? "Profile built with five rule groups." : "Profile reset."}</div>
    </div>
  );
}

/* ───────────── 3. principles tabs ───────────── */

function Principles() {
  const uid = useId();
  const reduced = useReducedMotionSafe();
  const [id, setId] = useState<string>(DEFINE.principles[0].id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = DEFINE.principles;
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [edge, setEdge] = useState<"none" | "start" | "end" | "both">("none");
  const measure = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const more = el.scrollWidth - el.clientWidth > 2;
    if (!more) return setEdge("none");
    const atStart = el.scrollLeft <= 2;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setEdge(atStart && atEnd ? "none" : atStart ? "end" : atEnd ? "start" : "both");
  }, []);
  useEffect(() => {
    measure();
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);
  const cur = list.find((p) => p.id === id)!;
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = list.length;
    let t = -1;
    if (e.key === "ArrowRight") t = (i + 1) % n;
    else if (e.key === "ArrowLeft") t = (i - 1 + n) % n;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = n - 1;
    if (t < 0) return;
    e.preventDefault();
    setId(list[t].id);
    const el = refs.current[t];
    el?.focus();
    el?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduced ? "auto" : "smooth" });
  };
  return (
    <div className={d.paper}>
      <div className={d.head}>
        <h3 className={d.title}>Three principles</h3>
        <span className="landing-label">What is built</span>
      </div>
      <p className={d.intro}>{DEFINE.principlesIntro}</p>
      <div ref={scrollRef} className={d.tabsScroll} data-edge={edge} onScroll={measure}>
        <LayoutGroup id={uid}>
          <div role="tablist" aria-label="Principles" className={d.tabs}>
            {list.map((p, i) => {
              const on = p.id === id;
              return (
                <button
                  key={p.id}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-t-${p.id}`}
                  aria-selected={on}
                  aria-controls={`${uid}-p`}
                  tabIndex={on ? 0 : -1}
                  className={d.tab}
                  onClick={() => setId(p.id)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  {p.name}
                  {on && <motion.span layoutId="pr-under" className={d.under} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }} aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>
      <div id={`${uid}-p`} role="tabpanel" aria-labelledby={`${uid}-t-${cur.id}`} tabIndex={0} className={d.panel}>
        <motion.div
          key={cur.id}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: EASE_UI }}
          style={{ display: "grid", gap: 12 }}
        >
          <p className={d.panelText}>{cur.text}</p>
          <span className={`${d.status} ${cur.status === "built" ? d.statusBuilt : d.statusDesigned}`}>
            {cur.status === "built" ? "Prototype or merged backend" : "Designed"}
          </span>
        </motion.div>
      </div>
    </div>
  );
}

/* ───────────── 4. scope tiles (on the night band) ───────────── */

function Scope() {
  const [showBuilt, setShowBuilt] = useState(false);
  return (
    <div>
      <div className={d.scopeBar}>
        <button type="button" className={d.btn} aria-pressed={showBuilt} onClick={() => setShowBuilt((v) => !v)}>
          Built vs not built
        </button>
        <p className={d.scopeHint}>Press to mark what exists in the prototype.</p>
      </div>
      <div className={d.tiles}>
        {DEFINE.scope.map((t) => (
          <article key={t.id} className={d.tile}>
            <h3 className={d.tileH}>{t.heading}</h3>
            {t.id === "in" && showBuilt ? (
              <ul key="built" className={d.builtList} aria-label="Built versus not built">
                {DEFINE.built.map((b) => (
                  <li key={b.name} className={d.builtRow}>
                    <span>{b.name}</span>
                    <span className={`${d.badge} ${b.state === "Prototype" ? d.badgeBuilt : d.badgeNot}`}>{b.state}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p key="text" className={`${d.tileP} ${t.id === "in" ? d.swapIn : ""}`}>{t.body}</p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Define() {
  return (
    <SectionShell
      id="define"
      tone="night"
      headline="A profile is written once, an assignment attaches it,|and *lower levels* win"
      prose={DEFINE.prose}
      wide={
        <div className={d.stack}>
          <Reveal><Lab /></Reveal>
          <Reveal><Build /></Reveal>
          <Reveal><Principles /></Reveal>
          <Reveal><Scope /></Reveal>
        </div>
      }
    >
      {null}
    </SectionShell>
  );
}
