"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionShell from "../SectionShell";
import c from "./S09AiBuild.module.css";
import s from "../chapternew.module.css";
import { SampleStamp } from "../Desk";
import { RevealGroup, RevealItem, CountUp, useInViewOnce } from "../motionKit";
import { EASE_UI, T, useReducedMotionSafe } from "../motion";
import { ATTEMPTS, GATE_CHECKS, NOTES, RULES, TALLY } from "./S09AiBuildData";

const TICK_MS = 120;

function Count() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInViewOnce(ref, 0.5);
  const reduced = useReducedMotionSafe();
  const pct = (TALLY.withClaude / TALLY.total) * 100;
  return (
    <div ref={ref} className={c.count}>
      <p className={c.fig}>
        <span>
          <b><CountUp value={TALLY.withClaude} duration={1200} /></b> of {TALLY.total}
        </span>
        <small>changes were paired with Claude</small>
      </p>
      <div className={c.bar} aria-hidden="true">
        <motion.span
          className={c.fill}
          style={{ width: `${pct}%` }}
          initial={false}
          animate={{ scaleX: seen || reduced ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 1.2, ease: EASE_UI }}
        />
        <motion.span
          className={c.rest}
          style={{ left: `${pct}%` }}
          initial={false}
          animate={{ opacity: seen || reduced ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.2, delay: reduced ? 0 : 1.2 }}
        />
      </div>
    </div>
  );
}

/** Pick a rule, press its button, watch the rule hold. Sample demo, nothing is sent anywhere. */
function Gate() {
  const reduced = useReducedMotionSafe();
  const [id, setId] = useState(ATTEMPTS[0].id);
  const [ticks, setTicks] = useState(0); // 0..GATE_CHECKS.length
  const [state, setState] = useState<"idle" | "running" | "done">("idle");
  const timers = useRef<number[]>([]);
  const clear = () => { timers.current.forEach(window.clearTimeout); timers.current = []; };
  useEffect(() => clear, []);

  const attempt = ATTEMPTS.find((a) => a.id === id)!;
  const rule = RULES.find((r) => r.id === id)!;

  const pick = (next: string) => {
    if (next === id) return;
    clear();
    setId(next);
    setTicks(0);
    setState("idle");
  };

  const run = useCallback(() => {
    clear();
    if (attempt.id !== "gate" || reduced) {
      setTicks(attempt.id === "gate" ? GATE_CHECKS.length : 0);
      setState("done");
      return;
    }
    setState("running");
    setTicks(0);
    GATE_CHECKS.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => {
        setTicks(i + 1);
      }, TICK_MS * (i + 1)));
    });
    timers.current.push(window.setTimeout(() => setState("done"), TICK_MS * GATE_CHECKS.length + 450));
  }, [attempt.id, reduced]);

  const tone = state === "done" ? (attempt.blocked ? "blocked" : "pass") : "idle";

  return (
    <div className={`${s.card} ${s.cardDk} ${c.demo}`}>
      <SampleStamp />
      <p className={s.cardHead}>Try it against the rules</p>
      <div className={c.demoGrid}>
        <ul className={c.rules} aria-label="Rules Claude worked under">
          {RULES.map((r) => {
            const on = r.id === id;
            return (
              <li key={r.id}>
                <button type="button" className={`${c.rule} ${on ? c.ruleOn : ""}`} aria-pressed={on} onClick={() => pick(r.id)}>
                  <span className={c.ruleTitle}>{r.title}</span>
                  <span className={c.ruleBody}>{r.body}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className={c.stage}>
          <p className={c.stageRule}>{rule.title}</p>
          <button type="button" className={`${s.pill} ${c.run}`} onClick={run} disabled={state === "running"}>
            {attempt.run}
          </button>
          <ol className={c.checks} aria-label="Quality gate checks">
            {GATE_CHECKS.map((g, i) => {
              const done = attempt.id === "gate" && i < ticks;
              return (
                <li key={g} className={`${c.check} ${done ? c.checkOn : ""}`}>
                  <motion.span
                    className={c.tick}
                    aria-hidden="true"
                    initial={false}
                    animate={{ scale: done ? 1 : 0.6, opacity: done ? 1 : 0.35 }}
                    transition={{ duration: reduced ? 0 : T.lift }}
                  >
                    {done ? "✓" : ""}
                  </motion.span>
                  {g}
                  <span className="sr-only">{done ? ": passed" : ": not run"}</span>
                </li>
              );
            })}
          </ol>
          <p key={state} role="status" className={`${c.result} ${c[tone]}`}>
            {state === "done" ? attempt.result : state === "running" ? "Running the checks." : "Press the button to see what the rule does."}
          </p>
        </div>
      </div>
    </div>
  );
}

function Proof() {
  return (
    <div className={c.proof}>
      <p className={c.tests}>
        <b><CountUp value={TALLY.tests} duration={900} delay={200} /></b>
        <small>end-to-end tests</small>
      </p>
      <p className={c.lede}>They drive the product the way a person would, so a fast change cannot quietly break posting, search or consent.</p>
    </div>
  );
}

/** 06: built with AI. Counts, a hands-on rules gate, the proof. */
export default function S09AiBuild() {
  return (
    <SectionShell
      id="ai-build"
      tone="night"
      prose={["I paired with Claude on almost every change. What made it work was the setup: rules it had to follow, and checks that caught what it missed."]}
    >
      <RevealGroup className={c.stack}>
        <RevealItem i={0}><Count /></RevealItem>
        <RevealItem i={1}><Gate /></RevealItem>
        <RevealItem i={2}>
          <div className={c.closing}>
            <Proof />
            <div className={c.notes}>
              {NOTES.map((n) => <p key={n}>{n}</p>)}
            </div>
          </div>
        </RevealItem>
      </RevealGroup>
    </SectionShell>
  );
}
