// Shared building blocks for the case-study pages.
// Previously copy-pasted into each of the four pages; extracted here with
// identical markup so the rendered output is unchanged.

import type { ReactNode } from "react";

export function Cap({ children }: { children: ReactNode }) {
  return (
    <p className="text-2xs font-medium tracking-[0.12em] uppercase text-ink-secondary mb-4">
      {children}
    </p>
  );
}

export function SectionDivider() {
  return <hr className="border-t border-border-light my-10" />;
}

export function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-2xs font-medium tracking-[0.12em] uppercase text-ink-secondary mb-1.5">
        {label}
      </p>
      <p className="text-xs text-ink-primary leading-snug">{value}</p>
    </div>
  );
}

export function PrincipleRow({
  title,
  body,
  tag,
}: {
  title: string;
  body: string;
  tag?: string;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_88px] gap-x-8 gap-y-1.5 py-4 -mx-5 px-5 border-b border-border-light last:border-b-0 items-start hover:bg-surface-hover transition-colors duration-150">
      <p className="text-xs font-medium text-ink-primary leading-snug">{title}</p>
      <p className="text-xs text-ink-secondary leading-relaxed">{body}</p>
      {tag && (
        <p className="text-2xs font-medium tracking-[0.1em] uppercase text-ink-secondary lg:text-right pt-0.5">
          {tag}
        </p>
      )}
    </div>
  );
}

// `compact` narrows the middle column from 200px to 190px (used by the NICE page).
export function OutcomeRow({
  area,
  signal,
  outcome,
  compact = false,
}: {
  area: string;
  signal: string;
  outcome: string;
  compact?: boolean;
}) {
  return (
    <div
      className={
        compact
          ? "grid grid-cols-1 lg:grid-cols-[160px_190px_1fr] gap-x-8 gap-y-1 py-4 -mx-5 px-5 border-b border-border-light last:border-b-0 items-start hover:bg-surface-hover transition-colors duration-150"
          : "grid grid-cols-1 lg:grid-cols-[160px_200px_1fr] gap-x-8 gap-y-1 py-4 -mx-5 px-5 border-b border-border-light last:border-b-0 items-start hover:bg-surface-hover transition-colors duration-150"
      }
    >
      <p className="text-2xs font-medium tracking-[0.12em] uppercase text-ink-secondary pt-0.5">
        {area}
      </p>
      <p className="text-xs font-medium text-ink-primary leading-snug">{signal}</p>
      <p className="text-xs text-ink-secondary leading-relaxed">{outcome}</p>
    </div>
  );
}

// Wide, fixed-column tables scroll inside their own box on narrow screens
// instead of pushing the whole page sideways.
export function ScrollTable({
  children,
  label = "Scrollable table",
}: {
  children: ReactNode;
  label?: string;
}) {
  return (
    <div
      className="overflow-x-auto"
      tabIndex={0}
      role="region"
      aria-label={label}
    >
      <div className="min-w-[560px]">{children}</div>
    </div>
  );
}
