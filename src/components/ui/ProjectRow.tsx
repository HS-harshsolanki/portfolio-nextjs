"use client";

import Link from "next/link";
import type { Project } from "@/types";

interface ProjectRowProps {
  project: Project;
  hideNum?: boolean;
}

export default function ProjectRow({ project, hideNum = false }: ProjectRowProps) {
  const href = project.pageUrl ?? "/#work";

  return (
    <div className="border-b border-border-light hover:border-border-medium transition-colors duration-200">
      <Link
        href={href}
        className="group flex items-start justify-between py-9 gap-6 md:gap-16"
        aria-label={`${project.title} — ${project.primaryStat.value} ${project.primaryStat.label}. View case study.`}
      >
        {/* Left: index + title + subtitle-as-domain */}
        <div className="min-w-0">
          {!hideNum && (
            <span className="eyebrow block mb-3" aria-hidden="true">
              {project.num}
            </span>
          )}
          <p className="text-2xl font-light text-ink-primary tracking-[-0.025em] group-hover:text-accent transition-colors duration-200 mb-2 leading-snug">
            {project.title}
          </p>
          <p className="text-xs text-ink-secondary leading-snug" aria-hidden="true">
            {project.subtitle}
          </p>
        </div>

        {/* Right: primary stat — typographic counterpoint */}
        <div className="flex flex-col items-end gap-1.5 pt-0.5 shrink-0" aria-hidden="true">
          <span className="text-3xl font-extralight text-ink-primary tracking-[-0.03em] leading-none tabular-nums group-hover:text-accent transition-colors duration-200">
            {project.primaryStat.value}
          </span>
          <span className="text-2xs text-ink-secondary uppercase tracking-[0.1em] text-right whitespace-nowrap">
            {project.primaryStat.label}
          </span>
        </div>
      </Link>
    </div>
  );
}
