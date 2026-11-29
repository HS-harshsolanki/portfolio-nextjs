"use client";

import { useEffect, useRef, useState } from "react";
import v from "./S04Sell.module.css";
import { useReducedMotionSafe } from "../motion";
import { SAMPLE_OUT, TONES, type Tone } from "./S04SellData";

const WAIT_MS = 400;
const WORD_MS = 40;

export default function S04SellBench() {
  const reduced = useReducedMotionSafe();
  const [tone, setTone] = useState<Tone>("warm");
  const [shown, setShown] = useState<number | null>(null); // null = show the full text
  const [waiting, setWaiting] = useState(false);
  const [said, setSaid] = useState("");
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const iv = useRef<ReturnType<typeof setInterval> | null>(null);
  const radios = useRef<(HTMLButtonElement | null)[]>([]);

  const stop = () => {
    if (t.current) clearTimeout(t.current);
    if (iv.current) clearInterval(iv.current);
    t.current = null;
    iv.current = null;
  };
  useEffect(() => stop, []);

  const pick = (id: Tone) => {
    stop();
    setTone(id);
    setSaid("");
    if (reduced) { setShown(null); setWaiting(false); setSaid(`${TONES.find((x) => x.id === id)?.label} description written.`); return; }
    const words = SAMPLE_OUT[id].description.split(" ").length;
    setShown(0);
    setWaiting(true);
    t.current = setTimeout(() => {
      setWaiting(false);
      let n = 0;
      iv.current = setInterval(() => {
        n += 1;
        setShown(n);
        if (n >= words) {
          stop();
          setShown(null);
          setSaid(`${TONES.find((x) => x.id === id)?.label} description written.`);
        }
      }, WORD_MS);
    }, WAIT_MS);
  };
  const onKey = (e: React.KeyboardEvent, k: number) => {
    const n = TONES.length;
    let to = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") to = (k + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") to = (k - 1 + n) % n;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = n - 1;
    if (to < 0) return;
    e.preventDefault();
    pick(TONES[to].id);
    radios.current[to]?.focus();
  };

  const out = SAMPLE_OUT[tone];
  const words = out.description.split(" ");
  const typing = shown !== null;
  const text = typing ? words.slice(0, shown).join(" ") : out.description;

  return (
    <div className={v.bench} id="demo-writer">
      <div className={v.radios} role="radiogroup" aria-label="Writer tone">
        {TONES.map((x, k) => (
          <button
            key={x.id}
            ref={(el) => { radios.current[k] = el; }}
            type="button"
            role="radio"
            aria-checked={tone === x.id}
            tabIndex={tone === x.id ? 0 : -1}
            className={v.radio}
            onClick={() => pick(x.id)}
            onKeyDown={(e) => onKey(e, k)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className={v.out} aria-busy={typing}>
        <p className={v.outT}>{waiting ? "Writing…" : out.title}</p>
        <p className={v.outD}>{waiting ? "" : text}{typing && !waiting ? <span className={v.caret} aria-hidden="true" /> : null}</p>
        <p className={v.outMeta}>Sample text, written by hand for this page. You can edit it, replace it or ignore it.</p>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{said}</p>
    </div>
  );
}
