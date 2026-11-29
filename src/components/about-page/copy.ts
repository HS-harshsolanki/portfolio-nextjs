// All About-page copy lives here. Lines marked DRAFT are invented opinions or
// colour that the owner has not confirmed: review them before launch.

export const OPENING = {
  // DRAFT: eyebrow is a derived summary of the career facts
  eyebrow: "Lead Product Designer · 13 years",
  lines: ["Hello,", "I’m Harsh."],
  // DRAFT: "ask the question first" is an invented description of how he works
  strap: "Thirteen years, one habit: ask the question first.",
};

export const DEHRADUN = {
  eyebrow: "Where from",
  // DRAFT: the headline framing "Dehradun, then everywhere else." is invented
  lines: ["Dehradun,", "then everywhere", "else."],
  // DRAFT: "Hindi and English ... mid-sentence" is invented colour (confirm languages)
  // Confirmed: from Dehradun, Himalayan foothills
  body: "I’m from Dehradun, a city in the Himalayan foothills. I work comfortably in both Hindi and English.",
  devanagari: "देहरादून",
};

export interface Step {
  eyebrow: string;
  title: string;
  text: string;
}

export const STEPS: Step[] = [
  {
    eyebrow: "What shaped me",
    // DRAFT: title is an invented framing; the single "habit" lives in OPENING.strap
    title: "Different rules every time. Same first question.",
    text: "Singapore government services, commercial loan origination, contact centres with 1M+ users, and now fleet across six European markets.",
  },
  {
    eyebrow: "How I lead",
    // DRAFT: whole step is an invented leadership opinion
    title: "Calm is a decision, made early.",
    text: "I tend to get quieter as a situation gets more complicated. I would rather settle the costly decisions together at the start than fix them under pressure at the end. My team should never need me to keep things coherent.",
  },
  {
    eyebrow: "Where I work",
    // DRAFT: the title and the first sentence are invented framing (not in V8.md)
    title: "At bp: same craft, wider scope.",
    // DRAFT: the street sentence ("I lead from Pune ... part of the job") is invented colour
    text: "Fleet design for people who run fleets. I lead the design team from Pune.",
  },
];

export const WORKING = {
  eyebrow: "Working with me",
  // DRAFT: "What you get." is an invented framing
  title: "What you get.",
  // DRAFT: every line below is an invented working-style opinion
  lines: [
    { h: "Crits that end with a decision.", p: "I’ll ask what we’re solving before anyone defends a screen, and we leave with an owner and a next step." },
    { h: "Stakeholders hear it early.", p: "No surprises in the review. If a trade-off is coming, you’ll hear it while it’s still easy to change." },
    { h: "A team that doesn’t need me in the room.", p: "I set direction and the bar, then step back. Governance should let people ship without waiting." },
    { h: "Plain answers when the rules are fixed.", p: "If compliance fixes a requirement, we design around it and say so, rather than pretend it’s negotiable." },
  ],
  // DRAFT: ledger heading and the one-line notes are derived summaries of the work history
  ledgerTitle: "Where I’ve done it",
  ledger: [
    { y: "2014–17", org: "Cognizant", note: "UX Designer, Singapore Government", now: false },
    { y: "2017–18", org: "Infosys", note: "Senior UX Designer" /* role from src/data/experience.ts */, now: false },
    { y: "2018–19", org: "FIS", note: "Senior UX Designer, Banking", now: false },
    { y: "2019–22", org: "NICE", note: "Specialist Product Designer, CXone", now: false },
    { y: "2022–now", org: "bp", note: "Lead Product Designer, EU Fleet", now: true },
  ],
};

export const OFF_CLOCK = {
  eyebrow: "And when I’m not designing",
  // DRAFT: headline is an invented flourish assembled from the four interests
  lines: ["Music on, racket", "in hand, camera out."],
  // Confirmed: music, badminton, photography and travel. The sentence framing is a draft.
  body: "Music always, badminton, and travel with a camera whenever the calendar allows.",
  words: ["Music", "Badminton", "Travel"],
  // Confirmed by the owner
  music: ["John Mayer", "Linkin Park", "Jazz"],
  players: ["Lin Dan", "Kento Momota"],
  // Owner's photographs. Places read from the photos; Rajasthan to be confirmed by the owner.
  travel: [
    { id: "prague", place: "Prague", country: "Czechia", alt: "Harsh and a companion walking past St Vitus Cathedral in Prague" },
    { id: "rajasthan", place: "Rajasthan", country: "India", alt: "Harsh on a rooftop terrace at sunset, a sandstone fort wall and the city behind him" },
    { id: "paris", place: "Paris", country: "France", alt: "Harsh and a companion in front of the Eiffel Tower, the Olympic rings on it" },
    { id: "bruges", place: "Bruges", country: "Belgium", alt: "Harsh and a companion on a cobbled street of gabled houses in Bruges" },
    { id: "grindelwald", place: "Grindelwald", country: "Switzerland", alt: "Harsh on a bench in Grindelwald with the Eiger behind" },
  ],
};

// Hand-inked maps (Maps.tsx), redrawn from the owner's location history.
export const MAPS = {
  dehradun: { city: "Dehradun", cityLocal: "देहरादून", range: "Himalaya", region: "Uttarakhand" },
  pune: {
    city: "Pune",
    cityLocal: "पुणे",
    legend: "The places I keep going back to",
    places: { wada: "Shaniwar Wada", kharadi: "Kharadi", hadapsar: "Hadapsar" },
  },
};

export const LAST = {
  // DRAFT: the story ends where he is. Availability (roles in Pune) is stated in Closing.
  eyebrow: "Where I am",
  lines: ["Pune is home."],
  resumeLabel: "Résumé (PDF)",
  resumeHref: "/HarshSolanki_Resume.pdf",
};

// Illustrated plates for the pinned chapter (PlateArt.tsx). Facts come from the steps above,
// the case studies and the Work section; the "Rules" lines are short framings of each domain.
export const PLATES = {
  shaped: {
    label: "Four index cards, one for each domain I have designed for, with the same sticky note on top: What are we solving?",
    cards: [
      { kind: "Public sector", title: ["Singapore", "government services"], rule: "Rules: public policy" },
      { kind: "Banking", title: ["Commercial loan", "origination"], rule: "Rules: 40-step compliance" },
      { kind: "SaaS", title: ["Contact centres", "with 1M+ users"], rule: "Rules: live operations" },
      { kind: "Fleet", title: ["Six European", "markets"], rule: "Rules: four kinds of user" },
    ],
    question: ["What are we", "solving?"],
  },
  lead: {
    label: "A hand-drawn curve: the cost of changing course rises from kickoff to launch. Early on: decide here, together. Late: not here, under pressure.",
    yAxis: "Cost of changing course",
    phases: ["Kickoff", "Design", "Build", "Launch"],
    early: ["Decide here,", "together."],
    late: ["Not here,", "under pressure."],
  },
  working: {
    label: "A crit board: the question first, three options with B circled, and a decision card for B with an owner and a next step, stamped Decided.",
    kicker: "The crit",
    question: "What are we solving?",
    decision: "Go with B",
    owner: "Owner",
    next: "Next step",
    stamp: "Decided",
  },
  work: {
    label: "A map with Pune as home, linked to the design team in the UK, the EU and ANZ, the six European markets, and the local time in each place.",
    names: { uk: "UK", eu: "EU", pune: "Pune", anz: "ANZ" },
    home: "Home",
    markets: "6 markets",
    legend: "Local time, live",
  },
};
