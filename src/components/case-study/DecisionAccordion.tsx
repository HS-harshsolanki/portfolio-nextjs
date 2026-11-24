"use client";

import { useId, useState } from "react";
import type { CaseStudyDecision } from "@/types";

// Decisions as an accordion: the first is open, the rest are one click away,
// and "Expand all" shows the whole argument. Collapsed content is removed from
// the accessibility tree (invisible), so screen readers and Tab skip it.
export default function DecisionAccordion({
  decisions,
}: {
  decisions: CaseStudyDecision[];
}) {
  const base = useId();
  const [open, setOpen] = useState<boolean[]>(decisions.map((_, i) => i === 0));
  const allOpen = open.every(Boolean);

  return (
    <div className="my-8">
      <div className="flex justify-end mb-3">
        <button
          type="button"
          onClick={() => setOpen(decisions.map(() => !allOpen))}
          className="text-xs text-ink-secondary hover:text-ink-primary border-b border-border-medium pb-px transition-colors duration-200"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <ul className="space-y-3">
        {decisions.map((d, i) => {
          const btnId = `${base}-b${i}`;
          const panelId = `${base}-p${i}`;
          return (
            <li
              key={d.title}
              className="border border-border-light rounded-lg hover:border-border-medium transition-colors duration-200"
            >
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={open[i]}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpen((o) => o.map((v, j) => (j === i ? !v : v)))
                  }
                  className="w-full flex items-start justify-between gap-6 p-6 text-left"
                >
                  <span>
                    <span className="eyebrow block mb-2">Decision {i + 1}</span>
                    <span className="block text-xl font-light text-ink-primary leading-snug tracking-[-0.02em]">
                      {d.title}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-2xl font-extralight text-ink-secondary leading-none pt-1 shrink-0"
                  >
                    {open[i] ? "−" : "+"}
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
                  open[i] ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className={`overflow-hidden ${open[i] ? "visible" : "invisible"}`}>
                  <div className="px-6 pb-6">
                    <p className="text-sm text-ink-secondary leading-relaxed mb-5 max-w-[600px]">
                      {d.why}
                    </p>
                    <ul className="space-y-2 mb-5">
                      {d.options.map((o) => (
                        <li
                          key={o.label}
                          className={`flex gap-3 text-sm leading-snug ${
                            o.chosen
                              ? "text-ink-primary font-normal"
                              : "text-ink-secondary"
                          }`}
                        >
                          <span aria-hidden="true">{o.chosen ? "✓" : "✕"}</span>
                          <span>
                            <span className="sr-only">
                              {o.chosen ? "Chosen: " : "Rejected: "}
                            </span>
                            {o.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-ink-secondary bg-surface-secondary rounded-md px-4 py-3 leading-relaxed">
                      <span className="text-ink-primary font-medium">Cost. </span>
                      {d.cost}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
