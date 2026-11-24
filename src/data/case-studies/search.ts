import type { CaseStudy } from "@/types";

export const search: CaseStudy = {
  slug: "search",
  num: "A",
  title: "Making search honest",
  subtitle: "bp · OneFleet · Global search",
  company: "bp",
  tags: ["Search", "Trust & access", "Interaction design"],
  summary:
    "Search returned results people could not interpret. I redesigned how it groups results, infers intent and treats private matches, and prototyped the journey end to end.",
  status: "Prototype · not yet user-tested",
  image: {
    src: "/images/work/sr-journey-grouped.png",
    alt: "The OneFleet All transactions page with the search panel open for “Fuel”, showing results grouped into top-level entities, account groups and accounts.",
    width: 2880,
    height: 1800,
    fit: "cover",
  },
  meta: [
    { label: "Role", value: "Design Lead, fleet portfolio" },
    {
      label: "Scope",
      value: "Product audit, pattern research, concepts, three prototyped decisions",
    },
    { label: "Format", value: "Design exploration and prototype" },
    { label: "Status", value: "Prototyped, not user-tested" },
    { label: "Platform", value: "OneFleet web portal" },
  ],
  tldr: [
    "Search in the OneFleet portal worked on average and failed when it mattered. Results were ambiguous, gave no reason for a match, and said nothing about what the user could not see. People picked the wrong account or gave up. OneFleet serves 500K+ commercial customers, so a wrong pick is a costly one.",
    "I locked a baseline, verified eight problems in the product, and explored ten concepts. Each had to say when it would fail. I then prototyped the three decisions that mattered most: grouped results with look-alikes told apart, intent inferred instead of asked, and honest private matches.",
    "This is a prototype with sample data. It rests on a product audit, published research and survey themes. I ran no interviews and no user tests, so I make no claims about results. The validation plan says how I would find out.",
  ],
  sections: [
    {
      id: "problem",
      label: "Problem",
      headline:
        "Search failed not because it returned too little, but because it concealed why",
      paragraphs: [
        "Finance and support staff use search to jump to an account, card or transaction. In a billing tool, a wrong pick means another customer's invoices, the wrong card, or telling someone their account does not exist.",
        "The goal was to make that jump trustworthy without waiting on new services, and to be clear about which ideas needed them.",
      ],
      bullets: [
        "Let people tell look-alike results apart at a glance.",
        "Explain why each row matched.",
        "Make a limited view of the data visible, not silent.",
        "Turn dead ends into a next step.",
      ],
      evidence:
        "My own product audit of the current design and its matching and access rules.",
    },
    {
      id: "research",
      label: "Research",
      headline:
        "Eight problems were real in the product, and the field's guidance was thinner than I expected",
      paragraphs: [
        "I found the problems in the product, not in opinion. Two accounts can share a name and the row does not say which is which. Matching looks for the typed text across several fields, so a row can appear for a reason users cannot see.",
        "The “Search by” choice is a decision before the first result and costs about 90px of panel height. Users with a limited view see only their own part of the customer hierarchy, so “not in my access” reads as “does not exist”.",
        "Selecting a result leaves the page the user was working on. There is no fuzzy matching and no empty-state design, so a typo is a dead end. And there was no baseline, so “better” was a feeling. Locking one came first.",
        "For each concept I noted what published guidance says and how strongly. The confidence is what I recorded when I read each source. Several concepts had no usable evidence at all.",
      ],
      table: {
        caption:
          "Pattern research. Reported by a research pass, not independently re-verified. Vendor and blog sources are labelled as such.",
        columns: ["Source", "What it says", "Confidence", "Shaped"],
        rows: [
          [
            "Baymard, e-commerce usability",
            "Label suggestion types and keep them in stable positions.",
            "High",
            "Results grouped by type",
          ],
          [
            "NN/g, enriched suggestions",
            "Richer suggestions help people choose.",
            "Medium-high",
            "Rows carry level, parent and ID",
          ],
          [
            "Algolia docs (vendor)",
            "Federated sections per result type.",
            "Medium",
            "The grouped panel as the skeleton",
          ],
          [
            "Baymard",
            "Similar suggestions must be visibly differentiated. No study on hierarchical duplicates.",
            "Medium",
            "Path in the row for same-name accounts",
          ],
          [
            "NN/g, scoped search",
            "Scope widgets are overlooked. Default to all, state the scope, make widening one click.",
            "Medium",
            "Intent hint instead of chips; a scope line",
          ],
          [
            "NN/g, older",
            "With no hits, people conclude the site has nothing on the topic.",
            "Medium",
            "Honest private rows; designed zero states",
          ],
          [
            "Baymard",
            "Close misspellings defeat autocomplete; people abandon. One headline statistic unverified, so not used.",
            "High",
            "Typo recovery with “did you mean”",
          ],
          [
            "Search and payments vendors",
            "Recents on an empty query. Pasting an ID jumps to the object.",
            "Low-medium",
            "Empty state; exact-ID jump",
          ],
          [
            "Nielsen, personal blog",
            "Show inactive items muted and explain why, rather than hide them.",
            "Low-medium",
            "Private rows explained, not removed",
          ],
          [
            "W3C APG",
            "Grouped listbox pattern.",
            "Standard",
            "Keyboard model for the grouped panel",
          ],
          [
            "Gaps",
            "No evidence found for result-action models, for showing why a row matched, or for multi-ID paste.",
            "None",
            "Marked as assumptions; test before building",
          ],
        ],
      },
      evidence:
        "Product audit and pattern research. The annual customer survey names portal and self-service gaps as a theme, but does not isolate search, so I treat it as context, not proof. No new interviews.",
    },
    {
      id: "users-and-service",
      label: "Users",
      headline:
        "Three roles arrive with different starting points, and one search has to serve all of them",
      paragraphs: [
        "These needs are written from the audit and the matching and access rules, not from interviews.",
      ],
      cards: [
        {
          heading: "Support agent",
          body: "Arrives with an ID or a list pasted from an email. Needs speed, and certainty that the first hit is the right object. Risk: a dead end from a typo or the wrong “Search by” choice.",
        },
        {
          heading: "Finance analyst",
          body: "Arrives with a customer name, often shared by several accounts. Needs to tell look-alikes apart without opening both, and to know why a row is there. Risk: actioning the wrong account.",
        },
        {
          heading: "Account manager with a limited view",
          body: "Works inside one part of the hierarchy. Needs to know the limits of what search covers. Risk: reading “not found” as “does not exist”.",
        },
      ],
      table: {
        caption:
          "Service blueprint, synthesised from the product's behaviour: matching, ordering, access scoping and customer switching on select.",
        columns: [
          "Layer",
          "Receive a request",
          "Search",
          "Choose",
          "Act",
          "Recover from error",
        ],
        rows: [
          [
            "Customer",
            "Gets an ID, a name or a list by email or call",
            "Types a name, a number or a reference",
            "Compares rows and picks one",
            "Reads invoices, a card or transactions",
            "Sees “no results” or a missing account, retries or asks for help",
          ],
          [
            "Frontstage",
            "Search box in the top bar",
            "Panel with a “Search by” choice, then results",
            "Rows with a type label; selecting an account switches the customer being worked on",
            "The page for the chosen object",
            "A plain “no results” message",
          ],
          [
            "Backstage",
            "None; the request arrives outside the product",
            "Contains-match across several fields",
            "Alphabetical order, not relevance; private accounts returned but masked",
            "Customer context applied across the portal",
            "No fuzzy matching; no zero-result tracking",
          ],
          [
            "Support",
            "First stop for staff arriving with an ID",
            "Help when “it isn't there”",
            "Confirms which of several accounts is meant",
            "Reverses wrong-account actions",
            "Fields access requests and “can't find it” queries",
          ],
        ],
      },
      evidence: "Product audit and matching and access rules; no interviews.",
    },
    {
      id: "define",
      label: "Define",
      headline:
        "A concept had to say when it fails, and that rule killed ideas I liked",
      paragraphs: [
        "I explored ten concepts. Each had to tie to one verified problem, say when it works and when it fails, and name the backend it needs. Several ideas I liked fell out because I could not say when they would fail.",
        "Grouping by entity, disambiguating rows, saying why a row matched, a visible scope line, designed zero states and honest private rows were cheap to adopt on the existing backend. “Did you mean” and relevance ranking needed new backend work, so I flagged them as asks.",
        "Filtering or switching in place had the highest potential value and the least evidence, so I left it for a decision with product. Bulk paste waits until demand is confirmed. Placement is my judgement, not a measurement.",
      ],
      bullets: [
        "More people find the right look-alike account than on the current design.",
        "A card number pasted from an email never dead-ends on the wrong choice.",
        "A private match reads as “exists, outside my access”, not “does not exist”.",
        "Overall ease rating is higher, with no added clutter.",
      ],
      evidence:
        "My own prioritisation against the audit; success criteria were set before any testing.",
    },
    {
      id: "decisions",
      label: "Decisions",
      headline:
        "Three decisions mattered most, and each one costs something",
      decisions: [
        {
          title: "Group results and tell look-alikes apart",
          why: "Accounts, cards and transactions mean different things. Each row now shows its level, parent and ID, and why it matched.",
          options: [
            { label: "One flat, ranked list: users must decode each row's type" },
            { label: "Tabs per entity: hides results behind a click" },
            {
              label:
                "Sections in one panel, a few rows each, with “see all”",
              chosen: true,
            },
          ],
          cost: "More vertical space, so each section is capped.",
        },
        {
          title: "Infer intent instead of asking first",
          why: "“Search by” forced a choice before the first result. A long digit string is clearly a card number.",
          options: [
            { label: "Keep the chips, make them smaller: still a decision first" },
            { label: "Remember the last choice: often wrong for the next query" },
            { label: "Detect intent and show a correctable hint", chosen: true },
          ],
          cost: "A wrong guess hides results, so the detected type stays visible and one click to change. It is an assumption until tested.",
        },
        {
          title: "Be honest about private matches",
          why: "Hiding out-of-scope results teaches users that “not found” is reliable when it is not. I show that a match exists, reveal nothing sensitive, and explain how to get access.",
          options: [
            { label: "Hide everything out of scope: makes “not found” look reliable" },
            { label: "Show full details with a lock: leaks sensitive details" },
            {
              label: "Show that a match exists, reveal nothing else",
              chosen: true,
            },
          ],
          cost: "Even a count can leak, so this needs a security review.",
        },
      ],
      evidence:
        "Design reasoning from the audit and published guidance, not observed behaviour.",
    },
    {
      id: "screens",
      label: "Screens",
      headline:
        "The prototype shows the states most designs skip: look-alikes, typos and private matches",
      figures: [
        {
          image: {
            src: "/images/work/sr-journey-grouped.png",
            alt: "The OneFleet All transactions page with the search panel open for “Fuel”, results grouped into top-level entities, account groups and accounts.",
            width: 2880,
            height: 1800,
          },
          caption:
            "Notice the grouped sections inside one panel, each capped at a few rows, on the page the user was already working on. Prototype screen, sample data.",
          kind: "wide",
        },
        {
          image: {
            src: "/images/work/sr-duplicates.png",
            alt: "Search results with two accounts of the same name, each row carrying a same-name badge, its parent and its status.",
            width: 1580,
            height: 740,
          },
          caption:
            "Notice that two same-name accounts are told apart by badge, parent and status, so the user need not open both. Prototype screen, sample data.",
          kind: "wide",
        },
        {
          image: {
            src: "/images/work/sr-typo.png",
            alt: "Search panel after a misspelled query, suggesting the likely match and offering a way out.",
            width: 1580,
            height: 740,
          },
          caption:
            "Notice that a typo no longer reads as “nothing exists”: the panel suggests the likely match. Fuzzy matching did not exist, so this is the main backend ask. Prototype screen, sample data.",
          kind: "wide",
        },
        {
          image: {
            src: "/images/work/sr-private.png",
            alt: "Search results for “Executive” showing one locked row labelled Private account, noting that selecting it opens its parent.",
            width: 1580,
            height: 740,
          },
          caption:
            "Notice the locked row that says a match exists without revealing details. It is built on the current panel, which still has the chips decision 2 would remove. Prototype screen, sample data.",
          kind: "wide",
        },
      ],
      evidence: "Prototype screens with sample data, not a shipped product.",
    },
    {
      id: "validation",
      label: "Validation",
      headline:
        "I claim no results, so I wrote down what would prove me wrong",
      paragraphs: [
        "This work has not been user-tested. I defined success first so the outcome cannot be bent to fit the design.",
        "The plan is five participants doing the same tasks on the current design and the prototype, in counterbalanced order. After any release I would track dead-end searches, click-back rate and “can't find it” tickets, with targets set from a measured baseline.",
      ],
      table: {
        caption: "Validation plan",
        columns: ["Test", "Expected", "Would disprove it", "Then I would"],
        rows: [
          [
            "Find the right look-alike account",
            "More people succeed",
            "Equal or fewer",
            "Try a different way to tell look-alikes apart",
          ],
          [
            "Card number from an email",
            "No dead end from the wrong chip",
            "The guess is often wrong",
            "Bring the chips back as a fallback",
          ],
          [
            "Private match",
            "Read as “exists, outside my access”",
            "Still read as “does not exist”",
            "Reword the row and explain",
          ],
          [
            "Overall ease (1 to 7)",
            "Higher",
            "Equal or lower",
            "Look for added clutter first",
          ],
        ],
      },
      evidence: "A plan, not results.",
    },
    {
      id: "reflection",
      label: "Reflection",
      headline:
        "Requiring every idea to name its failure kept the work honest, and left the biggest gap open",
      paragraphs: [
        "What worked: asking each concept when it fails made decisions easier to defend and kept the work from drifting into taste.",
        "The limit is plain. Everything rests on an audit, published guidance and survey themes, not observed behaviour. Intent detection is an assumption until real query logs and users confirm it. Backend matching and the access model were outside my scope.",
        "Next is the five-person task test, instrumenting dead-end searches and click-back rate, and testing intent detection on real query logs. If I did it again, I would measure the baseline and interview a few users before ideating.",
      ],
      evidence: "My own assessment of the work.",
    },
  ],
};
