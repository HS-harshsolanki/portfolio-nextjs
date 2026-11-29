"use client";

import { useId, useState } from "react";
import s from "../bpcore.module.css";
import SectionShell from "../SectionShell";
import { Plate, Reveal } from "../Desk";
import { SHOTS } from "../data";
import l from "./learn.module.css";

const HERO_LINES = [
  "Learn and develop.",
  "No matter where you are in your career path, you'll find resources and training to expand your expertise.",
];
const ASK = "What do you want to do?";

interface Intent {
  id: string;
  title: string;
  text: string;
  btn: string;
  isNew?: boolean;
}

const INTENTS: Intent[] = [
  { id: "sustainable", title: "Learn about sustainable design", text: "Discover how to embed sustainability in your work with online, group and hands-on courses.", btn: "Explore courses" },
  { id: "skills", title: "Develop and grow your skills", text: "Own your career with dedicated tools and resources to move you forwards.", btn: "Grow at bp" },
  { id: "community", title: "Get involved in our community", text: "Connect with teams around the world, share ideas and plug into our design guild.", btn: "Connect with designers" },
  { id: "new", title: "New to bp?", text: "Welcome onboard! Let's get you settled in and ready to start work.", btn: "Get set up", isNew: true },
];

const SUPPORT = [
  { title: "Speak our language", text: "Get up to speed with the different terms used at bp with our design glossary.", btn: "Browse glossary" },
  { title: "Understand our acronyms", text: "Navigate through our most common abbreviations and acronyms.", btn: "See acronyms" },
  { title: "Browse popular bp sites", text: "Find quick links to our most used sites and resources.", btn: "Go to helpful links" },
];

function IntentRow({ it, open, onToggle }: { it: Intent; open: boolean; onToggle: () => void }) {
  const uid = useId();
  const bid = `${uid}-b`;
  const pid = `${uid}-p`;
  return (
    <li className={[s.card, l.item, it.isNew && l.itemNew, open && l.open].filter(Boolean).join(" ")}>
      <h3 className={l.head}>
        <button type="button" id={bid} className={l.trig} aria-expanded={open} aria-controls={pid} onClick={onToggle}>
          <span>{it.title}</span>
          <span className={l.plus} aria-hidden="true" />
        </button>
      </h3>
      <div className={l.panelWrap} id={pid} role="region" aria-labelledby={bid}>
        <div className={l.panel}>
          <div className={l.panelIn}>
            <p className={l.say}>{it.text}</p>
            <span className={l.btnChip}>{it.btn}</span>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Learn() {
  const [openIds, setOpenIds] = useState<string[]>(["sustainable"]);
  const toggle = (id: string) => setOpenIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <SectionShell
      id="learn"
      headline="The Learn page asks what you *want to do*."
    >
      <Reveal className={l.hero}>
        {HERO_LINES.map((t) => (
          <p key={t} className={l.heroLine}>{t}</p>
        ))}
        <p className={l.ask}>{ASK}</p>
      </Reveal>

      <Reveal as="ul" className={l.intents}>
        {INTENTS.map((it) => (
          <IntentRow key={it.id} it={it} open={openIds.includes(it.id)} onToggle={() => toggle(it.id)} />
        ))}
      </Reveal>

      <Reveal>
        <details
          className={l.more}
          onToggle={() => {
            if (typeof window !== "undefined") window.dispatchEvent(new Event("resize"));
          }}
        >
          <summary className={l.sum}>
            <span>Open the support rows</span>
            <span className={l.arrow} aria-hidden="true" />
          </summary>
          <div className={l.moreBody}>
            <ul className={l.support}>
              {SUPPORT.map((c) => (
                <li key={c.title} className={`${s.card} ${l.sCard}`}>
                  <h3 className={l.sTitle}>{c.title}</h3>
                  <p className={l.sText}>{c.text}</p>
                  <span className={l.btnChip}>{c.btn}</span>
                </li>
              ))}
            </ul>
            <div style={{ maxWidth: `${Math.round((360 * SHOTS.learn.w) / SHOTS.learn.h)}px`, marginInline: "auto" }}>
              <Plate shot={SHOTS.learn} caption="Helix, Learn and develop." />
            </div>
          </div>
        </details>
      </Reveal>
    </SectionShell>
  );
}
