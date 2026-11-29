# ChapterNew deep dive (for Harsh)

Sources: the public repo on main (189 commits, 2026-06-25 to 2026-10-05), your local `feat/mobile-app` copy (read-only), and the live site observed 2026-11-28. Nothing was run. No env values were opened. Items I could not confirm are marked UNVERIFIED.

## 1. Product

ChapterNew is an owner-to-buyer property marketplace for India: no brokers, zero fees, consent-based contact sharing, a six-step posting flow, map and list browse, an admin portal, and Google sign-in. Live state: browse shows "0 properties" and the homepage says "Be the first to list your property". It is live and pre-traction. Terms say it is "currently a free platform".

The copy voice is blunt and specific ("Most portals work against you.", "twelve broker calls before you see a single listing", "On a ₹80 lakh flat, 1-2% is ₹80,000-₹1.6 lakh"). Brand: a looped "cn" mark, CHAPTERNEW wordmark, tagline "Find your next place in life." Rebrand on 2026-07-03.

## 2. Architecture

- Web: one Next.js App Router app (`apps/web`), React 19, Tailwind 4, Radix, framer-motion, zustand, TanStack Query. 224 TS/TSX files, 30 pages, 60 API route handlers, six route groups: browse, sell, dashboard, admin, auth, info. pnpm plus Turborepo. Main holds only `apps/web` and `tooling`.
- Data: Supabase (Auth, Postgres, Storage bucket `photos`, Realtime for notifications). 18 tables, RLS, triggers (new-user profile creation, `updated_at`, immutable audit log, pruning). 17 migrations under `apps/web/supabase/migrations` and 16 under `infrastructure/supabase`. Prisma has 4 models, reference only.
- Edge: middleware refreshes the Supabase session and gates /dashboard, /sell, /admin, /profile, /messages, /notifications, /requests, /listings; redirects to `/login?next=` through `sanitiseNext` (open-redirect fix `c547ea9`). Without Supabase env the app falls back to mock data.
- Admin auth is separate from user auth (HMAC session). Service-role writes appear in the trust and audit-log helpers.
- External: Anthropic (Claude Haiku 4.5) for two features, Mapbox, Google Places, MSG91 for phone OTP.
- Delivery: GitHub Actions CI (static, unit, e2e on chromium and webkit), husky hooks (lint-staged, commitlint, typecheck and unit on push), Docker standalone image, `vercel.json`. Hosting of chapternew.com is UNVERIFIED: docs say Fly.io, the Fly config was deleted in `c547ea9`, Vercel config remains.
- Mobile: Expo 54 / React Native 0.81 / expo-router 6 on your local `feat/mobile-app` only (about 40 TS/TSX files, 94 uncommitted changes, last commit `f67e85e` on 2026-07-24). It ports quality-score, match-score and phone-filter. Not on main.

## 3. AI features and their real logic

Two features call a model; two scores are rules. The site markets all three of its AI blocks as AI, so any claim of "AI scoring" should be corrected.

**Listing writer** (`api/listings/ai-description`). Claude Haiku 4.5 (`claude-haiku-4-5-20251001`), max_tokens 600, 8s abort, 401 signed out, 503 unconfigured. Four tones, not three: warm, professional, luxury, concise (lengths about 80-100, 80-100, 90-110, 40-60 words; concise is 2-3 sentences). The prompt demands JSON only and says "do not invent details". Nothing verifies the output afterwards. The UI keeps the owner in control: editing flips the "AI-generated" badge to manual, regenerating over typed text asks for confirmation, a detail hash nudges you to regenerate when inputs change. Limits of 5 generations and a 10s cooldown are client-side only.

**Search parser** (`api/search/ai-parse`). A regex `fastParse` runs first (BHK, type, budgets in Cr/L, city, locality). If an API key is set, Haiku refines it (max_tokens 250, 8s). In-memory limit of 30 parses per user per hour. `listings/ai-search` also calls Haiku (max_tokens 300); how it differs is UNVERIFIED.

**Quality score** (`lib/quality-score.ts`, pure function, max 100). Photos 25, description 20, details 25, price signal 15, location 10, trust 5. Photos: 11+ gives 25, 8-10 22, 5-7 18, 3-4 12, 1-2 6. Description by words: 100+ 20, 60-99 16, 30-59 12, 1-29 5. Details: eight fields (4,4,4,3,3,3,2,2); plots and land skip BHK and furnishing and scale by 25/17. Price compares price per sqft to a locality median from `locality_price_benchmarks` (needs sample_count 10 or more): within 20% gives 15, then 10, 5, 2; no benchmark gives 12, with a code comment preferring "honest 12/15 rather than false 15/15". Trust is 5 only if the listing is admin-verified. Computed server-side on create or update, stored, with a history row. Worked example: 89. Up to four ranked improvement actions. The `quality_v2_scored` flag is UNVERIFIED. No unit tests for it were found.

**Match score** (`lib/match-score.ts`, client-side). BHK 30, price position 25, city 15 (+5 locality), furnishing 15, type 10, normalised over active dimensions. Inputs are the buyer's last search filters, not a profile. No lifestyle inputs, although the site copy says "lifestyle". Worked example: 83 of 90 gives 92.

**Consent state machine.** `buyer_interest.status` PENDING, ACCEPTED, DECLINED, WITHDRAWN plus `contact_unlocked`. Buyer request needs purpose, timeline, funding, message up to 250 characters; the listing must be ACTIVE and not your own. Owner accepts or declines only from PENDING (409 otherwise). Share-contact needs ACCEPTED (409 otherwise) and exchanges both sides' contact. The buyer reads through a masking view and the API guards again in code. Limits: 10 requests per buyer per day, `PENDING_PER_LISTING_LIMIT` 3 (interaction with the one-pending-per-buyer index is UNVERIFIED). Chat filters phone numbers (538-line `phone-filter.ts`), 3 warnings then a block, with admin phone-violations review.

## 4. How it was built with AI

- 175 of 189 commits (92.6%) carry a Claude co-author trailer: mostly "Claude", 4 Opus 4.6, 5 Sonnet 4.6. 14 do not, including merges and most September and October work. 15 name you as co-author. 170 commits are authored as you, 19 as your GitHub account.
- `CLAUDE.md` (197 lines): production guard (never push to main or merge its own PR; only your exact words authorise a deploy), one worktree per session, quality gate, conventional commits with a fixed scope list, use enum values from `validators.ts`.
- Ten role prompts in `.claude/agents` (accessibility, anti-broker, backend-architect, design-review, frontend-architect, growth, qa-automation, security, trust-safety, ux-audit). The repo shows they exist, not how often they were used.
- Audit-then-fix loop visible in commits: 06-27 phase 1-3 findings, 06-28 sprints 1-6, 06-29 waves 1-4, 06-30 20 readiness issues, 07-03 34 findings, 07-08 pre-launch QA, 07-27 103 TS errors.
- Docs: `QA_TEST_PLAN.md` (682 lines, 194 cases), `UX-REVIEW.md` (121 lines, early snapshot), `design-audit-sell-flow.md` (281 lines, source-code review, B- design, C AI-slop), `SETUP.md`.
- Cadence: 06-25 to 07-31 heavy (W26 39, W27 52, W28 45, W29 23, W30 8, W31 17), zero commits 08-01 to 09-21, then 3 commits in W39 and 2 in W41. 116 fix, 53 feat. Busiest days 06-28 (17) and 07-14 (15).
- Visible reversals: ten-step flow built and reverted the same day (07-01); auth changed repeatedly from NextAuth to Supabase OTP, WhatsApp OTP, MSG91 SMS, Firebase (tried, removed), Google-only, MSG91 widget.

## 5. Design system

Tokens (Tailwind v4 `@theme`): primary and foreground #222222, background #ffffff, accent #e63500, muted #f7f7f7, muted-foreground #717171, border #dddddd, input #b0b0b0, destructive #c13515; radii 8/12/16/24. One typeface: Satoshi, self-hosted (check the licence before reproducing). No dark mode. Components: cva button, listing card (4:3 image, Verified pill, "AI Score N" pill, heart, match chip, price-first hierarchy), filter chips (44px), price-pin map markers, numbered sell stepper. Off-token: indigo map clusters, tan house illustration, raw Tailwind status colours. The design audit flagged 36px touch targets (44px minimum), no `prefers-reduced-motion` guard in step variants, emoji icons, and duplicate headings.

## 6. Quality

Strong: 18 Playwright specs (about 353 `test(` calls), 7 Vitest files (about 126 cases), CI plus hooks, security passes (RLS hardening, CSP, open redirect, upload magic-byte checks), immutable audit log, DPDP-oriented legal pages. Caveats: the QA plan is a plan, not a pass report; scoring libs have no unit tests that I found; the audit grades are the audit's own.

## 7. Shipped vs in progress

- Shipped (main, live): web app, browse and map, AI search, sell flow, dashboard, consent flow, chat with filter, admin, auth, legal pages.
- In progress: Expo mobile app (local branch, uncommitted work).
- Unknown: usage, listings, revenue, traffic, hosting target, Firebase use, WhatsApp helper use, how "Verified owner" is set.

## 8. Strengths

End-to-end ownership (idea, product, design, backend, moderation, tests, CI). A real consent mechanism with database and API enforcement. Rules you can explain and reproduce (quality, match). Candid history of reversals. Governance of the AI itself (CLAUDE.md, production guard, role prompts).

## 9. Risks and gaps

- Pre-traction: an empty marketplace has a cold-start problem; the site shows an empty state on its first screen.
- Claim drift: About says posting takes "under ten minutes", homepage "under 2 minutes", Listing Writer card says "60 sec to publish"; "verified owners" copy is stronger than the admin toggle shown in code; match score copy mentions lifestyle that the code does not use.
- 61% of commits are fixes, which signals churn in auth and phone verification.
- Documentation drift: hosting config ambiguous (Fly config deleted, Vercel config present).
- A `PENDING_PER_LISTING_LIMIT` that may conflict with the unique index.
- Mobile work uncommitted (94 changes) on a local branch: single-machine risk.
- Writer output has no post-generation check; client-side-only generation limits can be bypassed.
- Accessibility items from the audit (touch targets, reduced motion); indigo and tan off-token details; Satoshi licensing.
- A seven-week gap in commits.
- Unit tests missing on scoring libs.

## 10. Recommended next steps

1. Get the first real listings: seed a small set of genuine owners in one city (Pune or Mumbai, matching the filter chips) and measure from day one so the next case study can carry real numbers.
2. Commit and push the mobile branch to a remote; land it on main in small PRs.
3. Reconcile copy with code: pick one posting-time claim, drop "60 sec" unless measured, describe verification precisely, remove "lifestyle" or implement it.
4. Add unit tests for `quality-score`, `match-score` and the consent transitions (they are pure and easy to pin with the worked examples).
5. Server-side rate limits for the writer, and a light output check (length, no price, no unprovided facts).
6. Resolve the audit's open findings (44px targets, reduced-motion guard, remaining design-audit items); fold off-token colours into the theme.
7. Decide and document hosting; tidy up stale documentation.
8. Add basic privacy-friendly analytics and a moderation SLA dashboard to back the 48-hour and 72-hour policy claims in the FAQ.
