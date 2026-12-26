<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## NUTONE — Project Context

Short reference of company decisions and guardrails that cannot be inferred from the code.

### Identity & Brand
- **Name:** `NUTONE` (pronounced *New-tone* / *نيو تون*). Do not rename or reopen naming.
- **What it is:** Founder-led digital technology studio turning ideas and needs into digital products and experiences (not just standalone coding). Targets businesses, startups, entrepreneurs, and idea/project owners; no single vertical locked.
- **Taglines:** Primary: `THE NEW TONE IN TECHNOLOGY.` · Secondary descriptor: `NUTONE — A New Tone to Your Ideas.`
- **Brand concept & philosophy:** *A New Frequency* — *Precision meets Expression* (experimental editorial × creative technology × precision minimalism).
- **Voice & personality:** Creative not conventional, minimal not empty, experimental not chaotic, technical not cold, professional not corporate/generic. Focus on outcomes and experience over jargon.
- **Trademark caution:** `NuTone` is registered/used by Broan-NuTone LLC (home ventilation). Software-services clearance in Egypt and target markets is unverified — do **not** add `®`/`™` or claim registered status (even where mockups show `NUTONE®`).

### Design System (Implemented from Mockups)
Based on the provided `prompt assets/` mockups (`design system 1.png`, `design system 2.png`, `1- Herosection.png`); live tokens live in `app/globals.css` and `lib/tokens.ts`. Final Arabic font and final logo vector approval are still pending.
- **Core brand colors:** Navy `#0B0F1A` (primary ink, headings, secondary actions; scale `950 #060911`, `900 #0B0F1A`, `800 #141B2D`, `700 #1E2840`), Signal Blue `#4169E1` (CSS `--color-signal-blue: oklch(0.56 0.24 262.16)` with scale `50–900` — CTAs, active states, highlights, frequency visuals; use with restraint), Silver `#A7A9AC` (metadata, muted labels, dividers), Off White `#F5F6F9` (subtle surface washes), White `#FFFFFF` (cards, glass highlights, inverse text), Canvas `#F2F5FC` / `#EAF0FA`.
- **Semantic & effects tokens:** Info `#2563EB`, Success `#16A34A`, Warning `#F59E0B`, Error `#DC2626`, Completed `#7C3AED`. Light-first frosted glass surfaces (`nt-glass-panel`, `nt-glass-card`, `nt-glass-modal`), translucent blue overlays (`5%–15%`), subtle Signal Blue glow/focus tokens, radii (`4px` to `9999px` pill), and spacing rhythm (`4, 8, 12, 16, 24, 32, 48, 64px`).
- **Typography:** Display font: `Sora`; Body & UI font: `Plus Jakarta Sans` (weights `400 · 500 · 600 · 700`). **Arabic (RTL) font is TBD** — pick one that pairs geometrically and matches weights cleanly. Desktop scale: Display `64px / 1.10`, H1 `48px / 1.15`, H2 `36px / 1.20`, H3 `30px / 1.25`, H4 `24px / 1.30`, H5 `20px / 1.35`, H6 `18px / 1.40`, Body Large `18px / 1.65`, Body `16px / 1.60`, Small `14px / 1.50`, Caption `12px / 1.45`.
- **Logo & signature motif:** Final wave-derived `N` symbol vector is pending approval (never distort, recolor, or add effects; keep clear space). Express *The Frequency* via luminous blue ribbon waves, translucent glass spheres, thin hairline contours, and restrained blue accents.
- **Layout & components:** Primary button = Signal Blue gradient surface + white text; secondary = Navy gradient surface + white text; outline = translucent white + Navy border. Prefer clean compositions, intentional whitespace, glass panels where they clarify hierarchy, and minimal line icons. No horizontal overflow on mobile.
- **Motion & tooling:** Purposeful, controlled easing (`cubic-bezier(0.22, 1, 0.36, 1)`); no excessive bounce, no scroll hijacking, respect `prefers-reduced-motion`, keep mobile lightweight. Libraries stay flexible: CSS/SVG/Canvas first; GSAP, Motion for React, or WebGL only when justified by visual payoff vs. performance cost.
- **Homepage flow & avoid list:** Minimal nav → frequency hero (`A New Tone for Your Ideas.`) → editorial brand statement → selected work → typographic service index → 6-stage approach → manifesto → closing CTA → minimal footer. Avoid generic agency templates, repeated feature-card clutter, unnecessary 3D, excessive scroll animations, and fake testimonials or statistics.

### Website Scope & Language
- **Languages:** Bilingual — **Arabic (RTL)** and **English (LTR)**.
- **Approved sitemap (8 pages):** `Home` → `Services` → `Work` → `Pricing` → `FAQ` → `Start New Project` → `About Us` → `Contact Us`.
- **Working-default services (MVP):**
  1. Web Development (landing/portfolio pages, business/corporate websites, website + CMS dashboard, Shopify e-commerce)
  2. Web Applications & Platforms (Web App / MVP, advanced platforms, enterprise portals, booking systems, admin dashboards)
  3. UI/UX Design (**included in project delivery**, not charged as a separate service)
  4. Backend & API Integration (backend, APIs, third-party/DB integrations, auth, business logic, automation)
  5. Optional post-launch **Monthly Care** plans (maintenance, minor updates, technical support within allocated monthly hours)
- **Do not advertise future services yet:** Mobile Apps, AI Solutions, Cloud Solutions, standalone SEO services (basic/on-page SEO basics are included inside landing/business website tiers only).

### Finalized Pricing & Business Structure (Source of Truth: `lib/pricing.ts`)
- **All prices are USD `Starting From`, not fixed quotes.** Final price is confirmed in writing based on scope and complexity; **same pricing logic for Egyptian and international clients**.
- **Website & E-Commerce:**
  - `Landing Pages` — **`$250+`** (`1 page — up to 7 sections`, portfolio websites in same tier, contact/enquiry form, basic SEO title/meta + sitemap, basic analytics, **`1 revision round`**, timeline **`3–5 days`** if materials are ready)
  - `Business / Corporate Websites` — **`$600+`** (`Up to 4 pages`, contact forms, on-page SEO basics for all pages, analytics + form event tracking, **`2 revision rounds`**, timeline **`7–14 days`**)
  - `Website + CMS Dashboard` — **`$1,200+`** (`Up to 8 pages`, all business site features per scope, CMS dashboard, content & media management, Blog/News when needed, user auth & admin access, **`3 revision rounds`**, timeline **`7–14 days`**)
  - `Shopify E-commerce` — **`$1,300+`** (custom storefront, product & collection pages, store structure & navigation, **payment gateway integration, shipping configuration, cart & checkout setup included**, **`3 revision rounds`**, timeline **`7–14 days`**)
- **Web Applications & Platforms** *(scoped by system complexity, not page count; booking systems & admin dashboards fit within these levels; all 3 include **`4 revision rounds + staging`** and **`30-day bug warranty`**)*:
  - `Level 01 — Web App / MVP` — **`$2,500+`** (timeline **`2–4 weeks`**)
  - `Level 02 — Advanced Platform` — **`$4,200+`** (timeline **`4–8 weeks`**)
  - `Level 03 — Enterprise / Portal` — **`$7,000+`** (timeline **confirmed in proposal**)
- **Universal inclusions (`What's Included`):** Custom UI/UX design (bundled, not billed separately), responsive implementation, core functionality within agreed scope, testing & quality review, structured revisions, final handover.
- **Add-ons (priced separately):** Additional Language **`$150+`**, Copywriting / Page **`$50+`**, Additional Revision Round **`$50+`**, Additional Page **`$75+`**, Advanced Analytics / Tracking **`$100+`**, Third-party Integrations **`Custom Quote`**.
- **Monthly Care (optional post-launch):** `Essential` **`$70/mo`** (`1 hr`), `Growth` **`$129/mo`** (`3 hrs`, featured), `Business` **`$249/mo`** (`6 shared hrs`). Allocated hours cover maintenance, minor updates, and technical support per plan scope. Excluded (quoted separately): work exceeding allocated hours, major new features, additional pages as separate development work, full redesigns, hosting, domains, and third-party subscriptions.
- **Third-Party Services & Additional Costs:** Subscriptions, paid tools, licenses, and external service fees are covered by the client; advanced integrations and custom functionality are scoped separately.

### Placeholders — Do Not Invent
The following are **not confirmed yet**. Use explicit placeholders or environment variables; never fabricate values or present them as live facts:
- Domain & live URL (`nutone.io`, `.tech`, `.media`, `.ae`, `.cloud` are unpurchased candidates)
- WhatsApp Business number, email, social handles/URLs, and analytics IDs
- Accepted payment methods and invoicing currency (confirmed per written proposal), fixed milestone percentages/schedules for multi-month projects (defined per proposal), SLA repair times, cancellation/refund rules, formal contract terms, and any post-handover bug warranty beyond the 3 platform levels
- Legal registration, physical address, partners, capital, team size, revenue targets, or real client/portfolio claims

### Confirmed Company Policies & Operations
- **Operating model:** Founder-led Solo Studio; keep fixed costs low (free tiers first; no paid tools or hiring until workload and revenue justify it — future roles: developers, UI/UX, media).
- **Internal tools:** Notion (company/project management), GitHub (source code), Google Drive (files), WhatsApp Business (client comms).
- **Marketing (Phase 1):** Organic Marketing + Direct Outreach only — no paid ads. Primary channels: Facebook & Instagram; optional: TikTok. This website is the central destination. Phase 1 goals: brand awareness, credible portfolio, first clients, and testing the full workflow.
- **Client communication:** WhatsApp Business is the official channel. Target reply within **24 hours on business days** — never promise instant or 24/7 support. Document key decisions and approvals in writing.
- **Payment terms:** Shorter/standard projects (up to 1 month): **`50%` upfront before execution + `50%` after completion before final handover**. Projects extending beyond one month: **milestone-based payments** with amounts and due dates defined in the proposal (no fixed percentages). Execution begins only after scope, price, timeline, responsibilities, and payment terms are confirmed in writing and the initial payment is received.
- **Revisions & scope changes:** Revision rounds follow each tier (`1` for Landing, `2` for Business, `3` for Website + CMS and Shopify, `4 + staging` for all 3 Platform levels); each round covers **one consolidated list of feedback**. Extra rounds (`$50+` add-on) or out-of-scope changes require impact evaluation, cost/timeline adjustment, and written approval before execution.
- **Content readiness:** Clients may start with goals and existing materials; copywriting is an optional add-on (`$50+/page`). Delays in required content, feedback, or approvals may affect project timelines.
- **Bug warranty:** **`30-day bug warranty`** after delivery on Web Applications & Platforms (`Level 01`–`Level 03`).
- **Project lifecycle (6 stages):** Client Contact & Discovery → Requirements & Proposal → Onboarding & Planning → Design & Development → Testing & Review → Delivery & Handover.
- **Decision rule:** Distinguish *fixed company policies* (apply broadly), *project-specific decisions* (stack, DB, timeline, payment methods/currency), and *operational decisions* (internal task setup/tools). Do not hardcode single-project choices as company-wide policy.

## General Development Guidelines

Workflow and quality rules that cannot be inferred from the codebase. Project-specific decisions live above in **NUTONE — Project Context**.

### Code & Architecture Rules
- Verify APIs and conventions against official docs for the installed versions; do not assume older-version behavior.
- Avoid adding dependencies or external services unless clearly justified.
- Keep one source of truth per data type/responsibility, and separate business logic from UI.
- **One React component per file (strict)** — including small local helper components; keep unrelated logic out of component files. Use `lucide-react` for UI icons.
- **Section decomposition (`components/hero/` pattern):** Keep each section entry file (`<section>-section.tsx`) as a thin composer holding only section-level state/handlers. Split every distinct visual layer, media element, content block, and modal into its own sibling file (`<section>-<part>.tsx`), keeping static presentational layers free of `"use client"`. Put shared site chrome (e.g., `Header`) in `components/layout/` and mount it in `app/layout.tsx` without shifting layer offsets or trapping modals behind stacking contexts.
- Reuse shared layouts and UI components across pages to maintain unified visual and structural consistency.
- Validate data at system boundaries and handle errors and unexpected states explicitly.
- Keep strict type safety (avoid `any`). Never hardcode secrets or credentials.

### SEO (Top Priority — Internal Build Quality)
- Treat SEO as a core requirement on every page (do **not** advertise SEO as a client service — see **NUTONE — Project Context**).
- Include semantic HTML, proper heading hierarchy, per-page metadata, crawlable structure, strong performance, and JSON-LD structured data where relevant.
- Maintain `sitemap`, `robots`, and bilingual (`ar`/`en`) `hreflang` alternates once localized routes exist (do not emit broken links to unbuilt `/ar` routes); source canonical/absolute URLs from an env/placeholder base URL until the domain is confirmed.

### Design & Responsive Verification
- Treat provided designs/mockups as the primary reference and translate values into reusable design tokens across typography, color, spacing, components, and layout.
- Derive responsive layouts intentionally rather than scaling down desktop layouts.
- On **every UI change**, verify with screenshots at `1440px` desktop and `390px` mobile; compare against the reference design whenever mockups are provided.

### Workflow & Task Behavior
Default sequence: **Understand → Plan → Approve → Implement** (focused, incremental, in-scope) **→ Verify** (relevant tests, lint, typecheck, build) **→ Review**.

| Task Type | Expected Behavior |
|---|---|
| Design session | Discuss and plan only — do not write code. |
| Small change | Implement directly and run relevant checks. |
| Medium/large feature | Share scope, self-contained spec, affected files, risks, and plan; **stop for approval** before implementing incrementally. |
| Unclear requirements | Ask questions instead of assuming. |
| Risky changes | Require explicit approval before proceeding. |

- For bigger tasks, keep the feature spec, key decisions, and lessons learned in chat/plan by default; only save files under `docs/` when asked or for major features.

### Final Report
On **every development task** (brief bullets for small changes), end with:
- **Done:** What was implemented.
- **Verified:** Checks/tests run and whether each passed or failed.
- **Design:** Key design or architectural decisions.
- **Issues:** Problems or blockers encountered.
- **You Need To:** Actions required from the user (if any).
- **Test It Yourself:** How to verify and what to expect.
