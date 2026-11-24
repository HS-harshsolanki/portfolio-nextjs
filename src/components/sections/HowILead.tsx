"use client";

import { useEffect, useRef, useState } from "react";
import { leadership } from "@/data/leadership";

// Dark band with a sticky step index (left) and the steps (right).
// The active step follows scroll; with reduced motion the index still works,
// it just doesn't animate. All steps are plain, readable text either way.
export default function HowILead() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const els = stepRefs.current.filter(Boolean) as HTMLLIElement[];
    if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-i")));
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  if (!leadership.length) return null;
  const progress = ((active + 1) / leadership.length) * 100;

  return (
    <section
      id="lead"
      aria-labelledby="lead-title"
      className="bg-surface-dark section-px section-py"
    >
      <div className="content-max grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-16 lg:gap-24">
        {/* Sticky index */}
        <div
          className="lg:sticky lg:self-start"
          style={{ top: "calc(var(--nav-h) + 48px)" }}
        >
          <p className="text-2xs text-ink-inverse-2 uppercase tracking-[0.12em] mb-6">
            How I lead
          </p>
          <h2
            id="lead-title"
            className="text-3xl font-extralight text-ink-inverse leading-tight mb-10"
          >
            Four habits that make design scale.
          </h2>

          <nav aria-label="How I lead steps" className="hidden lg:block">
            <div className="relative pl-6">
              <span
                className="absolute left-0 top-0 w-px h-full bg-border-dark"
                aria-hidden="true"
              />
              <span
                className="absolute left-0 top-0 w-px bg-ink-inverse transition-[height] duration-500 motion-reduce:transition-none"
                style={{ height: `${progress}%` }}
                aria-hidden="true"
              />
              <ol className="space-y-4">
                {leadership.map((step, i) => (
                  <li key={step.title}>
                    <a
                      href={`#lead-step-${i + 1}`}
                      aria-current={i === active ? "step" : undefined}
                      className={`block text-sm leading-snug transition-colors duration-200 ${
                        i === active
                          ? "text-ink-inverse"
                          : "text-ink-inverse-2 hover:text-ink-inverse"
                      }`}
                    >
                      {step.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        </div>

        {/* Steps */}
        <ol className="divide-y divide-border-dark">
          {leadership.map((step, i) => (
            <li
              key={step.title}
              id={`lead-step-${i + 1}`}
              data-i={i}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              className="py-20 first:pt-0 last:pb-0 scroll-mt-24"
            >
              <p className="text-2xs text-ink-inverse-2 uppercase tracking-[0.12em] mb-5">
                {String(i + 1).padStart(2, "0")} · From {step.source}
              </p>
              <h3 className="text-2xl font-extralight text-ink-inverse leading-snug mb-5 max-w-[520px]">
                {step.title}
              </h3>
              <p className="text-base text-ink-inverse-2 font-light leading-relaxed max-w-[560px]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
