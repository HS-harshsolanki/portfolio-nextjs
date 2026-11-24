"use client";

import { useEffect, useRef, useCallback, useId } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import { overlaySlide } from "@/lib/motion";
import StatRow from "./StatRow";

interface CaseStudyOverlayProps {
  projectId: string | null;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

const FOCUSABLE_SELECTORS = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

export default function CaseStudyOverlay({
  projectId,
  onClose,
  onNavigate,
}: CaseStudyOverlayProps) {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  // Only projects without a dedicated page run through the overlay
  const overlayProjects = projects.filter((p) => !p.pageUrl);

  const project = overlayProjects.find((p) => p.id === projectId) ?? null;
  const currentIndex = overlayProjects.findIndex((p) => p.id === projectId);
  const prevProject = currentIndex > 0 ? overlayProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < overlayProjects.length - 1 ? overlayProjects[currentIndex + 1] : null;

  // Focus management on open
  useEffect(() => {
    if (projectId) {
      setTimeout(() => closeButtonRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
      window.history.pushState({ overlayId: projectId }, "", `#work/${projectId}`);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [projectId]);

  // Scroll to top on project switch
  useEffect(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: "instant" } as ScrollToOptions);
  }, [projectId]);

  // Focus trap — Tab and Shift+Tab cycle within the dialog
  useEffect(() => {
    if (!projectId) return;

    const trapFocus = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const panel = containerRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS)
      ).filter((el) => !el.closest('[aria-hidden="true"]'));

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", trapFocus);
    return () => document.removeEventListener("keydown", trapFocus);
  }, [projectId]);

  // ESC to close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && projectId) onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [projectId, onClose]);

  // Browser back button — also clears scroll lock in case unmount races cleanup
  useEffect(() => {
    const handler = () => {
      if (projectId) {
        document.body.style.overflow = "";
        onClose();
      }
    };
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }, [projectId, onClose]);

  const handleNavigate = useCallback(
    (id: string) => {
      const target = projects.find((p) => p.id === id);
      if (target?.pageUrl) {
        onClose();
        router.push(target.pageUrl);
      } else {
        onNavigate(id);
        window.history.replaceState({ overlayId: id }, "", `#work/${id}`);
      }
    },
    [onNavigate, onClose, router]
  );

  const slideVariants = prefersReduced
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
    : overlaySlide;

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop — click to close, aria-hidden so AT skips it */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99] bg-black/40"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key={project.id}
            ref={containerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            variants={slideVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 bottom-0 z-[100] w-full md:w-[90vw] lg:w-[80vw] bg-surface-primary overflow-y-auto"
          >
            {/* Sticky nav bar */}
            <div className="sticky top-0 z-10 h-[52px] flex items-center justify-between section-px bg-surface-primary/95 backdrop-blur-xl border-b border-border-light gap-4">
              <button
                ref={closeButtonRef}
                onClick={onClose}
                className="flex items-center gap-2 text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-200 tracking-[-0.01em] flex-shrink-0 min-h-[44px]"
                aria-label="Close case study and return to work list"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <line x1="3" y1="3" x2="13" y2="13" />
                  <line x1="13" y1="3" x2="3" y2="13" />
                </svg>
                <span>Close</span>
              </button>

              {/* Project title — decorative */}
              <span
                className="hidden sm:block text-sm text-ink-secondary tracking-[-0.01em] truncate text-center flex-1"
                aria-hidden="true"
              >
                {project.title}
              </span>

              {/* Project switcher */}
              <nav
                className="flex items-center gap-6 flex-shrink-0"
                aria-label="Navigate between case studies"
              >
                {prevProject ? (
                  <button
                    onClick={() => handleNavigate(prevProject.id)}
                    className="text-xs text-ink-secondary hover:text-ink-primary transition-colors duration-200 uppercase tracking-[0.08em] min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label={`Previous project: ${prevProject.title}`}
                  >
                    <span aria-hidden="true">← </span>{prevProject.num}
                  </button>
                ) : (
                  <span className="w-10" aria-hidden="true" />
                )}
                {nextProject ? (
                  <button
                    onClick={() => handleNavigate(nextProject.id)}
                    className="text-xs text-ink-secondary hover:text-ink-primary transition-colors duration-200 uppercase tracking-[0.08em] min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label={`Next project: ${nextProject.title}`}
                  >
                    {nextProject.num}<span aria-hidden="true"> →</span>
                  </button>
                ) : (
                  <span className="w-10" aria-hidden="true" />
                )}
              </nav>
            </div>

            {/* Case study content */}
            <article className="section-px py-14 max-w-[880px] mx-auto">

              {/* Hero */}
              <header className="mb-12">
                {/* mb-3: eyebrow binds tightly to heading — they are one unit */}
                <p className="eyebrow mb-3">{project.company} · {project.period}</p>
                {/* text-4xl: longer design-claim titles need tighter line control than text-5xl */}
                <h2
                  id={titleId}
                  className="text-4xl font-extralight text-ink-primary mb-2"
                >
                  {project.title}
                </h2>
                {/* subtitle sits close to title — they are a pair */}
                <p className="text-lg text-ink-secondary font-light tracking-[-0.01em]">
                  {project.subtitle}
                </p>
                {/* mt-4: tags are supplementary — moderate gap signals separation without distance */}
                <div className="flex flex-wrap gap-2 mt-4" role="list" aria-label="Project tags">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      role="listitem"
                      className="text-2xs font-medium uppercase tracking-[0.08em] px-2.5 py-1 border border-border-medium text-ink-secondary rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </header>

              {/* Stats strip — py-6 tighter than py-8 */}
              <div className="border-t border-b border-border-light py-6 mb-12">
                <StatRow stats={project.stats} size="lg" />
              </div>

              {/* Overview + meta */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 mb-12">
                <div>
                  <p className="eyebrow mb-5">Overview</p>
                  <div className="space-y-4">
                    {project.overview.map((para, i) => (
                      <p key={i} className="text-base text-ink-secondary font-light leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
                <dl className="space-y-0">
                  {[
                    { label: "Role",         value: project.role },
                    { label: "Team",         value: project.teamSize },
                    { label: "Contribution", value: project.contribution },
                    { label: "Timeline",     value: project.period },
                  ].map(({ label, value }) => (
                    <div key={label} className="py-4 border-b border-border-light first:border-t">
                      <dt className="eyebrow mb-1">{label}</dt>
                      <dd className="text-sm text-ink-primary">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Challenge */}
              <section className="mb-12" aria-labelledby={`${project.id}-challenge`}>
                <p className="eyebrow mb-4">The Challenge</p>
                <h3
                  id={`${project.id}-challenge`}
                  className="text-3xl font-extralight text-ink-primary mb-5 leading-snug"
                >
                  {project.challenge}
                </h3>
                <p className="text-base text-ink-secondary font-light leading-relaxed">
                  {project.challengeBody}
                </p>
              </section>

              {/* Approach */}
              <section className="mb-12" aria-labelledby={`${project.id}-approach`}>
                <p id={`${project.id}-approach`} className="eyebrow mb-6">Approach</p>
                <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 list-none" aria-label="Design approach steps">
                  {project.approachCards.map((card, i) => (
                    <li key={card.heading}>
                      <p className="text-3xl font-extralight text-ink-tertiary mb-4" aria-hidden="true">
                        0{i + 1}
                      </p>
                      <h4 className="text-base font-medium text-ink-primary mb-3 tracking-[-0.01em]">
                        {card.heading}
                      </h4>
                      <p className="text-sm text-ink-secondary leading-relaxed">{card.body}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Outcome — rounded-xl (not 2xl), border instead of bg fill: more editorial */}
              <section
                className="mb-12 border border-border-medium rounded-xl p-8 md:p-10"
                aria-labelledby={`${project.id}-outcome`}
              >
                <p className="eyebrow mb-4">Outcome</p>
                <p
                  id={`${project.id}-outcome`}
                  className="text-3xl font-extralight text-ink-primary mb-4 leading-snug"
                >
                  {project.outcome}
                </p>
                <p className="text-base text-ink-secondary font-light leading-relaxed mb-6">
                  {project.outcomeBody}
                </p>
                <ul className="flex flex-wrap gap-2 list-none" aria-label="Key metrics">
                  {project.chips.map((chip) => (
                    <li
                      key={chip}
                      className="text-2xs font-medium uppercase tracking-[0.06em] px-2.5 py-1 text-ink-secondary rounded border border-border-medium"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Tools */}
              <section className="mb-12" aria-labelledby={`${project.id}-tools`}>
                <p id={`${project.id}-tools`} className="eyebrow mb-4">Tools &amp; Methods</p>
                <ul className="flex flex-wrap gap-2 list-none" aria-label="Tools and methods used">
                  {project.tools.map((tool) => (
                    <li
                      key={tool}
                      className="text-xs text-ink-secondary px-2.5 py-1 border border-border-light rounded"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Next project */}
              {nextProject && (
                <div className="border-t border-border-light pt-10">
                  <p className="eyebrow mb-3">Next</p>
                  <button
                    onClick={() => handleNavigate(nextProject.id)}
                    className="group flex items-center gap-3 min-h-[44px]"
                    aria-label={`View next project: ${nextProject.title}`}
                  >
                    <span className="text-3xl font-extralight text-ink-primary group-hover:text-accent transition-colors duration-200">
                      {nextProject.title}
                    </span>
                    <span
                      className="text-xl text-ink-secondary group-hover:text-accent transition-colors duration-200"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </button>
                </div>
              )}
            </article>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
