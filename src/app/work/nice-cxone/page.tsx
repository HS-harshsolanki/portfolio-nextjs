import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { getCaseStudyNav } from "@/lib/case-study-nav";

export const metadata: Metadata = {
  title: "NICE CXone — Harsh Solanki",
  description:
    "Redesigning the operational UX of an enterprise CCaaS platform — unifying fragmented workflows across agent desktop, WFM, and QA modules, and building an interaction system that holds under the pressure of live customer operations at scale.",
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

function FindingCard({ index, title, body }: { index: string; title: string; body: string }) {
  return (
    <div>
      <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary mb-3">{index}</p>
      <p className="text-[13px] font-medium text-ink-primary mb-2 leading-snug">{title}</p>
      <p className="text-[12px] text-ink-secondary leading-relaxed">{body}</p>
    </div>
  );
}

function PrincipleRow({ title, body, tag }: { title: string; body: string; tag?: string }) {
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

function Artifact({
  label,
  sublabel,
  height = "h-52",
  structure,
}: {
  label: string;
  sublabel?: string;
  height?: string;
  structure?: React.ReactNode;
}) {
  return (
    <div className={`border border-border-light bg-[#FAFAFA] ${height} flex flex-col`}>
      <div className="border-b border-border-light px-5 py-2.5 flex items-center justify-between">
        <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">{label}</p>
        {sublabel && <p className="text-[10px] text-ink-tertiary tracking-[0.04em]">{sublabel}</p>}
      </div>
      <div className="flex-1 flex items-start justify-start p-5">
        {structure ?? (
          <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary m-auto">Diagram</p>
        )}
      </div>
    </div>
  );
}

function OutcomeRow({ area, signal, outcome }: { area: string; signal: string; outcome: string }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[160px_190px_1fr] gap-x-8 gap-y-1 py-4 -mx-5 px-5 border-b border-border-light last:border-b-0 items-start hover:bg-[#FAFAFA] transition-colors duration-150">
      <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary pt-0.5">{area}</p>
      <p className="text-[13px] font-medium text-ink-primary leading-snug">{signal}</p>
      <p className="text-[13px] text-ink-secondary leading-relaxed">{outcome}</p>
    </div>
  );
}

// ─── Inline diagrams ───────────────────────────────────────────────────────

function EcosystemMap() {
  const layers = [
    { label: "Channels",      nodes: ["Voice", "Chat", "Email", "Social", "SMS"] },
    { label: "Routing",       nodes: ["Skills-based", "Priority Queue", "Overflow Rules"] },
    { label: "Agent Desktop", nodes: ["Interaction Pane", "Customer Context", "Disposition"] },
    { label: "Back-Office",   nodes: ["WFM", "QA", "Analytics", "Admin"] },
  ];
  return (
    <div className="w-full space-y-px">
      {layers.map((layer) => (
        <div key={layer.label} className="grid grid-cols-[96px_1fr] gap-px">
          <div className="bg-[#F4F4F4] flex items-center px-3 py-3.5">
            <p className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">{layer.label}</p>
          </div>
          <div className="flex gap-px">
            {layer.nodes.map((n) => (
              <div key={n} className="flex-1 bg-white border border-border-light flex items-center justify-center py-3.5 px-2">
                <p className="text-[11px] text-ink-secondary text-center leading-tight">{n}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function WorkflowAudit() {
  const steps = [
    { step: "Receive",   state: "stable",     modules: 1 },
    { step: "Identify",  state: "fragmented", modules: 3 },
    { step: "Resolve",   state: "fragmented", modules: 4 },
    { step: "Escalate",  state: "broken",     modules: 3 },
    { step: "Dispose",   state: "stable",     modules: 2 },
    { step: "Follow-up", state: "broken",     modules: 3 },
  ];
  const stateStyle: Record<string, string> = {
    stable: "bg-[#F5F5F5]", fragmented: "bg-[#E6E6E6]", broken: "bg-[#D9D9D9]",
  };
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-6 gap-px bg-border-light">
        {steps.map((s) => (
          <div key={s.step} className={`${stateStyle[s.state]} flex flex-col items-center justify-center py-5 px-2 text-center`}>
            <p className="text-[11px] font-medium text-ink-primary mb-1.5">{s.step}</p>
            <p className="text-[10px] tracking-wide uppercase text-ink-tertiary">
              {s.modules} {s.modules === 1 ? "module" : "modules"}
            </p>
          </div>
        ))}
      </div>
      <div className="flex gap-4">
        {[
          { label: "Stable",       cls: "bg-[#F5F5F5]" },
          { label: "Fragmented",   cls: "bg-[#E6E6E6]" },
          { label: "Context loss", cls: "bg-[#D9D9D9]" },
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

function StakeholderMap() {
  const groups = [
    { role: "Agent",       freq: "Daily — live interactions",        primary: "Speed, clarity, error recovery" },
    { role: "Supervisor",  freq: "Daily — operational oversight",    primary: "Real-time visibility, escalation routing" },
    { role: "WFM Planner", freq: "Weekly — scheduling, forecasting", primary: "Accuracy, bulk operations, export" },
    { role: "QA Analyst",  freq: "Weekly — evaluation, scoring",     primary: "Auditability, filtering, annotation" },
    { role: "IT / Admin",  freq: "Periodic — configuration",         primary: "Configurability, role management, audit trail" },
  ];
  return (
    <div className="divide-y divide-border-light">
      <div className="grid grid-cols-3 gap-x-8 py-2.5">
        {["User Role", "Engagement", "Primary Need"].map((h) => (
          <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">{h}</p>
        ))}
      </div>
      {groups.map((g) => (
        <div key={g.role} className="grid grid-cols-3 gap-x-8 py-3 items-start hover:bg-[#FAFAFA] -mx-5 px-5 transition-colors duration-150">
          <p className="text-[13px] font-medium text-ink-primary">{g.role}</p>
          <p className="text-[12px] text-ink-secondary leading-snug">{g.freq}</p>
          <p className="text-[12px] text-ink-secondary leading-snug">{g.primary}</p>
        </div>
      ))}
    </div>
  );
}

function InteractionPatternMap() {
  const patterns = [
    { pattern: "Search + Filter",    modules: ["Agent Desktop", "WFM", "QA", "Admin"] },
    { pattern: "Bulk Selection",     modules: ["WFM", "QA", "Admin"] },
    { pattern: "Status Indicator",   modules: ["Agent Desktop", "Supervisor", "WFM"] },
    { pattern: "Inline Edit",        modules: ["WFM", "Admin"] },
    { pattern: "Contextual Actions", modules: ["Agent Desktop", "QA", "Admin"] },
  ];
  return (
    <div className="divide-y divide-border-light">
      <div className="grid grid-cols-[160px_1fr_72px] gap-x-6 py-2.5">
        {["Pattern", "Applied Across", "Status"].map((h) => (
          <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">{h}</p>
        ))}
      </div>
      {patterns.map((p) => (
        <div key={p.pattern} className="grid grid-cols-[160px_1fr_72px] gap-x-6 py-3 items-center -mx-5 px-5 hover:bg-[#FAFAFA] transition-colors duration-150">
          <p className="text-[13px] font-medium text-ink-primary">{p.pattern}</p>
          <div className="flex flex-wrap gap-1.5">
            {p.modules.map((m) => (
              <span key={m} className="text-[11px] border border-border-light px-2 py-0.5 text-ink-secondary">{m}</span>
            ))}
          </div>
          <p className="text-[10px] font-medium tracking-[0.08em] uppercase text-ink-tertiary">Unified</p>
        </div>
      ))}
    </div>
  );
}

function BeforeAfterWorkflow() {
  const before = [
    "Open customer record (CRM tab)",
    "Switch to call controls (Agent tab)",
    "Open script overlay (separate modal)",
    "Navigate to disposition (WFM module)",
    "Log outcome manually (Admin tab)",
  ];
  const after = [
    "Unified workspace — customer + controls",
    "Script inline, contextual and collapsible",
    "Disposition at end of call, single action",
    "Auto-logged to WFM + CRM on submit",
  ];
  return (
    <div className="grid grid-cols-2 gap-px bg-border-light">
      <div className="bg-[#F7F7F7] p-6">
        <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary mb-5">
          Before — Fragmented Workflow
        </p>
        <ol className="space-y-2.5 mb-6">
          {before.map((step, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="text-[10px] text-ink-tertiary font-medium pt-0.5 w-4 shrink-0 tabular-nums">{i + 1}</span>
              <p className="text-[12px] text-ink-secondary leading-snug">{step}</p>
            </li>
          ))}
        </ol>
        <div className="border-t border-border-light pt-3">
          <p className="text-[11px] text-ink-tertiary">
            5 context switches &nbsp;·&nbsp; 4 modules &nbsp;·&nbsp; ~3 min overhead per call
          </p>
        </div>
      </div>
      <div className="bg-white p-6">
        <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-secondary mb-5">
          After — Unified Workspace
        </p>
        <ol className="space-y-2.5 mb-6">
          {after.map((step, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="text-[10px] text-ink-secondary font-medium pt-0.5 w-4 shrink-0 tabular-nums">{i + 1}</span>
              <p className="text-[12px] text-ink-primary leading-snug">{step}</p>
            </li>
          ))}
        </ol>
        <div className="border-t border-border-light pt-3">
          <p className="text-[11px] text-ink-secondary">
            1 persistent workspace &nbsp;·&nbsp; context preserved &nbsp;·&nbsp; auto-logged on submit
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default function NiceCXoneCaseStudy() {
  const { prev, next } = getCaseStudyNav("/work/nice-cxone");
  return (
    <div className="min-h-screen bg-surface-primary">
      <Nav />

      <main id="main-content" className="mx-auto max-w-6xl lg:max-w-7xl px-6 lg:px-8 pb-20" style={{ paddingTop: "calc(var(--nav-h) + 3rem)" }}>

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="pb-10">
          <Cap>Case Study — Enterprise CCaaS · Contact Center Operations</Cap>
          <h1 className="text-4xl lg:text-[2.75rem] font-light text-ink-primary mb-5 leading-tight tracking-[-0.02em]">
            NICE CXone
          </h1>
          <p className="text-base text-ink-secondary max-w-2xl leading-relaxed">
            Redesigning the operational UX of an enterprise contact center
            platform — unifying fragmented workflows, reducing cognitive load,
            and building interaction systems that hold under the pressure of
            live customer operations.
          </p>
        </section>

        {/* ── META ─────────────────────────────────────────────────── */}
        <section className="border-t border-border-light pt-7 pb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <MetaItem label="Role"     value="Senior Product Designer" />
            <MetaItem label="Domain"   value="Enterprise SaaS · CCaaS" />
            <MetaItem label="Period"   value="2019–2022" />
            <MetaItem label="Scope"    value="Led system design across 4 modules — embedded cross-functional squad (PM · Engineering · QA)" />
          </div>
        </section>

        <SectionDivider />

        {/* ── 01 INDUSTRY CONTEXT ──────────────────────────────────── */}
        <section className="pb-10">
          <Cap>01 — Industry Context</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            The complexity behind every customer call
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Enterprise contact centers are among the most operationally
                demanding software environments in existence. Agents handle
                dozens of live interactions per shift — switching channels,
                navigating multiple applications, and escalating complex
                cases — often without pause.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                CXone is a cloud-based CCaaS platform serving mid-market to
                enterprise clients. It spans omnichannel routing, workforce
                management, analytics, and quality assurance — used by
                thousands of agents simultaneously under strict productivity
                and compliance requirements.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The cognitive load in this environment is compressive. Agents
                must hold customer context, navigate administrative workflows,
                follow compliance scripts, and resolve issues — all in real
                time. Poor UX does not frustrate users in isolation; it
                degrades service quality, increases handle time, and drives
                agent attrition at measurable scale.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Designing for this context means designing for operational
                pressure, not ideal conditions. Every pattern must function
                under time constraints, interruptions, and high emotional stakes.
              </p>
            </div>
          </div>
          <Artifact label="CXone Platform — Layer Architecture" sublabel="Ecosystem overview" height="h-auto" structure={<EcosystemMap />} />
        </section>

        <SectionDivider />

        {/* ── 02 PROBLEM ───────────────────────────────────────────── */}
        <section className="pb-10">
          <Cap>02 — Problem Definition</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Accumulated product debt across six functional modules
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-7">
            CXone had expanded rapidly through acquisitions and feature
            development cycles. Each module carried its own interaction logic,
            visual language, and navigation model. Agents moving between
            screens were effectively re-learning the interface with every
            context switch.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border-light border border-border-light">
            {[
              { n: "01", t: "Workflow Fragmentation",           b: "Core tasks spanned 3–5 disconnected screens with no unified navigation model. Agents reconstructed context manually at each transition." },
              { n: "02", t: "Inconsistent Interaction Patterns", b: "Similar actions — filtering, sorting, bulk editing — behaved differently across modules. Users built module-specific muscle memory, not product fluency." },
              { n: "03", t: "Operational Inefficiency",          b: "High average handle time and elevated supervisor intervention rates pointed to systemic UX debt rather than isolated interface issues." },
              { n: "04", t: "Training Dependency",               b: "Extended onboarding was required not because workflows were complex, but because the interface was unpredictable. Tribal knowledge had become a support mechanism." },
              { n: "05", t: "Design Debt",                       b: "Components built independently across teams. No shared token system, no pattern library, no design review process crossing module boundaries." },
              { n: "06", t: "Escalation Friction",               b: "Case hand-off required manual status tracking. Agents lost context on transfer; supervisors had limited real-time visibility into in-flight work." },
            ].map((item) => (
              <div key={item.n} className="bg-surface-primary p-5 hover:bg-[#FAFAFA] transition-colors duration-150">
                <p className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary mb-2.5">{item.n}</p>
                <p className="text-[13px] font-medium text-ink-primary mb-1.5 leading-snug">{item.t}</p>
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
            Mapping actual workflows, not documented ones
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Research began with a structured workflow audit across agent
                desktop, supervisor console, and administration modules —
                mapping actual task flows, not documented ones, to identify
                where agents diverged from intended paths.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Contextual observation revealed patterns survey data had missed:
                use of browser history as navigation, copy-pasting between
                screens to preserve context, and self-made cheat sheets for
                multi-step workflows.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Stakeholder interviews with operations managers, workforce
                planners, and IT administrators surfaced a second layer of
                friction — configuration overhead, governance gaps, and the
                long-term cost of maintaining customisations across deployments.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Scenario-based usability sessions with experienced agents
                produced quantifiable findings on error rates, completion
                times, and recovery behaviours.
              </p>
            </div>
          </div>
          <div className="border border-border-light mb-5">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Stakeholder Map — User Roles &amp; Primary Needs
              </p>
            </div>
            <div className="px-5 py-3"><StakeholderMap /></div>
          </div>
          <div className="border border-border-light mb-5">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Workflow Audit — Call Handling · Module Fragmentation by Stage
              </p>
            </div>
            <div className="px-5 py-4"><WorkflowAudit /></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border-light border border-border-light">
            {[
              { i: "Finding 01", t: "Navigation was non-linear by necessity",  b: "Agents developed personal sequences to compensate for absent workflow models. No canonical path through a task existed." },
              { i: "Finding 02", t: "Error recovery was invisible",             b: "Wrong dispositions or missed scripts offered no system-guided path back. Resolution required supervisor involvement or a system restart." },
              { i: "Finding 03", t: "Status information was scattered",         b: "Queue depth, agent availability, and case status lived in separate views. No consolidated picture without opening multiple panels." },
              { i: "Finding 04", t: "Customisation created consistency debt",   b: "Heavy client customisation without a governed component model fragmented UX further across every deployment." },
            ].map((f) => (
              <div key={f.i} className="bg-surface-primary p-5">
                <FindingCard index={f.i} title={f.t} body={f.b} />
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* ── 04 SYSTEMS THINKING ──────────────────────────────────── */}
        <section className="pb-12">
          <Cap>04 — Systems Thinking</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            One interaction model across six modules
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-8">
            The most significant design leverage in a platform of this scale is
            not at the screen level — it is at the system level. Fixing
            individual screens without addressing the underlying interaction
            model produces local improvements that compound global inconsistency.
            The approach was to define the system first, then establish the
            governance conditions for it to hold: a cross-functional review
            process requiring pattern proposals to be validated against the shared
            interaction grammar before module-level implementation. Consistency
            was a process output, not a design artifact.
          </p>
          <div className="border border-border-light mb-6">
            <div className="border-b border-border-light px-5 py-2.5 grid grid-cols-1 lg:grid-cols-[220px_1fr_88px] gap-x-8">
              {["Design Principle", "Operational Rationale", "Layer"].map((h) => (
                <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">{h}</p>
              ))}
            </div>
            <div className="px-5">
              <PrincipleRow title="Shared Interaction Grammar" body="Defined a canonical set of patterns — search, filter, select, action, confirm — applied consistently across all modules. A user who learned filtering in one context could filter everywhere without re-learning." tag="Foundation" />
              <PrincipleRow title="Workflow-Oriented IA"       body="Restructured navigation around operational tasks, not product modules. Every IA decision was tested against: what is the agent trying to accomplish, and what do they need at each step?" tag="Navigation" />
              <PrincipleRow title="Composable Components"      body="Built a component library designed for configurability within constraints — assembled differently per client context without breaking the underlying interaction model." tag="System" />
              <PrincipleRow title="Ambient State Visibility"   body="System status, queue state, and agent availability treated as persistent context. Agents and supervisors need ambient awareness, not on-demand lookups under operational pressure." tag="Perception" />
              <PrincipleRow title="Error Tolerance & Recovery" body="Explicit recovery flows designed for common error states. The system guides users back to a known state — no external intervention or institutional knowledge required." tag="Resilience" />
            </div>
          </div>
          <div className="border border-border-light">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Interaction Pattern Coverage — Unified Across Modules
              </p>
            </div>
            <div className="px-5 py-3"><InteractionPatternMap /></div>
          </div>
        </section>

        <SectionDivider />

        {/* ── 05 DESIGN APPROACH ───────────────────────────────────── */}
        <section className="pb-10">
          <Cap>05 — Design Approach</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-4 leading-snug tracking-[-0.02em]">
            Restructuring around task progression, not feature availability
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 mb-8">
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The agent desktop redesign started with the cognitive model, not
                the layout. Mapping what an agent needs before, during, and
                after a call allowed the layout to be structured around task
                progression rather than feature availability.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Primary surfaces — call controls, customer context, disposition
                — were consolidated into a persistent workspace. Secondary
                functions were accessible on demand but removed from the primary
                visual field.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Form design was restructured to follow task sequence rather than
                data model — fields grouped by what an agent needs to know, not
                by what the database stores.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Navigation was simplified from a deep module-based hierarchy to
                a task-oriented model. Any primary workflow reachable in three
                or fewer interactions from a cold start.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Typography and density were calibrated for operational
                readability: contrast under variable call center lighting,
                density that respected cognitive limits without hiding
                critical data.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                The supervisor view was rebuilt around a real-time operational
                model — queue health, agent states, and escalation needs
                visible at a glance without drilling into individual records.
              </p>
            </div>
          </div>
          <div className="border border-border-light">
            <div className="border-b border-border-light px-5 py-2.5">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-ink-tertiary">
                Workflow Redesign — Inbound Call Handling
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
            Enterprise product design operates under a different constraint set
            than consumer. Solutions must be governable, configurable, and
            defensible at the organisational level — not just usable at the
            individual level.
          </p>
          <div className="border border-border-light divide-y divide-border-light">
            {[
              { title: "Accessibility — WCAG 2.1 AA",       body: "Non-negotiable for enterprise procurement. Colour contrast, keyboard navigation, screen reader support, and focus management were design requirements from day one, not retrofit concerns." },
              { title: "Configurability at Scale",           body: "CXone clients range from 50-seat operations to global enterprises with highly specific workflow requirements. The system had to support meaningful customisation without fracturing the interaction model." },
              { title: "Data Scale & Real-Time Performance", body: "Components had to perform at enterprise volumes — tables with tens of thousands of records, real-time queues at sub-second intervals, dashboards consolidating data across hundreds of concurrent agents." },
              { title: "Engineering Constraints",            body: "The technical architecture imposed real constraints per release window. Design decisions were made with explicit awareness of implementation cost, and trade-offs were documented and communicated." },
              { title: "Governance & Compliance",            body: "Enterprise clients require audit trails, permission models, and approval workflows. UX patterns surfaced governance affordances without subordinating operational efficiency to administrative overhead." },
            ].map((item) => (
              <div key={item.title} className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-x-8 gap-y-1 px-5 py-4 hover:bg-[#FAFAFA] transition-colors duration-150">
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
            Operational outcomes across agent, supervisor, and delivery teams
          </h2>
          <p className="text-[13px] text-ink-secondary leading-relaxed max-w-2xl mb-7">
            Outcomes were tracked across usability benchmarking, early-access
            telemetry, and structured retrospectives with QA, training, and
            engineering leads. Work shipped incrementally across multiple release
            cycles — measured against baselines established during discovery.
          </p>
          <div className="border border-border-light divide-y divide-border-light">
            <div className="grid grid-cols-1 lg:grid-cols-[160px_190px_1fr] gap-x-8 px-5 py-2.5">
              {["Area", "Signal", "Outcome"].map((h) => (
                <p key={h} className="text-[10px] font-medium tracking-[0.1em] uppercase text-ink-tertiary">{h}</p>
              ))}
            </div>
            <div className="px-5">
              <OutcomeRow area="Agent Onboarding"     signal="~30% reduction in time-to-proficiency (pilot)"                  outcome="Consistent interaction grammar removed the need for module-specific training paths. In early-access pilot deployments, agents reached operational baseline approximately 30% faster than on the previous interface — driven by pattern predictability, not simplified tasks." />
              <OutcomeRow area="Navigation"           signal="Click depth reduced across 4 core workflows"                    outcome="Click depth across the four primary call-handling workflows was reduced by 40–60% versus the previous module-hopping model. Validated through comparative usability benchmarking with experienced agents." />
              <OutcomeRow area="Supervisor Visibility" signal="Single-view access to real-time operational state"             outcome="The consolidated supervisor view gave real-time access to queue health, agent availability, and escalation signals from a single persistent panel — previously requiring navigation across three separate modules. Supervisors in pilot sessions reported significantly fewer context switches during peak load." />
              <OutcomeRow area="Design Velocity"      signal="Reduced design + front-end cycle time for new features"         outcome="Shared token system and composable component library reduced estimated design and front-end cycle time for new features by approximately 35%, based on sprint planning comparisons before and after library adoption." />
              <OutcomeRow area="Accessibility"        signal="WCAG 2.1 AA achieved"                                           outcome="Full compliance across redesigned surfaces, unblocking enterprise procurement processes that had previously stalled on accessibility grounds." />
              <OutcomeRow area="Configuration Debt"   signal="Reduced post-deployment divergence across client installations"  outcome="Governed customisation model constrained the surface area available for client-specific overrides. Post-deployment divergence between installations decreased, lowering upgrade complexity and support overhead for the platform team." />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── 08 REFLECTION ────────────────────────────────────────── */}
        <section className="pb-10">
          <Cap>08 — Reflection</Cap>
          <h2 className="text-2xl lg:text-[1.75rem] font-light text-ink-primary mb-8 leading-snug tracking-[-0.02em]">
            What this work taught me about enterprise design
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-4 border-t border-border-light pt-6">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Enterprise UX problems are organisational problems wearing a
                design costume. The fragmentation we observed in the product
                was a direct reflection of how it was built — siloed teams,
                independent roadmaps, no cross-functional review process.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Design systems work in enterprise contexts only when they carry
                organisational backing. A component library without a governance
                model is a suggestion, not a standard. Part of the work was
                building those conditions explicitly: establishing a
                cross-functional review process, authoring contribution
                guidelines, and getting engineering and PM alignment on the
                pattern library as a product dependency — not a design artifact.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                I learned to prioritise operational research over attitudinal
                research in this context. What agents say they need and what
                they actually do under load are reliably different. The real
                UX lived in the workarounds.
              </p>
            </div>
            <div className="space-y-4 border-t border-border-light pt-6">
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                Working within engineering and roadmap constraints forced a
                discipline I now value: finding the highest-leverage design move
                within a bounded scope. Not every problem can be solved in a
                given release. Sequencing design investments — and making that
                sequencing legible to stakeholders — is a core leadership
                responsibility.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                If I were approaching this again, I would invest more in
                cross-module journey mapping earlier in the process. We
                identified workflow fragmentation primarily through observation;
                a more systematic mapping exercise would have produced a sharper
                prioritisation framework faster.
              </p>
              <p className="text-[13px] text-ink-secondary leading-relaxed">
                What this work reinforced above all: the goal is not beautiful
                screens. The goal is operational confidence — giving people the
                information and controls they need to do their jobs well, under
                real conditions, at scale.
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
