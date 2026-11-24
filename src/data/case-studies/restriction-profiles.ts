import type { CaseStudy } from "@/types";

export const restrictionProfiles: CaseStudy = {
  slug: "restriction-profiles",
  num: "B",
  title: "Write the rule once, apply it to many cards",
  subtitle: "bp · OneFleet · Card controls",
  company: "bp",
  tags: ["Systems design", "Bulk flows", "Risk-aware UX"],
  summary:
    "Per-card restrictions meant repeating the same work card by card. I designed reusable restriction profiles: create once, preview the effect, assign to one card or hundreds, with exceptions kept visible.",
  status: "Backend merged · portal screens a proof of concept · not yet user-tested",
  image: {
    src: "/images/work/rs-list.png",
    alt: "The restriction profiles list: summary counts, rule chips, hierarchy level, status and number of assigned cards for each profile.",
    width: 2880,
    height: 1800,
    fit: "cover",
  },
  meta: [
    { label: "Role", value: "Design Lead, fleet portfolio" },
    {
      label: "Scope",
      value: "Audit, competitor review, service blueprint, data model, create, assign and bulk flows",
    },
    { label: "Format", value: "Flows, prototype and proof of concept" },
    {
      label: "Status",
      value:
        "Backend services merged; portal screens are a proof of concept on mock data; not user-tested",
    },
    { label: "Platform", value: "OneFleet web portal, serving 500K+ commercial customers" },
  ],
  tldr: [
    "On OneFleet, restrictions were set one card at a time on a coarse order form. A real spending policy meant repeating the same work card by card, and it was hard to see what applied to any one card.",
    "I designed restriction profiles: a named rule set that cards point at. People create a profile, preview its effect, and assign it to one card or many, with exceptions labelled instead of hidden.",
    "The backend services for profiles, assignment and card sync are merged. The portal screens are a proof of concept on mock data, and no user has tested them.",
  ],
  sections: [
    {
      id: "problem",
      label: "Problem",
      headline: "A restriction is a promise about money, and it was set one card at a time",
      paragraphs: [
        "A rule that is too loose allows spend nobody approved. A rule that is too tight strands a driver at the pump. Either way, the person who wrote the policy needs to trust that it is the same on every card.",
        "The old way did not give them that. Restrictions were three mandatory answers on a per-card order form, with no way to reuse a policy on the next card.",
        "The risk of fixing this is that sharing a rule also shares its mistakes. One edit can now change many cards at once, so the design had to make that safe, not just fast.",
      ],
      bullets: [
        "Define a policy once, in terms people recognise",
        "See what a change will do before it applies",
        "Show where each card's rules come from",
        "Reuse the existing bulk engine instead of building a second one",
      ],
      evidence:
        "From my audit of the order form and the product's data model. Not from user interviews.",
    },
    {
      id: "research",
      label: "Research",
      headline: "Everyone describes what a rule can limit; nobody described reviewing a change first",
      paragraphs: [
        "I audited the per-card order form in the portal code. Restrictions came down to one choice of product bundle, one choice of information required at purchase, and a fuel-and-charge yes or no on some offers.",
        "There was no field for spend limits, sites, days or times, and no profile list. That last point is my reading of the code, not a complaint anyone reported to me.",
        "I then read the public pages of four platforms, anonymised here. I record only what a page states. Where it is silent the cell says not stated, which is not the same as not offered.",
      ],
      table: {
        caption:
          "Capabilities as publicly described by four anonymised platforms. Public pages only; I did not use any of the products.",
        columns: ["Capability", "Platform A", "Platform B", "Platform C", "Platform D"],
        rows: [
          ["Product or fuel-type limits", "Yes", "Yes, some card types", "Yes", "Merchant type only"],
          ["Spend limits (per use, day, month)", "Yes", "Yes", "Yes", "Yes"],
          ["Day and time windows", "Yes", "Yes", "Yes", "Not stated"],
          ["Location, state or network", "Yes", "Yes", "Yes", "Yes"],
          ["Transaction-count limits", "Yes", "Yes", "Yes", "Not stated"],
          ["Reusable profile or group of cards", "Yes, up to 500 cards", "Not stated", "Advice only", "Yes, card groups"],
          ["Per-card setting", "Not stated", "Yes", "Yes, by vehicle", "Yes"],
          ["Bulk change across many cards", "Not stated", "Not stated", "Not stated", "Not stated"],
          ["Exception alerts", "Not stated", "Yes", "Yes", "Not stated"],
          ["Preview before a change applies", "Not stated", "Not stated", "Not stated", "Not stated"],
          ["Shows where a card's rule comes from", "Not stated", "Not stated", "Not stated", "Not stated"],
        ],
      },
      cards: [
        {
          heading: "The gap I took from it",
          body: "Four public pages described what a rule can limit. None described how you review a change before it reaches many cards, or where a card's rule came from. That is my synthesis across the four, not a claim any one of them made.",
        },
        {
          heading: "Customer signal",
          body: "Our annual customer survey named card management and spend control as problem themes, including customers being unable to change restrictions online. It does not size restrictions on their own, and I ran no new interviews, so I treat it as supporting evidence only.",
        },
      ],
      evidence:
        "Form audit, public pages of four platforms, and survey themes. No interviews were run.",
    },
    {
      id: "users-and-service",
      label: "Users & service",
      headline: "Three people touch a rule, and each needs to see something different",
      paragraphs: [
        "These roles come from the audit, the product's data model and the survey themes. They are not interview quotes.",
      ],
      cards: [
        {
          heading: "Fleet administrator",
          body: "Owns the spending policy for an account or group. Sets rules rarely, but the stakes are high each time. Needs to define a policy once and know it is the same on every card.",
        },
        {
          heading: "Account manager",
          body: "Onboards cards in batches and moves them between policies as drivers and vehicles change. Needs to see what a change will do before applying it, especially clashes.",
        },
        {
          heading: "Support agent",
          body: "Gets the call when a card declines. Needs to tell whether a rule comes from a shared profile or from an exception on that card.",
        },
      ],
      table: {
        caption:
          "Service blueprint, synthesised from the system's behaviour and the flows I designed. Not observed with users.",
        columns: [
          "",
          "Decide a policy",
          "Create the profile",
          "Preview and assign",
          "Card sync",
          "Review and audit",
        ],
        rows: [
          [
            "Customer",
            "Decides what a driver may buy, where, when and how much",
            "Names the profile and sets product, spend, site and time rules",
            "Reads current, new and effective rules; picks cards",
            "Waits for rules to reach cards",
            "Checks a card's rules and exceptions",
          ],
          [
            "Portal",
            "Profile list shows what exists",
            "Six-step create flow with a review step",
            "Assign flow with clashes marked; bulk entry",
            "Status on the card (concept)",
            "Rule source labels and an audit trail",
          ],
          [
            "Backstage",
            "A profile belongs to one group or account",
            "Validation and authorisation rules",
            "Assignment must sit under the profile's scope; shared bulk engine",
            "Rules are sent to each card, including inherited cases",
            "Audit events recorded",
          ],
          [
            "Support",
            "Policy guidance",
            "Help with rule choices",
            "Help with clashes",
            "Answers why a card declined",
            "Reads the source of a rule",
          ],
        ],
      },
      evidence: "Derived from the audit, the data model and the merged services. Not observed with users.",
    },
    {
      id: "define",
      label: "Define",
      headline: "A profile is written once, an assignment attaches it, and lower levels win",
      paragraphs: [
        "A profile belongs to one group or account and holds up to five rule groups: spend, product and service, location, day and time, and odometer. An assignment attaches it to a group, account or card.",
        "Rules flow down the hierarchy and a lower level takes priority. A card can add an exception, and the design labels it as one.",
        "I held three principles throughout. Write once, so cards point at a policy instead of copying it. Show before you change, so the person confirming sees the effective result. No hidden differences, so an exception is labelled and countable, never a quiet edit.",
      ],
      cards: [
        {
          heading: "In scope",
          body: "Profile list, six-step create flow and edit. Assign to group, account or card. Bulk assign on the shared engine. A current, new and effective preview. Source labels and an audit trail page.",
        },
        {
          heading: "Later or out of scope",
          body: "A real impact calculation, wiring the portal screens to the merged services, measuring outcomes, and changing the card order form.",
        },
        {
          heading: "Constraints",
          body: "A profile can only be assigned below the level it belongs to, and every new operation needs explicit authorisation. Profiles already existed on a legacy platform, so names people know had to survive.",
        },
      ],
      evidence:
        "Group-versus-account precedence is stated in the design, but I could not confirm it from the sync code.",
    },
    {
      id: "decisions",
      label: "Decisions",
      headline: "Three decisions kept shared rules from becoming shared mistakes",
      decisions: [
        {
          title: "Cards reference a profile, they do not copy it",
          why: "Change the profile once and every card using it follows. There is one policy and one place to read it, with an explicit exception when a card differs.",
          options: [
            { label: "Keep the per-card bundle and make the form faster" },
            { label: "Profiles as templates, copied into each card" },
            { label: "A named profile that cards point at", chosen: true },
          ],
          cost: "One edit can change many cards, so editing needs a preview and an audit trail.",
        },
        {
          title: "Preview the effective result before applying",
          why: "Assigning replaces or merges with what is already set. I show current, new and effective rules side by side, mark clashes, then add an impact step so the person confirming sees what changes for drivers.",
          options: [
            { label: "A confirm dialog only, with undo afterwards" },
            { label: "A preview of the new rules alone" },
            { label: "Current, new and effective, clashes marked, then impact", chosen: true },
          ],
          cost: "Two extra steps, and the impact numbers need a backend calculation that is not built yet.",
        },
        {
          title: "Make exceptions and inheritance visible",
          why: "Rules can come from a group, an account or the card itself. A card's page shows where each rule comes from and treats an exception as a labelled, countable thing.",
          options: [
            { label: "Show only the final result on the card" },
            { label: "Block card-level exceptions altogether" },
            { label: "Show each rule's source, allow exceptions, make them filterable", chosen: true },
          ],
          cost: "More labels, and a base-profile idea that new users have to learn.",
        },
      ],
      evidence: "Design decisions made against the audit and the data model. None tested with users.",
    },
    {
      id: "screens",
      label: "Screens",
      headline: "The screens make the rule readable before they make it editable",
      paragraphs: [
        "These are prototype screens on sample data. The portal is a proof of concept and is not wired to the merged services.",
        "Bulk assign and assign-with-preview have no finished screen yet, so I describe them here. Bulk assign runs in three steps: select cards by account, group or a pasted list, review by exception, then run and audit. Reviewing by exception is meant to keep a 200-card change readable, because only the cards with a clash need a person's attention.",
        "Assign-with-preview is the current, new and effective comparison from the second decision. It is designed, not built.",
      ],
      figures: [
        {
          kind: "wide",
          image: {
            src: "/images/work/rs-list.png",
            alt: "Prototype screen: a list of restriction profiles with summary counts, rule chips, hierarchy level, status and assigned card counts.",
            width: 2880,
            height: 1800,
          },
          caption:
            "The profile list. Notice that each row carries its rule chips, its hierarchy level and how many cards use it, so you can judge a profile without opening it. Prototype screen, sample data.",
        },
        {
          kind: "wide",
          image: {
            src: "/images/work/rs-create-products.png",
            alt: "Prototype screen: the products step of the create flow, showing a rule for diesel set to decline, with category, product and daily value limits.",
            width: 2880,
            height: 1800,
          },
          caption:
            "Step 2, product rules. Notice that each rule names a category, a product and its limits, and says what happens when it is broken. Prototype screen, sample data.",
        },
        {
          kind: "wide",
          image: {
            src: "/images/work/rs-create-review.png",
            alt: "Prototype screen: the final review step of the create flow, listing basic info, products and spend limits with a change link beside each section.",
            width: 2880,
            height: 1800,
          },
          caption:
            "Step 6, check your profile. Notice the change link on every section, and that nothing is saved until you create it. Prototype screen, sample data.",
        },
      ],
      embed: {
        src: "/prototypes/restriction-profiles/restriction-profiles.html",
        title: "Restriction profiles: list and create flow (interactive prototype, sample data)",
        height: 760,
        note: "Click through the profile list and the six-step create flow. Sample data; nothing is saved.",
        poster: {
          src: "/images/work/rs-list.png",
          alt: "",
          width: 2880,
          height: 1800,
        },
      },
      evidence: "Three prototype screens on mock data. Bulk assign and the preview are described, not shown.",
    },
    {
      id: "validation",
      label: "Validation",
      headline: "I wrote down what would prove me wrong before anyone tested it",
      paragraphs: [
        "This work has not been user-tested, and I claim no results. I defined what success looks like first, so a result cannot be bent to fit the design. The plan is five sessions.",
      ],
      table: {
        caption: "Validation plan. Planned, not run.",
        columns: ["Test", "Expected", "Would disprove it", "Then I would"],
        rows: [
          [
            "Notice the clash in the preview",
            "At least four of five notice it",
            "Fewer notice it",
            "Redesign the preview before anything else",
          ],
          [
            "Set one rule across many cards",
            "Faster than card by card",
            "No faster",
            "Rethink the assign flow",
          ],
          [
            "Say where a card's rules come from",
            "Most can say",
            "Most cannot",
            "Simplify the inheritance labels",
          ],
          [
            "Confirm only after seeing impact",
            "Nobody skips it",
            "People click through",
            "Fold impact into the preview",
          ],
        ],
      },
      evidence: "A plan only. No sessions have been run.",
    },
    {
      id: "reflection",
      label: "Reflection",
      headline: "Treating a restriction as a named object made the flows follow, and left real gaps",
      paragraphs: [
        "What worked is the object model. Once a restriction was a named, reusable thing, the create, assign and bulk flows fell out naturally, and exceptions stayed honest.",
        "What I would do next is test the preview with five fleet administrators, confirm the impact calculation with the service owner, then connect the portal screens to the merged services.",
      ],
      bullets: [
        "The portal screens run on mock data.",
        "The impact calculation is a designed screen, not built.",
        "Sync speed and group-versus-account precedence are unconfirmed.",
        "Public research shows what pages state, not how the products behave.",
        "No users have tested it.",
      ],
      evidence: "Limits listed as they stand today.",
    },
  ],
};
