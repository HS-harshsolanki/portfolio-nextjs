/**
 * A small phone-number check for the sample chat. Runs only in the visitor's browser.
 * Nothing is sent anywhere.
 */

const ENGLISH: Record<string, string> = { zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9" };

const DIGIT_BLOCKS: [number, number][] = [
  [0x0966, 0x096f], // Devanagari
  [0xff10, 0xff19], // Full-width
  [0x0660, 0x0669], // Arabic-Indic
];

function normaliseDigits(text: string): string {
  let out = "";
  for (const ch of text.replace(/[\u200b-\u200d\u2060\ufeff]/g, "")) {
    const cp = ch.codePointAt(0) ?? 0;
    const blk = DIGIT_BLOCKS.find(([a, b]) => cp >= a && cp <= b);
    out += blk ? String(cp - blk[0]) : ch;
  }
  return out;
}

/** Digit stream from one chunk of text. Non-digit words end a run (marked with "|"). */
function digitStream(text: string): string {
  const cleaned = normaliseDigits(text).replace(/(?:₹|rs\.?|inr)\s*[\d,.]+/gi, " | ");
  const tokens = cleaned.split(/[^A-Za-z0-9]+/).filter(Boolean);
  let out = "";
  for (const tok of tokens) {
    const w = tok.toLowerCase();
    if (ENGLISH[w] !== undefined) out += ENGLISH[w];
    else if (/^\d+$/.test(tok)) out += tok;
    else out += "|";
  }
  return out;
}

/** True when the text, joined with the last few kept messages, holds an Indian mobile number. */
export function containsPhone(text: string, recent: string[] = []): boolean {
  const joined = [...recent.slice(-3), text].join(" ");
  return digitStream(joined).split("|").some((run) => /[6-9]\d{9}/.test(run));
}

export const WARNINGS: Record<1 | 2 | 3, string> = {
  1: "Phone numbers can't be shared in chat. Use contact sharing instead. The conversation was cleared.",
  2: "Phone number spotted again. One more and chat is restricted.",
  3: "Chat is restricted after the third attempt. Only an admin can lift it.",
};
