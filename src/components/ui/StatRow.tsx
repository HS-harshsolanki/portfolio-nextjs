import type { Stat } from "@/types";

interface StatRowProps {
  stats: Stat[];
  size?: "sm" | "lg";
  dark?: boolean;
}

export default function StatRow({ stats, size = "lg", dark = false }: StatRowProps) {
  const numClass =
    size === "lg"
      ? "text-4xl font-extralight text-ink-primary"
      : "text-2xl font-extralight text-ink-primary";

  const labelClass = dark
    ? "text-2xs text-ink-inverse-3 uppercase tracking-[0.1em]"
    : "text-2xs text-ink-secondary uppercase tracking-[0.1em]";

  const numDarkClass = dark ? "text-ink-inverse" : "";

  return (
    <div className="flex flex-wrap gap-10">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-1">
          <span className={`${numClass} ${numDarkClass}`}>{stat.value}</span>
          <span className={labelClass}>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
