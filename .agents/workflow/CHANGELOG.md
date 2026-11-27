# Changelog

## [Unreleased]

### Removed — 2026-11-27

**Time:** 2026-11-27 11:32 (UTC+6)
**Author:** Antigravity agent
**Issue:** Remove Unnecessary Badges Status Pulses and Metadata Overlays Across All Routes
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- Screens across all routes were packed with distracting status badges, repetitive role pills (`FULL-STACK`, `FRONTEND`), image overlays (`SHIPPED BUILD`), animated green pulsing dots, chapter numbers (`Chapter 01`), and catalog filter buttons that added visual clutter without providing value to visitors.

**What changed (Exact Operational Solution):**
- Project Cards (Home & Catalog): Removed `★ 2nd Place Winner` badge, removed `SHIPPED BUILD` and `FULL-STACK` floating image badges, and removed heavy `PROJECT // 01 / 03` header borders. Cards now open cleanly with the project title, subtitle, and essential stack chips.
- Hero & Footer: Removed animated pulsing status indicators (`Available for select opportunities`, `Available worldwide`) and stripped the `DHAKA · BANGLADESH · UTC+6` header meta line.
- Projects Catalog (`/projects`): Removed the filter button bar (`ALL`, `FULL-STACK`, `FRONTEND`) and project counter (`Showing 7 of 7 projects`), presenting a clean, uncluttered project grid.
- Case Studies (`/projects/:id`): Removed all 3 boxed header badges (`01 · Case Study`, `Full-stack`, category pill), allowing the breadcrumbs to flow directly into the headline.
- Experience & Stack: Removed `Chapter 01 / 02 / 03` badges from Experience and removed `01 / 02 / 03 / 04` numbers and symbols from Stack column headers.
- About & Contact: Removed `Current Focus` badge in About (preserved personal traits as requested) and replaced the pulsing contact terminal status with clean, quiet text.

**UI & Screen Navigation:**
- **Route:** `/`, `/projects`, `/projects/:id`, `/contacts`
- **Where to See It:** Navigate to `/` to view the quiet Hero and serene project cards; visit `/projects` to see the unencumbered project grid without filter pills; open any project case study (`/projects/1`) to see the clean headline layout.

**Technical Implementation (Tech Lead):**
- Resolved all architectural decisions via interactive `/grill-me` alignment interview.
- Removed unused imports, `AnimatePresence`, and filtering state across templates while preserving clean semantic HTML and responsive layouts.
- Verified zero build warnings or syntax regressions via `npm run build`.

**Files:**
- `src/data/portfolio.js`
- `src/Components/Home/Hero.jsx`
- `src/Components/Footer/Footer.jsx`
- `src/Components/Home/FeaturedWork.jsx`
- `src/Components/Projects/Projects.jsx`
- `src/Components/Projects/ProjectDetails.jsx`
- `src/Components/Home/Experience.jsx`
- `src/Components/Home/Stack.jsx`
- `src/Components/Home/About.jsx`
- `src/Components/Contacts/Contact.jsx`

**Impact:** route / UI

### Changed — 2026-11-27

**Time:** 2026-11-27 11:04 (UTC+6)
**Author:** Antigravity agent
**Issue:** Expand Typography Scale and Vertical Margins Across Project Cards
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- Text elements on project cards felt cramped due to uniform 12px-14px vertical margins, tight line-height, and small font sizing (12px-13px subtitle and challenge copy) that bunched content together against the preview image.

**What changed (Exact Operational Solution):**
- Expanded vertical rhythm and breathing room: increased margins between title, description, challenge callout, stack badges, and CTAs from ~12px to 20px–28px (`mb-5 md:mb-6`, `my-5 md:my-6`, `mb-6 md:mb-7`, and `pt-5 md:pt-6`).
- Increased typography scale and legibility: boosted subtitles to `text-sm sm:text-[15px]`, descriptions to `text-[15px] sm:text-[16px]` with generous `leading-[1.75]`, challenge headers to `text-[11px]` uppercase tracking, challenge text to `text-sm` with `py-2.5` internal padding, and stack badges to `px-2.5 py-1 text-xs` with `gap-2.5`.
- Updated both `StackedProjectCard` (`FeaturedWork.jsx`) on the home page and `ScrollProjectArticle` (`Projects.jsx`) in the catalog.

**UI & Screen Navigation:**
- **Route:** `/` and `/projects`
- **Where to See It:** Scroll to Featured Work on the home page or visit `/projects`. Compare the PettyCash card to see open line-spacing, larger readable descriptions, and balanced vertical space between all text elements and the tilt preview image.

**Technical Implementation (Tech Lead):**
- Applied design-engineering principles from `make-interfaces-feel-better`: text-wrap balance/pretty, optical height matching between editorial text and 3D preview, and comfortable hit targets.
- Verified build via `npm run build` and captured headless browser screenshots.

**Files:**
- `src/Components/Home/FeaturedWork.jsx`
- `src/Components/Projects/Projects.jsx`

**Impact:** route / UI

### Changed — 2026-11-27

**Time:** 2026-11-27 10:52 (UTC+6)
**Author:** Antigravity agent
**Issue:** Restore Refined High-Density Plain-English Copy and Award Badge Across Project Cards
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- Reversion to baseline restored legacy multi-tenant jargon and lengthy copy, removing the clean title hierarchy, 2nd Place Winner badge, and high-density plain-English descriptions that the user approved.

**What changed (Exact Operational Solution):**
- Restored the condensed, high-signal copy across `src/data/portfolio.js` and all core presentation sections (`Hero.jsx`, `About.jsx`, `FeaturedWork.jsx`, `Experience.jsx`, `Stack.jsx`, `ContactStrip.jsx`, `Contact.jsx`, `Projects.jsx`, `Footer.jsx`).
- Maintained the dedicated amber award badge (`★ 2nd Place Winner`) and subtitle hierarchy on PettyCash and project cards across `/` and `/projects`.
- Re-verified production build and confirmed clean visual rendering on local preview.

**UI & Screen Navigation:**
- **Route:** `/` and `/projects`
- **Where to See It:** Navigate to `/` (Featured Work) to view the PettyCash card with its amber award badge, clean subtitle ("Internal finance & approval system"), and outcome-focused description; navigate to `/projects` to see the matching catalog layout.

**Technical Implementation (Tech Lead):**
- Re-applied all refined copy transformations from verified transcripts across data models and JSX templates.
- Re-ran `npm run build` and captured live headless verification screenshots confirming exact match with user request.

**Files:**
- `src/data/portfolio.js`
- `src/Components/Home/Hero.jsx`
- `src/Components/Home/About.jsx`
- `src/Components/Home/FeaturedWork.jsx`
- `src/Components/Home/Experience.jsx`
- `src/Components/Home/Stack.jsx`
- `src/Components/Home/ContactStrip.jsx`
- `src/Components/Contacts/Contact.jsx`
- `src/Components/Projects/Projects.jsx`
- `src/Components/Footer/Footer.jsx`

**Impact:** route / UI

### Reverted — 2026-11-27

**Time:** 2026-11-27 10:46 (UTC+6)
**Author:** Antigravity agent
**Issue:** Revert All Copy and Component Edits Back to Original Baseline
**Status:** Committed

**What happened (Problem & Friction):**
- Recent edits to project descriptions, titles, and section copy deviated from the user's intended original presentation.

**What changed (Exact Operational Solution):**
- Reverted all modifications across `src/` (`portfolio.js`, `Hero.jsx`, `About.jsx`, `FeaturedWork.jsx`, `Experience.jsx`, `Stack.jsx`, `ContactStrip.jsx`, `Contact.jsx`, `Projects.jsx`, `Footer.jsx`) and `package-lock.json` back to the pristine `origin/revamped` state.
- Re-verified production build to ensure clean execution.

**UI & Screen Navigation:**
- **Route:** `/` and `/projects`
- **Where to See It:** Navigate to the home page or `/projects` to see the original copy, titles, and project card details restored in full.

**Technical Implementation (Tech Lead):**
- Executed `git checkout -- src/ package-lock.json` to restore exact commit state. Rebuilt bundle via `npm run build`.

**Files:**
- `src/data/portfolio.js`
- `src/Components/Home/Hero.jsx`
- `src/Components/Home/About.jsx`
- `src/Components/Home/FeaturedWork.jsx`
- `src/Components/Home/Experience.jsx`
- `src/Components/Home/Stack.jsx`
- `src/Components/Home/ContactStrip.jsx`
- `src/Components/Contacts/Contact.jsx`
- `src/Components/Projects/Projects.jsx`
- `src/Components/Footer/Footer.jsx`
- `package-lock.json`

**Impact:** route / UI

### Changed — 2026-11-27

**Time:** 2026-11-27 10:20 (UTC+6)
**Author:** Antigravity agent
**Issue:** Condense Portfolio Copy into Plain English with High Information Density
**Status:** Committed

**What happened (Problem & Friction):**
- Project descriptions and section leads relied on heavy engineering jargon (e.g. "row-level multi-tenant middleware", "atomic 5-stage FSM"), making the site opaque to non-technical recruiters, clients, and hiring managers.
- Multiple blocks contained conversational filler and corporate buzzwords ("seamless cross-company collaboration", "streamlined operations") that bloated reading time without communicating real business value.

**What changed (Exact Operational Solution):**
- Rewrote descriptions across all 8 projects in `src/data/portfolio.js` into plain, outcome-driven business language that explains the exact problem solved and user capability delivered.
- Streamlined Hero lead, About philosophy, Featured Work headings, Stack taglines, and Contact prompts to be minimal, confident, and scannable by both technical and non-technical stakeholders while preserving existing visual layouts.

**UI & Screen Navigation:**
- **Route:** `/` and `/projects`
- **Where to See It:** Navigate to the home page to view the concise Hero lead sentence, streamlined Featured Work cards, updated philosophy blocks in About, and condensed project cards under `/projects`.

**Technical Implementation (Tech Lead):**
- Retained all architectural credibility by preserving clean technology stack arrays (Django, React, Docker, Azure, Stripe) for engineering review.
- Stripped redundant UI emoji and conversational fluff from section headers and data files.

**Files:**
- `src/data/portfolio.js`
- `src/Components/Home/Hero.jsx`
- `src/Components/Home/About.jsx`
- `src/Components/Home/FeaturedWork.jsx`
- `src/Components/Home/Experience.jsx`
- `src/Components/Home/Stack.jsx`
- `src/Components/Home/ContactStrip.jsx`
- `src/Components/Contacts/Contact.jsx`
- `src/Components/Projects/Projects.jsx`
- `src/Components/Footer/Footer.jsx`

**Impact:** route / UI
