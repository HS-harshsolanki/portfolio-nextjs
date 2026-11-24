import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "onefleet",
    image: {
      src: "/images/work/rs-create-products.png",
      alt: "OneFleet: the product-rules step of creating a restriction profile (prototype screen, sample data).",
      width: 2880,
      height: 1800,
      fit: "cover",
    },
    evidence:
      "The $7M+ is an attributed figure reflecting improved self-service completion rates and reduced support dependency. The attribution method was aligned with the product and commercial teams before it was reported.",
    slug: "onefleet",
    num: "01",
    pageUrl: "/work/onefleet",
    title: "Leading UX for bp's Pan-European Fleet Platform",
    subtitle: "bp · Fleet Management · Fuel Cards & Payments",
    company: "bp",
    period: "2022–Present",
    tags: ["UX Leadership", "Design System", "EU Payments", "Fleet Operations"],
    primaryStat: { value: "$7M+", label: "Revenue Impact" },
    stats: [
      { value: "500K+", label: "Customers" },
      { value: "~12M",  label: "Txn / Month" },
      { value: "$7M+",  label: "Revenue Impact" },
      { value: "20%",   label: "Faster Task Completion" },
    ],
    role: "Design Lead · UX Strategy & Platform",
    teamSize: "5–12 designers",
    contribution: "End-to-end design leadership across 4 verticals · bpCore design system · Roadmap co-authorship",
    overview: [
      "OneFleet is bp's pan-European fleet management platform — serving 500,000+ commercial customers across fuel card management, invoicing, account hierarchies, and compliance reporting across six EU markets.",
      "I led UX strategy and execution as Design Lead, overseeing a team of 5–12 designers across payments, cards, pricing, and invoicing verticals. Alongside product delivery, I architected bpCore — the design system that now underpins the entire platform.",
      "The hardest part of the work was not designing screens — it was building the conditions for consistent design across teams operating on independent roadmaps, under different market compliance requirements, with no shared design foundation.",
    ],
    challenge: "A platform grown without a unified design layer",
    challengeBody:
      "Fleet managers using OneFleet weren't managing a single system — they were simultaneously tracking fuel card spend across driver hierarchies, reconciling invoices against VAT rules that vary by market, and managing account structures that could span hundreds of sub-accounts. The cognitive load was compounded by a platform that had no consistent interaction model: each product team had shipped independently, producing different patterns for the same actions depending on which module you were in. The result was high support ticket volume, low task completion rates on multi-step workflows, and onboarding times that reflected interface unpredictability rather than genuine task complexity. The underlying problem was a platform with no shared design language — and no mechanism to build one.",
    approachCards: [
      {
        heading: "Research across markets, not just users",
        body: "Ran contextual inquiry with fleet managers across 6 European markets. The key finding: task flows differed not just by user type but by market — UK fuel card managers operated differently from German fleet administrators. The interaction model had to accommodate this without fracturing into per-market variants.",
      },
      {
        heading: "Design system before product work",
        body: "Built bpCore — a governed token-based design system — before touching product screens. The decision was deliberate: without a shared foundation, any screen-level work would compound the inconsistency we were trying to resolve. The system had to exist before the product could become coherent.",
      },
      {
        heading: "Design upstream, not downstream",
        body: "Moved design from a delivery function into roadmap co-authorship. That meant defining success metrics alongside PMs, shaping scope before engineering began, and making trade-off decisions at the point where they were cheapest to make — not after screens were built.",
      },
    ],
    outcome: "$7M+ revenue impact. 20% faster task completion across core workflows.",
    outcomeBody:
      "The platform now processes approximately 12M transactions monthly across 500K+ commercial customers. 20% improvement in task completion time on core fleet management workflows. $7M+ in attributed revenue impact — a figure that reflects improved self-service completion rates and reduced support dependency. Internal decision cycles shortened by 35% as design became embedded in planning rather than reactive to it. bpCore was adopted across web and mobile product surfaces, eliminating component rebuilds across teams.",
    chips: ["500K+ Customers", "~12M Txn/Mo", "$7M+ Revenue", "20% Task Speed ↑", "35% Decision Cycle ↓"],
    tools: ["Figma", "Design Tokens", "User Research", "Usability Testing", "IA / Service Design", "Stakeholder Management", "OKR Alignment"],
  },
  {
    id: "nice",
    slug: "nice",
    num: "02",
    pageUrl: "/work/nice-cxone",
    title: "Designing the Interaction Model for an Enterprise Platform",
    subtitle: "NICE CXone · Contact Center & Workforce Management",
    company: "NICE",
    period: "2019–2022",
    tags: ["Interaction Model", "Design System Architecture", "Contact Center", "3× Team Capacity"],
    primaryStat: { value: "1M+", label: "Users" },
    stats: [
      { value: "1M+", label: "Users" },
      { value: "15%", label: "CSAT Improvement" },
      { value: "15%", label: "Faster Task Completion" },
      { value: "3×",  label: "Team Capacity" },
    ],
    role: "Senior Product Designer · UX Strategy & Systems",
    teamSize: "6–8 designers",
    contribution: "Interaction model definition · Design system architecture · Multi-vertical UX strategy · Research program",
    overview: [
      "NICE CXone is an enterprise contact center and workforce management platform serving over 1 million users across global operations. I joined as the platform was carrying significant design debt from years of acquisition-driven growth — each product area had been built and shipped independently.",
      "My role spanned agent desktop, workforce management, quality assurance, and analytics verticals — leading UX strategy, building a structured research program, and architecting a design system that tripled team output without adding headcount.",
      "The sequencing decision mattered most: I pushed to define the shared interaction model before any product team touched their screens — a call that was contested at the time, but that made cross-module consistency achievable rather than aspirational.",
    ],
    challenge: "A platform that had never been designed as a system",
    challengeBody:
      "NICE's platform had grown by acquisition — each product area carried its own interaction patterns, its own component vocabulary, and its own implicit rules. The platform served five distinct operational roles simultaneously: agents handling live calls, supervisors monitoring in near-real-time, workforce planners managing schedules, QA analysts reviewing recorded interactions, and IT administrators governing configuration. A filter pattern that worked for a single-queue agent needed to hold for a WFM planner working across 200 shift schedules. The interaction model had to be designed for this full surface area, not just the agent desktop. The measurable cost was direct: contact centers track Average Handle Time as a primary operational KPI, and every module switch during a live call added dead time that compounded across thousands of agent-hours. The root cause was structural — a platform that had scaled operationally but never had a unified design layer.",
    approachCards: [
      {
        heading: "Research in the operational environment",
        body: "Ran contextual observation sessions with agents under live call conditions — not in labs. The most useful findings didn't come from interviews. They came from watching: agents using browser history as a navigation tool, maintaining handwritten cheat sheets for multi-step disposition workflows, copy-pasting customer data between modules because the system had no persistent context layer.",
      },
      {
        heading: "Interaction model before screens",
        body: "Defined a shared interaction grammar — canonical patterns for search, filter, selection, and actions — and got cross-team alignment on it before any product team began screen design. The decision to do this first was the most contested and the most consequential. Consistency at the system level cannot be retrofitted screen by screen.",
      },
      {
        heading: "Design system with governance",
        body: "Architected a component library with a defined contribution model and cross-team review process — so the system stayed coherent after it shipped, not just while it was being built. Tripled the surface area the team could cover without additional headcount. Adoption was tracked, not assumed.",
      },
    ],
    outcome: "One interaction model across five user roles. 15% faster operations.",
    outcomeBody:
      "15% reduction in average task completion time across core workflows — directly reducing agent handle time overhead at operational scale. 15% CSAT improvement tracked across pilot client deployments. The interaction model held consistently across all five user roles without per-role customisation. Design team capacity grew 3× without additional hires — the governed system allowed the same team to cover platform-wide surface area while maintaining quality.",
    chips: ["1M+ Users", "15% CSAT ↑", "15% Task Speed ↑", "3× Capacity"],
    tools: ["Figma", "UserZoom", "Contextual Research", "Design Systems", "Usability Testing", "Workshop Facilitation", "OKR Alignment"],
  },
  {
    id: "fis",
    slug: "fis",
    num: "03",
    pageUrl: "/work/fis",
    title: "Redesigning Compliance Workflows for Global Banking Operations",
    subtitle: "FIS · Commercial Loan Origination · BFSI",
    company: "FIS",
    period: "2018–2019",
    tags: ["Compliance UX", "Workflow Architecture", "Progressive Disclosure", "BFSI"],
    primaryStat: { value: "0", label: "Compliance Errors" },
    stats: [
      { value: "10%",    label: "Form Completion ↑" },
      { value: "20%",    label: "Training Time ↓" },
      { value: "Global", label: "Banking Clients" },
      { value: "0",      label: "Compliance Errors Post-Launch" },
    ],
    role: "Senior UX Designer",
    teamSize: "2 designers + compliance stakeholders",
    contribution: "End-to-end UX — research, workflow architecture, compliance mapping, delivery",
    overview: [
      "FIS's commercial loan origination system is used by global banking institutions to process complex lending workflows — from initial credit assessment through to regulatory compliance documentation and loan approval.",
      "The core problem was structural: compliance requirements had been translated directly into UI, making the form architecture mirror regulatory checklists rather than the decision-making process of underwriters and loan officers.",
      "My task was to redesign the workflow architecture without compromising compliance integrity — restructuring the information sequence around task logic while preserving every required data point and audit trail.",
    ],
    challenge: "Compliance requirements turned directly into cognitive load",
    challengeBody:
      "Underwriters at global banking clients were navigating 40-step origination workflows where every form section reflected the order mandated by regulatory structure — not the order in which a loan officer actually makes decisions. The result was high error rates on complex form sequences, long onboarding periods for new operators, and significant rework when downstream steps exposed problems that earlier steps should have surfaced. In commercial lending, a compliance error is not just a UX problem — it carries regulatory and financial risk that can affect the institution's standing. The challenge was to redesign the task sequence without altering the compliance requirements: every field had to remain, every audit requirement had to be preserved. The problem was sequencing and surfacing, not scope.",
    approachCards: [
      {
        heading: "Understand the decision logic before the form logic",
        body: "Spent time with underwriters and compliance officers mapping the actual decision sequence — what information a loan officer needs at each stage, what dependencies exist between fields, and where errors typically occurred. The regulatory structure and the decision structure were significantly different. That gap was the design problem.",
      },
      {
        heading: "Task logic, not regulatory structure",
        body: "Restructured the form architecture around the underwriter's decision sequence rather than the compliance checklist order. Applied progressive disclosure to surface only what was decision-relevant at each step. Every compliance requirement was preserved — the sequencing was the intervention, not the scope.",
      },
      {
        heading: "Validate with the people doing the actual work",
        body: "Ran usability testing throughout with practising loan officers — not proxy users or internal stakeholders. Compliance officers reviewed every iteration for regulatory integrity. The design process required both validations to proceed: usability and compliance sign-off were equally non-negotiable.",
      },
    ],
    outcome: "Zero compliance errors post-launch. 20% faster operator proficiency.",
    outcomeBody:
      "Zero compliance errors recorded post-launch across all client deployments — the most significant outcome given the regulatory stakes of the domain. 10% improvement in form completion rates across complex multi-step workflows. 20% reduction in operator training time, attributed to a workflow sequence that followed the mental model of experienced underwriters rather than the structure of the regulatory checklist. Deployed to global banking clients across multiple markets.",
    chips: ["Global Banks", "0 Compliance Errors", "10% Completion ↑", "20% Training ↓"],
    tools: ["Figma", "Axure", "User Interviews", "Compliance Mapping", "Progressive Disclosure", "Usability Testing"],
  },
  {
    id: "bpcore",
    slug: "bpcore",
    num: "04",
    pageUrl: "/work/bpcore",
    title: "Architecting the Design Foundation for bp's Product Portfolio",
    subtitle: "bp · Enterprise Design System · Web & Mobile",
    company: "bp",
    period: "2022–Present",
    tags: ["Design System Architecture", "Token System", "Governance", "Multi-Platform"],
    primaryStat: { value: "60%", label: "Handoff Friction ↓" },
    stats: [
      { value: "2",     label: "Platforms (Web + Mobile)" },
      { value: "60%",   label: "Handoff Friction Reduction" },
      { value: "Day 1", label: "Designers ship on baseline" },
      { value: "1",     label: "Source of truth" },
    ],
    role: "Design System Lead · Architecture & Governance",
    teamSize: "3–4 designers + 2 engineers",
    contribution: "System architecture · Token taxonomy · Governance model · Cross-team adoption",
    overview: [
      "bpCore is bp's enterprise design system spanning web and mobile — built to give product teams a shared component language, eliminate duplicated effort, and make design-to-engineering handoff predictable at scale.",
      "I architected the system from first principles: beginning with a semantic design token taxonomy, structuring an atomic component library, and designing a governance model that made adoption straightforward rather than mandatory.",
      "The token architecture was the structural decision that made everything else viable — naming design decisions by their purpose rather than their value meant that a change to a brand colour or spacing scale propagated correctly across every surface without manual reconciliation.",
    ],
    challenge: "Every product team was rebuilding the same components from scratch",
    challengeBody:
      "bp's product portfolio had grown to include multiple web and mobile products built by independent teams. Without a shared system, each team was independently solving the same design problems — rebuilding buttons, form fields, and data tables with subtle variations that produced an incoherent experience across the product suite. Design debt was compounding faster than teams could address it. New designers joining any product team faced months of reverse-engineering implicit conventions before they could ship production-ready work. The cost was not just inconsistency — it was velocity lost to redundant decisions made in isolation.",
    approachCards: [
      {
        heading: "Tokens before components",
        body: "Built a semantic token system first — colour, spacing, typography, and border radius named by purpose, not by value. This meant components could evolve without breaking the semantic layer, and a single token update propagated correctly across every surface that referenced it.",
      },
      {
        heading: "Composition over enumeration",
        body: "Structured the component library around composition rules rather than a catalogue of pre-built variants. Primitive components composed into patterns; patterns composed into templates. This reduced the total number of components while increasing the range of UI it could express.",
      },
      {
        heading: "Governance designed for adoption",
        body: "Built contribution workflows that let product teams propose, review, and ship components without waiting on a central bottleneck. Adoption was incentivised rather than mandated — teams joined the system because it made their work faster, not because they were required to.",
      },
    ],
    outcome: "One system. Two platforms. 60% less handoff friction.",
    outcomeBody:
      "Adopted across web and mobile product surfaces. Handoff friction between design and engineering reduced by 60% — measured by reduction in spec clarification cycles and rework after handoff. New designers reach production-ready output on their first day, onboarding against a documented baseline rather than implicit conventions. The token architecture means brand or spacing changes propagate through both Figma and code from a single source of truth.",
    chips: ["Web + Mobile", "60% Handoff Friction ↓", "Governance Model", "Day 1 Baseline"],
    tools: ["Figma", "Design Tokens", "Style Dictionary", "Storybook", "Component Architecture", "Documentation"],
  },
];
