# OneFleet case study: final build spec

Route /work/onefleet. Same desk pattern as bpCore and Fleet Manager. Folder: src/components/case-study/onefleet (copy, never import from bpcore or fleet-manager). Anchored on Harsh's future-state prototypes (sample data) and the resume figures only.

## Decisions taken in synthesis
- Base: the "sibling" spec (three native SVG diagrams, honest gates), with grafts from "faithful".
- Say "resume" everywhere, never "CV".
- Pull quote is the verbatim resume line, not a rewritten first-person quote: "Partnering with product and business leaders on roadmap decisions." Attribution: "From my resume".
- Closing quote is one fixed neutral line: "Prototypes are how I ask questions early." Attribution: "Working note". No outcome claim.
- Hotspots on a screenshot dropped (bpCore signature). The cards popover capture is a plain Plate with a numbered text list beside it.
- Scale field simplified: 10 by 10 grid, 1 dot = 5,000 customers, same grid at 390px. No 500-dot field, no hatch-density idea. The "plus" in 500K+ is stated in the label.
- "Where the work sits" tabs dropped (duplicated 08, link-only tabs are poor tab semantics).
- Section 05 prose does not generalise the other session's wording; it uses "at an earlier point in the process" only as a description of the audit being run before decisions are made. "were shaped where they cost least to change" is not used.
- Gaps copy never claims the prototypes were built "from the bpCore component set". It says GAPS.md compares what the search and transactions prototypes use with what bpCore has. "Nearest existing component" lines only where GAPS.md states them.
- One shared level store (useSyncExternalStore in data.ts) drives the ladder (01), the re-rank board (03) and the level frames (03).

## Honesty rules
- "Future-state prototype, sample data" once in hero footnote, once as SampleData stamp in 03.
- 500K+ customers, ~12M transactions a month: AsStated "bp figure". 20%, 35%, $7M+, ~10% less customisation: Mine "My result (resume)". 24 per customer: "My arithmetic, approximate" (12M / 500K).
- $7M+ caveat: "From my résumé: partnering with product and business leaders on roadmap decisions. Attribution method not published here."
- Single "Baseline TBC" statement in 09, not on every tile.
- 5 to 12 designers: management scope, not a squad count.
- Accessibility: "designed to a WCAG 2.2 AA target, not audited". The prototype's "25% more on screen" is not repeated.
- "2019 vision" at most once as "an earlier vision written for one customer (the prototype's own design note)".
- One MyReading per section at most. No invented usage, baselines, scores, quotes, dates, research, markets. Not carried: Style Dictionary, five squads, six markets, contextual inquiry, architected bpCore.
- Unreadable matrix cells render "Same widget, level data" with no claim.

## Style
Copy fm.module.css to of.module.css, scoped on .root. Wrapper div className={`landing relative ${s.root}`} style={{"--m":"40px"}}. Drop unused .phone/.spot rules. British spelling, no em dashes, none of delve/robust/crucial/seamless/leverage/comprehensive. h2 one em each. Prose one p per section. Motion: framer-motion only, copied tokens, transform/opacity/clip-path/pathLength/grid-template-rows. Reduced motion: initial={false}, no timers, finals visible. Pointer effects only hover:hover / pointer:fine; 44px on coarse.

## Chrome
LightboxProvider > LandingNav ink > Chrome > main#main-content (Hero, 01 to 09, NextCase) > Closing. Crumb "Case study · bp · OneFleet · {num} {label}". prev null (empty span). Rail 10 items. Keyed lightbox (SHOTS, SHOT_ORDER). Route: small server component, metadata from data.ts, getCaseStudyNav("/work/onefleet"), prev null, next ?? projects[0]. Replace the 969-line page last, after tsc clean.

## Bands
Hero cream, 01 to 02 cream, 03 NIGHT, 04 to 06 cream, 07 GREEN, 08 to 09 cream, NextCase, Closing ink.

## Sections
01 context: pull quote (verbatim resume), Claim/Evidence/Not covered strip with details.more sources, Hierarchy ladder SVG (Issuer, CLE, IAG, Account, card; one verm arrow; level buttons with verbatim questions; vertical-friendly single viewBox).
02 scale: Scale field SVG (draggable, native range, Fill button), arithmetic line, resume results strip (4 static tiles, $7M+ caveat as plain source line, bpCore link).
03 dashboard (night): level re-rank board slider with "Show all 13", level frames tabs (shared store), design notes trio verbatim, Why this design details.more, widget map in lightbox. SampleData stamp.
04 transactions: InsightScrolly frame with bands list (percent ranges measured on capture), level-lens tabs (gate: text only if CLE/IAG switch still fails), gallery in details.more.
05 filters: Decision board SVG (4 kinds, 20 controls, 5 pairs, optional 6th), derived "N of 20", kind filter, slate radiogroup A/B/C with "Suggested, not decided", table alternative in details.more. Mobile: grouped list, no arcs.
06 cards: Column lab (native table, meter, required locks, limit banner, keyboard reorder, Cards/All transactions toggle), capture plate with numbered text list.
07 gaps (green): four dark cards (Breadcrumb, FilterChip, ChoiceChip, SearchResultRow), two more in details.more, face swap with swapIn, both faces in DOM, unconfirmed green note, link to bpCore.
08 deep dives: Search and Restriction profiles cards (constants copied with exact statuses), bpCore and Fleet Manager muted row.
09 edges: claims and non-claims, not-covered tick list (InkPath), single Baseline TBC statement.

Height target about 12,000px at 1440 (hard cap 13,500).
