// What is "inside" each train car on the landing page. Everything here comes
// from work already on the site (skills.ts, the case studies, the experience
// list); nothing is new.
export interface CarSkills {
  tagline: string;
  items: string[];
}

export const TRAIN_SKILLS: Record<string, CarSkills> = {
  "DESIGN LEADERSHIP": {
    tagline: "Where design stops delivering screens and starts shaping the roadmap.",
    items: ["Roadmap co-authorship", "Success metrics with PMs", "Scope before engineering starts", "Mentoring designers", "Cross-team alignment"],
  },
  "ENTERPRISE PRODUCTS": {
    tagline: "Software with a lot of users, a lot of rules and real consequences.",
    items: ["BFSI platforms", "Fintech", "SaaS", "Contact-centre software", "Fleet portals"],
  },
  "PAYMENTS & INVOICING": {
    tagline: "Money moves. The interface shouldn't wobble.",
    items: ["Fuel cards", "EU payments", "Invoicing", "Restriction profiles", "Pricing and fees"],
  },
  "FLEET SYSTEMS": {
    tagline: "Many vehicles, many drivers, one calm screen.",
    items: ["OneFleet portal", "Fleet manager app", "Transactions", "Hierarchy and access", "Search that tells the truth"],
  },
  "DESIGN SYSTEMS": {
    tagline: "One set of rules the whole portfolio can lean on.",
    items: ["bpCore", "Design tokens", "Governance model", "Component libraries", "Variable fonts and auto layout"],
  },
  "SERVICE DESIGN": {
    tagline: "The screen is only the last stretch of the service.",
    items: ["Journey mapping", "Service blueprints", "Information architecture", "Competitor research", "Pain-point synthesis"],
  },
  "COMPLIANCE UX": {
    tagline: "For when “close enough” isn't allowed.",
    items: ["Regulatory workflows", "Progressive disclosure", "Audit trails", "Error-proofing", "Commercial loan origination"],
  },
  "USER RESEARCH": {
    tagline: "Watching beats asking.",
    items: ["Contextual inquiry", "Usability testing", "Interview synthesis", "Six-market research in Europe", "Customer feedback loops"],
  },
  STAKEHOLDERS: {
    tagline: "Decisions land when everyone can see the trade-off.",
    items: ["Product and engineering partnership", "Executive storytelling", "Decision records", "Trade-off framing", "Commercial alignment"],
  },
  "DESIGN ENGINEERING": {
    tagline: "Close enough to the code to argue about edge cases.",
    items: ["Figma variables", "Prototyping in code", "Token pipelines", "Developer hand-off", "Accessibility checks"],
  },
  "AI-ASSISTED DESIGN": {
    tagline: "A faster pencil, not a replacement for judgement.",
    items: ["Prototyping with prompts", "Research synthesis", "Content drafts", "Design QA", "Workflow automation"],
  },
};
