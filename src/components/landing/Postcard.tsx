"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotion } from "./useReducedMotionSafe";

// Contact as a postcard. The contact side is what the server renders (and what no-JS and
// reduced-motion visitors get). With motion on, a card that starts below the fold shows its
// picture side first and turns over to the contact side as it scrolls in.
const EMAIL = "harsh.solanki17@gmail.com";
const PHONE_DISPLAY = "+91 73503 61070";
const PHONE_TEL = "+917350361070";
const LINKEDIN = "https://www.linkedin.com/in/harshsolanki-hs/";
const RESUME = "/HarshSolanki_Resume.pdf";

const PILL =
  "inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full border-2 border-night px-4 font-sans text-[11px] font-bold uppercase tracking-[0.12em] transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion";
const PILL_OUT = `${PILL} text-night [@media(hover:hover)]:hover:bg-night/[0.08]`;
const PILL_INK = `${PILL} bg-night text-cream [@media(hover:hover)]:hover:bg-[#3a3535]`;

function Row({
  label,
  value,
  copyText,
  href,
  action,
  external,
  copied,
  onCopy,
}: {
  label: string;
  value: string;
  copyText?: string;
  href: string;
  action: string;
  external?: boolean;
  copied: boolean;
  onCopy?: () => void;
}) {
  return (
    <li className="flex flex-wrap items-end justify-between gap-x-5 gap-y-3 py-4">
      <div className="min-w-0">
        <p className="landing-label text-[11px] text-night/60">{label}</p>
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="mt-1 block font-serif text-[clamp(18px,1.7vw,23px)] leading-tight [overflow-wrap:anywhere] underline decoration-night/20 decoration-1 underline-offset-[6px] [@media(hover:hover)]:hover:decoration-vermilion"
        >
          {value}
        </a>
      </div>
      <div className="flex shrink-0 gap-2">
        {copyText && onCopy ? (
          <button type="button" onClick={onCopy} className={PILL_OUT} aria-label={`Copy ${label.toLowerCase()}`}>
            {copied ? "Copied ✓" : "Copy"}
          </button>
        ) : null}
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={PILL_INK}>
          {action}
        </a>
      </div>
    </li>
  );
}

/** A postage stamp that is the résumé download: perforated edge, the site's ridge and sun. */
function ResumeStamp() {
  return (
    <a
      href={RESUME}
      download
      aria-label="Download my résumé (PDF)"
      className="group relative block w-[118px] shrink-0 rotate-[3deg] transition-transform duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion [@media(hover:hover)]:hover:rotate-0 [@media(hover:hover)]:hover:-translate-y-1"
    >
      <svg viewBox="0 0 118 142" className="block h-auto w-full" aria-hidden="true">
        {/* the cream dashes on the edge read as perforation holes */}
        <rect x="4" y="4" width="110" height="134" fill="#E4572E" stroke="#F7F7EF" strokeWidth={7} strokeDasharray="0 10" strokeLinecap="round" />
        <rect x="12" y="12" width="94" height="118" fill="none" stroke="#F7F7EF" strokeOpacity={0.8} strokeWidth={1.4} />
        <circle cx="80" cy="36" r="10" fill="#F7F7EF" />
        <path d="M14 82 L38 58 L52 70 L70 50 L104 80 V86 H14 Z" fill="#F7F7EF" fillOpacity={0.9} />
        <text x="59" y="108" textAnchor="middle" fill="#F7F7EF" style={{ font: "700 13px var(--font-lato), sans-serif", letterSpacing: "0.16em" }}>RÉSUMÉ</text>
        <text x="59" y="124" textAnchor="middle" fill="#F7F7EF" fillOpacity={0.9} style={{ font: "700 10px var(--font-lato), sans-serif", letterSpacing: "0.16em" }}>PDF ↓</text>
      </svg>
    </a>
  );
}

function Postmark() {
  return (
    <svg viewBox="0 0 190 96" className="pointer-events-none absolute right-[86px] top-[18px] w-[170px] text-night" aria-hidden="true">
      <circle cx="140" cy="48" r="38" fill="none" stroke="currentColor" strokeOpacity={0.45} strokeWidth={2} />
      <circle cx="140" cy="48" r="30" fill="none" stroke="currentColor" strokeOpacity={0.3} strokeWidth={1.2} />
      <text x="140" y="45" textAnchor="middle" fill="currentColor" fillOpacity={0.55} style={{ font: "700 10px var(--font-lato), sans-serif", letterSpacing: "0.14em" }}>PUNE</text>
      <text x="140" y="59" textAnchor="middle" fill="currentColor" fillOpacity={0.55} style={{ font: "700 8px var(--font-lato), sans-serif", letterSpacing: "0.14em" }}>INDIA</text>
      {[30, 42, 54, 66].map((y) => (
        <path key={y} d={`M4 ${y} q12 -6 24 0 t24 0 t24 0 t24 0`} fill="none" stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.6} />
      ))}
    </svg>
  );
}

export default function Postcard() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [side, setSide] = useState<"back" | "front">("back");
  const [armed, setArmed] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (reduced) {
      setSide("back");
      setArmed(false);
      return;
    }
    const el = ref.current;
    if (el && el.getBoundingClientRect().top > window.innerHeight * 0.85) {
      setSide("front");
      setArmed(true);
    }
  }, [reduced]);
  useEffect(() => {
    if (!armed || !inView) return;
    const id = window.setTimeout(() => setSide("back"), 220);
    return () => window.clearTimeout(id);
  }, [armed, inView]);

  const copy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).then(
      () => {
        setCopied(key);
        window.setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
      },
      () => {}
    );
  };

  return (
    <div ref={ref} className="mx-auto w-full max-w-[960px] [perspective:1800px]">
      <motion.div
        className="relative [transform-style:preserve-3d]"
        initial={false}
        animate={{ rotateY: side === "back" ? 0 : 180 }}
        transition={side === "front" || reduced ? { duration: 0 } : { duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* contact side */}
        <div
          className="relative grid gap-7 rounded-[16px] border-2 border-night bg-cream p-5 text-left text-night shadow-[6px_6px_0_#252222] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] sm:p-8 md:grid-cols-[1.6fr_2px_1fr] md:gap-10 md:p-10"
          inert={side === "front" ? ("" as unknown as boolean) : undefined}
        >
          <div className="min-w-0">
            <p className="landing-label mb-3 text-vermilion">Say hello</p>
            <ul className="border-y border-night/15 [&>li+li]:border-t [&>li+li]:border-night/15">
              <Row label="Email" value={EMAIL} copyText={EMAIL} href={`mailto:${EMAIL}`} action="Write" copied={copied === "email"} onCopy={() => copy("email", EMAIL)} />
              <Row label="Phone" value={PHONE_DISPLAY} copyText={PHONE_DISPLAY} href={`tel:${PHONE_TEL}`} action="Call" copied={copied === "phone"} onCopy={() => copy("phone", PHONE_DISPLAY)} />
              <Row label="LinkedIn" value="in/harshsolanki-hs" href={LINKEDIN} action="Open ↗" external copied={false} />
            </ul>
            <p className="sr-only" role="status" aria-live="polite">
              {copied === "email" ? "Email address copied" : copied === "phone" ? "Phone number copied" : ""}
            </p>
          </div>
          <span aria-hidden="true" className="hidden self-stretch rounded-full bg-night/80 md:block" />
          <div className="relative flex min-w-0 flex-col">
            <div className="relative flex justify-end">
              <Postmark />
              <ResumeStamp />
            </div>
            <address className="mt-8 not-italic md:mt-auto">
              {["Harsh Solanki", "Lead Product Designer", "Pune, India"].map((l, i) => (
                <p key={l} className={`border-b border-dotted border-night/40 pb-1.5 pt-3 font-serif leading-tight ${i === 0 ? "text-[clamp(22px,2.4vw,30px)]" : "text-[clamp(17px,1.7vw,21px)] text-night/80"}`}>
                  {l}
                </p>
              ))}
            </address>
            <p className="mt-4 font-sans text-[13px] leading-snug text-night/70">
              Open to Design Director, Principal and Lead roles in Pune. The stamp is my résumé.
            </p>
          </div>
        </div>

        {/* picture side: what the card shows before it turns over */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden rounded-[16px] border-2 border-night bg-cream shadow-[6px_6px_0_#252222] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)]"
        >
          <svg viewBox="0 0 960 520" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
            <rect width="960" height="520" fill="#E4572E" fillOpacity={0.06} />
            <circle cx="720" cy="170" r="64" fill="#E4572E" />
            <path d="M0 330 L110 280 L240 306 L370 236 L510 272 L640 214 L770 258 L960 226 V520 H0 Z" fill="#252222" fillOpacity={0.07} />
            <path d="M0 380 L140 330 L270 356 L410 290 L540 330 L690 282 L830 320 L960 300 V520 H0 Z" fill="#252222" fillOpacity={0.14} />
            <path d="M0 440 L120 400 L300 424 L460 370 L620 404 L730 356 L800 352 L860 326 L880 326 L960 350 V520 H0 Z" fill="#252222" fillOpacity={0.26} stroke="#252222" strokeWidth={3} strokeLinejoin="round" />
          </svg>
          <div className="absolute left-6 top-6 text-left text-night sm:left-10 sm:top-10">
            <p className="landing-label text-night/65">Greetings from</p>
            <p className="font-serif text-[clamp(64px,11vw,150px)] italic leading-[0.95] tracking-[-0.03em]">Pune</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
