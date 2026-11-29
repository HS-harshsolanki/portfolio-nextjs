import { roughLine, roughRect } from "./rough";

// A hand-inked interface "card". Eight layouts, all drawn from simple strokes
// (own artwork). `variant` picks the layout, `seed` the wobble.
const W = 120;
const H = 160;

function Lines({ rows, seed }: { rows: [number, number, number, number][]; seed: number }) {
  return (
    <>
      {rows.map(([x1, y, x2, o], i) => (
        <path
          key={i}
          d={roughLine(x1, y, x2, y, seed + i, 1)}
          strokeWidth={2.2}
          strokeLinecap="round"
          opacity={o}
        />
      ))}
    </>
  );
}

export default function InkCard({
  variant,
  seed = 1,
  className = "",
}: {
  variant: number;
  seed?: number;
  className?: string;
}) {
  const v = variant % 8;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {/* paper */}
      <path d={roughRect(W, H, seed, 1.4)} className="fill-cream" strokeWidth={2.4} />
      {/* second, lighter pass: the "ink" doubling */}
      <path d={roughRect(W, H, seed + 40, 2.2)} strokeWidth={1} opacity={0.35} />

      {v === 0 && (
        <>
          <rect x="14" y="16" width="92" height="14" rx="4" strokeWidth={1.6} />
          <Lines seed={seed} rows={[[14, 48, 100, 1], [14, 60, 84, 0.8], [14, 72, 92, 0.8]]} />
          <rect x="14" y="116" width="46" height="20" rx="10" className="fill-vermilion" stroke="none" />
        </>
      )}
      {v === 1 && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={18 + i * 22} y={110 - [34, 58, 44, 74][i]} width="14" height={[34, 58, 44, 74][i]} rx="3" strokeWidth={1.8} className={i === 3 ? "fill-vermilion" : ""} />
          ))}
          <Lines seed={seed} rows={[[14, 24, 70, 1], [14, 128, 106, 0.6]]} />
        </>
      )}
      {v === 2 && (
        <>
          <circle cx="32" cy="36" r="14" strokeWidth={2} />
          <Lines seed={seed} rows={[[54, 30, 104, 1], [54, 44, 92, 0.7], [14, 76, 106, 0.5], [14, 92, 96, 0.8], [14, 106, 80, 0.8]]} />
        </>
      )}
      {v === 3 && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={14 + (i % 2) * 48} y={16 + Math.floor(i / 2) * 60} width="44" height="52" rx="6" strokeWidth={1.8} className={i === 1 ? "fill-vermilion" : ""} />
          ))}
          <Lines seed={seed} rows={[[14, 142, 80, 0.8]]} />
        </>
      )}
      {v === 4 && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <path d={roughLine(14, 24 + i * 22, 106, 24 + i * 22, seed + i, 0.8)} strokeWidth={1.4} opacity={0.6} />
              <path d={roughLine(18, 14 + i * 22, 44, 14 + i * 22, seed + 9 + i, 0.8)} strokeWidth={2.2} strokeLinecap="round" />
              <path d={roughLine(70, 14 + i * 22, 100, 14 + i * 22, seed + 19 + i, 0.8)} strokeWidth={2.2} strokeLinecap="round" opacity={0.6} />
            </g>
          ))}
          <circle cx="98" cy="142" r="5" className="fill-vermilion" stroke="none" />
        </>
      )}
      {v === 5 && (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Lines seed={seed + i} rows={[[14, 34 + i * 38, 62, 1]]} />
              <rect x="74" y={24 + i * 38} width="32" height="18" rx="9" strokeWidth={1.8} className={i === 1 ? "fill-vermilion" : ""} />
              <circle cx={i === 1 ? 97 : 83} cy={33 + i * 38} r="6" className="fill-cream" strokeWidth={1.6} />
            </g>
          ))}
        </>
      )}
      {v === 6 && (
        <>
          <Lines seed={seed} rows={[[14, 24, 56, 1]]} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x="14" y={38 + i * 28} width="92" height="20" rx="5" strokeWidth={1.6} />
          ))}
          <rect x="14" y="128" width="92" height="20" rx="10" className="fill-night" stroke="none" />
        </>
      )}
      {v === 7 && (
        <>
          <Lines seed={seed} rows={[[14, 24, 70, 1]]} />
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 5 }).map((__, c) => (
              <circle
                key={`${r}-${c}`}
                cx={22 + c * 19}
                cy={50 + r * 19}
                r={r === 2 && c === 3 ? 6.5 : 2.4}
                className={r === 2 && c === 3 ? "fill-vermilion" : "fill-current"}
                stroke="none"
                opacity={r === 2 && c === 3 ? 1 : 0.55}
              />
            ))
          )}
        </>
      )}
    </svg>
  );
}
