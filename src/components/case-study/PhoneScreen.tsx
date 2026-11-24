"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { CaseStudyFigure } from "@/types";
import { ViewButton } from "@/components/case-study/FigureViewer";

// A phone screen you can scroll through inside its frame (the full-length
// design, not a crop), with optional numbered pins that explain what you're
// looking at. Pins are real buttons; the note appears below the screen.
export default function PhoneScreen({ fig }: { fig: CaseStudyFigure }) {
  const { image, caption, hotspots = [] } = fig;
  const [active, setActive] = useState<number | null>(null);
  const noteId = useId();

  return (
    <figure className="shrink-0 w-[260px]">
      <div className="rounded-3xl border-8 border-ink-primary overflow-hidden bg-surface-primary">
        <div
          className="relative h-[480px] overflow-y-auto overscroll-contain"
          tabIndex={0}
          role="region"
          aria-label={`Scrollable screen: ${caption}`}
        >
          <div className="relative">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="244px"
              className="block w-full h-auto"
            />
            {hotspots.map((h, i) => (
              <button
                key={h.label}
                type="button"
                aria-expanded={active === i}
                aria-controls={noteId}
                aria-label={`Annotation ${i + 1}: ${h.label}`}
                onClick={() => setActive(active === i ? null : i)}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full text-2xs font-medium leading-none ring-2 ring-surface-primary transition-colors duration-200 ${
                  active === i
                    ? "bg-ink-primary text-ink-inverse"
                    : "bg-accent text-ink-inverse hover:bg-accent-hover"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div id={noteId} aria-live="polite" className="min-h-[3.5rem]">
        {active !== null && hotspots[active] && (
          <p className="mt-3 text-xs text-ink-secondary leading-relaxed">
            <span className="text-ink-primary font-medium">
              {active + 1}. {hotspots[active].label}.{" "}
            </span>
            {hotspots[active].note}
          </p>
        )}
      </div>

      <figcaption className="text-xs text-ink-secondary leading-relaxed text-center">
        {caption}
        {hotspots.length > 0 && (
          <span className="block mt-1">Tap the numbered dots.</span>
        )}
      </figcaption>
      <div className="text-center mt-2">
        <ViewButton
          src={image.src}
          label={caption}
          className="text-xs text-ink-secondary hover:text-ink-primary border-b border-border-light pb-px"
        >
          View full size
        </ViewButton>
      </div>
    </figure>
  );
}
