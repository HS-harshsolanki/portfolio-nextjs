import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { getCaseStudyNav } from "@/lib/case-study-nav";

export const metadata: Metadata = {
  title: "OneFleet — Harsh Solanki",
  description:
    "Leading UX for bp's pan-European fleet management platform — designing a coherent interaction model across fuel card management, invoicing, payments, and compliance workflows for 500,000+ commercial customers across six EU markets.",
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

// ─── Industry Context — Fleet Operator Map ─────────────────────────────────

function FleetOperatorMap() {
  const roles = [
    {
      role: "Fleet Administrator",
      freq: "Daily — card management, spend controls",
      primary: "Real-time transaction visibility, limit enforcement, dispute resolution",
    },
    {
      role: "Finance Controller",
      freq: "Weekly — invoice reconciliation",
      primary: "VAT-compliant cost allocation, ERP export, cross-market spend aggregation",
    },
    {
      role: "Account Hierarchy Manager",
      freq: "Ongoing — sub-account governance",
      primary: "Driver group management, policy inheritance, delegated access",
    },
    {
      role: "Driver / Vehicle Operator",
      freq: "Per-journey — fuel authorisation",
      primary: "Card acceptance, transaction confirmation, mileage reporting",
    },
    {
      role: "IT / Compliance",
      freq: "Periodic — access and audit",
      primary: "Role governance, audit trail completeness, data sovereignty per market",
    },
  ];
  return (
    <div className="divide-y divide-border-light">
      <div className="grid grid-cols-3 gap-x-8 py-2.5">
        {["User Role", "Engagement", "Primary Operational Need"].map((h) => (
          <p
            key={h}
            className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary"
          >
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

// ─── Discovery — Contextual Inquiry Coverage ───────────────────────────────

function ResearchCoverageMap() {
  const sessions = [
    {
      market: "UK",
      role: "Fleet Administrator",
      focus: "Bulk card management & block resolution",
      finding: "Account hierarchy depth was the primary driver of task complexity — not feature availability",
    },
    {
      market: "Germany",
      role: "Finance Controller",
      focus: "Invoice reconciliation & VAT reporting",
      finding: "Line-item VAT visibility was a blocking step; controllers were exporting to spreadsheets to complete routine reconciliation",
    },
    {
      market: "France",
      role: "Fleet Administrator",
      focus: "Driver group management & policy inheritance",
      finding: "Policy inheritance rules were not legible in the UI — operators were applying policies manually rather than trusting the system",
    },
    {
      market: "Netherlands",
      role: "Finance Controller + IT",
      focus: "ERP export workflow & data mapping",
      finding: "Column ordering and field naming in exports did not match the conventions of the ERP systems in use — every export required manual column remapping",
    },
    {
      market: "Belgium",
      role: "Account Manager",
      focus: "Sub-account delegation & permission model",
      finding: "The permission model did not reflect the actual organisational structure of the clients — delegation paths required workarounds to match business hierarchy",
    },
    {
      market: "Poland",
      role: "Fleet Administrator",
      focus: "Card block resolution & support escalation",
      finding: "Routine card disputes were being escalated to support because the self-service resolution path was not discoverable — operators had no confidence the action would succeed",
    },
  ];
  return (
    <div className="divide-y divide-border-light">
      <div className="grid grid-cols-[72px_148px_180px_1fr] gap-x-6 py-2.5">
        {["Market", "Role", "Task Focus", "Primary Finding"].map((h) => (
          <p
            key={h}
            className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary"
          >
            {h}
          </p>
        ))}
      </div>
      {sessions.map((s) => (
        <div
          key={s.market}
          className="grid grid-cols-[72px_148px_180px_1fr] gap-x-6 py-3 items-start hover:bg-[#FAFAFA] -mx-5 px-5 transition-colors duration-150"
        >
          <p className="text-[12px] font-medium text-ink-primary">{s.market}</p>
          <p className="text-[12px] text-ink-secondary leading-snug">{s.role}</p>
          <p className="text-[12px] text-ink-secondary leading-snug">{s.focus}</p>
          <p className="text-[12px] text-ink-secondary leading-relaxed">{s.finding}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Systems Thinking — Pattern Coverage ──────────────────────────────────

function PatternCoverageMap() {
  const patterns = [
    {
      pattern: "Search + Filter",
      verticals: ["Payments", "Cards", "Invoicing", "Account Mgmt"],
    },
    {
      pattern: "Account Hierarchy Nav",
      verticals: ["Cards", "Account Mgmt", "Invoicing"],
    },
    {
      pattern: "Bulk Selection + Action",
      verticals: ["Payments", "Cards", "Invoicing"],
    },
    {
      pattern: "Status Indicators",
      verticals: ["Payments", "Cards", "Account Mgmt"],
    },
    {
      pattern: "Inline Edit + Confirm",
      verticals: ["Cards", "Invoicing", "Account Mgmt"],
    },
    {
      pattern: "Export & Reporting",
      verticals: ["Payments", "Invoicing", "Account Mgmt"],
    },
  ];
  return (
    <div className="divide-y divide-border-light">
      <div className="grid grid-cols-[160px_1fr_72px] gap-x-6 py-2.5">
        {["Shared Pattern", "Applied Across Verticals", "Status"].map((h) => (
          <p
            key={h}
            className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary"
          >
            {h}
          </p>
        ))}
      </div>
      {patterns.map((p) => (
        <div
          key={p.pattern}
          className="grid grid-cols-[160px_1fr_72px] gap-x-6 py-3 items-center -mx-5 px-5 hover:bg-[#FAFAFA] transition-colors duration-150"
        >
          <p className="text-[13px] font-medium text-ink-primary">{p.pattern}</p>
          <div className="flex flex-wrap gap-1.5">
            {p.verticals.map((v) => (
              <span
                key={v}
                className="text-[11px] border border-border-light px-2 py-0.5 text-ink-secondary"
              >
                {v}
              </span>
            ))}
          </div>
          <p className="text-[10px] font-medium tracking-[0.08em] uppercase text-ink-tertiary">
            Unified
          </p>
        </div>
      ))}
    </div>
  );
}

// ─── Design Approach — Before / After ─────────────────────────────────────

function BeforeAfterWorkflow() {
  const before = [
    "Open Cards module — search for blocked card",
    "Switch to Transaction History module — locate failed transaction",
    "Open Driver Management module — verify driver identity and eligibility",
    "Return to Cards module — fill dispute reason form",
    "Submit — manually log outcome in Transaction Ledger",
  ];
  const after = [
    "Search surfaces card + driver context + transaction history in one view",
    "Dispute reason and resolution options inline — no module navigation required",
    "Submit — auto-logged to transaction record and driver account",
  ];
  return (
    <div className="grid grid-cols-2 gap-px bg-border-light">
      <div className="bg-[#F7F7F7] p-6">
        <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary mb-5">
          Before — Fragmented Resolution Flow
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
            4 module switches &nbsp;·&nbsp; 5 steps &nbsp;·&nbsp; avg ~4 min per dispute
          </p>
        </div>
      </div>
      <div className="bg-white p-6">
        <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-secondary mb-5">
          After — Unified Card Management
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
            0 module switches &nbsp;·&nbsp; 3 steps &nbsp;·&nbsp; context preserved throughout
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default function OneFleetCaseStudy() {
  const { prev, next } = getCaseStudyNav("/work/onefleet");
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
          <Cap>Case Study — Enterprise Fleet Management · EU Payments &amp; Compliance</Cap>
          <h1 className="text-4xl lg:text-[2.75rem] font-light text-ink-primary mb-5 leading-tight tracking-[-0.02em]">
            OneFleet
          </h1>
          <p className="text-base text-ink-secondary max-w-2xl leading-relaxed">
            Leading UX for bp&rsquo;s pan-European fleet management platform —
            designing a coherent interaction model across fuel card management,
            invoicing, payments, and compliance for 500,000+ commercial customers
            operating across six EU markets.
          </p>
        </section>

        {/* ── META ─────────────────────────────────────────────────── */}
        <section className="border-t border-border-light pt-7 pb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <MetaItem label="Role" value="Design Lead · UX Strategy & Platform" />
            <MetaItem label="Domain" value="Enterprise Fleet · EU Payments" />
            <MetaItem label="Period" value="2022–Present" />
            <MetaItem
              label="Scope"
              value="End-to-end design leadership across 4 verticals — embedded cross-functional (PM · Engineering · Compliance)"
            />
          </div>
        </section>

        <SectionDivider />

        {/* ── 01 INDUSTRY CONTEXT ──────────────────────────────────── */}
        <section className="pb-10">
          <Cap>01 — Industry Context</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            The operational complexity behind every fleet transaction
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Enterprise fleet management is not a single workflow — it is the
                continuous coordination of fuel spend, card controls, driver
                compliance, and financial reconciliation across organisations
                that may operate hundreds of vehicles, dozens of cost centres,
                and multiple delegated account hierarchies simultaneously. A
                fleet administrator at a logistics company is not managing one
                account. They are managing a live operational system: enforcing
                spend limits in near-real-time, resolving card disputes before
                drivers are stranded mid-route, and maintaining account
                structures that reflect a workforce that changes weekly. The
                consequence of a delayed or failed transaction is not
                inconvenience — it is operational disruption at scale.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                At the volume OneFleet operates — approximately 12 million
                transactions per month across 500,000+ customers — small
                interface failures compound into significant operational
                overhead. A workflow that requires three screens to resolve a
                card dispute adds support burden across thousands of accounts.
                An invoicing module that cannot surface cost allocation by
                driver group forces manual export and reconciliation. The
                platform does not just support operations; it is a direct input
                to how fleet operators make decisions, control costs, and report
                to their finance teams.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Cross-border fleet operations in the EU carry a layer of
                regulatory complexity that most enterprise software does not
                have to accommodate. VAT reclaim rules differ by market — the
                mechanisms for fuel tax recovery vary between the UK, Germany,
                France, and the Netherlands. Card acceptance networks vary by
                country. Compliance reporting obligations are market-specific.
                A platform serving customers across six EU markets must present
                a coherent operational interface while silently carrying the
                weight of market-level regulatory variance underneath it.
                Exposing that complexity to the fleet administrator would make
                the product unusable. Hiding it incorrectly creates compliance
                risk.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The UX challenge is not simply to make individual screens easier
                to use. It is to design an interaction model that remains
                legible under operational pressure — for a fleet administrator
                managing 300 vehicles, a finance controller reconciling
                cross-market invoices, and a driver expecting a card to work at
                a fuel station 400 kilometres from their base. Each of these
                users operates on a different timescale and with a different
                tolerance for failure.
              </p>
            </div>
          </div>
          <div className="border border-border-light">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Fleet Platform — User Roles &amp; Primary Operational Needs
              </p>
            </div>
            <div className="px-5 py-3">
              <FleetOperatorMap />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── 02 PROBLEM DEFINITION ────────────────────────────────── */}
        <section className="pb-10">
          <Cap>02 — Problem Definition</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            A platform with operational scale but no shared design layer
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-7">
            OneFleet had expanded through independent squad delivery — payments,
            cards, invoicing, and account management each shipped by autonomous
            teams with no shared design language. The operational cost accumulated
            gradually, then became visible through support volume, onboarding
            friction, and low task completion rates on cross-module workflows.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border-light border border-border-light">
            {[
              {
                n: "01",
                t: "Cross-Module Workflow Fragmentation",
                b: "Core fleet tasks — card dispute resolution, invoice reconciliation, account restructuring — required navigating 3–5 disconnected modules. No persistent context carried between screens. Operators rebuilt their working state at every transition.",
              },
              {
                n: "02",
                t: "Inconsistent Interaction Patterns",
                b: "The same actions — filtering transactions, selecting multiple cards, exporting data — behaved differently across modules. Users developed module-specific habits rather than platform fluency, which compounded onboarding overhead and error rates.",
              },
              {
                n: "03",
                t: "Account Hierarchy Complexity",
                b: "Enterprise fleet clients managed accounts spanning hundreds of sub-accounts, driver groups, and cost centres with delegated permissions. The account model had no coherent navigation metaphor — hierarchy depth was not surfaced, and policy inheritance was invisible.",
              },
              {
                n: "04",
                t: "Invoice Reconciliation Failures",
                b: "Finance controllers reconciling VAT-compliant invoices across multiple EU markets could not access line-item tax breakdowns within the platform. Routine monthly tasks required data export into external spreadsheets to complete, creating data integrity risk.",
              },
              {
                n: "05",
                t: "No Shared Design Foundation",
                b: "Each product squad was building components independently — duplicate form patterns, inconsistent status models, non-transferable component logic. Design debt was compounding faster than any individual squad could address it within their own roadmap.",
              },
              {
                n: "06",
                t: "Onboarding Friction at Scale",
                b: "Extended ramp time for new fleet administrators was not a function of genuine workflow complexity — it was a function of interface unpredictability. Operators needed to learn each module as a separate product, rather than building skill against a coherent mental model.",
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
            Mapping actual task flows across six EU markets
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Research began with contextual inquiry sessions with fleet
                administrators and finance controllers across six European
                markets — observing operators in their actual working
                environments, not reconstructed lab scenarios. The goal was
                to map task flows as they were actually executed, including the
                workarounds operators had developed to compensate for platform
                gaps that no support ticket had formally captured.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The most significant findings did not come from interview
                questions. They came from observation: operators using
                browser history as a navigation tool between modules, maintaining
                private spreadsheets to track account structure changes the
                platform could not represent, and escalating card disputes to
                support not because they lacked authorisation but because the
                self-service path was not trusted to work.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Stakeholder interviews with IT administrators, account managers,
                and bp commercial team members surfaced a second layer of
                complexity: the operational cost of supporting clients through
                tasks the platform made unnecessarily difficult, and the
                downstream effect on renewal conversations when fleet
                administrators reported low confidence in the tool.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                A critical finding from cross-market sessions: task flows were
                not uniform across markets. The same workflow — invoice
                reconciliation, for instance — required meaningfully different
                steps and data access patterns in Germany versus France versus
                the UK, driven by local VAT and reporting structures. The
                interaction model had to accommodate this variance without
                producing market-specific product forks.
              </p>
            </div>
          </div>
          <div className="border border-border-light mb-5">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Contextual Inquiry — Market &amp; Task Coverage · Key Findings
              </p>
            </div>
            <div className="px-5 py-3">
              <ResearchCoverageMap />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border-light border border-border-light">
            {[
              {
                i: "Finding 01",
                t: "Workarounds were structural, not incidental",
                b: "Operators had built stable, repeatable workarounds for platform gaps — spreadsheets, browser bookmarks, support escalation for self-service tasks. These were not occasional shortcuts; they were the actual workflow.",
              },
              {
                i: "Finding 02",
                t: "Market complexity was invisible in the UI",
                b: "The platform presented a single interaction model regardless of market, but the underlying data and compliance rules varied significantly. Operators in markets with complex VAT structures were managing the gap manually.",
              },
              {
                i: "Finding 03",
                t: "Account hierarchy was the core navigation problem",
                b: "Fleet operators navigated by account, not by module. The platform was organised by feature area. Every cross-account task required the operator to re-orient across a navigation model that did not reflect how they thought about their work.",
              },
              {
                i: "Finding 04",
                t: "Confidence in self-service was low",
                b: "Operators chose support escalation over self-service not because they lacked authorisation but because the platform gave no clear feedback on whether a submitted action had succeeded. Low system trust was a measurable productivity cost.",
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
            One interaction model across four product verticals
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-8">
            The most significant design leverage in a platform of this
            complexity is not at the screen level — it is at the system level.
            Addressing individual screens without a shared interaction model
            produces local improvements that compound global inconsistency. The
            approach was to define the interaction grammar first, then build the
            governance conditions that would allow it to hold: a cross-squad
            review process requiring new patterns to be validated against the
            shared model before module-level implementation. Consistency was a
            process output, not a design artifact.
          </p>
          <div className="border border-border-light mb-6">
            <div className="border-b border-border-light px-5 py-2.5 grid grid-cols-1 lg:grid-cols-[220px_1fr_88px] gap-x-8">
              {["Design Principle", "Operational Rationale", "Layer"].map((h) => (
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
                title="Account-Oriented IA"
                body="Restructured navigation around the account hierarchy — the primary organising concept for fleet operators — rather than around product modules. Every IA decision was tested against: what account context does the operator need at this step?"
                tag="Navigation"
              />
              <PrincipleRow
                title="Shared Interaction Grammar"
                body="Defined a canonical set of patterns — search, filter, select, bulk-action, confirm — applied consistently across all four verticals. An operator who learned filtering in card management could filter in invoicing without re-learning."
                tag="Foundation"
              />
              <PrincipleRow
                title="Market Abstraction Layer"
                body="Market-specific complexity — VAT treatment, card network variance, compliance reporting structure — was handled at the data layer, not the interaction layer. The UI presented a single coherent model regardless of the operator's market context."
                tag="Architecture"
              />
              <PrincipleRow
                title="Composable Components via bpCore"
                body="Built a token-based design system before touching product screens — the decision that made cross-squad consistency achievable. Components could be assembled differently per context without breaking the underlying interaction model or visual language."
                tag="System"
              />
              <PrincipleRow
                title="Ambient Account Visibility"
                body="Account state — card status, spend position, pending transactions — treated as persistent context rather than on-demand lookup. Operators managing large fleets needed ambient awareness of account health, not a drill-down per account."
                tag="Perception"
              />
              <PrincipleRow
                title="Explicit Action Feedback"
                body="Every submitted action — card block, limit change, dispute submission — returned an explicit, timestamped confirmation visible in context. Designed specifically to rebuild operator confidence in self-service resolution flows."
                tag="Resilience"
              />
            </div>
          </div>
          <div className="border border-border-light">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Shared Interaction Pattern Coverage — Unified Across Verticals
              </p>
            </div>
            <div className="px-5 py-3">
              <PatternCoverageMap />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── 05 DESIGN APPROACH ───────────────────────────────────── */}
        <section className="pb-10">
          <Cap>05 — Design Approach</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            System-first, then surfaces — in that order
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The first three months produced no visible product screens. They
                produced bpCore — the design system that made the rest of the
                work viable. Building the shared token architecture and component
                library before any squad touched their product surfaces was a
                contested decision under delivery pressure. It was the right one:
                without a common foundation, every screen-level improvement would
                have compounded the inconsistency we were trying to resolve.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Navigation was restructured around the account hierarchy rather
                than the feature taxonomy. Any primary workflow reachable within
                three interactions from a given account context. The account
                record became the persistent anchor — card management,
                transaction history, invoices, and driver groups all accessible
                from within the account view rather than requiring module
                navigation.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Form architecture across all verticals was restructured to follow
                task sequence rather than data model. Fields grouped by what an
                operator needs to know at each decision point, not by how the
                underlying data is stored. Progressive disclosure applied to
                reduce cognitive load on complex multi-step workflows — compliance
                fields surfaced at the step where they became decision-relevant.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Cross-squad governance was established alongside the design
                system. A pattern review process required any new interaction
                pattern proposed by a squad to be validated against the shared
                grammar before implementation. This was not a bureaucratic gate
                — it was the mechanism by which consistency remained a live
                property of the platform rather than something that decayed
                between release cycles.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Design was moved upstream into the planning process. That meant
                arriving at roadmap sessions with a defined problem framing and
                measurable success criteria — not a solution. Scope decisions
                were shaped at the point where they were cheapest to make, not
                after engineering estimates had already been committed. This
                changed the nature of design&rsquo;s relationship to the product
                organisation from delivery executor to planning co-author.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Usability testing ran throughout — not as a sign-off gate but as
                a continuous input. Every significant interaction change was
                validated with fleet operators before shipping. The test
                population included experienced administrators and new operators,
                because the metric we were optimising for was time-to-proficiency
                on complex tasks, not just completion rate at steady state.
              </p>
            </div>
          </div>
          <div className="border border-border-light">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Workflow Redesign — Card Dispute Resolution
              </p>
            </div>
            <BeforeAfterWorkflow />
          </div>
        </section>

        <SectionDivider />

        {/* ── 06 ENTERPRISE CONSTRAINTS ────────────────────────────── */}
        <section className="pb-10">
          <Cap>06 — Enterprise Constraints</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Constraints that shaped every decision at the system level
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-7">
            Enterprise fleet software operates under a constraint set that
            consumer products do not face. Solutions must be governable across
            market-specific regulatory environments, configurable to the
            organisational structures of enterprise clients, and defensible at
            the compliance level — not just usable at the individual interaction
            level.
          </p>
          <div className="border border-border-light divide-y divide-border-light">
            {[
              {
                title: "Multi-Market VAT & Regulatory Compliance",
                body: "Each EU market carries distinct fuel tax recovery mechanisms, compliance reporting obligations, and invoice formatting requirements. Design decisions had to accommodate this variance without fragmenting the interaction model into market-specific forks. The solution was market abstraction at the data layer — operators experienced a single coherent interface regardless of their regulatory context.",
              },
              {
                title: "Card Network Interoperability",
                body: "Fuel card acceptance varies by country and network. Transaction states, decline reasons, and dispute resolution paths differ across card schemes. The UI had to handle network-specific transaction states without surfacing network complexity to the fleet administrator — a user who should not need to know which card scheme is involved to resolve a blocked card.",
              },
              {
                title: "Account Hierarchy Depth",
                body: "Enterprise fleet clients managed accounts spanning hundreds of sub-accounts, multiple cost centres, delegated permissions, and complex driver group structures. The navigation and permission model had to represent genuine organisational hierarchy — not a flat account list — while remaining navigable under operational time pressure.",
              },
              {
                title: "Accessibility — WCAG 2.1 AA",
                body: "Non-negotiable for enterprise procurement in regulated industries. Colour contrast, keyboard navigation, screen reader compatibility, and focus management were requirements from the outset. Accessibility was validated as part of the component review process in bpCore, not retrofitted at the product level.",
              },
              {
                title: "Legacy Integration & Engineering Constraints",
                body: "Multiple underlying payment processors and card management APIs per market, with varying data schemas and response latency characteristics. Design decisions were made with explicit awareness of integration constraints per release window. Trade-offs were documented and communicated to PMs before scope was committed.",
              },
              {
                title: "Cross-Squad Governance at Scale",
                body: "Five independent product squads operating on separate roadmaps with different release cadences. The design system governance model had to support consistent output without creating a centralised bottleneck. Contribution workflows were designed so squads could propose, review, and ship pattern extensions without waiting on a single system owner.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-x-8 gap-y-1 px-5 py-4 hover:bg-[#FAFAFA] transition-colors duration-150"
              >
                <p className="text-[13px] font-medium text-ink-primary leading-snug">
                  {item.title}
                </p>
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
            Commercial and operational outcomes across platform and organisation
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-7">
            Outcomes were tracked across usability benchmarking, product
            analytics, and structured retrospectives with commercial, engineering,
            and support leads. Work shipped incrementally across multiple release
            cycles — measured against baselines established during the discovery
            phase. Revenue attribution methodology was aligned with the product
            and commercial teams before metrics were reported.
          </p>
          <div className="border border-border-light divide-y divide-border-light">
            <div className="grid grid-cols-1 lg:grid-cols-[160px_200px_1fr] gap-x-8 px-5 py-2.5">
              {["Area", "Signal", "Outcome"].map((h) => (
                <p
                  key={h}
                  className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary"
                >
                  {h}
                </p>
              ))}
            </div>
            <div className="px-5">
              <OutcomeRow
                area="Task Completion"
                signal="20% improvement on core fleet workflows"
                outcome="Measured across card management, invoice reconciliation, and account hierarchy tasks against pre-redesign baseline. Largest gains on multi-step workflows that previously required cross-module navigation — where the reduction in context switches had the most direct impact on completion rates."
              />
              <OutcomeRow
                area="Revenue Attribution"
                signal="$7M+ attributed revenue impact"
                outcome="Improvement in self-service completion rates reduced support dependency and contributed to upsell conversion on fuel card expansion. The $7M+ figure reflects the combined effect of reduced support cost and increased product-led conversion — aligned with commercial team methodology before reporting."
              />
              <OutcomeRow
                area="Support Volume"
                signal="Measurable reduction in contact rate on key workflows"
                outcome="Card dispute resolution and invoice query workflows — previously high-volume support categories — saw a reduction in inbound contact rate following the redesign of the self-service resolution flows. Explicit action feedback was the primary driver: operators who could see that an action had succeeded stopped escalating to confirm it."
              />
              <OutcomeRow
                area="Decision Velocity"
                signal="35% faster internal decision cycles"
                outcome="Design embedded in planning rather than reactive to it. PM and engineering teams reporting scope and feature trade-off decisions resolved earlier in the planning cycle — at the point where changes were least expensive to accommodate. Attribution reflects the change in design's relationship to roadmap authorship, not just delivery."
              />
              <OutcomeRow
                area="Platform Consistency"
                signal="bpCore adopted across all five product squads"
                outcome="Shared design system eliminated component rebuilds across web and mobile product surfaces. Token propagation reduced design-to-dev specification friction significantly. New designers reach production-ready output against a documented baseline on their first week — rather than spending months reverse-engineering implicit squad conventions."
              />
              <OutcomeRow
                area="Operator Onboarding"
                signal="Reduced time-to-proficiency for new fleet administrators"
                outcome="Interface consistency across modules removed the requirement for module-specific training paths. Operators who learned the interaction model in one vertical could transfer that fluency across the platform — reducing the ramp time that had previously reflected interface unpredictability rather than genuine workflow complexity."
              />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── 08 REFLECTION ────────────────────────────────────────── */}
        <section className="pb-10">
          <Cap>08 — Reflection</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-8 leading-snug tracking-[-0.02em]">
            What this work taught me about designing at organisational scale
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-4 border-t border-border-light pt-6">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The most significant design problem in OneFleet was not a UX
                problem — it was an organisational one. The inconsistency in the
                product was a direct reflection of how it was built: five squads
                operating on independent roadmaps, with no cross-squad design
                review, no shared component language, and no mechanism for
                decisions made in one vertical to inform decisions being made
                simultaneously in another. Fixing screens without fixing the
                conditions that produced them would have been expensive and
                temporary.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Building bpCore before touching product surfaces was the right
                call, but the sequencing created real stakeholder pressure. Three
                months without visible product output in an environment focused
                on delivery velocity required a sustained management argument —
                not a one-time explanation. Making the architectural investment
                legible as a delivery accelerator, not an overhead, was as much
                a leadership challenge as a design one. I learned to make
                progress visible in system terms: tokens adopted, components
                reviewed, squads onboarded — not just screens shipped.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The $7M+ revenue attribution was not a figure that emerged from
                analytics passively. Establishing the causal chain — linking
                specific interaction changes to measurable commercial outcomes —
                required proactive collaboration with the product analytics and
                commercial teams from the beginning of the work, not at the end.
                That investment in measurement methodology was as important as
                the design work itself; it created the evidence that justified
                continued design investment in the platform.
              </p>
            </div>
            <div className="space-y-4 border-t border-border-light pt-6">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                I prioritised operational research over attitudinal research
                throughout this engagement, and the return on that investment was
                consistent. What fleet administrators said they needed in
                interviews and what they actually did under the operational
                pressure of managing a live fleet were reliably different. The
                real design problems lived in the workarounds — the spreadsheets,
                the browser bookmarks, the support escalations for tasks the
                platform theoretically supported. Observation was the method
                that surfaced them.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                If I were approaching this work again, I would invest more
                heavily in cross-market journey mapping in the first six weeks.
                We built our understanding of market-specific VAT and compliance
                complexity incrementally through research — which worked, but
                meant some interaction model decisions were made before we had
                full visibility into the regulatory variance we later had to
                accommodate. A more systematic upfront mapping exercise would
                have sharpened the market abstraction layer decisions at a
                cheaper point in the process.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                What this work reinforced above all: the interface is not the
                hard part. The hard part is building the organisational
                conditions — the governance model, the shared language, the
                upstream presence — that allow a coherent interface to be
                produced and maintained by teams that will never all be in the
                same room. Design leadership at this scale is as much process
                architecture as it is product design.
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
