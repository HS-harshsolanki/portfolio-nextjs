# ChapterNew case study: audit and final plan

Audience: hiring managers, design leaders and founders judging product sense, design craft, motion and interaction, and shipping with AI. The visual style stays. The page gets shorter and plainer. About 43k px becomes about 14k px (13.7k measured at 1440, accepted: the brief is to tell less).

## Findings by lens

**Experience.** The page told the build, not the product. Three cream sections ran before the first real demo. Trust (consent, chat, review) is one idea split across three chapters. Fix: capability map straight after the hero, one Trust chapter, two dark bands only.

**Motion and interaction.** Too many equal demos (about 20), each with its own reveal timers. Fix: one hero interaction per section plus at most one supporting. Demos open populated. Reveals are 14 to 16px over 0.6s. Motion is kept where it explains: score counting, consent digits dissolving, writer streaming, approval check.

**Content.** Internal detail leaked everywhere: hashes, PR and migration numbers, file and enum names, "Day N", revert stories, evidence lists, status chips, hedges. All of it goes. No design reasoning was shown, so one plain "why" line is added to Post and Trust.

**Craft and honesty.** The repo URL contains the banned old name, so the source link is cut. "White on orange fails" is a known failure, so the line is cut rather than left on the page. Any number or sample that cannot be traced to real history or audit output is dropped.

## Decisions

- Capability map moves directly after the hero (the hero CTA jumps to it). Problem follows as a compact strip.
- Consent, chat and review merge into one Trust section. Chat becomes a second tab of the consent panel.
- Quality score lab moves into Post. It is the best demo and gets the most room.
- Timeline becomes a milestone strip inside Built with AI. Architecture is cut entirely.
- Button lab is cut (static row of states at most). Match lab is cut. Five-step flow and promise accordion are cut.
- Source link and "View the code" CTA are cut everywhere.
- Every status chip, CHIPS legend, receipt, evidence line and "redrawn from the code" frame is cut. One page note in the hero.

## Outline (about 16,100 px at 1440)

| # | Tone | Label | Headline | Height |
|---|---|---|---|---|
| Hero | cream | | I had an idea for buying a home without brokers. So I built *the whole thing.* | 1,100 |
| 01 | cream (tour in an ink panel) | Product | Everything needed, *in eight things* | 1,900 |
| 02 | cream | Problem | Why buying from owners is *miserable* | 1,000 |
| 03 | night | Find | Search the way *you would tell a friend* | 2,100 |
| 04 | cream | Post | Posting a property in six steps, with an AI writer that *stays out of the way* | 2,700 |
| 05 | cream (demos in ink panels) | Trust | Nothing moves until *someone says yes* | 2,900 |
| 06 | night | Built with AI | Built with Claude, *under rules I wrote* | 2,300 |
| 07 | cream | System | A small system, *and what is next* | 1,100 |
| Footer | ink | | Next: the mobile app and the first owners. | 1,000 |

## What was let go

Commit scrubber, week bars, table views, hashes, trailers, 18-table explorer, three flow tabs, hosting caveat, filter popover replica, locality demo, model and rate-limit card, match lab (7 selects), five-step flow, promise accordion, status ledger, reviewer cards, audit table with edit traps, enum names, docs-versus-code list, raw-class counts, token toggles, contrast line, button lab, "Paused" label, the repo link, and the 70% quote.

## Signature moments

1. Hero entrance: vermilion wipe, masked headline rise, underline draw (once, skipped under reduced motion or on back-navigation).
2. Capability map "Try it" jump: 40ms tile stagger, 2px lift on hover, jump lands with air above (scroll-margin-top about 120px) and one 0.6s outline pulse (none under reduced motion).
3. Consent handshake: masked number dissolves to digits in 0.35s when the owner shares.
4. Quality score lab: pre-filled at 62 with a "+8 if you add 2 photos" hint; counting score, ring and six bars.
Supporting, small: writer streaming with caret, plain-words chips popping in, review approval check.

## Before and after

Before: Hero, 11 sections (Problem, Live product, Browse, Sell, Scores, Consent, Admin, Timeline, AI build, Architecture, System), footer, receipts and chips throughout, about 43k px.
After: Hero, 7 sections as above, footer, about 16k px, one note about sample data, "live, pre-traction" said once in the hero.

## Open checks before build

- Verify 175 of 189, "about three months" and milestone months against git history. Drop any that fail.
- Review-agent sample findings and "audit rounds" counts only if real. Otherwise show role chips with no findings, or drop the tab.
- "I started with ten steps and cut to six": keep only if true and phrased as a decision, not a revert story.
- Check Post and Trust heights at 390px.
- Writer stream announced through one throttled aria-live="polite" region, not per word.

## v2 decisions (rebuild plan, final)

Why: the page felt empty and misaligned. Fix by adding judgement (decisions with trade-offs), not volume, and by one grid.

Recounted in the repo: 189 changes; 30 screens; more than 50 endpoints (61 route files, 6 payments-related excluded in wording); 19 table names (18 public); 332 end-to-end tests; 175 paired with Claude. Per month: June 56, July 127, August 1, September 3, October 2 (so the shape is two intense months, then light upkeep). No month strip; one sentence instead.

Outline (7 numbered, target 14,000 to 15,500px at 1440):
- Hero: premise standfirst, meta (Role, Timeline "about 100 days", Stack, "Live"), one populated browser frame, proof strip of 100 days, 175 of 189, six-step posting, consent handshake. No count-up.
- 01 Problem (S01): fee calculator full width, three premises. No "twelve broker calls" quote.
- 02 Role and product (S02 + short role strip + simplified "how it fits" four-lane diagram). Capability map plus one phone. No tour (it duplicates later demos). Drop S11 principle cards.
- 03 Search (S03): rules first, Claude second. Populated results, not empty state.
- 04 Posting (S04): six steps, quality score lab (single), AI writer. Each as Decision / Alternative rejected / Cost. Sell-flow design audit as one before/after (touch targets 36 to 44px).
- 05 Trust (S06): handshake, chat guard (21 patterns, three strikes), match payoff. Admin review in two sentences. No request limits, export or deletion lines.
- 06 Built with AI (S09): rules Claude worked under, 175 of 189 count-up, 332 tests, one sentence on audits. No agent chips, no month strip, no fix/feature split.
- 07 Outcome (S11): plain status once ("Live at chapternew.com. Pre-traction by design: this is about the build, not the numbers."), three learnings, next. Drop the "1 hour" claim story. "View the code" in footer row only.

Counts allowed on page: the four proof numbers, 175 of 189, 332 tests, 21 patterns and three strikes. Everything else folded into prose. No dates, no lines of code, no spec files.

Restore: S05 Match and Card into Trust; S07 Console only as two sentences; S10 simplified into Product. Do not restore S05 Quality, S07 Tabs, S08.

Grid: .wrap 1180, headings x=170, prose and blocks x=260 to 1270, one --sec and --blk rhythm, gutters 12/16/24, no ghost numeral, rail labels from 1440px (Overview, Problem, Product, Search, Posting, Trust, AI build, Outcome). Hero: two columns, no overlapping phone, no ledger.

Open before label use: confirm "AI Score" vs "quality score" on live site; until then use "quality score".

## v3 motion decisions (final call, motion and interaction lead)

Supersedes v2 where they conflict: "No count-up" (hero now counts), "no ghost numeral" (restored), "rail label 00 Overview" (now "Overview"). All v2 substance and content rules still bind (no invented numbers, sample data labelled, no internal detail, no em dashes, British spelling).

### Verdict
Cause of "very little interactivity": 2.7 controls per screen against 4.4 to 7.4 on siblings, one count-up on the whole page, and cards that are flat hairline boxes with no lift or press. Fix = (1) family styling so it reads as the same desk, (2) four signature moments, (3) one hands-on control in every rendered section, (4) one shared motion vocabulary. Target 4 to 6 controls per screen. Do not add motion everywhere; make 3 or 4 demos tactile.

Cut (final): hero pointer tilt, magnetic Visit pill, "14 unpaired" shake, hover-only rule reveals, swatch copy chips, scroll-linked parallax or pinned scenes, any infinite loop except the hero pulse dot. Rendered sections: S01, S02, S03, S04, S06 (Trust), S09, S11 (S05 is logic only, used by S06).

Signature moments (4): A Hero four-beat loop plus count-up strip. B Quality score with deltas and tap-to-apply (S04). C Handshake with dots resolving to digits (S06). D Search staged readout with a one-time auto-type (S03). Supporting: S02 capability dock.

### Shared motion tokens (SHARED owner, motion.ts and a new motionKit.tsx in the chapternew folder, no new deps)
- Durations: hover colour/border 150ms ease; hover lift 200ms cubic-bezier(.25,.1,.25,1), translateY(-2px) and shadow 6px to 8px, inside @media (hover:hover) only; press scale .97 at 100ms on buttons and chips (circular icon buttons max 1.05); state swap 280 to 350ms; panel open 420ms, close 320ms; scroll reveal 600ms EASE_WIPE [.16,1,.3,1], 24px lift; stagger 70ms, capped at 5 siblings (rows of 4 for 8 cards: stagger by row, 0/70ms); count-up 1100ms cubic ease-out; line draw (pathLength) 500ms.
- Change `Reveal` default from 0.8s/26px to 0.6s/24px, once only (`viewport once`, IntersectionObserver amount .15). Add `RevealGroup` (parent variant, staggerChildren .07) and `RevealItem`.
- New shared primitives: `useCountUp(target, {duration, start, enabled})` (rAF, tabular figures, final value in a visually hidden span for screen readers, instant under reduced motion); `<RollNumber value>` (240ms tween on each change, tabular-nums, aria-live off, label carries value); `<DeltaChip value>` (fade up 8px and out over 900ms on change, aria-hidden); `usePressable` CSS class `.press` (:active scale .97, 100ms); `.lift` class (hover lift above); `<Seg>` shared segmented control with layoutId sliding ink pill (280ms, EASE_UI); `useAutoType(text, {speed 28ms/char, cancelOnFocus})`; `useInViewOnce(ref, 0.5)`.
- Springs only on chips, icon arrows and the Seg pill. Never on text, cards or layout. No rotate or scale above .97 on entrance.
- Reduced motion: every primitive reads `useReducedMotionSafe`; renders the final state at once (count-ups show final value, loops show beat 1 and no autoplay, auto-type shows full text, draws are complete). Keep the existing `.cn *` CSS safety net.
- will-change only on the hero loop frame while transitioning. Animate transform, opacity, stroke-dashoffset, clip-path only; never width/height/padding/margin (progress bars use scaleX).

### SHARED owner (theme, chrome, hero)
Theme fixes to apply (all from the theme audit, keep product-white UI inside frames):
1. SectionShell and chapternew.module.css: restore ghost numeral beside "NN · LABEL" (Lora 500 clamp(34px,3.6vw,52px), colour rgba(37,34,34,.4); on dark rgba(247,247,239,.28), aria-hidden); h2 = 500 clamp(30px,3.4vw,46px)/1.05, -0.02em, balance, max 28ch, scoped var so next-case --d-l is untouched; remove the 3px --cn underline on every h2 em (italic only); head gap 4px; prose Lora 18px/1.5 (16px at 760 and below), max 68ch, keep 90px body offset; --sec 40px (24px at 760 and below), --blk clamp(32px,4vw,48px), keep clear gap before dark bands.
2. Replace --cn #e63500 with var(--verm) everywhere outside product replicas; on dark --verm-text = var(--verm). Remove --mono from chrome and copy: labels Lato 700 uppercase 11 to 12px .12 to .16em; captions Lora italic 15px/1.4 (.cap, .footnote); keep mono only inside replicas (price, code). Align radii to 16 cards, 12 inner tiles, 999 pills, 4 stamps.
3. Provide shared classes that all section owners use: `.card` (2px ink, 16px, 6px 6px 0 ink, 24px pad, lift), `.cardDk` (ink bg, 2px cream border, 6px 6px 0 verm), `.plateFrame` and `.plateDk` for browser and phone mocks (2px ink, hatch, hard shadow; hover lift), `.stampDash` ("Sample data", one per demo, top right), `.stamp` (max 2 on the page), `.myReading`, `Tape`, `Pin`, tilted `Chip` (max 3 tape and 1 pin on the whole page: hero, TL;DR cards).
4. Chrome: crumb text "CASE STUDY · PERSONAL PRODUCT · CHAPTERNEW · NN LABEL" (Lato 700 11px .14em, --fg-60, no dot); right pill = filled ink "Visit chapternew.com" (cream text, 6px 12px, 999px, hover verm, inverted on dark, hidden at 520px and below); rail overview label "Overview" without number; `useActiveSection` holds the last section past the end; mobile index pill restyled as family chip (2px cream border, 3px 3px 0 verm). Progress bar unchanged.
5. NextCase: apply `nextEye` class; label "Previous case study: {title}"; "View the code" uses a neutral repo URL (flag to owner if only the banned-name URL exists; do not show it in text).
6. Add the closing "Where it stands and what is next" band between S11 content and NextCase only if S11 owner does not already provide it (S11 owner owns it; rhythm must read dark, light, dark, light, close).

Hero (Hero.tsx, hero.module.css), goal: grab in 3 seconds.
- Layout: 7fr/5fr at 1000px and up, gap 24, align centre. h1 clamp(40px,4.5vw,64px)/1.04, -0.025em, balance, max 18ch, one italic phrase with verm rough strike drawing at 1.1s (500ms). Kicker: 10px verm dot pulsing 2.2s (the only infinite loop), "CASE STUDY", dashed stamp "LIVE · PRE-TRACTION" (the single honesty line). Dek Lora clamp(20px,2vw,26px)/1.45 max 36ch plus one 15px italic footnote (the single page-level sample-data note).
- Sequence: line-rise headline 0 to 700ms; kicker and dek 250 to 800ms; visual plate enters 400 to 1000ms (fade, 24px, no scale); proof strip counts start at 900ms. Everything settled by about 2.2s.
- Visual (the attention grabber): a `.plateFrame` browser holding a four-beat loop of real product screens already in data.ts (Home, Search, Listing, Contact). Hold 2.2s, cross-fade 350ms with 8px Y on the incoming. One pass of the four beats then stop on Home (do not loop endlessly); a "Pause / Replay" pill on the frame (button, aria-pressed, 44px target at 390) and four dot indicators that are real buttons to jump to a beat. Overlap one phone plate (`.plateFrame`, 2 to 3 degree tilt static, no pointer tilt) carrying the front shadow 6px 6px 0 verm, with a "Shuffle" pill swapping which screen the phone shows (press feedback). Under reduced motion: static Home, no autoplay, dots still work instantly.
- Pointer parallax cut. Tape on the browser plate (one) and one pin.
- Proof strip (replace boxed tiles): four columns, border-top 2px ink, number Lora 500 clamp(44px,4.5vw,64px), 16px label. Content (real only): "~100" days, "175 of 189" (count 0 to 175, then " of 189" fades in), "6" steps to post, "8" capabilities (or "Consent" word kept as text). Only digits count; words fade. 1100ms, 70ms stagger, once at 50% in view, final text in sr-only. Footnote "counts of work, not outcomes".
- Facts row: border-top 2px ink, label Lato 700 11px verm-text, value Lora 19px; 4 columns at 1180 and up, 2 at 760 and up. Remove the duplicate "About 100 days" (keep it in the proof strip only; facts keep Role, Stack, Status, Year).
- CTAs `.pill` / `pillVerm`, press .97. TL;DR trio under the hero (the problem, my part, where it stands): `.card` tilted -1.5, .8, 0 degrees (static), tape on one, third `.cardDk`; reveal as a group with 70ms stagger. Hero target height about 1000 to 1100px at 1440.
- 390px: order = kicker, h1, dek, visual (loop plate, single column, phone plate hidden), CTAs, proof strip 2x2, facts. The loop must be on the first screen or within 120px of it.

### S01 Problem (owner: S01Problem*, S01ProblemCards, S01ProblemCalc)
- Hands-on: the fee calculator is the section's control. Make the three cards respond: card 01 (broker fee) shows a live rupee range for the chosen price (1 to 2 percent, Indian grouping) using RollNumber (240ms); cards 02 and 03 stay textual but get a "See it in Trust" text link (smooth scroll to S06, outline pulse once 600ms) in the card footer.
- Slider: thumb press feedback (scale 1.05 circular only), value badge follows the thumb, keyboard arrows step ₹1 lakh up to Shift +₹10 lakh. Range ₹20 lakh to ₹5 crore, default ₹80 lakh (data unchanged).
- Bars: the ChapterNew bar settles at zero (scaleX, 450ms ease on each change). A bracket labelled "the middle this removes" draws with pathLength 500ms once on first reveal.
- Cards: `.card` with `.lift`, RevealGroup stagger 70ms. Keep the "drawn from its own product copy, not market research" honesty phrase. No "twelve broker calls" quote.
- Reduced motion: bar and numbers snap. 390px: slider full width 44px track hit area, cards stack, bracket label wraps below bar.
- Must not change: 1 to 2 percent, price range, Indian digit grouping, the three premises (fees, ghost listings, harvested numbers).

### S02 Product (owner: S02LiveProduct*, diagrams/S02LiveProductFit, S02LiveProductMap; S02LiveProductBrand.tsx is dead code, delete the import if any, do not render)
- Hands-on: capability dock replacing "Try it" jump links. Eight capability cards are a tablist (roving tabindex, arrow keys, Home/End, role tab/tabpanel, aria-selected). One shared stage plate under them swaps in 320ms (cross-fade plus 8px Y, 300ms exit then enter, AnimatePresence mode wait). Default selected on load: Browse on a map. Miniatures (built from existing demo components or SVG, sample data only): map = 6-pin schematic; plain-words search = the sentence plus three filter chips; AI writer = typed draft (ten chars per 100ms, one pass); quality score = ring at 62; consent = Before/After masked number; review = three-box row Submitted, Reviewed, Live; safe chat = number masking (reuse S06ConsentMask); verified owners = a minimal four-digit code entry stage (clearly sample, boxes fill 60ms apart, then "Verified" tick draws 250ms). Each stage has a "Jump to the full demo" text link (scroll plus 600ms outline pulse, replaces the old behaviour). Stage minimum height fixed to avoid layout shift.
- Lane diagram ("how it fits"): four lanes Web, Data, AI, Maps become a segmented selector; choosing a lane lights the capability cards it powers (border to verm, 150ms; others dim to .5 opacity) with a one-line caption, plus the fixed line "Scoring, matching and consent are plain code. Claude drafts and interprets; it never decides." Default: none selected, all lit.
- Role strip (Product, Design, Engineering): static, `.card` styling.
- Stagger: cards by row of 4 (0 and 70ms). Phone image remains as decoration only inside `.plateFrame` and is hidden at 390.
- Reduced motion: stage swaps instantly, typed draft shown complete. 390px: cards in a 2 column grid with 44px minimum height, stage below full width, lane selector scrolls horizontally as chips.
- Must not change: the eight capabilities, four lanes with their stacks, role strip, plain-code line.

### S03 Search (owner: S03Browse*, dark band)
- Hands-on (signature D): Staged readout. After a 250ms keystroke pause, a hairline sweeps under the textarea (200ms), then filter chips pop left to right (City, BHK, Budget, then locality or type if parsed), 60ms apart, 220ms each, 6px lift (not spring); results list re-sorts with `layout` (350ms, EASE_UI). Matching count "N of 11 homes" rolls (RollNumber).
- One-time auto-type: when the demo is 50% in view and the user has not focused it, type "2BHK in Pune under 1.5Cr" at 28ms per character (about 700ms), then leave it editable; cancel on focus, keypress or pointerdown; never repeats; skipped under reduced motion (final text shown). The textarea starts empty with the placeholder and results unfiltered so the effect is visible, rather than pre-filled.
- Presets (4 chips): press .97, active chip has a layoutId underline sliding 280ms; clicking a preset types it at 20ms per character (instant under reduced motion).
- Sticky filter echo: a compact one-line chip row sticks (position sticky, top 72px) above the results inside the demo so filters stay visible while results scroll; no new data.
- Map and List toggle uses shared `Seg`. Hovering or focusing a pin highlights its card (border verm, 150ms) and vice versa; on touch, tap does the same.
- "Rules found enough / fell back to Claude" indicator: a small two-state label under the chips, plain words, fades 200ms on change.
- Decision block (Decision, Rejected, Cost): three `.cardDk` with a left ink-bar that draws via scaleY 250ms on hover or focus (decorative; content always visible, no tabs). Keep trade-off copy.
- Dark panel: cream `plateDk` (2px cream border, 6px 6px 0 verm), not a flush white block. "Sample data" stampDash on the plate.
- Reduced motion: no sweep, no stagger, no auto-type, instant layout. 390px: chips wrap, textarea 44px+ controls, results single column, sticky echo height max 44px.
- Must not change: 11 sample homes and prices, parser behaviour (lakh, crore, BHK, city, locality, type), score 72 to 93, rules first and Claude second.

### S04 Posting (owner: S04Sell*; most important after the hero)
- Decisions block: three `.card` with `.lift` and left ink-bar draw on hover; each shows Decision, Rejected, Cost. The "design audit" text is reworded as a decision: "Touch targets went from 36 to 44px so every step works one-handed" (before/after slider 36 to 44 stays, keyboard operable, aria-valuetext).
- Stepper (6 steps: type, where, more, photos, price, review and publish): Next and Back are real buttons; progress hairline (scaleX) with "1 of 6" tabular. Each step shows one minimal real-feeling control (sample data): step 1 apartment/penthouse chips; step 2 locality chips; step 3 detail toggles; step 4 three photo slots filling with swatches 60ms apart (photos up to ten stated in caption); step 5 price field with a "close to the area median" reading (percentage from locality median); step 6 three ticks drawing 250ms each, payoff "A person reviews every post". Step swap 300ms cross-fade, no slide of the whole card; remove the dead 230px by fixing the stage height to the tallest step. Phone mock beside it reflects the current step.
- Quality score (signature B): keep sliders (photos, words, eight detail toggles, price offset). Ring and bars ease 450ms (stroke-dashoffset, scaleX); total uses RollNumber; DeltaChip shows "+6" or "-3" near the total on each change. Add two preset chips "Rough listing" and "Good listing" (one click moves all controls, ring climbs). "What to improve next" rows are buttons: tapping "Add N more photos" moves the photos slider to the suggested value, the ring climbs, the list reorders by FLIP (350ms). Points shown are the real dimension maxima (photos 25, description 20, details 25, price signal 15, location 10, trust 5; detail points as in data). Announce the total via a single polite live region, throttled to 500ms.
- AI writer: four tones (warm, professional, luxury, concise) via `Seg`; title and description stream at 18ms per character with a caret, one polite announcement at the end; clearly labelled sample (stampDash); owner publishes, AI never adds details or a price (keep the line). Streaming skipped under reduced motion.
- Reduced motion: all numbers, rings and bars final immediately; step swap instant. 390px: stepper above phone mock (phone hidden or 60 percent width), sliders full width, all targets 44px.
- Must not change: six steps, six dimensions and maxima, four tones, the sample home, "AI drafts, owner publishes, score from rules".

### S06 Trust (owner: S06Consent*, uses S05ScoresLogic)
- Handshake (signature C): land with role Owner pre-selected and state "Asked" so Accept and Decline are live on first view (kill the hidden step); a single coaching ring on Accept, two pulses of 600ms, 1.2s total, once when 50% in view, never repeated. Role switch uses `Seg`. On Share, the masked number resolves to digits left to right (dots to digits, 30ms per character, about 400ms; nothing stored; sample number clearly fictional); on Withdraw or Decline, digits re-mask at once (150ms). When state changes both the buyer card and owner card lift 2px and settle (220ms). Reset button stays. States: asked, accepted, declined, withdrawn, shared; invalid actions disabled with aria-disabled and a short title text. Status announced in an aria-live polite region.
- Safe chat: keep three warnings then a block (strike dots fill 150ms each); sample covers plain digits, in words and split in two; a price is allowed; "21 ways of writing a number" and "three strikes" stay, single sample note only.
- Match score: replace the six native selects with segmented chip groups (BHK, budget, city, furnishing, type, locality) using `Seg` (44px targets at 390); render the real home card on a `.plateFrame` (not the hatched placeholder) with the score chip count-tweening 300ms and a per-dimension bar fill (weights BHK 30, price position 25, city 15, locality 5, furnishing 15, type 10 as in logic); bands strong 80+, good 60+, partial 40+, weak below; presets "Close match" and "Poor match" stay.
- Review lane (Submitted, Reviewed, Live): one-pass progress: a line draws via pathLength across two steps once on first reveal (1.1s total) and rests at Live; steps are also buttons to set the highlighted step manually (sample), caption lists approve, send back, remove; "every admin action is logged" stays at one line. No loop.
- Panels use `.cardDk` or `.plateDk` consistently; one stampDash "Sample data" per demo.
- Reduced motion: instant digits, no pulse, no draw. 390px: handshake cards stack buyer above owner, Seg groups wrap, 44px targets.
- Must not change: consent states and actions, trade-off (one extra step per buyer), match weights, 21 patterns, three strikes.

### S09 Built with AI (owner: S09AiBuild*, dark band)
- Counts (hero-grade): "175 of 189" count-up 1.2s with the bar fill (scaleX) once at 50% in view; "332 end-to-end tests" count 900ms starting 200ms after; the unpaired remainder is a hatched segment that fades in (200ms, no shake) with a caption only if the data states a reason; otherwise no label.
- Hands-on: "Try to ship" and "Try to merge" buttons (a `Seg` of two actions plus a Run button, or two buttons with press feedback). Pressing one plays a short pipeline: five gate checks (lint, types, unit tests, build, browser tests; local and in CI stated once) tick in 120ms apart; for "ship on its own" and "merge its own work" the rule blocks it with a plain message ("Blocked: a person ships. Claude never merges its own work."); for the quality gate the result is a pass when all five tick. Rules list (four rules) is a set of buttons; the active rule is highlighted and its gate row is shown below. Do not invent explanations: use only existing rule copy; any extra line must be visible on tap and focus, never hover-only.
- Audit sentence: fold "three audit passes and one design audit" into a single line; do not enumerate. Keep "Two intense months, then light upkeep."
- Dark band background cross-fades 400ms on the same scroll trigger as the crumb data-ink switch (no hard edge).
- Reduced motion: final counts, pipeline completes instantly. 390px: gate rows stack as a vertical list, buttons full width 44px.
- Must not change: 175 of 189, 332, four rules, two intense months then light upkeep.

### S11 Outcome (owner: S11System*; keep calm)
- Status line once: "Live at chapternew.com. Pre-traction by design: this is about the build, not the numbers."
- Learnings (rules beat prompts, consent is a state machine, honest copy is a design decision): three `.card` with `.lift`, RevealGroup stagger, each with a "See it" text link back to its demo (S09, S06, S01) with a 600ms outline pulse on arrival.
- Palette tokens (accent #e63500, ink #222222, surface #f7f7f7, border #dddddd; the only place --cn is shown): static swatches in `.card`, tabular hex labels, no copy interaction; slogan "Find your next place in life." stays.
- What is next (mobile app, first owners in one city): two `.card` items, always visible; the optional expander is dropped. Add the "Where it stands and what is next" green or night band if the composer lacks a closing band, no invented traction.
- Closing: plain `.pill` "Visit chapternew.com" and a plain GitHub link; no magnetic effect. Section ends with the closing underline draw (pathLength 500ms once).
- 390px: cards stack, swatches 2x2.

### Scroll-linked and page-level
- One only: headline rough strike or italic rule draws on view per section (500ms, once). Header progress bar and crumb/rail updates remain; no parallax, pinning or scroll-scrubbed text.
- Reveals everywhere use the new shared 600ms/24px/70ms (max 5 siblings) rule; no per-word reveals except the hero h1.

### Verification checklist (for the re-check agent)
1. Controls inside main per 900px screen at least 4 at 1440 (count buttons, sliders, inputs, tabs).
2. At 1440 first 3 seconds: headline, visual loop starting beat 1 to 2 by 3s, counters finished by 2.2s. At 390 first screen shows the loop plate.
3. Cards in S01, S02, S04, S06, S11 use `.card`/`.cardDk`/`.plateFrame`; hard shadows count 40 or more; 1px hairline cards under 10; monospace text outside replicas zero; ghost numerals present; no h2 em underline.
4. Each signature moment works by keyboard; every demo carries one "Sample data" stamp; no banned text (SellItRight, Airbnb, Housi, payments, ledgers, commit/PR/migration detail); no em dashes.
5. Reduced motion (emulate): no autoplay, final values immediate. No layout shift when states swap. tsc clean for chapternew.
