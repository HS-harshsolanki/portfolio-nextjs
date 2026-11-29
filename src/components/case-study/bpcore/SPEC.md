# /work/bpcore on :3100 — FINAL BUILD SPEC (desk-signature, merged)

Base: the desk-signature spec. Mirror mechanics from the faithful spec where it was stronger. Honesty and mirror fidelity weigh double. Mechanics mirror the Nishit EV page (reveal, swap, tabs, filters, players, hotspots, count-up). Style is the 3100 desk (cream paper, Lora, Lato labels, vermilion, night bands, hand-drawn sketch art). No reference text, brand, images or code are copied.

## 0. Decisions that settle the open problems in the two drafts

1. Rail = 12 items. These are Overview (hero, unnumbered) plus 01..11. They come from ONE `SECTIONS` array in data.ts: `{id,num,label}`. The rail, crumb and headers all read it. Order and ids: overview, context, pages, route, framework, stage, methods, learn, offer, bpcore, scale, edges. Labels: Overview, Context, Pages, Route, Loop, Stage card, Methods, Learn, Offer, bpCore, Scale, Edges.
2. Green is used in exactly TWO bands: 08 Offer (the whole section) and the 11 closing-quote band. Recipe is `background:#252222` plus `radial-gradient(70% 70% at 78% 24%,#1f8f58aa,transparent)` plus `radial-gradient(60% 70% at 12% 90%,#1f8f5866,transparent)`. Plain night, with no green, is used for the 01 dark card, the 09 principles panel and the 10 Scale band. The hero is cream. Nothing else is green.
3. Crumb bar carries only: Back to work, the crumb, and ONE pill "Previous: {title}" (FIS, read from `getCaseStudyNav("/work/bpcore").prev`; hide if null). "Next" lives only in the footer (NextCase to /work/onefleet).
4. Wipe: a plain vermilion panel. Optionally the wordmark "Harsh Solanki" in Lora cream fades out in the first .3s. There is no invented mark.
5. Kanban lanes: a neutral "Listed on the page" tray holds all three notes at the start. The button "Sort as the page shows them" moves UI kits, then Pattern library, 160ms apart, into "On the page". Documentation moves into "Coming soon" (hatched). The button becomes "Reset". Three lanes, and no claim that UI kits was ever pending.
6. UI kits button label is unconfirmed, so no label is shown. The Offer panel shows no UI kits chip.
7. Learn card 4 is complete: "Welcome onboard! Let's get you settled in and ready to start work." (Get set up).
8. Flow player hops use the right screens, each captioned with its true screen name:
   1. Helix nav, Design system: `helix-design-thinking-framework.png` ("Helix page, navigation at the top").
   2. Resources quick link 1: `helix-quick-links.png`.
   3. Helix bpCore page: `helix-why-use-bpcore.png`.
   4. Pattern libraries: `helix-what-youll-get.png` (Access pattern libraries).
   5. Storybook Home (Contribute, Contact us): `bpcore-storybook-welcome.png`.
   The builder views each image first. If the nav is not visible, the caption says "Helix page" and not "nav". No new crops are created.
9. Scrolly side list (05): the builder MEASURES the band offsets of the five cards in the 2000x3185 image and stores them as percentages in data.ts. Clicking a list item scrolls the frame to its band. The scroll-spy highlight uses the same bands. Footnote "Positions measured from the screenshot."
10. Method discipline tags: copy ONLY from spec §04 and check them against `helix-design-methods-grid.png`. Where the two differ, the screenshot wins. Row heights and offsets are MEASURED at runtime (`offsetTop` per row, on resize and when fonts load). Never use hard-coded steps.
11. Desk props are restrained. Tape: hero TL;DR cards (3), the 01 pull slip, and 2 gallery cards only. Pin: hero card 3, and the two Route string ends. Stamps are used only for: as stated by bp, Mine / Not mine, and "The page chose this". Nothing else is skeuomorphic. The page stays an editorial desk, with no scrapbook.
12. No pinned or scrubbed scene. The reference has none, and mirroring it is weighted double. Pacing comes from a varied rhythm. Full-bleed moments are the hero, the green Offer band, the night Scale band and the green closing quote. Playful moments are the hero walk, the Route string, the kanban, the compare slider and the count-up.
13. Hero loop (answers "does nothing until you act"): a vermilion pin walks the seven stage circles, 900ms per stop with a spring, in a loop. It runs only while the hero is in view and the tab is visible. It pauses on hover and focus-within, and has a visible Pause/Play button (WCAG 2.2.2). The current stage name shows beneath the strip. Reduced motion: no walk; the pin rests on Empathize.
14. The "Hb" mark, the "Pages bullets drawn from..." deferral and the Route-accordion-only fallback are all dropped. The Route section keeps the string board. Pages bullets are written below.

## 1. Files (only these paths)

- `src/app/work/bpcore/page.tsx` (server). It exports `metadata = { title: "bpCore | Harsh Solanki", description: DESCRIPTION }` (one plain sentence from data.ts) and renders `<BpcorePage/>`.
- `src/components/case-study/bpcore/`:
  - `BpcorePage.tsx` ("use client")
  - `data.ts`, `motion.ts`
  - `bpcore.module.css` (tokens, chrome, primitives)
  - `Desk.tsx` (Tape, Pin, Stamp, Plate, Chip, AsStated, MyReading, Seg control, Reveal, Lines, Ink/Fade)
  - `Chrome.tsx`, `Lightbox.tsx`, `Hero.tsx`, `NextCase.tsx`
  - `sections/{Context,Pages,Route,Loop,StageCard,Methods,Learn,Offer,Storybook,Scale,Reflection}.tsx` plus a `sections/x.module.css` each
- `public/images/work/` gets the 12 images via `cp -n` (list in the task). Check natural sizes with `file`.
- Root: `<div className={"landing relative " + s.root} style={{"--m":"40px"}}>`. 24px at 760px and below, set in CSS.
- Reuse (re-check signatures at build time): `LandingNav` (prop `ink`), `Closing`, `rough.ts` helpers, `@/lib/motion` (EASE, EASE_OUT_EXPO, DUR, SPRING, scrollToElement, scrollToY), `getCaseStudyNav`. `RevealLines` is optional. If about.module.css `.ln` has moved, use the local Lines in Desk.tsx.
- Do not import: backdropInk, ScrollBackdrop, old Nav and Footer, FigureViewer, caseStudies, resume.ts, ink-* tokens, or the blue #0071E3.
- Backdrop: sections paint their own opaque bg. `ink` MotionValue (0 or 1) is written only on flips. It is computed in a rAF-throttled scroll listener by testing whether y=32px falls inside any `[data-ink="dark"]` element. It is passed to `<LandingNav ink={ink}/>`.
- Closing is rendered after NextCase and supplies the contact CTA and footer. Nothing else is added.
- Cross-section chip links use a tiny pub/sub in data.ts, with an anchor fallback.

## 2. Tokens (copy into `.root`)

`--cream:#F7F7EF; --ink:#252222; --verm:#E4572E; --surface:#ECEADF; --plate:#E5DCCF; --plate2:#D0C5B9; --ink2:#322E2E; --green:#1f8f58; --fg:var(--ink); --fg-60:rgba(37,34,34,.62); --hair:rgba(37,34,34,.16); --ghost:rgba(37,34,34,.26); --on-dk-60:rgba(247,247,239,.64); --hair-dk:rgba(247,247,239,.22); --serif:var(--font-lora),Georgia,serif; --label:var(--font-lato),sans-serif; --sans:var(--font-inter),sans-serif; --ease:cubic-bezier(.2,.8,.2,1); --spring:cubic-bezier(.34,1.56,.64,1); --wipe:cubic-bezier(.16,1,.3,1); --d-xl:clamp(40px,5.8vw,84px); --d-l:clamp(34px,4.4vw,64px); --d-m:clamp(28px,3vw,44px)`.

**Type**
- Hero h1: Lora 500, clamp(46px,6.6vw,96px), lh 1.02, tracking -.025em, max 13ch.
- Section h2: `--d-l`, lh 1.05, balance, max 18ch, with ONE italic phrase (no colour change).
- Body: Lora 19px/1.6 (17px below 760px), max 44ch.
- Labels: `.landing-label` (Lato 700, 12px, .16em, uppercase). Dense chips are 11px.
- Section number: Lato vermilion, plus a ghost numeral (Lora 500, clamp(34px,3.6vw,52px), `--ghost`, tabular-nums), which turns vermilion when active.
- Asides: Lora italic, clamp(17px,1.5vw,21px), fg-60.
- No em dashes. British spelling, except inside bp quotes, which keep bp's spelling. Banned words: delve, robust, crucial, seamless, leverage, comprehensive. Harsh is they/them if named.

**Surfaces**
- Card: 2px ink border, radius 16, cream, shadow 6px 6px 0 ink, padding 20/24.
- Dark card: ink bg, cream border, shadow 6px 6px 0 vermilion.
- Hover lift (`@media (hover:hover)` only): translateY(-2px), shadow 8px, .16s ease.
- Buttons (Closing CTA press): hover translate(-2px,-2px) with 8px shadow; active translate(3px,3px) with 3px shadow; 150ms ease-out.
- Segmented control: cream, rounded-full, 2px ink, p-1, `landing-label` buttons, ink pill via framer `layoutId` (unique id per control). Under 640px it becomes a 2 or 3 column grid with radius 20.
- Chips: rounded-full, 2px ink, 3px 3px 0 ink shadow, optionally tilted -2 to +2deg from fixed seeds.
- Plate (screenshot frame): 2px ink, radius 16, 6px shadow, surface plus 135deg hatch `rgba(37,34,34,.045) 0 1px,transparent 1px 15px`, 7px vermilion corner dot, italic Lora caption. On dark: cream border and vermilion shadow. Every screenshot is a real `<button aria-label="Open {alt} at full size">` that opens the Lightbox.

**Labels (one colour, one meaning)**
- AsStated: stamp, vermilion 2px border, rotate -4deg, "as stated by bp". It is always visible beside every bp number.
- MyReading: dashed ink pill, Lora italic, "My reading".
- Mine: vermilion stamp.
- ONE footnote per section, only where a schematic exists: "Schematic redrawn from the screens, not a screenshot." No other hedging strings in the UI.

**Sketch art**
- Strokes #252222 at 2 to 2.6px, round caps, second pass at .35 to .6 opacity, fills cream/surface/plate, exactly ONE vermilion element per picture.
- All wobble comes from rough.ts with fixed seeds (no Math.random in render).
- Draw-on uses pathLength, spring bounce .2, .07s stagger. Under reduced motion the finished frame renders.

**Motion**
- Reveal: opacity 0 + translateY(26px) to rest, .8s var(--ease). IntersectionObserver threshold .1, once. The hidden state applies only after hydration (`.js-reveal` added in useEffect), so SSR is never blank. No per-item stagger. Chip groups stagger 40ms, capped at 400ms.
- Headline masked lines: `.ln` overflow clip, children translateY(108%) to 0, .65s EASE_OUT_EXPO, 90ms stagger.
- Swap: `@keyframes swapIn{from{opacity:0;transform:translateY(10px)}}` at .45s var(--ease), retriggered by a React `key`. Every swapping panel has `aria-live="polite"`.
- Chip pop (`tkIn`): from translateY(-14px) scale(.9), .45s var(--spring).
- Accordion: grid-template-rows 0fr to 1fr, .4s var(--ease).
- Only transform, opacity, clip-path, stroke-dashoffset and grid-template-rows animate. Press feedback is active scale .96.
- Reduced motion: CSS `.root *{animation-duration:.01ms!important;transition-duration:.01ms!important}` plus JS `useReducedMotionSafe()` (null counts as false only after mount). When it is true: no wipe, parallax, draws, count-up, auto-walk, auto-play or sweeps; final states render; timers are 0ms; reveals show at once. The progress bar still updates.
- `@media (pointer:coarse){.root button,.root [role=tab],.root input[type=range]{min-height:44px}}`.
- Focus: inherits `.landing` (2px vermilion, offset 4px). Fallback `.root :focus-visible{outline:2px solid #E4572E;outline-offset:3px}`.

**Responsive**: verify at 390 and 1440, with no horizontal overflow. Content max 1180px. Section padding is `12vh var(--m) 14vh` (mobile `80px var(--m) 88px`). Two-column blocks stack below 900px. Page height target is 11,000 to 12,500px at 1440.

## 3. Chrome

1. **Wipe-in**: fixed, inset 0, z 200, vermilion, aria-hidden, pointer-events none. translateY(0 to -100%), .9s var(--wipe), .05s delay, forwards. It mounts after hydration and unmounts at 1100ms. A module-level flag means it plays once per page load and not on client back-navigation. It is not rendered under reduced motion. Hero lines start at .55s.
2. **Progress bar**: fixed, top 0, height 3px, vermilion, scaleX, origin left, z 60. Written via ref in a passive scroll listener throttled by rAF, with no transition, recomputed on resize. aria-hidden.
3. **Crumb**: sticky, top 64px (the LandingNav height; confirm against the live nav), height 40px, z 40, `rgba(247,247,239,.84)` + blur(16px), bottom hairline.
   - Left: "← Back to work" to /#work (arrow nudges 3px on hover).
   - Centre: "Case study · bp · Helix and bpCore · 0N Label". The label span is keyed by the active section and swaps in .25s. It is decorative, so aria-live is off.
   - Right: "Previous: {title}" pill (ink, cream text, vermilion on hover over .3s).
   - Under 900px the centre is hidden.
   - It stays cream over dark bands, because it is a floating strip.
4. **Rail**: min-width 1360px, fixed left 24px, vertically centred, `nav aria-label="Case study sections"`. 12 anchor buttons each have a 14px, 2px line that grows to 30px and turns vermilion (width .3s var(--ease)), with a Lato 11px label visible for the active item and on hover. `aria-current="true"` marks the active one.
   - The active item is the last section whose top is above 40% of the viewport (IntersectionObserver `rootMargin "-40% 0px -55% 0px"`). The same value feeds the crumb.
   - Click calls scrollToElement and then focuses the section heading (tabindex -1). The rail switches to cream over `data-ink="dark"` sections.
5. **Lightbox** (provider plus `useLightbox`): fixed, z 120, `rgba(37,34,34,.88)`, `lbIn .2s` (image scale .98 to 1). The image sits in a cream plate with its caption in Lora italic. It has a visible Close pill (autofocus), Esc and backdrop-click to close, arrow keys and prev/next buttons through the registered set, a focus trap with focus returned to the opener, body scroll lock, and `role="dialog" aria-modal="true" aria-label={alt}`.
6. **Skip link**: `<main id="main-content">`.

## 4. Hero (`#overview`, data-ink light)

- Kicker: Lato "Case study" plus a dashed "Internal" stamp, with a vermilion pulse dot (opacity .35 to 1, 2.2s loop; static under reduced motion).
- h1 (real text, one element; lines are spans): "I led how bp's designers work, and I lead *what they build with*." Three masked lines: "I led how bp's designers" / "work, and I lead" / "*what they build with*." Each rises .8s var(--ease) with 90ms stagger, starting at .55s. After the last line a vermilion roughStrike underline draws under the italic phrase (pathLength .5s).
- Dek: "Helix teaches the method. bpCore is what you build with." Then the single footnote in italic: "Figures from bp are marked as bp's. Schematics are redrawn from the screens."
- Facts grid (4 columns at 1180px and up, 2 from 760px, 1 below; reveals as one unit). Verbatim from bpcore.ts `meta`:
  - Role: "Led and designed Helix. Lead bpCore, across web and mobile"
  - Company: "bp, Design Lead (at bp since 2022)"
  - Products: "Helix, bp's internal design hub. bpCore, bp's design system, shown through its React Storybook"
  - Status: "Internal, seen as shipped in screenshots. Team, dates and usage not covered here"
- TL;DR cards (3, Lora 28px titles): "The two products", "My part", "Whose numbers". Text is `tldr[0..2]` verbatim from portfolio-nextjs bpcore.ts. There is no Problem card. Cards 1 and 2 are cream cards with Tape and tilts of -1.5deg and .8deg. Card 3 is night with a vermilion shadow and a Pin. Lift is translateY(-4px) rotate(0), .35s, hover:hover only.
- Fan (right, 5/12 columns at 1000px and up; below the headline on mobile): three browser-window frames with a bar (3 dots, one vermilion), 12px radius, 5px shadow.
  - Centre: `bpcore-storybook-welcome.png`, eager, z3.
  - Left: `helix-design-thinking-framework.png` at translate(-62%,6%) rotate(-7deg).
  - Right: `helix-why-use-bpcore.png` at translate(62%,14%) rotate(7deg).
  - Entry: frames fall in from translateY(-30px) rotate(±14deg) at .45s var(--spring), 90ms apart, starting at .9s. Then pointer parallax (pointer:fine, not reduced): `--mx` ±12px and `--my` ±9px via rAF; the centre follows, the outer frames move opposite at .6x, transform .5s var(--ease), will-change.
  - Mobile: static fan, ±3deg, no parallax. Each frame opens the Lightbox. Alt text describes the real screen.
- Stage strip: seven rough circles (Initiate, Mobilize, Empathize, Define, Ideate, Prototype, Test) joined by dotted connectors, with a return arc ("my illustration"). Empathize is the one vermilion element. It draws once at threshold .3 (circles .45s spring, connectors dashoffset, 70ms stagger, arc 1.4s). It has aria-hidden and an sr-only sentence "Seven stages from Initiate to Test". The walking pin and the pause control are described in decision 13. Footnote: "Schematic redrawn from the screens, not a screenshot." The strip scrolls horizontally on mobile.
- Scroll hint: "SCROLL" with an arrow bobbing 0 to 4px (1.8s; off under reduced motion).

## 5. Sections

Section shell: 80px gutter with number and ghost numeral, h2 with one italic phrase, body offset 90px at 900px and up (stacked on mobile). `section aria-labelledby`.

### 01 context (`Context.tsx`)
- Headline: "Two products, and *one role* I can state plainly."
- Prose:
  - "bp's designers need two things: a shared way of working, and shared parts to build with. Helix is the first, the design hub. bpCore is the second, the design system. Helix points people to bpCore."
  - "I led and designed Helix. I lead bpCore across web and mobile. I did not author bpCore's components on my own, and I make no claim to have created either product alone."
- Blocks:
  1. **Pull slip** (ref 9). Cream slip with Tape, tilt -1deg, Lora italic, a 3px vermilion rule that scaleY draws .6s. Quote: "Follow this iterative, non-linear process to quickly test and refine ideas." Chip "Helix, Design thinking" with the AsStated dot. It drops with spring from rotate(-3deg) to -1deg. It is a blockquote with a visible cite.
  2. **Dark card** (ref 10, no persona). Title "What each product is for", with two sub-cards at 7% white. This is plain night, `data-ink="dark"`. Helix: "teaches the design thinking method", "collects methods and tools", "supports learning", "links to the design system". bpCore: "a coded React library", "documented in Storybook", "UI kits for designers" (verbatim from `overview`; re-read the file). Hand-ticked glyphs draw on 60ms apart. Two `ul` lists under h3s.
  3. **Claim toggle** (ref 37). Segmented control "What I claim" / "What I do not claim" (tablist, arrows). The panel swaps via key and swapIn. A Stamp lands (scale 1.3 to 1, rotate -8deg, .35s spring): "Mine" or "Not mine". Claim: "Led and designed Helix"; "Lead bpCore, across web and mobile"; "About 10% less platform customisation" (résumé: "Reduced platform customisation by ~10% by aligning design with system capabilities (bpCore)"). Not claimed: "Authoring bpCore's components on my own"; "Creating either product alone"; "bp's scale figures"; "Team size, dates, usage".

### 02 pages (`Pages.tsx`)
- Headline: "Five pages, *not five months*." (Ref copy says no dates, so it stays.) Prose: "The map before the deep dives. Pick a tab, then jump to where it is covered."
- Block: **Index tabs on a sketchbook leaf with a dotted rail** (ref 11).
  - Tabs are folder-shaped (top radius 12) with the leaf joined. The dotted rail has 5 real button dots; the selected one is vermilion with a 5px halo (.25s, scale .6 to 1).
  - Roving tabindex, arrows, Home, End; `role=tablist`; aria-controls; the panel has `aria-live`.
  - Card: three bullets, a mini Plate screenshot (Lightbox button), and the link "Jump to {section} ↓" (anchor plus scrollToElement).
  - The card swaps with swapIn; the selected tab lifts 4px (.3s spring).
  - Mobile: tabs in a snap row with a fade edge.
  - Pages, jump targets and bullets (all three bullets per page are visible on the cited screen):

| Tab | Jump to | Image | Bullets |
|---|---|---|---|
| Design thinking | #framework | helix-design-thinking-framework.png | "Seven stages from Initiate to Test"; "Drawn with return loops"; "Follow this iterative, non-linear process to quickly test and refine ideas." |
| Resources | #methods | helix-design-methods-grid.png | "Methods tagged by framework stage and by discipline"; "Four methods shown, with 'See all methods'"; "Quick links, starting with bpCore" |
| Learn | #learn | helix-learn-and-develop-paths.jpg | "What do you want to do?"; "Four entries, including 'New to bp?'"; "A glossary, an acronym list and popular bp sites" |
| Design system | #offer | helix-what-youll-get.png | "UI kits, Pattern library, Documentation"; "Request access and Access pattern libraries"; "bp's 'up to 34%' and 'up to 74%' claims, as stated by bp" |
| Storybook | #bpcore | bpcore-storybook-welcome.png | "Foundations, Components, Blocks and Data Viz"; "Home: Welcome, For designers, For developers, Changelog, FAQs, Contribute, Glossary, Contact us"; "Built on React, shown in Storybook" |

  The builder checks every bullet against the cited image and drops any that the image does not show.

### 03 route (`Route.tsx`)
- Headline: "Each designer need has a home, and the two products *connect*." Prose: "Pick a need. The board lights where it lives, then the player walks the route in."
- Blocks:
  1. **Route board** (spec §02 tracer). Radiogroup of six need chips (default "Components and patterns"; arrows). Two paper panels on a leaf: Helix (About, Design thinking, Showcase, Resources, Learn, Brand, Design system, Blog, "Need a component?") and Storybook (Home, Foundations, Components, Blocks, Data Viz; Home entries Contribute, Contact us).
     - Choosing a need dims nodes to .4, fills the target nodes ink, and draws a vermilion string (SVG overlay) from the Helix node to the Storybook node with a Pin at each end.
     - Node positions are measured with getBoundingClientRect on rAF, on resize and when fonts load.
     - Below 900px the overlay is removed. A vertical dotted connector links the highlighted nodes, and nothing is measured.
     - The readout card "What the screen says" holds the verbatim line, a source chip and the route in words (`aria-live` polite). The overlay is aria-hidden. The nodes are also an ordinary list.
     - Motion: string pathLength .6s var(--ease), target nodes pop .45s spring.
     - Needs and targets, verbatim:
       - "A shared process" → Helix, Design thinking → "Seven stages from Initiate to Test, drawn with return loops"
       - "A method for this stage" → Helix, Resources → "Methods tagged by framework stage and by discipline"
       - "Tools and files" → Helix, Quick links → "Nine links, starting with bpCore, then The DROP, Design sync file guide, Brand Central and the writing style guide"
       - "Components and patterns" → bpCore Storybook → "Foundations, Components, Blocks and Data Viz"
       - "A route when something is missing" → Helix and Storybook → "'Need a component?' on Helix. 'Contribute' and 'Contact us' in Storybook Home"
       - "Help getting started" → Helix, Learn → "A 'New to bp?' entry, a glossary, an acronym list and popular bp sites"
  2. **Two ways in** (ref 24). A MyReading chip says "My reading, not usage data". Two numbered strips of index cards, with Tape on neither. Steps light up 60ms apart on first view (opacity .5 to 1; the vermilion number dot scales .6 to 1). Under reduced motion all steps are lit.
     - Journey 1, "From Helix": 1 Helix nav "Design system"; 2 Resources; 3 quick link 1 "bpCore design system" (Explore bpCore); 4 Helix bpCore page (Request access / Access pattern libraries); 5 Storybook.
     - Journey 2, "When something is missing": 1 Helix "Need a component?" (Contact us); 2 Storybook Home "Contribute"; 3 "Contact us".
  3. **Path in player** (ref 31). Five hops per decision 8, in a Plate. Play/Pause, Prev, Next and dots 01..05. It never autoplays: it advances every 2200ms only after Play is pressed. It stops on any manual action, pauses on hover and focus-within, and preloads images. The image crossfades .25s (150ms swap timer). The live region announces "Step 2 of 5, ...". Caption: "A reading of the screens, not usage data." Controls sit below the image on mobile, at 44px.

### 04 framework (`Loop.tsx`)
- Headline: "Design thinking at bp is a *loop*, and set-up comes first." Prose: "Seven stages on the page, from Initiate to Test. Anyone can use it. Solves the right problem. Works at speed and scale." ("Set-up comes first" is my reading, so it carries a MyReading chip near the headline.)
- Blocks:
  1. **Hotspots** (ref 22). `helix-design-thinking-framework.png` in a Plate with seven numbered markers. The builder MEASURES each circle centre on the real image and stores `{x,y}` percentages in data.ts. Counter: "0 of 7" ticking to "7 stages on the page". It fires once at threshold .5, and the button "Show every stage" replays it. Spots scale 0 to 1 at .45s spring, delay 250ms*i+200ms. Labels fade .3s with a .2s delay. The counter ticks with each spot.
     - A visible ordered list of the seven stages sits beside the image. Under reduced motion all spots show at once.
     - Mobile: numbers only. No arcs are drawn on the photo.
  2. **Stage tabs** (ref 23). Seven circle tabs on a dotted line (arrows, Home, End; default Empathize), plus Prev/Next with wrap. The panel shows the card title, verbatim guidance, three method chips, a pill "Has a card" or "No card", and plain text "Explore the {Stage} stage".
     - Initiate and Mobilize show "No card on this page" with the MyReading tag "Inferred from the Empathize card: Initiate sets scope, Mobilize assembles the team."
     - The "Iterate" button (aria-pressed, becomes "Again") draws a return arc from Test and pulses Empathize to Prototype 140ms apart. It claims no endpoint. A text line says "Iteration goes back to the earlier stages".
     - The chips "Reframe the brief" and "Influence for behaviour change" publish to Methods and scroll there.
     - Motion: selected circle scale 1.15 spring; chips 50ms stagger.
     - Stage cards (bp spellings are kept inside quotes):
       - **Empathize**, "Start by empathizing with users": "You will have already determined the scope of the product and mobilized your team. Now it's time to build empathy for your users to deeply understand their needs and challenges. Embed sustainability into your information gathering to make caring for the planet a key priority." Methods: Reframe the brief, User interviews, Current state ecosystem.
       - **Define**, "Define the problem": "Build upon your research and turn the insights into a problem statement and vision of what you want to achieve. This will help you prioritize challenges and focus on what is most important to users." Methods: Personas, Influence for behaviour change, Problem or needs statement.
       - **Ideate**, "Ideate solutions": "Bring the team together to investigate ways to creatively solve the problem. Use your ideas to explore possible journeys, identify new features and better understand technical and sustainability considerations." Methods: How might we?, Experience based roadmaps, Future scenario.
       - **Prototype**, "Build quick prototypes": "These are inexpensive models of what you want to build, and can be as simple as a paper sketch. The goal is to explore what works and what doesn't. Define what you want to learn from your prototype before you enter the Test stage." Methods: Paper or whiteboard prototypes, Storyboard, Roleplaying.
       - **Test**, "Test your ideas": "Try your prototypes with users to find out what needs refining or improving. This isn't the final phase of the process. Use the testing insights to iterate on the previous stages, then test again to validate the changes. This can be repeated, as needed." Methods: Surveys, Lab usability testing, Focus groups.
  3. **Two parts** (ref 16). A tray of 7 chips. The button "Group the set-up" (aria-pressed, becomes "Ungroup") regroups them into "Set-up · no card on this page" (Initiate, Mobilize) and a filled "The loop · has a card" (Empathize to Test), with a MyReading chip. Chips re-render with `tkIn .45s spring`, 40ms stagger, 60ms between groups. A live region announces the grouping.

### 05 stage (`StageCard.tsx`)
- Headline: "Every stage card *repeats* the same parts." Prose: "Look at one card closely, then scroll the whole page inside its frame."
- Blocks:
  1. **Anatomy lab** (ref 33). A redrawn stage card (rough.ts, one vermilion element) with five markers: 1 icon, 2 verb-led title, 3 short guidance, 4 link into the stage, 5 key methods. A radiogroup selects the stage (Empathize, Define, Ideate, Prototype, Test); the card text swaps from the 04 data. A switch "Show anatomy" (`role=switch`, aria-checked) shows the markers and a legend.
     - Markers are positioned by `getBoundingClientRect` of the real card children on rAF, on resize and when fonts load, and never hard-coded.
     - Motion: markers pop at 50ms stagger (spring); legend lines slide 8px and fade in .3s. The legend is a visible `ol`. The footnote appears once.
  2. **Scrolly** (ref 20). A browser frame (520px tall, 420px on mobile, overflow-y auto, hidden scrollbar, `tabindex=0`, aria-label "Scrollable screenshot of the Apply design thinking page") holds `helix-apply-design-thinking-stages.png` (2000x3185). Beside it: "What each card repeats", five items (a green line icon, a verb-led title, short guidance, a link into the stage, three key methods). Highlight, click-to-scroll and the "Scroll inside" hand-drawn arrow follow decision 9. The arrow disappears after the first scroll. An "Open at full size" button opens the Lightbox.

### 06 methods (`Methods.tsx`)
- Headline: "Every method carries two tags, so there are *two ways in*." Prose: "Four methods from the Resources page. Each is tagged by stage and by discipline."
- Blocks:
  1. **Regroup the four** (ref 14). Button "Group by stage" / "Group by discipline" (aria-pressed). Four rows slide with `translateY` computed from measured offsets (decision 10) over .7s var(--ease). The numbers swap with swapIn, and the first row after a sort gets a vermilion left bar. Live region: "Grouped by discipline". Reduced motion: instant.
     - Reframe the brief: "Put sustainability thinking at the core of your product with a kick-off scoping exercise to balance people, planet and business needs." (Empathize, User research)
     - Identify alliances and oppositions: "Capture key considerations and learnings about stakeholders so you can assess their impact on your product." (Empathize, User research, Design operations)
     - Influence for behaviour change: "Use our educational materials to identify and design interventions that nudge users towards more sustainable behaviours." (Define; disciplines per spec §04 and the screenshot)
     - Sustainable design decisions: "Sense check, assess and iterate design decisions, to push bp to unlock every opportunity to integrate sustainability into its products and services." (Ideate; disciplines per spec §04 and the screenshot)
     - Stage tag counts: Empathize 2, Define 1, Ideate 1. Group by stage: Empathize, Empathize, Define, Ideate. Group by discipline puts "User research" first.
  2. **Matrix** (ref 25). Filter buttons "All 4 / Empathize / Define / Ideate" (aria-pressed). A real table with scope attributes. Columns: Stage, User research, Content design, Service design, Product design, Design operations; a filled ink dot (sr-only "tagged") or blank. Non-matching rows hide by FLIP (.45s); dots pop on change. A polite count: "Showing 2 of 4". Footnote: "Four methods shown on Resources. 'See all methods' opens the full library." There are no scores. Mobile: a horizontal snap scroller with a sticky stage column and a visible hint.
  3. **Quick-link rail**: bpCore design system, The DROP, Design sync file guide, Brand Central, Writing style guide, then the remainder as shown on `helix-quick-links.png` (nine links in total; the builder copies the names from the image).
  4. **One tension row** (ref 35, grid-rows .45s): "Stage only vs Discipline only → both". Cost: "Every method carries two tags. Not stated on the screen." Tag: "My reading of the screens".

### 07 learn (`Learn.tsx`)
- Headline: "The Learn page asks what you *want to do*." Prose: "Helix is made for you!" (the page's own line).
- Blocks:
  1. **Intent accordion** (ref 15 and 29). Four large rows in a 2-column grid; the first is open. Lora 28px titles with a plus that rotates 45deg in .3s. The panel (grid rows .4s) holds the verbatim sentence and the real button label as a plain Lato chip (not a link).
     - Hero lines: "Learn and develop." / "No matter where you are in your career path, you'll find resources and training to expand your expertise." / "What do you want to do?"
     - Learn about sustainable design: "Discover how to embed sustainability in your work with online, group and hands-on courses." (Explore courses)
     - Develop and grow your skills: "Own your career with dedicated tools and resources to move you forwards." (Grow at bp)
     - Get involved in our community: "Connect with teams around the world, share ideas and plug into our design guild." (Connect with designers)
     - New to bp?: "Welcome onboard! Let's get you settled in and ready to start work." (Get set up). It is visually separated, with a MyReading tag: "a separate entry, not a fourth intent".
  2. **Support** (ref 28, native `details`, 48px summary "Open the support rows"; a toggle dispatches a window resize event). It holds three cards: Speak our language, "Get up to speed with the different terms used at bp with our design glossary." (Browse glossary); Understand our acronyms, "Navigate through our most common abbreviations and acronyms." (See acronyms); Browse popular bp sites, "Find quick links to our most used sites and resources." (Go to helpful links). It also holds the closing pull "Helix is made for you! So get involved and let us know how we can make improvements." and a Plate with `helix-learn-and-develop-paths.jpg`.

### 08 offer (`Offer.tsx`, GREEN band)
- Headline: "Helix offers three things, and shows the *one that is not ready*." Prose: "What you'll get from bpCore, as the page states it. Documentation is marked Coming soon."
- Blocks:
  1. **Layer tabs** (ref 19). Three stacked vertical tabs: 01 UI kits, 02 Pattern library, 03 Documentation. Arrow up and down. The selected tab is cream with an ink border and translateX(10px) (.3s; none on mobile, where the tabs go horizontal). The right side shows `helix-what-youll-get.png` in a Plate plus the text; it swaps with swapIn. Texts verbatim:
     - UI kits: "User Interface (UI) kits are a collection of ready-to-use atoms, molecules and organisms that make designers' work easier, faster and more consistent." (no chip)
     - Pattern library: "A pattern is a global solution to a usability problem. It is made up of a combination of components, for example, navigation or social media. Our pattern libraries are located in Storybook." Chip "Access pattern libraries".
     - Documentation: "This includes a quick start guide and image composition book. These will be provided during onboarding." Chip "Coming soon", `aria-disabled`, hatched.
  2. **Kanban** (ref 34), with the lanes from decision 5. Three notes tilted -2 to +2deg. Moves are .5s spring with 160ms between them; counts update; live region "Two on the page, one coming soon". Reduced motion: 0ms.
  3. **Compare slider** (ref 17). Redrawn schematics (rough.ts) of the three cards under a native transparent `input[type=range]` (z4, touch-action pan-y). `clip-path: inset(0 0 0 var(--x))`, a 2px line and a 42px round grip. Left: "Hide the card until it is ready" (2 cards). Right: "Show it with a disabled 'Coming soon' button" (3 cards, the third hatched). Pills "Hide" and "Show" snap with a .5s spring. The grip wiggles once on first view and does not run under reduced motion. aria-label "Compare hiding the card with showing Coming soon"; aria-valuetext in sentences; arrows move 5%. The caption says the page chose to show, with a MyReading chip. Footnote once.
  4. **Two sides, one stamp** (ref 35). Four rows "A vs B"; two buttons per row (aria-pressed). After you pick, a vermilion stamp "The page chose this" lands (scale 1.3 to 1, rotate -6deg, .35s spring) on the page's side. The body ("My call" and "What it cost") opens in .45s. All rows are tagged "My reading of the screens".
     - Stage only vs Discipline only → both. Cost: "Every method carries two tags. Not stated on the screen."
     - Hide vs Show Coming soon → show. Cost: "The page shows a gap in the offer."
     - Classic five steps vs seven with set-up first → seven. Cost: not stated.
     - Ask people their role vs ask what they want to do → the latter. Cost: not stated.
     - Rows 3 and 4 render "Cost: not stated on the screen". No outcomes are invented.
  5. **My part card** (ref 21): vermilion-bordered cream sticker, Lora 28px: "I led and designed Helix. I lead bpCore across web and mobile. I did not author bpCore's components on my own." It is a claim, so it is not labelled a hypothesis.

### 09 bpcore (`Storybook.tsx`)
- Headline: "The Storybook is *four tiers*, built to atomic design." Prose: "Search any tier. Components is 41 by my count of the sidebar; bpCore.ts says about 40." The line "Foundations, Components, Blocks read as atoms, molecules, organisms" carries a MyReading chip.
- Blocks:
  1. **Tier tabs with search** (ref 30). Tablist: Foundations (12), Components (41), Blocks (13), Data Viz (10); default Components. A chip cloud (li items, not buttons) shows the real entry names. Input "Find entries in {tier}" (Esc clears) fades non-matches to .12 and underlines matches. The checkbox "Search all four" groups results by tier. A polite readout: "3 of 41 in Components". Header chip "bpCore React 11.0.51". Chips pop at 12ms stagger, capped at 24, on tier change. Home (8): Welcome, For designers, For developers, Changelog, FAQs, Contribute, Glossary, Contact us.
     - Foundations (12): Grids and spacing, Typography, Shapes, Iconography, Sizing, Borders and strokes, Colors, Elevation and shadows, Opacity, Imagery, Accessibility, Design tokens.
     - Components (41): Accordions, Alerts, Avatars, Badges and chips, Breadcrumbs, Buttons, Button groups, Cards, Carousels, Checkboxes, Collapse, Date and time pickers, Drawers, Dropdowns, Forms, Inputs and input groups, List groups, Logos, Modals, Multi selects, Navbars, Navs, Number spinners, Offcanvas, Pagination, Popovers, Progress bars, Radio buttons, Selects, Sliders, Spinners, Steps wizard, Switches, Tables, Tabs, DarkModeToggle, Toasts, Tooltips, Trees, Typeaheads, Validation.
     - Blocks (13): Bento, Calls to action (CTAs), Cards, Carousels, Footers, Forms, Functional layouts, Heroes, Icon stacks, Image stacks, Pricing, Splits, Text layouts.
     - Data Viz (10): Area, Bars, Composed, Lines, Pies, Radars, Radial bars, Scatter, Treemaps, Foundations.
  2. **Principles** (ref 26): a plain night panel (not green), `data-ink="dark"`. Four cards, each with an AsStated stamp dropping in 80ms apart. Lede: "bpCore is a system designed to guide us towards our ambition of achieving net zero." Cards (blockquote with a visible cite "bp, as stated by bp"):
     - Sustainable: "bpCore has been designed to make a positive impact, putting people and our planet first."
     - Accessible and inclusive: "Regardless of ability or background, our experiences are created with everyone in mind."
     - Evolutionary: "We're always looking to test, iterate and improve, so bpCore stays relevant and reusable."
     - Collaborative: "We encourage feedback and collaboration because design is a constant, ongoing process."
     - Head start: "Based on atomic design and built on the most prolific open-source libraries, bpCore is our single source of truth. It gives our designers and developers an out-of-the-box, fully maintained and reusable solution."
     - Platform chips: React, Angular, Flutter, Android, Apple, Salesforce, SAP, Power BI.
  3. **Gallery** (ref 27, 43). Six cards tilted -1 to +1deg, with Tape on two only. Captions are verbatim from the `bpcore.ts` figures array. Images: bpcore-storybook-welcome, bpcore-why-principles, bpcore-platform-orbit, helix-why-use-bpcore, helix-quick-links, helix-learn-and-develop-paths. Each is a button that opens the Lightbox. Hover lifts 4px. 2 columns, then 1 below 480px.
  4. **Three captions** (ref 18): Foundations / Components / Blocks "read as atoms, molecules, organisms (my reading)". It is a plain list; no compare.

### 10 scale (`Scale.tsx`, plain night)
- Headline: "Whose number is this? The big ones are *bp's*." Prose: "These describe bpCore as a whole, not my work. Team size and dates are not covered."
- Block: **Count-up tiles** (ref 38).
  - Five tiles, each a button (aria-pressed; accessible name includes the attribution). Each has an always-visible AsStated stamp and reveals its source line in place (grid rows .4s). A "Show all sources" toggle is included.
  - Tiles and sources:
    - 32 UI libraries (source: bpCore Storybook welcome page)
    - 85,000+ components and variants (source: bpCore Storybook welcome page)
    - 280+ projects (source: bpCore Storybook welcome page)
    - Up to 34% efficiency, design (source: "Helix bpCore page, Design: Increase efficiency by up to 34%")
    - Up to 74% efficiency, design and development (source: "Helix bpCore page, Design and development: Increase efficiency by up to 74%")
  - Count-up: IntersectionObserver .5, rAF 1300ms ease-out cubic, 70ms stagger. The final text is in an sr-only span from the start. Under reduced motion the final values show. The 34% and 74% are never drawn as bars.
  - Line under the tiles: "Up to 34% and up to 74% are bp's 'up to' claims. I have not drawn them as bars, because that would imply a measurement."
  - A sixth tile, apart, "Different kind of number": vermilion border, cream paper surface, a Mine stamp, "About 10%" "less platform customisation". It never counts up. Source: "Résumé: Reduced platform customisation by ~10% by aligning design with system capabilities (bpCore)."
  - Never reuse the Storybook mock numbers 3.4k and 72%. Mobile: a single column, with the Mine tile last.

### 11 edges (`Reflection.tsx`)
- Headline: "The screens show finished products, not *the work behind them*." Prose: "Nothing here comes from analytics or research."
- Blocks:
  1. **Ring checklist** (ref 32). Left: a static "Covered" card ("Helix structure and content as shipped"; "bpCore structure as published in Storybook and on Helix"; "bp's stated figures, labelled as bp's"). Right: a fieldset with the legend "Not covered. Tick what you would ask about." and eight native checkboxes (Team, Timeline, Process, Research, Usage, Who wrote the content, How bpCore is governed, Any measured result beyond the platform customisation figure).
     - The ring has r=52 and dasharray 327, and starts at 0. The arc dashoffset redraws .6s ease. The count "N of 8 ticked" is aria-live and swaps in .2s. The tick draws .3s with a .35s spring box.
     - Buttons: Select all, Clear, "Copy my questions" (clipboard with textarea fallback; "Copied" for 2s; aria-disabled with "Tick at least one." when empty). A mailto link to harsh.solanki17@gmail.com is prefilled with the copied text.
     - Caption: "Questions you'd ask me, not a score." Under reduced motion the final state shows.
  2. **Worth checking live** chips, each with MyReading: "Helix bpCore page body copy", "UI kits button label", "Writing style guide button text".
  3. **What I would want to see, not yet measured** (ref 39). Inside a `details`. Four cards: method findability, route from Helix to bpCore, "Need a component?" requests, documentation readiness. A real table (Metric / Source / Baseline / First read) where every Baseline and First read cell is "TBC". Tag: "My reading, not a plan bp confirmed".
  4. **Closing quote band** (ref 40), GREEN. "Design with the system, not around it." Cite (Lato): "A working principle of mine". Lines rise 108% to 0.

## 6. Footer (`NextCase.tsx`, then `Closing`)

- A cream strip. A Lato label "Next case study" sits over a Lora link at clamp(48px,9vw,110px) to /work/onefleet. This is a wrap-around, because `getCaseStudyNav("/work/bpcore").next` is null; read the title from projects.ts and never edit it.
- Hover and focus: translateX(14px), vermilion, and a border-bottom, in .4s var(--ease). The arrow springs 4 to 6px in .35s. This is skipped under hover:none. Under reduced motion only the colour changes.
- Beneath it: "Back to all work" (/#work), "Back to top" (scrollToY(0), then focus the h1), and a small "Previous: {FIS}" link.
- Then `<Closing/>` unchanged.

## 7. Mechanics ledger (each used once)

wipe, progress, crumb, rail, masked-line h1 with facts, TL;DR cards, hero fan with parallax, section header and reveal system, pull quote, dark card, claim toggle, index tabs, route board, two journeys, flow player, hotspots, stage tabs, chip regroup, anatomy lab, scrolly, reorder rows, filter matrix, tension row, intent accordion, details.more, layer tabs, kanban, compare slider, stamp-choice rows, hypothesis card, tier tabs with search, dark principles, gallery with lightbox, caption trio, count-up tiles, ring checklist, KPI table, closing quote, next-case link, card hover.

## 8. Build checklist

1. `cp -n` the 12 images.
2. View every image and record measured values: the hotspot percentages (04), the scrolly bands (05), and the methods tags and quick-link names (06).
3. Typecheck with the grep filter. Lint only the bpcore files.
4. Click through every control in the browser at 1440 and 390: keyboard arrows, Home and End, Esc, and reduced motion toggled. Save shots as /tmp/ptf/dk-*.png.
