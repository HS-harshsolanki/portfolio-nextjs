"use client";

import Image from "next/image";
import { useState } from "react";
import type { CaseStudySection } from "@/types";

type Embed = NonNullable<CaseStudySection["embed"]>;

// A real, working prototype. It only loads when the reader asks for it, so the
// page stays light, and it is sandboxed (scripts only, no storage or network
// access is granted).
export default function PrototypeEmbed({ embed }: { embed: Embed }) {
  const [loaded, setLoaded] = useState(false);
  const [run, setRun] = useState(0);

  return (
    <div className="my-10 border border-border-light rounded-lg overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-surface-secondary border-b border-border-light">
        <p className="text-xs text-ink-secondary leading-snug max-w-[460px]">
          <span className="text-ink-primary font-medium">Interactive prototype. </span>
          {embed.note}
        </p>
        <div className="flex items-center gap-4">
          {loaded && (
            <button
              type="button"
              onClick={() => setRun((r) => r + 1)}
              className="text-xs text-ink-secondary hover:text-ink-primary border-b border-border-medium pb-px"
            >
              Reset
            </button>
          )}
          <a
            href={embed.src}
            target="_blank"
            rel="noopener"
            className="text-xs text-ink-secondary hover:text-ink-primary border-b border-border-medium pb-px"
          >
            Open in new tab ↗
          </a>
        </div>
      </div>

      {loaded ? (
        <iframe
          key={run}
          src={embed.src}
          title={embed.title}
          sandbox="allow-scripts"
          loading="lazy"
          className="block w-full bg-surface-primary"
          style={{ height: embed.height }}
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="group relative block w-full text-left"
          aria-label={`Load the interactive prototype: ${embed.title}`}
        >
          <Image
            src={embed.poster.src}
            alt=""
            width={embed.poster.width}
            height={embed.poster.height}
            sizes="(min-width: 1024px) 760px, 100vw"
            className="w-full h-auto opacity-70 group-hover:opacity-90 transition-opacity duration-300"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="bg-ink-primary text-ink-inverse text-sm font-medium rounded-full px-6 py-3 group-hover:bg-accent transition-colors duration-200">
              Try the prototype
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
