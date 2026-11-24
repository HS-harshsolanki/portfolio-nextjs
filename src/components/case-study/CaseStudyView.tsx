import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import {
  Cap,
  MetaItem,
  ScrollTable,
} from "@/components/case-study/primitives";
import SectionIndex from "@/components/case-study/SectionIndex";
import {
  FigureViewerProvider,
  ViewButton,
  type ViewerItem,
} from "@/components/case-study/FigureViewer";
import PhoneScreen from "@/components/case-study/PhoneScreen";
import DecisionAccordion from "@/components/case-study/DecisionAccordion";
import PrototypeEmbed from "@/components/case-study/PrototypeEmbed";
import ReadingProgress from "@/components/case-study/ReadingProgress";
import CopyLink from "@/components/case-study/CopyLink";
import type {
  CaseStudy,
  CaseStudyFigure,
  CaseStudySection,
} from "@/types";

// ─── Figures ─────────────────────────────────────────────────────────────────

function Figure({ fig }: { fig: CaseStudyFigure }) {
  const { image, caption, kind = "wide" } = fig;
  return (
    <figure className="my-10">
      <ViewButton
        src={image.src}
        label={caption}
        className="block w-full border border-border-light rounded-lg overflow-hidden bg-surface-secondary"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1024px) 760px, 100vw"
          className={
            kind === "diagram"
              ? "mx-auto h-auto w-full max-w-[560px]"
              : "w-full h-auto"
          }
        />
      </ViewButton>
      <figcaption className="text-xs text-ink-secondary mt-3 leading-relaxed max-w-[640px]">
        {caption} <span className="text-ink-secondary">Click to enlarge.</span>
      </figcaption>
    </figure>
  );
}

function DeviceStrip({ figs }: { figs: CaseStudyFigure[] }) {
  return (
    <div className="my-10">
      <div
        className="flex gap-8 overflow-x-auto pb-4"
        tabIndex={0}
        role="region"
        aria-label="Phone screens, scroll sideways"
      >
        {figs.map((f) => (
          <PhoneScreen key={f.image.src} fig={f} />
        ))}
      </div>
    </div>
  );
}

function Figures({ figures }: { figures: CaseStudyFigure[] }) {
  // Group consecutive phone screens into one scrolling strip.
  const out: React.ReactNode[] = [];
  let strip: CaseStudyFigure[] = [];
  const flush = () => {
    if (strip.length) {
      out.push(<DeviceStrip key={`strip-${out.length}`} figs={strip} />);
      strip = [];
    }
  };
  figures.forEach((f, i) => {
    if (f.kind === "device") strip.push(f);
    else {
      flush();
      out.push(<Figure key={`fig-${i}`} fig={f} />);
    }
  });
  flush();
  return <>{out}</>;
}

// ─── Section ─────────────────────────────────────────────────────────────────

function Section({ s, index }: { s: CaseStudySection; index: number }) {
  return (
    <section
      id={s.id}
      aria-labelledby={`${s.id}-title`}
      className="scroll-mt-24 py-14 border-t border-border-light first:border-t-0 first:pt-0"
    >
      <Cap>
        {String(index + 1).padStart(2, "0")} — {s.label}
      </Cap>
      <h2
        id={`${s.id}-title`}
        className="group text-2xl lg:text-3xl font-light text-ink-primary leading-snug tracking-[-0.02em] mb-6 max-w-[640px]"
      >
        {s.headline}
        <CopyLink id={s.id} title={s.label} />
      </h2>

      {s.paragraphs?.map((p, i) => (
        <p
          key={i}
          className="text-base text-ink-secondary leading-relaxed max-w-[640px] mb-4"
        >
          {p}
        </p>
      ))}

      {s.bullets && (
        <ul className="list-disc pl-5 space-y-2 text-sm text-ink-secondary leading-relaxed max-w-[640px] my-6">
          {s.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}

      {s.cards && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
          {s.cards.map((c) => (
            <div
              key={c.heading}
              className="border border-border-light rounded-lg p-5"
            >
              <p className="text-sm font-medium text-ink-primary mb-2">
                {c.heading}
              </p>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {c.body}
              </p>
            </div>
          ))}
        </div>
      )}

      {s.decisions && <DecisionAccordion decisions={s.decisions} />}

      {s.figures && <Figures figures={s.figures} />}

      {s.embed && <PrototypeEmbed embed={s.embed} />}

      {s.table && (
        <div className="my-8">
          <ScrollTable label={s.table.caption}>
            <table className="w-full text-left text-sm border-collapse">
              <caption className="text-xs text-ink-secondary text-left mb-3">
                {s.table.caption}
              </caption>
              <thead>
                <tr>
                  {s.table.columns.map((c, i) => (
                    <th
                      key={`${c}-${i}`}
                      scope="col"
                      className="text-2xs uppercase tracking-[0.1em] text-ink-secondary font-medium py-3 pr-4 border-b border-border-medium align-bottom"
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.table.rows.map((r, ri) => (
                  <tr key={ri} className="border-b border-border-light">
                    {r.map((cell, ci) =>
                      ci === 0 ? (
                        <th
                          key={ci}
                          scope="row"
                          className="font-normal text-ink-primary py-3 pr-4 align-top leading-snug"
                        >
                          {cell}
                        </th>
                      ) : (
                        <td
                          key={ci}
                          className="text-ink-secondary py-3 pr-4 align-top leading-snug"
                        >
                          {cell}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>
        </div>
      )}

      {s.evidence && (
        <p className="mt-8 text-xs text-ink-secondary border-l-2 border-border-medium pl-4 leading-relaxed max-w-[640px]">
          <span className="text-ink-primary font-medium">Evidence. </span>
          {s.evidence}
        </p>
      )}
    </section>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

function viewerItems(study: CaseStudy): ViewerItem[] {
  return study.sections.flatMap((sec) =>
    (sec.figures ?? []).map((f) => ({
      src: f.image.src,
      alt: f.image.alt,
      caption: f.caption,
    }))
  );
}

export default function CaseStudyView({
  study,
  prev,
  next,
}: {
  study: CaseStudy;
  prev: CaseStudy | null;
  next: CaseStudy | null;
}) {
  return (
    <FigureViewerProvider items={viewerItems(study)}>
    <div className="min-h-screen bg-surface-primary">
      <Nav />
      <ReadingProgress />

      <main
        id="main-content"
        className="mx-auto max-w-6xl lg:max-w-7xl px-6 lg:px-8 pb-20"
        style={{ paddingTop: "calc(var(--nav-h) + 3rem)" }}
      >
        <Link
          href="/#work"
          className="inline-block text-xs text-ink-secondary hover:text-ink-primary transition-colors duration-200 mb-8"
        >
          ← All work
        </Link>

        {/* Header */}
        <header className="pb-10 max-w-[760px]">
          <Cap>{study.subtitle}</Cap>
          <h1 className="text-4xl lg:text-5xl font-light text-ink-primary mb-6 leading-tight tracking-[-0.02em]">
            {study.title}
          </h1>
          <p className="inline-block text-2xs uppercase tracking-[0.1em] text-ink-secondary border border-border-medium rounded-full px-3 py-1 mb-6">
            {study.status}
          </p>
          <p className="text-base text-ink-secondary leading-relaxed">
            {study.summary}
          </p>
        </header>

        {/* Meta */}
        {study.meta.length > 0 && (
          <div className="border-t border-border-light pt-7 pb-10">
            <dl
              className={`grid grid-cols-2 gap-8 ${
                study.meta.length >= 5
                  ? "md:grid-cols-3 lg:grid-cols-5"
                  : "md:grid-cols-4"
              }`}
            >
              {study.meta.map((m) => (
                <MetaItem key={m.label} label={m.label} value={m.value} />
              ))}
            </dl>
          </div>
        )}

        {/* TL;DR */}
        {study.tldr.length > 0 && (
          <aside
            aria-label="In short"
            className="bg-surface-secondary rounded-lg p-6 lg:p-8 mb-16 max-w-[760px]"
          >
            <p className="eyebrow mb-4">In short</p>
            <div className="space-y-3">
              {study.tldr.map((t, i) => (
                <p key={i} className="text-base text-ink-primary font-light leading-relaxed">
                  {t}
                </p>
              ))}
            </div>
          </aside>
        )}

        {/* Body: sticky index + sections */}
        <div className="lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-16">
          <SectionIndex
            items={study.sections.map((s) => ({ id: s.id, label: s.label }))}
          />
          <div className="min-w-0">
            {study.sections.map((s, i) => (
              <Section key={s.id} s={s} index={i} />
            ))}
          </div>
        </div>

        {/* Prev / next */}
        <nav
          aria-label="More case studies"
          className="mt-20 pt-10 border-t border-border-light grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {prev ? (
            <Link
              href={`/work/${prev.slug}`}
              className="group border border-border-light rounded-lg p-6 hover:border-border-medium transition-colors duration-200"
            >
              <p className="eyebrow mb-2">Previous</p>
              <p className="text-lg font-light text-ink-primary group-hover:text-accent transition-colors duration-200">
                ← {prev.title}
              </p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="group border border-border-light rounded-lg p-6 hover:border-border-medium transition-colors duration-200 md:text-right"
            >
              <p className="eyebrow mb-2">Next</p>
              <p className="text-lg font-light text-ink-primary group-hover:text-accent transition-colors duration-200">
                {next.title} →
              </p>
            </Link>
          ) : (
            <Link
              href="/#work"
              className="group border border-border-light rounded-lg p-6 hover:border-border-medium transition-colors duration-200 md:text-right"
            >
              <p className="eyebrow mb-2">Back to</p>
              <p className="text-lg font-light text-ink-primary group-hover:text-accent transition-colors duration-200">
                All work →
              </p>
            </Link>
          )}
        </nav>
      </main>

      <Footer />
    </div>
    </FigureViewerProvider>
  );
}
