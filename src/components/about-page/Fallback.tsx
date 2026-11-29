import type { ReactNode } from "react";

// Intentional illustrated stand-ins for the photo slots, used until a real photo is
// dropped in. Flat ink drawings in the page palette (currentColor = ink, or cream on
// dark frames, plus one vermilion accent), composed around the centre so any crop works.
const L = { stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" } as const;
const F = (o: number) => ({ fill: "currentColor", fillOpacity: o });

const ART: Record<number, ReactNode> = {
  1: (
    <>
      <rect x="170" y="60" width="260" height="250" rx="6" {...L} />
      <path d="M300 60V310M170 185H430" {...L} strokeOpacity={0.4} />
      <circle cx="300" cy="190" r="52" {...F(0.12)} {...L} />
      <path d="M170 400C176 320 230 286 300 286S424 320 430 400Z" {...F(0.2)} {...L} />
      <circle cx="456" cy="104" r="16" fill="#e4572e" />
    </>
  ),
  3: (
    <>
      <path d="M220 400V150a80 80 0 0 1 160 0V400" {...F(0.1)} {...L} />
      <path d="M300 70V400" {...L} strokeOpacity={0.35} />
      <path d="M452 400v-62h44v62" {...F(0.14)} {...L} />
      <path d="M470 316c0-14 12-14 12-28" {...L} stroke="#e4572e" />
      <circle cx="268" cy="262" r="5" fill="#e4572e" />
    </>
  ),
  4: (
    <>
      <rect x="150" y="90" width="300" height="230" rx="8" {...F(0.08)} {...L} />
      <path d="M300 90V320" {...L} strokeOpacity={0.5} />
      <path d="M180 140h90M180 170h70M180 200h80" {...L} strokeOpacity={0.5} />
      <path d="M330 250l30-60 30 40 24-30 20 50" {...L} stroke="#e4572e" />
      <rect x="338" y="120" width="52" height="38" rx="3" {...L} />
      <path d="M470 330l70-120" {...L} strokeWidth={5} />
      <path d="M470 330l-8 18 22-8Z" fill="#e4572e" />
    </>
  ),
  5: (
    <>
      <rect x="130" y="70" width="340" height="200" rx="6" {...F(0.05)} {...L} />
      <path d="M170 120h120M170 150h80M330 120l30 50 30-50M180 210c30-30 60 30 90 0s60 20 90 0" {...L} />
      <path d="M170 190h50" {...L} stroke="#e4572e" />
      <circle cx="200" cy="330" r="26" {...F(0.18)} {...L} />
      <path d="M150 400c4-50 24-66 50-66s46 16 50 66Z" {...F(0.18)} {...L} />
      <circle cx="420" cy="334" r="22" {...F(0.12)} {...L} />
      <path d="M376 400c4-44 20-58 44-58s40 14 44 58Z" {...F(0.12)} {...L} />
    </>
  ),
  6: (
    <>
      <path d="M0 330h600" {...L} />
      <path d="M60 330V160h110v170M200 330V110h100v220M330 330V190h90v140M440 330V140h110v190" {...F(0.1)} {...L} />
      <path d="M90 190h20M90 230h20M230 150h20M230 190h20M230 230h20M470 180h20M470 220h20" {...L} strokeOpacity={0.5} />
      <path d="M0 372h90M150 372h90M300 372h90M450 372h90" {...L} strokeOpacity={0.4} />
      <circle cx="380" cy="150" r="30" {...F(0.2)} {...L} />
      <path d="M380 180v38" {...L} />
      <rect x="250" y="292" width="64" height="26" rx="8" fill="#e4572e" />
    </>
  ),
  7: (
    <>
      <path d="M130 120h190a16 16 0 0 1 16 16v74a16 16 0 0 1-16 16H220l-40 36v-36h-50a16 16 0 0 1-16-16v-74a16 16 0 0 1 16-16Z" {...F(0.08)} {...L} />
      <path d="M170 160h120M170 190h80" {...L} />
      <path d="M390 220h110a16 16 0 0 1 16 16v60a16 16 0 0 1-16 16h-34v32l-34-32h-42a16 16 0 0 1-16-16v-60a16 16 0 0 1 16-16Z" fill="#e4572e" fillOpacity={0.9} {...L} />
    </>
  ),
  8: (
    <>
      <path d="M200 270v-60a100 100 0 0 1 200 0v60" {...L} strokeWidth={4} />
      <rect x="170" y="240" width="56" height="100" rx="26" {...F(0.2)} {...L} />
      <rect x="374" y="240" width="56" height="100" rx="26" fill="#e4572e" {...L} />
      <path d="M262 150c20-18 56-18 76 0" {...L} strokeOpacity={0.45} />
      <path d="M244 120c36-34 76-34 112 0" {...L} strokeOpacity={0.25} />
    </>
  ),
  9: (
    <>
      <path d="M0 330h600M300 330V290" {...L} />
      <ellipse cx="240" cy="170" rx="62" ry="82" transform="rotate(-24 240 170)" {...F(0.06)} {...L} strokeWidth={4} />
      <path d="M210 110l62 120M185 140l66 100M236 98l62 112M184 190l44 56" {...L} strokeOpacity={0.4} transform="rotate(0)" />
      <path d="M268 244l66 100" {...L} strokeWidth={6} />
      <path d="M440 120l-18 44h36Z" fill="#e4572e" />
      <circle cx="440" cy="112" r="10" {...F(0.3)} {...L} />
      <path d="M404 200c16-22 44-34 70-30" {...L} strokeDasharray="2 8" />
    </>
  ),
  10: (
    <>
      <path d="M0 340h600" {...L} />
      <path d="M470 340V220M500 340V220M530 340V220" {...L} strokeWidth={4} />
      <path d="M466 214h70" {...L} strokeWidth={4} />
      <rect x="210" y="130" width="46" height="200" rx="16" transform="rotate(28 233 230)" {...F(0.15)} {...L} />
      <circle cx="380" cy="300" r="26" fill="#e4572e" />
      <path d="M364 292c8 8 24 8 32 0" {...L} stroke="#f7f7ef" strokeWidth={2} />
    </>
  ),
  11: (
    <>
      <rect x="150" y="60" width="300" height="250" rx="22" {...L} strokeWidth={4} />
      <rect x="168" y="78" width="264" height="214" rx="12" {...F(0.05)} {...L} strokeOpacity={0.4} />
      <path d="M168 250l60-50 50 30 56-60 98 70v52H168Z" {...F(0.15)} {...L} />
      <circle cx="372" cy="140" r="26" fill="#e4572e" />
      <path d="M150 310h300l20 40H130Z" {...F(0.1)} {...L} />
    </>
  ),
  12: (
    <>
      <path d="M170 110h260v62a18 18 0 0 0 0 36v62H170v-62a18 18 0 0 0 0-36Z" {...F(0.08)} {...L} />
      <path d="M350 110v200" {...L} strokeDasharray="3 9" />
      <path d="M208 160h100M208 196h70M208 232h86" {...L} strokeOpacity={0.55} />
      <circle cx="390" cy="210" r="14" fill="#e4572e" />
    </>
  ),
  13: (
    <>
      <path d="M0 320h600" {...L} />
      <path d="M20 320V240h60v80M96 320V170h70v150M182 320V220h54v80M250 320V130h80v190M346 320V210h60v110M420 320V160h70v160M506 320V250h74v70" {...F(0.12)} {...L} />
      <path d="M270 170h14M270 200h14M270 230h14M440 190h14M440 220h14M116 200h14M116 230h14" {...L} strokeOpacity={0.45} />
      <circle cx="120" cy="86" r="30" fill="#e4572e" />
      <path d="M0 360h600" {...L} strokeOpacity={0.3} />
    </>
  ),
};

export default function Fallback({ n }: { n: number }) {
  const art = ART[n];
  if (!art) return null;
  return (
    <svg
      viewBox="0 0 600 400"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className="absolute inset-0 h-full w-full"
      style={{ color: "var(--fb, #252222)" }}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="600" height="400" fill="#e4572e" fillOpacity={0.06} />
      {art}
    </svg>
  );
}
