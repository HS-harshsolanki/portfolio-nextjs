import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { getCaseStudyNav } from "@/lib/case-study-nav";

export const metadata: Metadata = {
  title: "Commercial Loan Origination — Harsh Solanki",
  description:
    "Redesigning the workflow architecture of FIS's commercial loan origination platform for global banking clients — restructuring a 40-step compliance-driven process around the actual decision logic of underwriters and loan officers without compromising regulatory integrity.",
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

// ─── Industry Context — Stakeholder Map ───────────────────────────────────

function LoanStakeholderMap() {
  const roles = [
    {
      role: "Underwriter",
      freq: "Daily — primary workflow operator",
      primary: "Decision-relevant information at each step, clear dependency surfacing, error recovery without escalation",
    },
    {
      role: "Credit Analyst",
      freq: "Per application — risk assessment",
      primary: "Risk model inputs, comparative data access, clean structured data entry",
    },
    {
      role: "Compliance Officer",
      freq: "Review stage — regulatory sign-off",
      primary: "Audit trail completeness, flag resolution, regulatory checklist verification",
    },
    {
      role: "Senior Approver",
      freq: "Final stage — approval authority",
      primary: "Summarised risk profile, documented decision rationale, delegated authority routing",
    },
    {
      role: "Operations Manager",
      freq: "Oversight — queue and SLA management",
      primary: "Application status visibility, bottleneck identification, workload distribution",
    },
  ];
  return (
    <div className="divide-y divide-border-light">
      <div className="grid grid-cols-3 gap-x-8 py-2.5">
        {["User Role", "Engagement", "Primary Operational Need"].map((h) => (
          <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">
            {h}
          </p>
        ))}
      </div>
      {roles.map((r) => (
        <div
          key={r.role}
          className="grid grid-cols-3 gap-x-8 py-3 items-start hover:bg-[#FAFAFA] -mx-5 px-5 transition-colors duration-150"
        >
          <p className="text-[13px] font-medium text-ink-primary">{r.role}</p>
          <p className="text-[12px] text-ink-secondary leading-snug">{r.freq}</p>
          <p className="text-[12px] text-ink-secondary leading-snug">{r.primary}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Research — Workflow Sequence Audit ───────────────────────────────────

function SequenceAudit() {
  const stages = [
    {
      stage: "Borrower ID",
      regOrder: "Step 1",
      decisionOrder: "Step 1",
      alignment: "aligned",
      note: "Aligned",
    },
    {
      stage: "Credit History",
      regOrder: "Step 2",
      decisionOrder: "Step 2",
      alignment: "aligned",
      note: "Aligned",
    },
    {
      stage: "Business Verification",
      regOrder: "Step 3",
      decisionOrder: "Steps 1–2",
      alignment: "misaligned",
      note: "Misaligned",
    },
    {
      stage: "Financial Statements",
      regOrder: "Steps 4–6",
      decisionOrder: "Step 3",
      alignment: "partial",
      note: "Partial",
    },
    {
      stage: "Collateral Details",
      regOrder: "Step 7",
      decisionOrder: "Step 4",
      alignment: "aligned",
      note: "Aligned",
    },
    {
      stage: "Compliance Docs",
      regOrder: "Steps 8–12",
      decisionOrder: "Continuous",
      alignment: "misaligned",
      note: "Misaligned",
    },
    {
      stage: "Approval Routing",
      regOrder: "Step 13+",
      decisionOrder: "Step 5",
      alignment: "aligned",
      note: "Aligned",
    },
  ];
  const alignStyle: Record<string, string> = {
    aligned:    "bg-[#F5F5F5]",
    partial:    "bg-[#E6E6E6]",
    misaligned: "bg-[#D9D9D9]",
  };
  return (
    <div className="space-y-3">
      <div className="overflow-x-auto">
        <div className="grid grid-cols-7 gap-px bg-border-light min-w-[560px]">
          {stages.map((s) => (
            <div
              key={s.stage}
              className={`${alignStyle[s.alignment]} flex flex-col items-center justify-center py-5 px-2 text-center`}
            >
              <p className="text-[11px] font-medium text-ink-primary mb-1.5 leading-snug">{s.stage}</p>
              <p className="text-[10px] tracking-wide uppercase text-ink-tertiary">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-4">
        {[
          { label: "Regulatory / decision order aligned",  cls: "bg-[#F5F5F5]" },
          { label: "Partial alignment",                    cls: "bg-[#E6E6E6]" },
          { label: "Structural mismatch",                  cls: "bg-[#D9D9D9]" },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-1.5">
            <div className={`w-2.5 h-2.5 ${l.cls} border border-border-light shrink-0`} />
            <p className="text-[10px] text-ink-tertiary">{l.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Systems Thinking — Decision Dependency Map ────────────────────────────

function DecisionDependencyMap() {
  const decisions = [
    {
      decision: "Credit eligibility",
      requiredBefore: "Collateral evaluation, pricing",
      dependsOn: "Borrower ID, credit history, business verification",
      risk: "High",
    },
    {
      decision: "Collateral evaluation",
      requiredBefore: "Risk-adjusted pricing, final approval",
      dependsOn: "Credit eligibility confirmed, collateral details, appraisal",
      risk: "High",
    },
    {
      decision: "Risk-adjusted pricing",
      requiredBefore: "Compliance documentation, approval routing",
      dependsOn: "Credit assessment, collateral valuation, market policy",
      risk: "Medium",
    },
    {
      decision: "Compliance documentation",
      requiredBefore: "Final approval routing",
      dependsOn: "All preceding decisions confirmed",
      risk: "Critical",
    },
    {
      decision: "Approval authority routing",
      requiredBefore: "Loan disbursement",
      dependsOn: "Complete document set, delegated authority matrix",
      risk: "High",
    },
  ];
  const riskStyle: Record<string, string> = {
    Critical: "text-ink-primary font-medium",
    High:     "text-ink-secondary",
    Medium:   "text-ink-tertiary",
  };
  return (
    <div className="divide-y divide-border-light">
      <div className="grid grid-cols-[160px_170px_1fr_72px] gap-x-6 py-2.5">
        {["Decision Point", "Required Before", "Depends On", "Error Risk"].map((h) => (
          <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">
            {h}
          </p>
        ))}
      </div>
      {decisions.map((d) => (
        <div
          key={d.decision}
          className="grid grid-cols-[160px_170px_1fr_72px] gap-x-6 py-3 items-start -mx-5 px-5 hover:bg-[#FAFAFA] transition-colors duration-150"
        >
          <p className="text-[13px] font-medium text-ink-primary leading-snug">{d.decision}</p>
          <p className="text-[12px] text-ink-secondary leading-snug">{d.requiredBefore}</p>
          <p className="text-[12px] text-ink-secondary leading-snug">{d.dependsOn}</p>
          <p className={`text-[11px] tracking-[0.04em] ${riskStyle[d.risk]}`}>{d.risk}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Design Approach — Before / After Workflow ────────────────────────────

function BeforeAfterOrigination() {
  const before = [
    "Section 1: Borrower identification — 8 required fields in regulatory order",
    "Section 2: Business entity verification — 12 fields regardless of application type",
    "Section 3: Credit history — full 15-field form before risk posture is known",
    "Section 4: Financial statements — 18 fields, many irrelevant to application type",
    "Section 5: Collateral information — entered before credit assessment is resolved",
    "Section 6–10: Compliance declarations — discrete sections, entered sequentially",
  ];
  const after = [
    "Application type selection — surfaces only the relevant workflow path",
    "Credit assessment stage — borrower, credit, and risk signals surfaced together by dependency",
    "Collateral and structure — displayed only when credit profile warrants progression",
    "Compliance fields inline — surfaced at the decision point where they become relevant",
    "Approval routing — automatic based on risk tier and delegated authority matrix",
  ];
  return (
    <div className="grid grid-cols-2 gap-px bg-border-light">
      <div className="bg-[#F7F7F7] p-6">
        <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary mb-5">
          Before — Regulatory Sequence Imposed as UI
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
            40+ sequential steps &nbsp;·&nbsp; legal order, not decision order &nbsp;·&nbsp; high mid-workflow error rate
          </p>
        </div>
      </div>
      <div className="bg-white p-6">
        <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-secondary mb-5">
          After — Task Logic, Compliance Preserved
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
            Decision-ordered &nbsp;·&nbsp; all compliance fields preserved &nbsp;·&nbsp; 0 errors post-launch
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default function CLOCaseStudy() {
  const { prev, next } = getCaseStudyNav("/work/fis");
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
          <Cap>Case Study — BFSI · Commercial Lending · Compliance UX</Cap>
          <h1 className="text-4xl lg:text-[2.75rem] font-light text-ink-primary mb-5 leading-tight tracking-[-0.02em]">
            Commercial Loan Origination
          </h1>
          <p className="text-base text-ink-secondary max-w-2xl leading-relaxed">
            Redesigning the workflow architecture of FIS&rsquo;s commercial loan
            origination platform for global banking clients — restructuring a
            compliance-driven 40-step process around the actual decision logic
            of underwriters and loan officers, without compromising a single
            regulatory requirement.
          </p>
        </section>

        {/* ── META ─────────────────────────────────────────────────── */}
        <section className="border-t border-border-light pt-7 pb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <MetaItem label="Role"    value="Senior UX Designer" />
            <MetaItem label="Domain"  value="BFSI · Commercial Lending" />
            <MetaItem label="Period"  value="2018–2019" />
            <MetaItem label="Scope"   value="End-to-end UX — research, workflow architecture, compliance mapping, usability testing, delivery" />
          </div>
        </section>

        <SectionDivider />

        {/* ── 01 INDUSTRY CONTEXT ──────────────────────────────────── */}
        <section className="pb-10">
          <Cap>01 — Industry Context</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            The structural complexity of regulated lending operations
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Commercial loan origination is among the most procedurally
                complex workflows in enterprise financial software. A single
                loan application involves five or more distinct operational
                roles — underwriters, credit analysts, compliance officers,
                senior approvers, and operations managers — each contributing
                to a workflow that spans weeks, involves hundreds of data
                points, and must produce a complete audit trail at every
                decision stage. The stakes are institutional: a compliance
                error in a commercial lending workflow does not just affect
                the loan in question. It carries regulatory and reputational
                consequences for the bank, and in some jurisdictions it
                triggers mandatory reporting obligations.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Underwriters — the primary operators of the system — manage
                multiple applications simultaneously, each at a different stage
                of the origination lifecycle. Their work is inherently
                non-linear: a decision made in step 4 may surface information
                that requires revisiting step 2. An appraisal returned late
                may pause one application while work continues on three others.
                The cognitive model of an experienced underwriter is a
                dynamic, dependency-aware mental graph — not a linear
                sequential checklist. Systems that impose a checklist mental
                model on this cognitive structure create friction at every
                point where the two diverge.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Regulatory frameworks for commercial lending — Basel capital
                requirements, anti-money-laundering obligations, jurisdiction-
                specific disclosure rules — create mandatory procedural
                structures that exist for legitimate reasons. The problem is
                not that these requirements exist. The problem is that they
                were designed by regulators to define what information must be
                captured and what decisions must be documented — not to define
                the order in which underwriters make those decisions. When
                system designers translate compliance checklists directly into
                UI form sequences, they impose a legal document structure on
                a cognitive workflow. The result is an interface that is
                simultaneously compliant and unusable.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                FIS&rsquo;s commercial loan origination system was deployed across
                global banking institutions — from mid-size regional banks to
                international lending operations — each with their own
                client-specific compliance overlays on top of the base
                regulatory framework. The platform had to accommodate this
                variance without producing separate product instances per
                client, and it had to do so in an environment where the
                cost of a usability failure is not measured in satisfaction
                scores but in operational risk, processing delays, and
                downstream regulatory exposure.
              </p>
            </div>
          </div>
          <div className="border border-border-light">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Loan Origination — User Roles &amp; Primary Operational Needs
              </p>
            </div>
            <div className="px-5 py-3">
              <LoanStakeholderMap />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── 02 PROBLEM DEFINITION ────────────────────────────────── */}
        <section className="pb-10">
          <Cap>02 — Problem Definition</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Compliance requirements translated directly into cognitive load
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-7">
            The origination system had been built by systematically converting
            regulatory requirements into form fields and regulatory sequence
            into form order. This produced a technically compliant product
            that was operationally expensive to use — where the interface
            reflected the structure of the legal framework rather than the
            structure of the work.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border-light border border-border-light">
            {[
              {
                n: "01",
                t: "Regulatory Sequence Imposed as Task Sequence",
                b: "The 40-step workflow was structured in the order mandated by regulatory documentation — not the order in which an underwriter makes decisions. Fields required for late-stage compliance were surfaced before the information needed to complete them was available, causing routine abandonment and restart.",
              },
              {
                n: "02",
                t: "Information Surfaced Out of Decision Order",
                b: "Credit history, collateral, and financial statement sections were presented in fixed regulatory sequence regardless of how their information related to actual decision dependencies. Underwriters were forced to collect information they could not yet use — and defer decisions until sections the system had not yet reached.",
              },
              {
                n: "03",
                t: "Error Recovery Required Supervisor Intervention",
                b: "Mid-workflow errors — incorrect field entries, missed dependencies, validation failures — did not offer system-guided recovery paths. Operators who encountered an error state needed supervisor intervention or a full workflow restart to resolve it. Error recovery was treated as an exception, not a designed state.",
              },
              {
                n: "04",
                t: "Audit Trail Created Post-Hoc",
                b: "Compliance documentation was structured as a discrete end-stage section rather than a continuous record built throughout the workflow. This meant the audit trail was assembled after decisions had been made rather than capturing decisions as they occurred — producing documentation that reflected what was required, not necessarily what had happened.",
              },
              {
                n: "05",
                t: "Multi-Application Context Switching",
                b: "Underwriters managing several applications simultaneously had no way to track the status of parallel applications within the system. Application state was not surfaced at a glance — each status check required navigating into an individual application record, adding overhead that compounded with application volume.",
              },
              {
                n: "06",
                t: "Onboarding Required Institutional Knowledge",
                b: "New underwriters could not become productive from documentation alone. The gap between the system's implied workflow and the actual decision logic that experienced operators had learned was transmitted through informal training rather than captured in the tool. Ramp time reflected the interface's complexity, not the job's.",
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

        {/* ── 03 DISCOVERY & RESEARCH ──────────────────────────────── */}
        <section className="pb-10">
          <Cap>03 — Discovery &amp; Research</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Mapping the actual decision sequence against the documented one
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Research began by embedding with underwriters and loan officers
                at client institutions — not interviewing them about the system,
                but observing them operating it under live conditions. The most
                important finding was immediate: the sequence in which experienced
                underwriters mentally processed an application was not the
                sequence the system imposed. Veteran operators had developed
                stable workarounds — printing complete application packets to
                work offline in decision order, then entering data back into the
                system in the required regulatory sequence — because the system
                offered no other way to work the way their expertise actually
                operated.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Compliance officers were interviewed separately and proved to be
                an unexpectedly important design voice. Their concern was not
                usability — it was audit trail integrity. Post-hoc compliance
                sections produced documentation that described what was captured
                at the end of the process, not what decisions were made and when.
                For regulatory examination, the distinction matters: a regulator
                reviewing a loan file is looking for evidence that the decision
                process was sound, not just that the required fields were
                eventually populated.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Error pattern analysis across submitted applications revealed
                that mistakes clustered at section transitions rather than within
                sections. Underwriters completing a section correctly would
                encounter the next section out of decision-dependency sequence,
                lack the information to complete it accurately, make best-guess
                entries, and discover the error only when a later section
                surfaced the conflict. This pattern — correct local decisions
                producing incorrect downstream state — was structural, not
                behavioural. It could not be resolved by better training.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Scenario-based usability sessions with junior and experienced
                underwriters confirmed the expertise gap quantitatively.
                Experienced operators completed the workflow in significantly
                less time — not because they were faster, but because they
                had learned to work around the system rather than through it.
                Junior operators followed the system as documented and
                experienced the full friction of the regulatory sequence.
                The gap between their performance was a measure of how much
                the system was asking users to compensate for rather than
                support.
              </p>
            </div>
          </div>
          <div className="border border-border-light mb-5">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Workflow Sequence Audit — Regulatory Order vs. Decision Order
              </p>
            </div>
            <div className="px-5 py-4">
              <SequenceAudit />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border-light border border-border-light">
            {[
              {
                i: "Finding 01",
                t: "Experienced operators worked around the system, not through it",
                b: "Veteran underwriters had stable offline workarounds — printing packets, working in decision order, re-entering data — because no in-system path existed for their actual workflow. Their performance masked the system's true friction from usage metrics.",
              },
              {
                i: "Finding 02",
                t: "Errors were structural, not behavioural",
                b: "Mistake patterns clustered at section transitions, not within sections. The error source was decision-dependency mismatch — operators were asked to enter information before they had the context to enter it accurately. Training could not resolve a structural sequence problem.",
              },
              {
                i: "Finding 03",
                t: "Audit trail integrity was a compliance concern, not just a UX one",
                b: "Compliance officers identified a gap between what the audit trail documented and what would satisfy regulatory examination. Post-hoc documentation recorded that fields were populated — not that decisions were made in the right order and for defensible reasons.",
              },
              {
                i: "Finding 04",
                t: "Regulatory and decision sequences were significantly different",
                b: "Systematic mapping confirmed that five of seven workflow stages had meaningful divergence between regulatory ordering and actual decision logic. The design problem was precisely bounded: resequencing around decision dependencies without altering the compliance data requirements.",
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

        {/* ── 04 SYSTEMS THINKING ──────────────────────────────────── */}
        <section className="pb-12">
          <Cap>04 — Systems Thinking</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Compliance as structure, not as sequence
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-8">
            The framing that made the redesign viable was a precise distinction:
            compliance defines what must be captured and documented — it does not
            define the order in which an underwriter makes decisions. The
            regulatory framework is a constraint on completeness and
            auditability, not a prescription for task sequence. Separating
            these two concerns was the architectural move that allowed the
            workflow to be restructured around decision logic while preserving
            every compliance requirement intact. Every field remained.
            Every audit requirement was met. The sequencing was the intervention.
          </p>
          <div className="border border-border-light mb-6">
            <div className="border-b border-border-light px-5 py-2.5 grid grid-cols-1 lg:grid-cols-[220px_1fr_88px] gap-x-8">
              {["Design Principle", "Operational Rationale", "Layer"].map((h) => (
                <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">
                  {h}
                </p>
              ))}
            </div>
            <div className="px-5">
              <PrincipleRow
                title="Decision sequence over data sequence"
                body="The workflow was structured around the order in which underwriters make decisions, not the order in which regulatory frameworks list data requirements. Information surfaced when it was needed for a decision — not when a form section came due."
                tag="Architecture"
              />
              <PrincipleRow
                title="Progressive disclosure by dependency"
                body="Subsequent workflow stages were surfaced only when the information required to complete them accurately was available. Collateral sections did not appear until credit eligibility was assessed. Compliance documentation was not separated into a discrete end-stage section — it was integrated at the decision point where each compliance requirement became active."
                tag="Disclosure"
              />
              <PrincipleRow
                title="Continuous audit trail by design"
                body="The audit record was built as a continuous log of decisions made, information received, and sign-offs given throughout the workflow — not assembled retrospectively from completed form sections. This made the trail a record of the actual process rather than a post-hoc account of the required fields."
                tag="Compliance"
              />
              <PrincipleRow
                title="Error prevention through dependency surfacing"
                body="Information dependencies between workflow stages were made explicit — operators could see what was required before they reached a stage that depended on it. This prevented the section-boundary errors that research had identified as the primary error source: decisions made without the context required to make them accurately."
                tag="Resilience"
              />
              <PrincipleRow
                title="Application-type branching"
                body="Workflow paths were differentiated by application type at the outset — commercial real estate, working capital, equipment finance — surfacing only the fields and stages relevant to the application in question. The base regulatory requirements were preserved across all paths; the surface area presented to the operator was proportional to the actual complexity of the specific application."
                tag="Navigation"
              />
              <PrincipleRow
                title="Approval routing by rules, not by manual navigation"
                body="Approval authority routing — which approver level was required given the risk profile and loan size — was determined by the system based on the delegated authority matrix, not navigated manually by the operator. This eliminated a class of routing errors that had previously occurred when operators manually selected the approval level."
                tag="Governance"
              />
            </div>
          </div>
          <div className="border border-border-light">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Decision Dependency Map — Commercial Loan Origination
              </p>
            </div>
            <div className="px-5 py-3">
              <DecisionDependencyMap />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── 05 DESIGN APPROACH ───────────────────────────────────── */}
        <section className="pb-10">
          <Cap>05 — Design Approach</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Restructuring the workflow without touching the compliance requirements
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The design process began with a constraint that was also a
                clarifying frame: every compliance field must remain, every
                audit requirement must be met, and the system must pass
                regulatory review after launch. This was not a limitation on
                the redesign — it was its precise scope. The problem was
                sequencing and surfacing, not scope reduction.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The mapping exercise — comparing the regulatory sequence to the
                actual decision sequence derived from research — produced a
                reordering specification before any screen was designed. Each
                section was assessed against its actual decision dependencies:
                what information was required to complete it accurately, what
                decision it enabled downstream, and where in the decision
                lifecycle it belonged. This mapping was reviewed and signed off
                by compliance officers before design work began — establishing
                that the reordering preserved regulatory integrity before
                usability optimisation was introduced.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Progressive disclosure was applied at the section level: stages
                of the workflow that depended on prior decisions being resolved
                were not surfaced until those decisions were made. This required
                an explicit dependency model — a set of rules governing which
                stages unlocked which — that was built in collaboration with
                compliance and engineering before implementation began.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Compliance documentation was removed from its position as a
                discrete end-stage section and integrated throughout the
                workflow at the decision points where each compliance
                requirement became active. An anti-money-laundering declaration
                that was required at borrower identification was surfaced there,
                not at a compliance section reached fifteen steps later. Every
                compliance requirement remained — its position in the workflow
                was moved to where it was decision-relevant rather than
                where regulatory documentation had placed it.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Error states were redesigned as recoverable, guided paths rather
                than terminal failures. Validation logic was surfaced inline,
                at the field level, rather than as section-level submission
                failures. Dependency violations — where a downstream section
                referenced information that had not been resolved upstream —
                were surfaced as clear blockage states with explicit
                identification of what was required to proceed.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Every significant workflow change was validated in two parallel
                streams throughout the design process: usability testing with
                practising underwriters and loan officers, and compliance review
                with the regulatory team. Neither stream could advance without
                the other. A usability improvement that had not cleared
                compliance review was not implemented. A compliance requirement
                that could not be met in a usable form was escalated for
                joint resolution rather than accepted as a fixed constraint.
              </p>
            </div>
          </div>
          <div className="border border-border-light">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Workflow Redesign — Origination Sequence
              </p>
            </div>
            <BeforeAfterOrigination />
          </div>
        </section>

        <SectionDivider />

        {/* ── 06 ENTERPRISE CONSTRAINTS ────────────────────────────── */}
        <section className="pb-10">
          <Cap>06 — Enterprise Constraints</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Designing within a framework where error has institutional consequences
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-7">
            Financial services software operates under a constraint set that
            most enterprise products do not face. Every design decision was
            evaluated not just for usability but for regulatory defensibility —
            the ability to demonstrate, under examination, that the system
            supported compliant decision-making at every stage.
          </p>
          <div className="border border-border-light divide-y divide-border-light">
            {[
              {
                title: "Regulatory Audit Trail Requirements",
                body: "Every decision made during loan origination — credit assessment, collateral evaluation, compliance sign-off — must be traceable to the operator who made it, the information available at the time, and the timestamp of the action. The system had to produce an audit trail that would satisfy regulatory examination, not just populate the required fields. This shaped every decision about how information was captured, sequenced, and stored.",
              },
              {
                title: "Multi-Jurisdiction Compliance Overlay",
                body: "Banking clients operated across multiple jurisdictions with jurisdiction-specific compliance requirements layered on top of the base regulatory framework. The system had to accommodate client-specific compliance configurations without requiring separate product instances per client. Configuration flexibility was a procurement requirement, not a feature — clients would not deploy a system that required manual overrides to meet their regulatory obligations.",
              },
              {
                title: "Role-Based Access and Delegation",
                body: "Commercial lending involves strict segregation of duties — the operator entering data, the officer making the credit decision, and the approver granting final authority must be distinct roles with distinct access permissions. The approval authority matrix — which loan size and risk tier requires which approval level — is itself a regulatory requirement in many jurisdictions. The UX had to make these delegation paths legible without adding navigation overhead to the primary workflow.",
              },
              {
                title: "Zero-Error Tolerance on Compliance Fields",
                body: "In commercial lending, a compliance field entered incorrectly is not a data quality issue — it is a potential regulatory violation. The system could not trade usability for compliance accuracy. Every optimisation that reduced friction on a compliance field had to be validated against the risk of incorrect entry before it was implemented. The error rate target for compliance fields post-launch was zero, and it was treated as a hard constraint throughout the design process.",
              },
              {
                title: "Core Banking System Integration",
                body: "The origination system did not operate in isolation — it was integrated with core banking systems, credit bureaus, collateral management platforms, and document management repositories. Design decisions about information surfacing and field sequencing had to account for the latency and data format characteristics of these integrations. Fields dependent on external data lookups required explicit loading states and failure handling built into the workflow design.",
              },
              {
                title: "Legacy Deployment Constraints",
                body: "Global banking clients operated on deployment cycles measured in quarters, not weeks. The redesigned workflow had to be deliverable as an upgrade to the existing system — not a replacement — with a migration path that did not require simultaneous retraining of all operators. Workflow changes were staged and introduced with explicit in-system guidance so that operators encountering the new sequence for the first time were oriented rather than disoriented.",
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
            Operational and compliance outcomes across client deployments
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-7">
            Outcomes were tracked across usability benchmarking sessions,
            post-deployment error analysis, and structured reviews with
            client operations teams and compliance officers at six and twelve
            months after launch. The compliance outcome — zero errors
            post-launch — was the primary success criterion and was treated
            as such throughout the design process.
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
                area="Compliance Integrity"
                signal="Zero compliance errors post-launch"
                outcome="No compliance field errors were recorded across all client deployments in the post-launch monitoring period — the most significant outcome given the regulatory stakes of the domain. The dual-validation process throughout design — parallel usability and compliance review — produced a workflow that was measurably both more usable and more reliably compliant than its predecessor."
              />
              <OutcomeRow
                area="Form Completion"
                signal="10% improvement across complex workflows"
                outcome="Measured across multi-step origination workflows against pre-redesign baseline, comparing operators working on equivalent application types. The improvement was concentrated in the workflow stages where regulatory and decision sequence had diverged most severely — precisely where research had identified the highest friction."
              />
              <OutcomeRow
                area="Operator Training"
                signal="20% reduction in time-to-proficiency"
                outcome="New underwriter onboarding time reduced by 20%, attributed to a workflow sequence that followed the decision logic experienced underwriters had previously transmitted informally. The gap between junior and experienced operator performance — which research had identified as a measure of system friction — narrowed significantly following the sequence redesign."
              />
              <OutcomeRow
                area="Error Recovery"
                signal="Mid-workflow errors resolved without escalation"
                outcome="Error states encountered during the workflow were handled through system-guided recovery paths rather than supervisor escalation or workflow restart. The in-context validation and dependency surfacing removed the primary sources of mid-workflow error that had previously produced the highest escalation rates."
              />
              <OutcomeRow
                area="Audit Trail Quality"
                signal="Continuous decision record vs. retrospective documentation"
                outcome="Compliance officers reported that the audit trail produced by the redesigned workflow was more useful for regulatory examination than the previous end-stage documentation — because it captured decisions as they were made rather than assembling a compliance record after the fact. This was noted as a meaningful improvement by clients during the review cycle."
              />
              <OutcomeRow
                area="Multi-Market Deployment"
                signal="Deployed to global banking clients across multiple markets"
                outcome="The workflow architecture accommodated jurisdiction-specific compliance overlays without requiring separate product instances. Global banking clients with different regulatory environments deployed the same system with configuration-level compliance customisation — a deployment flexibility that was cited as a commercial differentiator by the FIS account teams managing those relationships."
              />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── 08 REFLECTION ────────────────────────────────────────── */}
        <section className="pb-10">
          <Cap>08 — Reflection</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-8 leading-snug tracking-[-0.02em]">
            What this work taught me about designing in regulated environments
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-4 border-t border-border-light pt-6">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The most clarifying moment in this project was the realisation
                that compliance and usability were not in fundamental conflict —
                they were being applied to the wrong level. Compliance defined
                what must be captured. Usability defined how operators should
                encounter it. The system had conflated the two by using
                compliance structure as task structure. Separating them — making
                compliance a constraint on completeness rather than a prescription
                for sequence — was what made the redesign possible without
                regulatory risk.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Working in a regulated environment changes the nature of design
                authority. Decisions that would be made unilaterally in a
                consumer product context required dual validation here — usability
                and regulatory sign-off operating as co-equal criteria. This was
                not bureaucratic overhead. It was the appropriate structure for
                a domain where a design decision that fails regulatory review
                carries institutional consequences that a satisfaction score
                cannot measure. Learning to operate within that structure —
                bringing compliance officers into the research process early
                rather than treating them as reviewers at the end — was the most
                important process change on this project.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The audit trail finding was the insight that had the most impact
                beyond the immediate design work. The distinction between a
                compliance trail that records what fields were populated and
                one that records the decisions made and why is not a UX concern
                — it is a regulatory one. Surfacing that distinction to the
                compliance team changed how they thought about what the system
                should be producing, and created organisational alignment around
                workflow redesign that would not have existed if I had framed
                the problem purely in usability terms.
              </p>
            </div>
            <div className="space-y-4 border-t border-border-light pt-6">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                If I were approaching this work again, I would involve compliance
                officers in the research phase from the beginning rather than
                bringing them in for sign-off after the design direction was set.
                The most useful compliance input came when we showed the
                sequence mismatch data and asked what the audit trail implications
                were — not when we presented a proposed design and asked if it
                was compliant. Earlier involvement would have shaped the problem
                framing in ways that made the solution easier to specify.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The performance gap between junior and experienced underwriters
                was the most useful research finding — not because it told me
                what to fix, but because it told me what the measurement baseline
                should be. Experienced operators had compensated for the
                system&rsquo;s friction so effectively that their task completion
                times would have looked acceptable in isolation. Comparing junior
                and experienced operator performance on equivalent tasks produced
                a measure of how much the system was asking people to learn
                rather than enabling them to work. That framing changed the
                design targets from improving average performance to closing
                the expertise gap.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                What this work confirmed above all: the expertise gap between
                new and experienced operators in complex enterprise software is
                often a measure of how much the interface requires operators to
                compensate for rather than support them. A system that only
                performs well when used by people who have learned to work
                around it is not a usable system — it is a system that has
                transferred its design debt to its users.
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
