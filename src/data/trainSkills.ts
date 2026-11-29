// What is "inside" each train car on the landing page. Everything here comes
// from work already on the site (skills.ts, the case studies, the experience
// list); nothing is new.
export interface CarSkill {
  text: string;
  /** one line on where/how this was used, grounded in the experience and project data */
  proof?: string;
}
export interface CarSkills {
  tagline: string;
  items: CarSkill[];
}

export const TRAIN_SKILLS: Record<string, CarSkills> = {
  "DESIGN LEADERSHIP": {
    tagline: "Where design stops delivering screens and starts shaping the roadmap.",
    items: [
      { text: "Roadmap co-authorship", proof: "OneFleet at bp: design moved from delivery into roadmap co-authorship." },
      { text: "Success metrics with PMs", proof: "OneFleet at bp: success metrics defined alongside PMs, before build." },
      { text: "Scope before engineering starts", proof: "OneFleet at bp: scope shaped before engineering began, when trade-offs cost least." },
      { text: "Mentoring designers" },
      { text: "Cross-team alignment", proof: "At NICE: one interaction model agreed across teams before any screen design." },
    ],
  },
  "ENTERPRISE PRODUCTS": {
    tagline: "Software with many users, strict rules and real consequences.",
    items: [
      { text: "Banking platforms", proof: "At FIS: commercial loan origination for global banking clients." },
      { text: "Public-sector services", proof: "At Cognizant: Singapore Government work, a top-3 digital initiative." },
      { text: "Field-engineer tooling", proof: "At Infosys: designed for 10K+ field engineers on the KONE account." },
      { text: "Contact-centre software", proof: "At NICE CXone: agent desktop, workforce management, QA and analytics." },
      { text: "Fleet portals", proof: "At bp: OneFleet serves 500K+ commercial customers across six EU markets." },
    ],
  },
  "PAYMENTS & INVOICING": {
    tagline: "Money moves. The interface should stay steady.",
    items: [
      { text: "Fuel cards", proof: "At bp: fuel card management on OneFleet, across six EU markets." },
      { text: "European payments", proof: "At bp: led designers across payments, cards, pricing and invoicing." },
      { text: "Invoicing", proof: "At bp: invoices reconciled against VAT rules that vary by market." },
      { text: "Restriction profiles", proof: "At bp: write a rule once, assign it to one card or many." },
      { text: "Pricing and fees", proof: "At bp: pricing was one of four verticals under one design team." },
    ],
  },
  "FLEET SYSTEMS": {
    tagline: "Many vehicles, many drivers, one calm screen.",
    items: [
      { text: "OneFleet portal", proof: "At bp: leading design across four verticals, ~12M transactions a month." },
      { text: "OneFleet mobile app", proof: "At bp ANZ: mobile-first app, after seven SME fleet manager interviews." },
      { text: "Transactions", proof: "OneFleet mobile app: browse, filter by date, type and driver, open any transaction." },
      { text: "Hierarchy and access", proof: "Restriction profiles at bp: rules flow down the hierarchy; exceptions stay labelled." },
      { text: "Transparent search", proof: "Search at bp: a private match shows it exists and reveals nothing else." },
    ],
  },
  "DESIGN SYSTEMS": {
    tagline: "One set of rules a whole portfolio can build on.",
    items: [
      { text: "bpCore", proof: "bpCore: architected from first principles, adopted across web and mobile." },
      { text: "Design tokens", proof: "bpCore: tokens named by purpose, so one change propagates everywhere." },
      { text: "Governance model", proof: "bpCore: teams propose and ship components without a central bottleneck." },
      { text: "Component libraries", proof: "At NICE: a governed component library tripled team capacity, no extra headcount." },
      { text: "Variable fonts, auto layout" },
    ],
  },
  "SERVICE DESIGN": {
    tagline: "The screen is only the last stretch of the service.",
    items: [
      { text: "Journey mapping", proof: "OneFleet mobile app: mapped the micro and small fleet journey across five phases." },
      { text: "Service blueprints", proof: "Restriction profiles at bp: a blueprint from decision to card sync." },
      { text: "Information architecture", proof: "At FIS: workflows resequenced around underwriter decisions, not the regulatory checklist." },
      { text: "Competitor research", proof: "At bp ANZ: three competing fuel-card apps reviewed; none combined rewards, control and simplicity." },
      { text: "Pain-point synthesis", proof: "OneFleet mobile app: four friction themes distilled from the portal and interviews." },
    ],
  },
  "COMPLIANCE UX": {
    tagline: "For work where “close enough” is not acceptable.",
    items: [
      { text: "Regulatory workflows", proof: "At FIS: every field and audit requirement kept, with 20% less operator training time." },
      { text: "Progressive disclosure", proof: "At FIS: each step surfaces only what the decision needs." },
      { text: "Audit trails", proof: "Restriction profiles at bp: rule source labels and an audit trail page." },
      { text: "Error-proofing", proof: "Restriction profiles at bp: current, new and effective rules, clashes marked." },
      { text: "Commercial loan origination", proof: "At FIS: redesigned 40-step origination workflows for global banks." },
    ],
  },
  "USER RESEARCH": {
    tagline: "Observation beats opinion.",
    items: [
      { text: "Contextual inquiry", proof: "At NICE: observed agents on live calls, not in labs." },
      { text: "Usability testing", proof: "At FIS: tested throughout with practising loan officers, not proxies." },
      { text: "Interview synthesis", proof: "At bp ANZ: seven SME fleet managers described the same four needs." },
      { text: "Six-market European research", proof: "At bp: contextual inquiry with fleet managers across six European markets." },
      { text: "Customer feedback loops", proof: "At bp: annual customer survey themes backed the restriction profiles work." },
    ],
  },
  STAKEHOLDERS: {
    tagline: "Decisions land when everyone can see the trade-off.",
    items: [
      { text: "Product and engineering partnership", proof: "bpCore: designers and two engineers working from one token system." },
      { text: "Executive storytelling" },
      { text: "Decision records" },
      { text: "Trade-off framing", proof: "Search and restriction profiles at bp: each decision names its cost." },
      { text: "Commercial alignment", proof: "At bp: success metrics agreed with product and commercial teams before delivery." },
    ],
  },
  "DESIGN ENGINEERING": {
    tagline: "Close enough to the code to debate edge cases.",
    items: [
      { text: "Figma variables" },
      { text: "Prototyping in code", proof: "At bp: search and restriction profiles built as interactive prototypes." },
      { text: "Token pipelines", proof: "bpCore: one token source drives both Figma and code." },
      { text: "Developer handoff", proof: "bpCore: one source of truth for tokens and components across Figma and code." },
      { text: "Accessibility checks", proof: "Search at bp: keyboard model for the grouped panel follows W3C ARIA Authoring Practices." },
    ],
  },
  "AI-ASSISTED DESIGN": {
    tagline: "A faster pencil, not a replacement for judgement.",
    items: [
      { text: "Prototyping with prompts" },
      { text: "Research synthesis" },
      { text: "Content drafts" },
      { text: "Design QA" },
      { text: "Workflow automation" },
    ],
  },
};
