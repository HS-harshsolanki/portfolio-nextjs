# Landing page rebuild: Ollivere-inspired scroll scenes

Scope: **the landing page only** (`/`). Case-study pages are untouched.
Own artwork and own copy throughout. Only the *mechanics* are borrowed.

## 1. How the reference is built (from its own Webflow interaction data)

| Mechanic | Evidence (action list / event) | Implementation idea |
|---|---|---|
| Tall pinned scenes | A wrapper several screens tall with a sticky inner; scroll progress drives everything | `h-[300vh]` wrapper + `sticky top-0 h-screen` inner, `useScroll({ target })` |
| Hero character scrubbed by scroll | "T Rex Animation": Lottie playhead 0 to 100 between **24%** and **75%** of the hero's scroll progress | Hand-built SVG scene whose transforms are `useTransform`ed from progress 0.24 to 0.75 |
| "Fade to Black" | Background colour keyframes: cream `#F7F7EF` @0, ink `#252222` @**16%**, hold to **70%**, cream @**90%** | Opacity-only cross-fade of an ink overlay (GPU-friendly), same keyframes |
| "Fade to Black Work" | Same, cream to ink @**11%**, hold to **94%**, back to cream @100% | Same overlay technique on the work wall |
| Client logos parallax | Groups translate from **+700px to -1200px** at different speeds over the intro | Company wordmarks (text) with per-item `useTransform` ranges |
| Skills train | Wagons move horizontally between **18%** and **86%** of progress | SVG wagons in a row, `x` mapped from progress; wheels rotate with progress |
| How I Work | Progress bar `scaleX` **5% to 97%**; step texts cross-fade/scale/move in a sticky header; images parallax underneath | Sticky strip + bar; 4 steps with opacity/translate keyframes; screens drift at different rates |
| Mouse-follow eye | `MOUSE_MOVE` continuous action rotates `.eyeball` | Footer mascot's eye rotates toward the cursor with a spring |
| Menu | Click shows a full-screen overlay "with burst", text-roll hover, springy arrow hovers | `<dialog>`-style overlay, circle clip-path reveal from the button, text-roll hover |
| Cards | Heavy soft shadow, 10px radius, hover moves the thumbnail | Same visual language, `transform` hover, gated to `(hover:hover)` |

## 2. Design system (landing only, scoped)

- Colours: cream `#F7F7EF`, ink `#252222`, greys `#C9C8C3` / `#BBBAB4`, one warm accent (vermilion `#E4572E`) for the hand-drawn underline and nodes.
- Type: **Lora** (serif, centred statements, headlines) + **Lato** (small tracked labels). Rest of the site keeps Inter.
- Shape: radius 10px, shadow `0 39px 54px -28px rgba(0,0,0,.5)`.
- Voice: plain, confident, no template filler. Copy comes from the portfolio's own text.

## 3. Sections (all real content; no invented claims)

1. **Hero scene** (300vh): headline "Design that holds at organisational scale." Scattered hand-inked UI cards pull into a ruled grid as you scroll (24% to 75%); a hand-drawn underline then draws under "scale".
2. **Intro** (250vh, fade to ink): three statements from the existing About copy, company names (bp, NICE, FIS, Infosys, Cognizant) drifting in parallax.
3. **Skills train** (300vh): six wagons labelled from `skills.ts`, rolling across while the background goes ink to grey to cream.
4. **Things I do**: six items, two columns, hand-drawn line icons that draw on entry.
5. **How I lead** (450vh): sticky strip with progress bar and the four steps from `leadership.ts`, real screens parallaxing underneath.
6. **Work wall** (fade to ink): seven cards, two columns, deep shadows, thumbnails, hover lift.
7. **CTA + footer**: outlined "Let's work together", mascot peeking over the footer with a mouse-following eye, correct current-year copyright.

Not included: testimonials (none exist; component stays hidden).

## 4. Motion rules (animate / design-engineering checklists)

- Scroll scenes are predetermined, decorative or explanatory: allowed on a landing page (rare, first-visit tier). Nothing animates on keyboard actions.
- Only `transform` and `opacity` are animated. Colour fades are overlay opacity, not `background-color`.
- Easing: `cubic-bezier(0.23, 1, 0.32, 1)` for entrances and the menu, linear for scrubbed values, springs for the cursor eye (`stiffness 100, damping 10`).
- UI durations (menu, hovers) 150 to 300ms. Hover motion gated by `@media (hover:hover) and (pointer:fine)`.
- **Reduced motion ships with every scene:** no scrubbing, scenes render their *final composed state*, parallax and train become a static or horizontally scrollable row, colour bands are fixed. Content is identical.
- Mobile: scene heights drop to about 200vh, train and cards scale down, menu is the same overlay.

## 5. Build order and tests

1. Foundations: tokens, fonts, scoped wrapper, menu + nav. Test: renders, focus trap, Esc.
2. Hero scene. Test: compare against reference storyboard at the same scroll offsets.
3. Intro band + parallax names. 4. Skills train. 5. Things I do. 6. How I lead. 7. Work wall. 8. CTA + footer.
9. Reduced motion + mobile pass.
10. Verify: `tsc`, `eslint`, production build; headless-browser walkthrough at 1440 and 390 with screenshots at the reference scroll offsets; contrast scan; console errors; reduced-motion emulation; Lighthouse-style weight check.

## 6. Corrections after the storyboard study (what changed vs section 3)

- The reference's headline is *part* of its hero animation. Ours now is too: each word starts off-axis and settles into line with the cards (24% to 75%).
- The page background is scrubbed across sections, not per section: cream to ink while the hero scrolls away, ink through the intro, back to cream across the train, ink for the work wall, cream for the CTA. Implemented once in `ScrollBackdrop` (two fixed layers, opacity only) against measured section positions (`data-anchor`).
- The reference's social-proof tweet rows are replaced by two sliding rows of the site's own figures (no testimonials exist, none invented).
- Intro "logos": there are no client logos to show, so real company names and problem areas drift as quiet type.
