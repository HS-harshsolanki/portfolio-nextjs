"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import s from "./S06Consent.module.css";
import { EASE_UI, useReducedMotionSafe } from "../motion";
import { WARNINGS, containsPhone } from "./S06ConsentFilter";

// Obviously fake numbers, built from zeros.
const SAMPLES = [
  { label: "Plain digits", text: "call me 9000000001" },
  { label: "In words", text: "nine zero zero zero zero zero zero zero zero one" },
  { label: "Split in two", text: "my number starts 90000" },
  { label: "A price, fine", text: "Is ₹90,00,000 negotiable?" },
];

export default function S06ConsentChat() {
  const reduced = useReducedMotionSafe();
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<{ id: number; text: string }[]>([]);
  const [strikes, setStrikes] = useState(0);
  const [warn, setWarn] = useState("");
  const [shake, setShake] = useState(0);
  const id = useRef(0);
  const input = useRef<HTMLTextAreaElement>(null);
  const blocked = strikes >= 3;

  const send = () => {
    const t = text.trim();
    if (!t || blocked) return;
    if (containsPhone(t, msgs.map((m) => m.text))) {
      const n = Math.min(strikes + 1, 3) as 1 | 2 | 3;
      setStrikes(n);
      setWarn(WARNINGS[n]);
      setMsgs([]);
      setShake((k) => k + 1);
    } else {
      setWarn("");
      setMsgs((m) => [...m.slice(-7), { id: ++id.current, text: t }]);
    }
    setText("");
    input.current?.focus();
  };

  return (
    <div className={s.chatMain}>
      <div className={s.strikes} role="img" aria-label={`Warnings: ${strikes} of 3`}>
        {[1, 2, 3].map((n) => (
          <i key={n} data-on={strikes >= n || undefined} />
        ))}
        <span aria-hidden="true">{strikes}/3 warnings</span>
      </div>
      <motion.div
        key={shake}
        className={s.thread}
        animate={shake && !reduced ? { x: [0, -8, 8, -6, 6, -3, 0] } : { x: 0 }}
        transition={{ duration: 0.35, ease: EASE_UI }}
      >
        {msgs.length === 0 && <p className={s.empty}>{strikes > 0 ? "Conversation cleared." : "No messages yet."}</p>}
        <AnimatePresence initial={false}>
          {msgs.map((m) => (
            <motion.p key={m.id} className={s.bubble} initial={reduced ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease: EASE_UI }}>
              {m.text}
            </motion.p>
          ))}
        </AnimatePresence>
      </motion.div>
      <div className={s.alertSlot} role="alert" data-on={warn ? "true" : undefined}>{warn}</div>
      <label className="sr-only" htmlFor="s06-chat">Sample chat message</label>
      <div className={s.compose}>
        <textarea
          id="s06-chat"
          ref={input}
          className={s.ta}
          rows={2}
          maxLength={200}
          value={text}
          disabled={blocked}
          placeholder={blocked ? "Restricted" : "Type a message, or press a sample"}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
        />
        <button type="button" className={s.act} onClick={send} disabled={blocked || !text.trim()}>Send</button>
      </div>
      <div className={s.samples} role="group" aria-label="Sample messages">
        {SAMPLES.map((x) => (
          <button key={x.label} type="button" className={s.chipBtn} disabled={blocked} onClick={() => { setText(x.text); input.current?.focus(); }}>
            {x.label}
          </button>
        ))}
        <button type="button" className={s.ghostBtn} onClick={() => { setStrikes(0); setMsgs([]); setWarn(""); setText(""); }}>Reset</button>
      </div>
      <p className={s.cap}>The real filter checks 21 ways of writing a number, from spaced digits to number words. This sample covers a few, and nothing is stored.</p>
    </div>
  );
}
