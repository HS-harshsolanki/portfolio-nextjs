import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { getCaseStudyNav } from "@/lib/case-study-nav";

export const metadata: Metadata = {
  title: "bpCore — Harsh Solanki",
  description:
    "Architecting bp's enterprise design system from first principles — building the token architecture, component model, and governance structure that enabled five independent product squads to ship consistently across web and mobile without central bottlenecks.",
};

// ─── Primitives ────────────────────────────────────────────────────────────

function Cap({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary mb-4">
      {children}
    </p>
  );
}

function SectionDivider() {
  return <hr className="border-t border-border-light my-10" />;
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary mb-1.5">
        {label}
      </p>
      <p className="text-[13px] text-ink-primary leading-snug">{value}</p>
    </div>
  );
}

function PrincipleRow({
  title,
  body,
  tag,
}: {
  title: string;
  body: string;
  tag?: string;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_88px] gap-x-8 gap-y-1.5 py-4 -mx-5 px-5 border-b border-border-light last:border-b-0 items-start hover:bg-[#FAFAFA] transition-colors duration-150">
      <p className="text-[13px] font-medium text-ink-primary leading-snug">{title}</p>
      <p className="text-[13px] text-ink-secondary leading-relaxed">{body}</p>
      {tag && (
        <p className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary lg:text-right pt-0.5">
          {tag}
        </p>
      )}
    </div>
  );
}

function OutcomeRow({
  area,
  signal,
  outcome,
}: {
  area: string;
  signal: string;
  outcome: string;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[160px_200px_1fr] gap-x-8 gap-y-1 py-4 -mx-5 px-5 border-b border-border-light last:border-b-0 items-start hover:bg-[#FAFAFA] transition-colors duration-150">
      <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary pt-0.5">
        {area}
      </p>
      <p className="text-[13px] font-medium text-ink-primary leading-snug">{signal}</p>
      <p className="text-[13px] text-ink-secondary leading-relaxed">{outcome}</p>
    </div>
  );
}

// ─── Industry Context — Maturity Map ──────────────────────────────────────

function SystemMaturityMap() {
  const levels = [
    {
      level: "Component Catalogue",
      characteristic: "Shared UI files, ad-hoc patterns, no semantic layer",
      breaks: "Brand updates require manual find-and-replace across every team's codebase",
    },
    {
      level: "Token Layer",
      characteristic: "Semantic naming, Figma variables, design/code mapping",
      breaks: "Without governance, tokens drift between design and engineering over time",
    },
    {
      level: "Governed System",
      characteristic: "Contribution model, cross-team review, documented decisions",
      breaks: "Governance too heavyweight → teams build outside the system rather than through it",
    },
    {
      level: "Platform",
      characteristic: "Cross-squad alignment, adoption tracking, measurable velocity impact",
      breaks: "What bpCore was built to achieve and sustain",
    },
  ];
  return (
    <div className="divide-y divide-border-light">
      <div className="grid grid-cols-[160px_1fr_1fr] gap-x-8 py-2.5">
        {["Maturity Level", "What Exists", "What Typically Breaks"].map((h) => (
          <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">
            {h}
          </p>
        ))}
      </div>
      {levels.map((l, i) => (
        <div
          key={l.level}
          className={`grid grid-cols-[160px_1fr_1fr] gap-x-8 py-3 items-start -mx-5 px-5 transition-colors duration-150 ${
            i === levels.length - 1 ? "hover:bg-[#F0F7FF]" : "hover:bg-[#FAFAFA]"
          }`}
        >
          <p className={`text-[13px] font-medium leading-snug ${i === levels.length - 1 ? "text-ink-primary" : "text-ink-primary"}`}>
            {l.level}
          </p>
          <p className="text-[12px] text-ink-secondary leading-snug">{l.characteristic}</p>
          <p className={`text-[12px] leading-snug ${i === levels.length - 1 ? "text-ink-secondary italic" : "text-ink-secondary"}`}>
            {l.breaks}
          </p>
        </div>
      ))}
    </div>
  );
}

// ─── Audit — Component Duplication Across Squads ──────────────────────────

function ComponentAuditTable() {
  const components = [
    { name: "Button variants", squads: "5 of 5", variants: "6+", debt: "Critical" },
    { name: "Data table",      squads: "5 of 5", variants: "5+", debt: "Critical" },
    { name: "Form fields",     squads: "4 of 5", variants: "4",  debt: "High"     },
    { name: "Status indicators", squads: "5 of 5", variants: "6+", debt: "Critical" },
    { name: "Navigation patterns", squads: "3 of 5", variants: "3", debt: "High"  },
    { name: "Modal / dialog",  squads: "4 of 5", variants: "4",  debt: "High"     },
    { name: "Empty states",    squads: "3 of 5", variants: "3+", debt: "Medium"   },
    { name: "Loading patterns", squads: "4 of 5", variants: "5", debt: "High"     },
  ];
  const debtStyle: Record<string, string> = {
    Critical: "text-ink-primary font-medium",
    High:     "text-ink-secondary",
    Medium:   "text-ink-tertiary",
  };
  return (
    <div className="divide-y divide-border-light">
      <div className="grid grid-cols-[1fr_140px_96px_88px] gap-x-6 py-2.5">
        {["Component", "Squads with own version", "Variants found", "Design debt"].map((h) => (
          <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">
            {h}
          </p>
        ))}
      </div>
      {components.map((c) => (
        <div
          key={c.name}
          className="grid grid-cols-[1fr_140px_96px_88px] gap-x-6 py-3 items-center -mx-5 px-5 hover:bg-[#FAFAFA] transition-colors duration-150"
        >
          <p className="text-[13px] text-ink-primary">{c.name}</p>
          <p className="text-[12px] text-ink-secondary">{c.squads}</p>
          <p className="text-[12px] text-ink-secondary">{c.variants}</p>
          <p className={`text-[11px] tracking-[0.04em] ${debtStyle[c.debt]}`}>{c.debt}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Architecture — Token Hierarchy ───────────────────────────────────────

function TokenHierarchy() {
  const tiers = [
    {
      tier: "Global",
      type: "Raw values",
      example: "#1A1A1A · 16px · 400",
      purpose: "Foundation — never referenced directly in components or product code",
    },
    {
      tier: "Alias",
      type: "Semantic roles",
      example: "color.ink.primary → #1A1A1A",
      purpose: "Named by purpose, not value. A rebrand updates the alias target — nothing else changes",
    },
    {
      tier: "Component",
      type: "Contextual use",
      example: "button.label.color → color.ink.primary",
      purpose: "Scoped to component usage. Components never reference global tokens directly",
    },
  ];
  return (
    <div className="divide-y divide-border-light">
      <div className="grid grid-cols-[80px_120px_200px_1fr] gap-x-6 py-2.5">
        {["Tier", "Type", "Example", "Architectural Purpose"].map((h) => (
          <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">
            {h}
          </p>
        ))}
      </div>
      {tiers.map((t) => (
        <div
          key={t.tier}
          className="grid grid-cols-[80px_120px_200px_1fr] gap-x-6 py-3 items-start -mx-5 px-5 hover:bg-[#FAFAFA] transition-colors duration-150"
        >
          <p className="text-[13px] font-medium text-ink-primary">{t.tier}</p>
          <p className="text-[12px] text-ink-secondary">{t.type}</p>
          <p className="text-[11px] text-ink-tertiary font-mono leading-snug">{t.example}</p>
          <p className="text-[12px] text-ink-secondary leading-snug">{t.purpose}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Governance — Contribution Workflow ───────────────────────────────────

function ContributionWorkflow() {
  const before = [
    "Squad hits a UI gap not covered by existing patterns",
    "Builds a local solution in their own component file",
    "Solution ships to production inside the squad's product",
    "Pattern is never reviewed, never documented, never reusable",
    "Same gap appears in another squad → rebuilt again independently",
  ];
  const after = [
    "Squad identifies gap → opens a contribution proposal with usage context",
    "Core review: evaluated against existing patterns, accessibility, token compliance",
    "Decision with documented rationale — merged to core or alternative recommended",
    "If merged: component documented, tested, available to all squads immediately",
    "Proposing squad gets credit for the contribution — incentive, not mandate",
  ];
  return (
    <div className="grid grid-cols-2 gap-px bg-border-light">
      <div className="bg-[#F7F7F7] p-6">
        <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary mb-5">
          Before — Ungoverned Contribution
        </p>
        <ol className="space-y-2.5 mb-6">
          {before.map((step, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="text-[10px] text-ink-tertiary font-medium pt-0.5 w-4 shrink-0 tabular-nums">
                {i + 1}
              </span>
              <p className="text-[12px] text-ink-secondary leading-snug">{step}</p>
            </li>
          ))}
        </ol>
        <div className="border-t border-border-light pt-3">
          <p className="text-[11px] text-ink-tertiary">
            Debt compounded each sprint &nbsp;·&nbsp; no consolidation path &nbsp;·&nbsp; knowledge siloed per squad
          </p>
        </div>
      </div>
      <div className="bg-white p-6">
        <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-secondary mb-5">
          After — Governed Contribution Model
        </p>
        <ol className="space-y-2.5 mb-6">
          {after.map((step, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="text-[10px] text-ink-secondary font-medium pt-0.5 w-4 shrink-0 tabular-nums">
                {i + 1}
              </span>
              <p className="text-[12px] text-ink-primary leading-snug">{step}</p>
            </li>
          ))}
        </ol>
        <div className="border-t border-border-light pt-3">
          <p className="text-[11px] text-ink-secondary">
            Debt eliminated at source &nbsp;·&nbsp; every gap becomes shared value &nbsp;·&nbsp; adoption self-reinforcing
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default function BpCoreCaseStudy() {
  const { prev, next } = getCaseStudyNav("/work/bpcore");
  return (
    <div className="min-h-screen bg-surface-primary">
      <Nav />

      <main
        id="main-content"
        className="mx-auto max-w-6xl lg:max-w-7xl px-6 lg:px-8 pb-20"
        style={{ paddingTop: "calc(var(--nav-h) + 3rem)" }}
      >
        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="pb-10">
          <Cap>Case Study — Enterprise Design System · Governance &amp; Architecture</Cap>
          <h1 className="text-4xl lg:text-[2.75rem] font-light text-ink-primary mb-5 leading-tight tracking-[-0.02em]">
            bpCore
          </h1>
          <p className="text-base text-ink-secondary max-w-2xl leading-relaxed">
            Architecting bp&rsquo;s enterprise design system from first principles —
            building the token architecture, component model, and governance
            structure that enabled five independent product squads to ship
            consistently across web and mobile without central bottlenecks.
          </p>
        </section>

        {/* ── META ─────────────────────────────────────────────────── */}
        <section className="border-t border-border-light pt-7 pb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <MetaItem label="Role" value="Design System Lead · Architecture & Governance" />
            <MetaItem label="Domain" value="Enterprise Design System · Web & Mobile" />
            <MetaItem label="Period" value="2022–Present" />
            <MetaItem
              label="Scope"
              value="System architecture · Token taxonomy · Governance model · Cross-squad adoption across 5 product teams"
            />
          </div>
        </section>

        <SectionDivider />

        {/* ── 01 INDUSTRY CONTEXT ──────────────────────────────────── */}
        <section className="pb-10">
          <Cap>01 — Industry Context</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Why enterprise design systems fail, and what it costs when they do
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                A design system at enterprise scale is not a Figma library. It is
                a governance infrastructure — a set of technical decisions, process
                structures, and organisational agreements that determine whether
                independent product teams make consistent decisions without
                requiring a central authority to review every one. At the scale of
                a multi-product portfolio with teams operating on independent
                roadmaps, the limiting factor is almost never the quality of
                the components. It is whether teams actually use them — and
                whether the system survives the first year of production without
                fragmenting back into the state it was built to replace.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The failure mode most organisations encounter is predictable.
                A design system is built with genuine technical quality, shipped
                with internal fanfare, and quietly abandoned within 18 months.
                The components are too rigid to accommodate real product
                complexity. The contribution pathway is too slow or too opaque
                for squads to use. Governance sits with a small central team that
                becomes a bottleneck rather than an enabler. Teams learn to work
                around the system rather than through it, and the component
                library that was supposed to consolidate debt instead becomes
                another layer of debt sitting alongside the existing one.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                What separates a design system that survives from one that
                doesn&rsquo;t is rarely technical. The token architecture can be
                well-structured, the components well-built, the documentation
                thorough — and the system can still fail if the organisational
                conditions for adoption are not deliberately designed. Adoption
                has to be more clearly faster than non-adoption, or rational
                teams will find ways around the overhead. Contribution has to be
                lightweight enough to use under delivery pressure, or gaps in the
                system will be filled locally and never consolidated. Governance
                has to produce decisions quickly enough to be useful, or it will
                be routed around.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                bp&rsquo;s product portfolio had reached the scale where the cost
                of fragmented design was measurable: in handoff overhead, in
                onboarding time for new designers, in the rework that
                accumulated when inconsistent components were discovered late in
                delivery cycles. The problem was not that the individual squads
                were building poorly — it was that they were each building the
                same things independently, and no mechanism existed to consolidate
                those decisions into shared value.
              </p>
            </div>
          </div>
          <div className="border border-border-light">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Enterprise Design System — Maturity Levels &amp; Failure Points
              </p>
            </div>
            <div className="px-5 py-3">
              <SystemMaturityMap />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── 02 PROBLEM DEFINITION ────────────────────────────────── */}
        <section className="pb-10">
          <Cap>02 — Problem Definition</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Design debt compounding faster than any squad could address alone
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-7">
            bp&rsquo;s product portfolio had grown to span multiple web and mobile
            products, each built and maintained by independent squads. Without a
            shared foundation, the same design problems were being solved
            independently across every team — producing subtle variations that
            compounded into a measurably incoherent experience across the suite.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border-light border border-border-light">
            {[
              {
                n: "01",
                t: "Redundant Component Production",
                b: "Every squad maintained its own version of the same primitives — buttons, form fields, data tables, status indicators. The same design decisions were being made five times, independently, producing divergent outputs with no mechanism to consolidate them.",
              },
              {
                n: "02",
                t: "Divergent Visual Language",
                b: "Subtle variations in colour application, spacing, type weight, and interaction patterns had accumulated across squads. No single violation was egregious — the aggregate effect was a product suite that did not read as a coherent platform, even where individual products were well-executed.",
              },
              {
                n: "03",
                t: "Fragile Design-to-Dev Handoff",
                b: "Without shared component definitions, every design handoff required engineers to interpret component intent from Figma files. Spec clarification cycles were routine. Rework after handoff — when engineers discovered ambiguities that had not been caught at review — was a consistent source of delivery overhead.",
              },
              {
                n: "04",
                t: "No Propagation Mechanism",
                b: "Brand updates or spacing scale changes required manual search-and-replace across every squad's Figma files and codebase. There was no single source of truth from which changes could propagate. Every global decision was a co-ordination exercise across five independent teams.",
              },
              {
                n: "05",
                t: "Onboarding Without a Baseline",
                b: "New designers joining any product squad faced months of reverse-engineering implicit conventions — learning the squad's specific patterns, component naming, and layout rules from existing work rather than from documented standards. Reaching production-ready output required a long implicit apprenticeship.",
              },
              {
                n: "06",
                t: "No Contribution Pathway",
                b: "When a squad hit a UI requirement not covered by shared patterns, they built locally. There was no route for that solution to become shared value. Patterns that could have benefited every team were instead built, used once, and left to accumulate as unreachable squad-specific debt.",
              },
            ].map((item) => (
              <div
                key={item.n}
                className="bg-surface-primary p-5 hover:bg-[#FAFAFA] transition-colors duration-150"
              >
                <p className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary mb-2.5">
                  {item.n}
                </p>
                <p className="text-[13px] font-medium text-ink-primary mb-1.5 leading-snug">
                  {item.t}
                </p>
                <p className="text-[12px] text-ink-secondary leading-relaxed">{item.b}</p>
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* ── 03 AUDIT & DIAGNOSIS ─────────────────────────────────── */}
        <section className="pb-10">
          <Cap>03 — Audit &amp; Diagnosis</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Mapping the actual state before deciding what to build
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Before any system architecture decisions were made, a structured
                audit was conducted across all five product squads — cataloguing
                every component in active production use, mapping the variations
                that existed across teams, and identifying where debt was most
                severe. The audit was not a design exercise; it was an
                organisational diagnosis. The goal was to understand the actual
                state of the portfolio, not the stated state.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Component-level duplication was more severe than any single team
                had visibility into. Each squad could see their own debt clearly;
                no one had visibility across all five simultaneously. The audit
                made the aggregate visible — and made the case for a shared
                foundation in concrete operational terms rather than design
                principle arguments.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Interviews with designers across squads surfaced the workflow
                cost of the fragmented state: the time spent reverse-engineering
                other squads&rsquo; components when work required cross-product
                consistency, the overhead of maintaining squad-specific
                documentation for patterns that every team needed, and the
                recurring tension between delivery speed and visual quality when
                no shared component existed for the thing being built.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The audit also identified which components had converged
                naturally across squads — cases where teams had independently
                reached similar solutions — and which had diverged most severely.
                Convergent components became the first candidates for
                consolidation; divergent components revealed where the design
                problem was genuinely unresolved rather than merely
                under-communicated.
              </p>
            </div>
          </div>
          <div className="border border-border-light mb-5">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Component Audit — Duplication Across Five Product Squads
              </p>
            </div>
            <div className="px-5 py-3">
              <ComponentAuditTable />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border-light border border-border-light">
            {[
              {
                i: "Finding 01",
                t: "No component had a single agreed definition",
                b: "Every shared UI primitive had at least two competing implementations across squads. There was no canonical version — only competing local conventions, none of which had enough authority to become the standard without a deliberate process to establish it.",
              },
              {
                i: "Finding 02",
                t: "Design debt was invisible at the squad level",
                b: "Individual squads had no visibility into the aggregate. Each team knew their own debt. The cross-portfolio picture — five teams separately maintaining 6+ button variants — was only visible from the audit, and it changed the stakeholder conversation significantly.",
              },
              {
                i: "Finding 03",
                t: "Handoff cost was structural, not behavioural",
                b: "The spec clarification overhead in design-to-dev handoff was not caused by unclear designers or inattentive engineers. It was caused by the absence of shared component contracts. The problem could not be solved by better communication — only by shared definitions.",
              },
              {
                i: "Finding 04",
                t: "Adoption would be voluntary or it would fail",
                b: "The audit interviews surfaced a consistent signal: squads would not adopt a new system under delivery pressure unless it was demonstrably faster than the status quo. Mandate without value was a path to the same failure pattern the previous tools had followed.",
              },
            ].map((f) => (
              <div key={f.i} className="bg-surface-primary p-5">
                <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary mb-3">
                  {f.i}
                </p>
                <p className="text-[13px] font-medium text-ink-primary mb-2 leading-snug">{f.t}</p>
                <p className="text-[12px] text-ink-secondary leading-relaxed">{f.b}</p>
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* ── 04 SYSTEM ARCHITECTURE ───────────────────────────────── */}
        <section className="pb-12">
          <Cap>04 — System Architecture</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Token-first, composable by design
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-8">
            The architectural decisions made at the foundation level determined
            what was possible everywhere above it. Getting the token taxonomy right
            was not a design detail — it was the structural commitment that made
            propagation, platform adaptability, and design/code parity viable.
            Every subsequent decision was made in service of the same goal:
            a system that was genuinely faster to use than not using it.
          </p>
          <div className="border border-border-light mb-6">
            <div className="border-b border-border-light px-5 py-2.5 grid grid-cols-1 lg:grid-cols-[220px_1fr_88px] gap-x-8">
              {["Architectural Decision", "Rationale", "Layer"].map((h) => (
                <p
                  key={h}
                  className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary"
                >
                  {h}
                </p>
              ))}
            </div>
            <div className="px-5">
              <PrincipleRow
                title="Semantic tokens as foundation"
                body="Named design decisions by their purpose, not their value. color.ink.primary is a semantic role; #1A1A1A is an implementation. A rebrand updates the implementation — nothing else changes. This was the decision that made global propagation viable."
                tag="Foundation"
              />
              <PrincipleRow
                title="Three-tier token hierarchy"
                body="Global tokens (raw values) → Alias tokens (semantic roles) → Component tokens (contextual use). Components never reference global tokens directly. This isolation meant component-level changes could not inadvertently affect unrelated surfaces."
                tag="Architecture"
              />
              <PrincipleRow
                title="Composition over enumeration"
                body="Structured the component library around composition rules rather than a catalogue of pre-built variants. Primitive components assembled into patterns; patterns into templates. Fewer total components expressing a wider range of UI — and a model that squads could extend without forking."
                tag="Components"
              />
              <PrincipleRow
                title="Figma / code parity as an organisational commitment"
                body="Tokens exported from a single source via Style Dictionary — changes in the token file propagated to Figma and code simultaneously. Parity was not a state to be maintained manually; it was a structural property of the architecture. Squads could trust that what they saw in Figma was what engineering would produce."
                tag="Parity"
              />
              <PrincipleRow
                title="Platform-adaptive components"
                body="Components designed to serve both web and mobile surfaces from shared token foundations, with platform-specific rendering logic handled at the component level. Product teams did not need to maintain separate web and mobile design files for the same component."
                tag="Platform"
              />
              <PrincipleRow
                title="Documentation as a first-class deliverable"
                body="Every component shipped with usage guidelines, do/don&rsquo;t examples, accessibility notes, and token references — authored alongside the component, not added retrospectively. Documentation that arrived after adoption had already happened was too late to influence decisions."
                tag="Enablement"
              />
            </div>
          </div>
          <div className="border border-border-light">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Token Architecture — Three-Tier Hierarchy
              </p>
            </div>
            <div className="px-5 py-3">
              <TokenHierarchy />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── 05 GOVERNANCE MODEL ──────────────────────────────────── */}
        <section className="pb-10">
          <Cap>05 — Governance Model</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Governance designed for adoption, not enforcement
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The governance model was the product. The component library was
                evidence that the governance worked. A system without contribution
                workflows eventually becomes a snapshot — correct at launch,
                increasingly outdated as products evolve around it. The governance
                model was what made bpCore a living system rather than a
                well-documented starting point that squads forked on day one.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The core design decision was incentive over mandate. Teams were
                never required to adopt bpCore — they were given strong reasons
                to want to. The first reason was time: using a bpCore component
                was consistently faster than building an equivalent from scratch,
                because it came with tokens, accessibility, documentation, and
                a code implementation already resolved. The second reason was
                quality: the review process that governed contributions meant
                every component in the system had been validated to a standard
                individual squads rarely had time to apply under delivery pressure.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Contribution was treated as a first-class workflow, not an
                afterthought. When a squad hit a UI requirement not covered by
                the existing component library, they had a clear, lightweight
                path to propose it for inclusion. Proposals were reviewed against
                explicit criteria — semantic correctness, accessibility compliance,
                token alignment, usage generalisability — and decisions were
                documented publicly regardless of outcome. A rejected proposal
                with a documented rationale was more useful to the squads than
                an approved one that had been accepted silently.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Cross-squad visibility was built into the governance process from
                the start. Contribution proposals were visible to all squads
                before decisions were made — which surfaced cases where multiple
                teams had independently identified the same gap, and allowed
                combined input to produce a better-specified solution than any
                single squad would have produced alone. The process created
                cross-squad communication that had not previously existed.
              </p>
            </div>
          </div>
          <div className="border border-border-light mb-6">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Contribution Workflow — Before &amp; After Governance
              </p>
            </div>
            <ContributionWorkflow />
          </div>
          <div className="border border-border-light divide-y divide-border-light">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr_100px] gap-x-8 px-5 py-2.5">
              {["Governance Principle", "How it operated in practice", "Purpose"].map((h) => (
                <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">
                  {h}
                </p>
              ))}
            </div>
            {[
              {
                principle: "Proposal-based contribution",
                practice: "Any squad could submit a contribution proposal. The bar was not perfection — it was a clear use case, token compliance, and evidence of real product need. Proposals without a real use case were declined with rationale.",
                purpose: "Quality",
              },
              {
                principle: "Public review decisions",
                practice: "All review outcomes — approved, rejected, deferred — were documented in the contribution log, visible to all squads. Rationale was always provided. This made the governance process legible and predictable.",
                purpose: "Trust",
              },
              {
                principle: "Adoption tracked, not assumed",
                practice: "Squad adoption was tracked quarterly — which components were in use, where the system had been extended locally, and which gaps remained unaddressed. Tracking made adoption visible to stakeholders and identified the next priority contributions.",
                purpose: "Accountability",
              },
              {
                principle: "No breaking changes without migration support",
                practice: "Any change to a shipped component that would require squads to update their implementation was accompanied by a documented migration path and a deprecation window. Breaking changes without migration support destroyed trust faster than any benefit they could provide.",
                purpose: "Safety",
              },
            ].map((item) => (
              <div
                key={item.principle}
                className="grid grid-cols-1 lg:grid-cols-[200px_1fr_100px] gap-x-8 gap-y-1 px-5 py-4 hover:bg-[#FAFAFA] transition-colors duration-150"
              >
                <p className="text-[13px] font-medium text-ink-primary leading-snug">{item.principle}</p>
                <p className="text-[13px] text-ink-secondary leading-relaxed">{item.practice}</p>
                <p className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary lg:text-right pt-0.5">
                  {item.purpose}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* ── 06 ENTERPRISE CONSTRAINTS ────────────────────────────── */}
        <section className="pb-10">
          <Cap>06 — Enterprise Constraints</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Constraints that shaped every architectural decision
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-7">
            A design system serving a multi-product enterprise portfolio operates
            under constraints that a squad-level component library does not.
            The system had to be correct at scale, not just in isolation — and
            correctness at scale requires accounting for the organisational
            and technical complexity the system lives inside.
          </p>
          <div className="border border-border-light divide-y divide-border-light">
            {[
              {
                title: "Multi-Platform Delivery",
                body: "bpCore served both web and mobile product surfaces — different rendering environments, different interaction paradigms, different performance constraints. The token architecture provided a shared semantic foundation; platform-specific rendering was handled at the component implementation level. Squads building for mobile did not maintain a separate design system.",
              },
              {
                title: "Independent Squad Release Cadences",
                body: "Five product squads shipped on different cycles, with different engineering priorities and different product managers. The governance model could not assume synchronised releases or simultaneous adoption. Version management and deprecation windows had to accommodate squads in different states of adoption at the same time.",
              },
              {
                title: "Accessibility — WCAG 2.1 AA",
                body: "Enterprise software procurement in regulated industries requires demonstrable accessibility compliance. Colour contrast ratios, keyboard navigation, focus management, and screen reader compatibility were validated as part of the component review process — not assessed by individual squads during product delivery. Accessibility was a property of the system, not a squad responsibility.",
              },
              {
                title: "Brand Governance vs. Product Flexibility",
                body: "bp operates a global brand with defined visual identity standards. bpCore had to implement those standards precisely while giving product teams the flexibility to compose interfaces that served different functional contexts. The token layer was the mechanism that made this possible — brand values lived in the global token tier; product teams composed from the semantic tier above it.",
              },
              {
                title: "Figma / Code Synchronisation Integrity",
                body: "Token parity between Figma and code was a structural commitment, not a best-effort goal. Any state where the design environment and the engineering environment diverged — even temporarily — eroded designer confidence in the system and reintroduced the spec clarification overhead the system had been built to eliminate.",
              },
              {
                title: "Onboarding New Designers Mid-Cycle",
                body: "Product squads hired designers throughout the year, not only at system launch. The documentation and onboarding pathway had to be sufficient for a designer joining six months after launch to reach production-ready output without needing a walkthrough from a system team member. Documentation that required institutional knowledge to interpret was a system failure.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-x-8 gap-y-1 px-5 py-4 hover:bg-[#FAFAFA] transition-colors duration-150"
              >
                <p className="text-[13px] font-medium text-ink-primary leading-snug">{item.title}</p>
                <p className="text-[13px] text-ink-secondary leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* ── 07 OUTCOMES ──────────────────────────────────────────── */}
        <section className="pb-10">
          <Cap>07 — Outcomes</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Operational outcomes across design, engineering, and the product organisation
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-7">
            Outcomes were tracked against baselines established during the audit
            phase — component duplication counts, spec clarification frequency,
            onboarding time, and cross-squad consistency measures. The most
            significant outcomes were not the metrics; they were the organisational
            behaviours the system changed.
          </p>
          <div className="border border-border-light divide-y divide-border-light">
            <div className="grid grid-cols-1 lg:grid-cols-[160px_200px_1fr] gap-x-8 px-5 py-2.5">
              {["Area", "Signal", "Outcome"].map((h) => (
                <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">
                  {h}
                </p>
              ))}
            </div>
            <div className="px-5">
              <OutcomeRow
                area="Handoff Friction"
                signal="60% reduction in spec clarification cycles"
                outcome="Measured by reduction in design-to-engineering clarification tickets and rework rounds after handoff. Shared component contracts replaced per-handoff specification — engineers could implement against the system definition rather than interpreting intent from Figma files. The reduction was tracked over three release cycles after full adoption."
              />
              <OutcomeRow
                area="Designer Onboarding"
                signal="Day-one production-ready baseline"
                outcome="New designers joining any product squad after bpCore adoption reached production-ready output from their first working day — onboarding against documented standards rather than reverse-engineering squad conventions. The previous average was measured in weeks, not days. This had a direct impact on squad delivery capacity during ramp periods."
              />
              <OutcomeRow
                area="Component Debt"
                signal="Zero new component duplicates post-adoption"
                outcome="After all five squads had adopted bpCore, the audit process confirmed no new duplicate components had been introduced. Gaps in the system were handled through the contribution workflow — solutions became shared value rather than local debt. The compounding effect that had produced the pre-bpCore state was structurally interrupted."
              />
              <OutcomeRow
                area="Brand Propagation"
                signal="Single-source updates across web and mobile"
                outcome="The first brand token update after full adoption required changes to a single token file — and propagated to both Figma and all production surfaces automatically. The equivalent update in the pre-bpCore state would have required coordinated manual changes across five squad codebases and Figma libraries, with a high probability of inconsistent application."
              />
              <OutcomeRow
                area="Cross-Squad Consistency"
                signal="Unified visual language across 5 squads"
                outcome="Qualitative assessment confirmed by design review: the product suite read as a coherent platform following adoption. The subtle variations that had accumulated across squads — spacing inconsistencies, type weight deviations, status pattern divergence — were resolved not by correction but by structural elimination. Squads composing from the same token layer could not produce the divergence that had previously required ongoing review to identify."
              />
              <OutcomeRow
                area="Governance Sustainability"
                signal="Contribution model operating without central bottleneck"
                outcome="The contribution review process was handling squad proposals within the defined review window consistently twelve months after launch — without requiring the system team to scale headcount proportionally to the squad workload it served. The governance model had been designed to distribute the review load rather than concentrate it, and that design held under production conditions."
              />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── 08 REFLECTION ────────────────────────────────────────── */}
        <section className="pb-10">
          <Cap>08 — Reflection</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-8 leading-snug tracking-[-0.02em]">
            What this work taught me about design systems leadership
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-4 border-t border-border-light pt-6">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The most useful reframe I arrived at during this work was that
                the governance model was the product — the component library was
                evidence that the governance was working. A design system without
                a contribution workflow and a clear decision process is a
                snapshot. Snapshots age. The longevity of the system depended on
                whether the process structures we built alongside the components
                were robust enough to handle the real complexity of five
                independent teams with different priorities operating under
                delivery pressure.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The decision to incentivise adoption rather than mandate it was
                the right call, but it required discipline to maintain. Mandates
                are easier to enforce than incentives are to sustain — and there
                were moments when delivery pressure produced arguments for making
                adoption compulsory. The argument we held to was that a system
                teams were required to use but did not find faster was a system
                they would circumvent. The only durable adoption was adoption
                that made rational sense under the conditions squads actually
                operated in.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The audit before building was the most important investment in
                the project. The component duplication data changed the
                stakeholder conversation from a design principle argument — &ldquo;a
                design system would be valuable&rdquo; — to an operational cost
                argument — &ldquo;we are paying this specific cost right now, and it
                is growing.&rdquo; Those are different conversations with different
                levels of organisational traction.
              </p>
            </div>
            <div className="space-y-4 border-t border-border-light pt-6">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                If I were approaching this work again, I would involve engineers
                earlier in the token naming convention decisions — specifically
                before those conventions were finalised. The semantic layer we
                built was technically correct, but some of the naming choices
                that felt natural from a design perspective required translation
                effort from engineers accustomed to different naming conventions
                in their codebases. Earlier cross-functional input would have
                produced naming that was more immediately legible on both sides
                of the handoff.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The cross-squad visibility the contribution process created was
                an unexpected secondary outcome. Squads that had not previously
                had structured communication about design decisions found
                themselves in productive conversations about shared problems
                because the contribution workflow surfaced them. The system
                produced organisational alignment as a side effect of the
                governance process — something that had been a deliberate goal
                of the design but that emerged more strongly than anticipated
                once the process was running.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                What this work confirmed above all: design systems problems are
                organisational problems that manifest technically. The component
                duplication, the handoff friction, the onboarding overhead — these
                were symptoms of teams that had never been given a viable path to
                shared decisions. Building that path was the design work. The
                components were what it produced.
              </p>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── NAV FOOTER ───────────────────────────────────────────── */}
        <nav aria-label="Case study navigation" className="pb-2">
          <div className="flex items-start justify-between gap-8">
            {prev ? (
              <div>
                <p className="eyebrow mb-3">Previous</p>
                <Link
                  href={prev.pageUrl!}
                  className="group flex items-center gap-2 min-h-[44px]"
                  aria-label={`Previous case study: ${prev.title}`}
                >
                  <span className="text-xl text-ink-tertiary group-hover:text-accent transition-colors duration-200" aria-hidden="true">←</span>
                  <span className="text-xl font-extralight text-ink-primary group-hover:text-accent transition-colors duration-200 leading-snug max-w-xs">{prev.title}</span>
                </Link>
              </div>
            ) : (
              <Link
                href="/#work"
                className="inline-flex items-center gap-1.5 text-[12px] text-ink-tertiary hover:text-ink-primary transition-colors duration-200"
              >
                <span>←</span>
                <span>Back to work</span>
              </Link>
            )}
            {next && (
              <div className="text-right">
                <p className="eyebrow mb-3 text-right">Next</p>
                <Link
                  href={next.pageUrl!}
                  className="group flex items-center gap-2 justify-end min-h-[44px]"
                  aria-label={`Next case study: ${next.title}`}
                >
                  <span className="text-xl font-extralight text-ink-primary group-hover:text-accent transition-colors duration-200 leading-snug max-w-xs text-right">{next.title}</span>
                  <span className="text-xl text-ink-tertiary group-hover:text-accent transition-colors duration-200" aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>
        </nav>
      </main>
      <Footer />
    </div>
  );
}
