import type { CaseStudy } from "@/types";

export const fleetManager: CaseStudy = {
  slug: "fleet-manager",
  num: "C",
  title: "A fleet manager in your pocket",
  subtitle: "bp · Fleet Manager app · Australia & New Zealand",
  company: "bp",
  tags: ["Discovery", "Mobile UX", "Service design"],
  summary:
    "Small fleets ran on slow desktop tools. I ran discovery with seven SME fleet managers and designed a mobile-first app that brings balance, transactions and card controls into one dashboard.",
  status: "High-fidelity screens · 7 SME interviews · build and results not covered",
  image: {
    src: "/images/work/fm-card.png",
    alt: "Three screens of the Fleet Manager app: the home screen with balance against a limit and recent transactions, the filter sheet with a date range calendar, and a transaction's details.",
    width: 1600,
    height: 900,
    fit: "cover",
  },
  meta: [
    { label: "Role", value: "Design Lead, discovery to high-fidelity screens" },
    { label: "Market", value: "Australia and New Zealand" },
    { label: "Research", value: "7 SME interviews, competitor review, journey mapping" },
    {
      label: "Status",
      value: "High-fidelity screens for sign-off; build and results not covered",
    },
  ],
  tldr: [
    "Small and micro fleets in bp's Australia and New Zealand market managed fuel spend in slow desktop tools. That meant manual errors, reporting delays and missed savings.",
    "I led the design from discovery to high-fidelity screens. I interviewed seven SME fleet managers, reviewed three competing apps, mapped the journey, and scoped five must-have domains for a mobile-first Fleet Manager app.",
    "The screens are ready for sign-off but have not been tested with users, and I have not covered build or results. The impact described here is the aim, not something I have measured.",
  ],
  sections: [
    {
      id: "overview",
      label: "Overview",
      headline: "Small fleets ran on slow desktop tools, so I designed for the phone.",
      paragraphs: [
        "Small and micro fleet operators track up to 300,000 L of annual fuel spend in slow desktop tools. That leads to manual errors, reporting delays and missed savings.",
        "My solution is a mobile-first Fleet Manager app that unifies fuel transactions, reconciliations and performance metrics in one thumb-friendly dashboard.",
        "The intended impact is to close weekly reconciliations in minutes, surface cost-saving opportunities on the go, and give drivers and stakeholders transparent updates. That is the aim. I make no claim about measured results.",
      ],
      cards: [
        {
          heading: "Challenge",
          body: "Desktop-only tools made routine fuel-spend work slow and error-prone for small fleets.",
        },
        {
          heading: "Solution",
          body: "One mobile dashboard for transactions, balance, cards and reconciliation.",
        },
        {
          heading: "Intended impact",
          body: "Faster reconciliation and clearer visibility. An aim, not a result.",
        },
      ],
      evidence: "Challenge and aims come from the project brief, not from measured outcomes.",
    },
    {
      id: "context",
      label: "Context",
      headline: "Success depended on testing with real users and on connecting legacy systems.",
      paragraphs: [
        "The goals were seamless mobile workflows, zero-touch self-service, cost-efficient operations and a future-ready architecture.",
        "Two risks stood out. Without user testing, workflows stay unproven and can fail in critical ways. And connecting diverse legacy platforms needs adaptable, potentially costly, solutions.",
      ],
      cards: [
        { heading: "Mobile-first efficiency", body: "Core jobs done comfortably on a phone." },
        { heading: "Zero-touch self-service", body: "Fewer reasons to call support." },
        { heading: "Cost-efficient operations", body: "A focused first release." },
        { heading: "Future-ready architecture", body: "A foundation that can scale." },
        {
          heading: "Risk: unvalidated assumptions",
          body: "Without user testing, workflows remain unproven.",
        },
        {
          heading: "Risk: integration complexity",
          body: "Legacy platforms need adaptable, potentially costly, solutions.",
        },
      ],
    },
    {
      id: "research",
      label: "Research",
      headline: "The portal's problems, the competitors' gaps and seven interviews pointed the same way.",
      paragraphs: [
        "I started with existing research on micro and small business users, the 2022 fleet-manager personas and the current portal. Four friction themes sat above and below the surface.",
        "I then reviewed three competing fuel-card apps, anonymised here as App A, B and C. No single one combined rewards, granular spend control and a simple mobile experience for a small fleet. That takeaway is my synthesis, not a finding any one app stated.",
        "In discovery I used a ten-question framework to align stakeholder objectives with user needs. Seven SME fleet managers then described the same four needs: a robust mobile-first tool, seamless self-service support, proactive notifications, and richer real-time interactions.",
      ],
      cards: [
        {
          heading: "Redundant workflows",
          body: "Manual steps, clunky navigation and desktop-only access undo any time saved.",
        },
        {
          heading: "Data bottlenecks",
          body: "Invoices, transactions and alerts are hard to find, so SMEs default to email or calls.",
        },
        {
          heading: "Trust shortfall",
          body: "No mobile app or real-time updates drives users straight to support.",
        },
        {
          heading: "Undifferentiated",
          body: "Without standout features, the portal feels like just another login.",
        },
      ],
      figures: [
        {
          image: {
            src: "/images/work/fm-iceberg.png",
            alt: "Iceberg diagram of the current-state analysis: portal underutilisation is the visible symptom above the waterline, with six underlying causes below it.",
            width: 1300,
            height: 1226,
          },
          caption:
            "Current-state analysis: portal underutilisation is the visible symptom of six causes below the surface.",
          kind: "diagram",
        },
        {
          image: {
            src: "/images/work/fm-interview-themes.png",
            alt: "Diagram summarising the seven SME interviews and the four needs they described, shown as a cycle of five moves.",
            width: 1300,
            height: 1287,
          },
          caption: "Seven SME interviews, four themes. A cycle of five moves emerged.",
          kind: "diagram",
        },
      ],
      table: {
        caption:
          "Competitor review of three fuel-card apps, anonymised. Capabilities as I found them in the review.",
        columns: ["Capability", "App A", "App B", "App C"],
        rows: [
          ["Rewards and loyalty points", "✓", "–", "–"],
          ["Instant price and promotion alerts", "✓", "✓", "–"],
          ["Spend caps and controls per card", "–", "✓", "✓"],
          ["Spend and consumption analytics", "–", "✓", "✓"],
          ["Integrations with fleet platforms", "–", "✓", "✓"],
          ["Price comparison, route planning, pay at pump", "–", "✓", "–"],
          ["One consolidated tax invoice", "–", "–", "✓"],
          ["PIN controls and instant alerts", "–", "–", "✓"],
          ["Network reach", "Limited in some regions", "Most sites nationwide", "6,000+ stations plus partners"],
          ["App-store rating", "About 4.0 stars", "About 4.6 stars", "Well regarded"],
          [
            "Where it falls short",
            "Regional coverage; fees on some payment types",
            "Occasional freezes and map inaccuracies",
            "Replacement fees; occasional high monthly charges",
          ],
        ],
      },
      evidence: "Seven SME interviews, directional not statistical.",
    },
    {
      id: "users-and-service",
      label: "Users and service",
      headline: "The owner-manager starts on a phone, and the service behind the app has to keep up.",
      paragraphs: [
        "Olivia is a constructed persona, not a real interviewee. She owns and manages a delivery business with 5 to 10 vehicles and has moderate comfort with technology.",
        "She starts each morning on her phone: maintenance alerts, yesterday's fuel charges, the cheapest nearby pump. At month end she wants invoicing to sync with her accounting software so she can close her books in minutes, not hours.",
        "I mapped the end-to-end journey for micro and small fleet operators across five phases, from onboarding to troubleshooting. The table condenses four of them. Below it, a service blueprint shows what has to be true behind each step.",
      ],
      cards: [
        {
          heading: "Daily workflow",
          body: "Review the fuel-spend summary, triage maintenance notifications, adjust routes, monitor transactions and approve exceptions, then export invoices at month end.",
        },
        {
          heading: "Goals and needs",
          body: "Personalised alerts including budget limits, smart refuelling by location and price, and fast, reliable in-app payments.",
        },
        {
          heading: "Pain points",
          body: "Several tools for logistics, finance and fleet data. No instant vehicle-level fuel insight. Delayed maintenance alerts. Little time to train staff.",
        },
        {
          heading: "Touchpoints",
          body: "Mobile app for logging, alerts and route updates. Web portal for bulk actions and deeper analysis. Email for invoices. Community forums and webinars.",
        },
      ],
      table: {
        caption:
          "End-to-end journey, condensed to four of five phases (troubleshooting is in the full map). Persona is constructed.",
        columns: ["", "1 · Onboarding", "2 · First use", "3 · Daily usage", "4 · Billing"],
        rows: [
          [
            "Tasks",
            "Install the app; register via the web form and verify by one-time code; set notifications, location and biometrics",
            "Familiarise with the interface; check the balance; read the transaction summary; order a card",
            "Audit the transaction list; filter to inspect one transaction; block or replace a lost card; set limits; assign a card to a driver",
            "Receive a due-invoice notification; pay quickly; view billing history for budgeting",
          ],
          [
            "Challenges",
            "Unclear why registration isn't possible in the app; errors verifying email or phone; no time for onboarding",
            "Unsure what to do once logged in; transactions aren't real-time; no visibility of card delivery",
            "Competitor apps offer more; no pay-at-the-pump option",
            "Payments don't seem to reflect on the balance; unsure payments were recorded in real time",
          ],
          [
            "Opportunities",
            "Explain the value in app-store screenshots; support during onboarding; biometrics to stay signed in",
            "A simple first experience; quick actions for engaging features; tooltips; explain how often the list updates",
            "Show processing time for card actions; estimate card delivery time; add pay at the pump",
            "Show real-time payment updates and the effect on balance",
          ],
        ],
      },
      figures: [],
      evidence: "Persona and journey are synthesised from existing research and my interviews, not observed sessions.",
    },
    {
      id: "define",
      label: "Define",
      headline: "Thirteen assumptions and five must-have domains kept the first release focused.",
      paragraphs: [
        "The hypothesis map gathered thirteen assumptions around access, usability, engagement, security, integration and support. I treated each as something to test, not a fact.",
        "I then used MoSCoW prioritisation to group the must-haves into five domains, so the first release solved the core job and nothing else got in its way. The platform requirements covered eight areas, from cross-device compatibility to built-in support.",
      ],
      cards: [
        {
          heading: "Account management",
          body: "Show balance, notify upcoming invoices and credit limit, locate nearby sites, top up, suspend or activate cards.",
        },
        {
          heading: "Transaction visibility",
          body: "Recent transactions on Home, an organised history, search and filter, categorisation and detail.",
        },
        {
          heading: "Expense monitoring",
          body: "Real-time monitoring, digital receipts, expense limits and alerts.",
        },
        {
          heading: "Card controls",
          body: "Order new cards in the app, quick actions to freeze, view details or set a PIN, spending limits.",
        },
        { heading: "Security", body: "Biometric sign-in and fraud alerts." },
      ],
      bullets: [
        "Discover: platform and technology capability assessment.",
        "Align: bring the fleet manager and driver app ecosystems together.",
        "Build, test, learn: alpha release to internal stakeholders.",
        "Beta: customer pilots and feedback loops.",
        "Launch: phased rollout with performance tracking, then a customer-led roadmap.",
      ],
      figures: [
        {
          image: {
            src: "/images/work/fm-hypothesis.png",
            alt: "Hypothesis map: thirteen assumptions about access, usability, engagement, security, integration and support, arranged around one mobile app.",
            width: 1300,
            height: 1172,
          },
          caption: "The hypothesis map: thirteen assumptions around one mobile app.",
          kind: "diagram",
        },
        {
          image: {
            src: "/images/work/fm-requirements.png",
            alt: "Diagram of eight platform and operational requirements for the app, including cross-device support, security, integrations and scalability.",
            width: 1148,
            height: 1300,
          },
          caption: "Eight platform and operational requirements.",
          kind: "diagram",
        },
      ],
      evidence: "A selection from the full prioritisation. Delivery phases are planned, not completed.",
    },
    {
      id: "design",
      label: "Design",
      headline: "Three decisions shaped the app: a clear home, transactions at the core, and a tight scope.",
      paragraphs: [
        "These screens are my high-fidelity designs. Station and brand identifiers are neutralised, and the interface is otherwise unaltered.",
      ],
      decisions: [
        {
          title: "The home screen answers three questions",
          why: "The owner-manager starts the day on a phone and wants to know how much is left, what they can do now, and what was bought. So balance and limit come first, then quick actions, then recent transactions.",
          options: [
            { label: "Balance and limit, then quick actions, then recent transactions", chosen: true },
          ],
          cost: "The web portal stays the place for bulk actions and deeper analysis.",
        },
        {
          title: "Transactions are the core of the app",
          why: "The interviews and the hypothesis map pointed at seamless transactions and insights. Managers can browse, filter by date, type and driver, and open any transaction for detail.",
          options: [
            { label: "Browse and filter in the app, with filters in a sheet", chosen: true },
          ],
          cost: "Filters add a layer, so a sheet keeps the list clean.",
        },
        {
          title: "Scope by what must exist on day one",
          why: "MoSCoW prioritisation produced five must-have domains. Each traces to something a fleet manager said or does every day.",
          options: [
            { label: "Five must-have domains in the first release", chosen: true },
          ],
          cost: "Anything outside the five domains waits for a later release.",
        },
      ],
      figures: [
        {
          image: {
            src: "/images/work/fm-screen-home.png",
            alt: "Home screen: balance against a limit, quick actions to reorder a card, pay and find a site, and recent transactions.",
            width: 375,
            height: 1133,
          },
          caption: "Home. Balance and limit, quick actions, recent transactions.",
          kind: "device",
          hotspots: [
            { x: 92, y: 12.7, label: "Balance against the limit", note: "The current balance sits against the account limit, so the first glance answers how much is left." },
            { x: 6, y: 24, label: "Quick actions", note: "Reorder a card, pay now and find a site, each one tap from home." },
            { x: 8, y: 34, label: "Recent transactions", note: "The latest purchases by vehicle or driver, grouped by day, so anything unusual stands out." },
          ],
        },
        {
          image: {
            src: "/images/work/fm-screen-filter.png",
            alt: "Filter sheet over the transaction list: narrow by date with quick ranges, choose fuel or car wash, pick a driver, then apply.",
            width: 750,
            height: 2362,
          },
          caption: "Filter. Date with quick ranges, fuel or car wash, then driver.",
          kind: "device",
          hotspots: [
            { x: 36, y: 15.4, label: "Date range", note: "Narrow by a start and end date picked on a calendar." },
            { x: 95.5, y: 59.2, label: "Quick ranges", note: "Today, this week, this month and this financial year are one tap away." },
            { x: 72, y: 63.6, label: "Transaction type", note: "Choose fuel, car wash, or both." },
            { x: 30, y: 75.9, label: "Driver", note: "Limit the list to one or more drivers." },
          ],
        },
        {
          image: {
            src: "/images/work/fm-screen-details.png",
            alt: "Transaction details screen showing a single transaction opened from the list.",
            width: 375,
            height: 1474,
          },
          caption: "Transaction details, opened from the list.",
          kind: "device",
          hotspots: [
            { x: 64.5, y: 17.5, label: "Where and when", note: "The station, the date and time, and the transaction ID." },
            { x: 52, y: 50.2, label: "Price breakdown", note: "Litres, price per litre, any amount taken off, subtotal and total." },
            { x: 40, y: 68.4, label: "How it was paid", note: "The card used for the purchase." },
            { x: 56, y: 77.4, label: "What was saved", note: "The total saving on this purchase, shown on its own." },
          ],
        },
        {
          image: {
            src: "/images/work/fm-screen-account.png",
            alt: "Account screen of the Fleet Manager app.",
            width: 750,
            height: 1936,
          },
          caption: "Account.",
          kind: "device",
        },
      ],
      evidence: "High-fidelity screens, not yet tested with users. My source records what I chose and what it costs, not the alternatives I rejected, so none are listed.",
    },
    {
      id: "validation",
      label: "Validation",
      headline: "Each hypothesis has a test, and a decision I would take if it fails.",
      paragraphs: [
        "The hypothesis map made each assumption something to test. This is the plan, not a report: I have not run these tests, and build, release and measured results are not covered here.",
      ],
      table: {
        caption: "Planned task test with five fleet managers.",
        columns: ["Task", "Expected", "Would disprove it", "Then I would"],
        rows: [
          [
            "Check balance and limit",
            "Instantly, without help",
            "People hunt for it",
            "Rework the home hierarchy",
          ],
          [
            "Find one driver's transaction",
            "Through filters",
            "They scroll the whole list",
            "Move search to the top",
          ],
          [
            "Understand an alert",
            "Know what to do next",
            "Call support instead",
            "Rewrite the alert and its action",
          ],
          [
            "Reconcile the week",
            "Faster than the web portal",
            "Not faster",
            "Rethink what belongs on mobile",
          ],
        ],
      },
      evidence: "A test plan. No results yet.",
    },
    {
      id: "reflection",
      label: "Reflection",
      headline: "The scope held up, but the screens still need real users.",
      paragraphs: [
        "What worked: the hypothesis map and the MoSCoW scoping kept the first release honest. It has five domains, each traceable to what fleet managers said or do every day.",
        "The limits are plain. Seven interviews are directional, not statistical. The screens are high-fidelity but untested with users, and build, release and measured results are not covered here.",
        "Next, I would test the core flow with a handful of fleet managers before committing to polish. That flow is checking the balance, finding a transaction and applying a filter.",
      ],
      evidence: "Screens are my designs with sample data; station and brand identifiers in the images are neutralised.",
    },
  ],
};
