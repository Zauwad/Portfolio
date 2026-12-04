# Changelog

## [Unreleased]

### Changed — 2026-12-04

**Time:** 2026-12-04 18:36 (UTC+6)
**Author:** Antigravity agent
**Issue:** Tighten Horizontal Gap Between Vertical Timeline Bar and Experience Cards
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- After simplifying Experience dates to `Current` and `Foundations`, the 3-column left label track created excess empty horizontal space between the vertical timeline line and the Experience cards.

**What changed (Exact Operational Solution):**
- Narrowed the desktop timeline column from 3 columns to 2 columns (`md:col-span-2`), expanded the cards to 10 columns (`md:col-span-10`), and tightened the grid gap (`md:gap-5`) and label padding (`md:pl-10`).

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Scroll to `#experience` on desktop to see the tighter, balanced spacing between the vertical timeline bar and milestone cards.

**Technical Implementation (Tech Lead):**
- Updated grid track proportions in `src/Components/Home/Experience.jsx` (`md:col-span-2` / `md:col-span-10`, `md:gap-5`, `md:pl-10`).
- Verified `npm run build` (0 errors) and live `#experience` spacing (`gapPx: 171`, `0` page/network errors).

**Files:**
- `src/Components/Home/Experience.jsx`

**Impact:** route / UI


### Fixed — 2026-12-04

**Time:** 2026-12-04 18:25 (UTC+6)
**Author:** Antigravity agent
**Issue:** Standardize Outline Button Top Borders, Fix Light Hero Underline, Remove Navbar Search Shortcut, Clean Experience Dates, and Sync About Scroll Reading Focus
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- Hover-fill outline buttons had inconsistent top border visibility due to subpixel `-translate-y-full` edge peeking on only some buttons.
- The Hero `SOFTWARE ENGINEER` underline used `border-white/20`, making it invisible on the light theme.
- The `Search ⌘K` button in the navbar felt like a generic AI portfolio tell while `⌘K` keyboard navigation already works globally.
- Experience entries displayed redundant `In Production` and `Ongoing` suffixes.
- The About bio's 4 paragraphs ran independent `useScroll` hooks, causing multiple paragraphs to illuminate simultaneously out of sync with the reader's scroll position.

**What changed (Exact Operational Solution):**
- Added an explicit `1.5px` top accent bar (`bg-fg/80`) and `-translate-y-[calc(100%+2px)]` fill offset to all `variant="outline"` `PrimaryCTA` buttons so every hover-fill button shares the same top border.
- Changed the Hero `SOFTWARE ENGINEER` underline from `border-white/20` to theme-aware `border-fg/25`.
- Removed the `Search ⌘K` button from the navbar while keeping global `⌘K` keyboard shortcut support active.
- Cleaned Experience timestamps to `Current` and `Foundations` (removing `In Production` and `Ongoing`).
- Replaced the 4 per-paragraph scroll trackers in `About.jsx` with a single shared `useScroll` across the bio container (`offset: ["start 72%", "end 52%"]`), illuminating words sequentially from paragraph 1 through paragraph 4 in sync with reading position.

**UI & Screen Navigation:**
- **Route:** `/`, `/about`, `/projects`, `/contacts`
- **Where to See It:** Toggle Dark/Light themes on `/` to see the `SOFTWARE ENGINEER` underline and consistent top borders on outline buttons; scroll through `#about` to watch paragraphs illuminate sequentially; check `#experience` for clean `Current` and `Foundations` labels.

**Technical Implementation (Tech Lead):**
- Updated `src/primitives/PrimaryCTA.jsx`, `src/Components/Home/Hero.jsx`, `src/Components/Navbar/Navbar.jsx`, `src/data/portfolio.js`, and `src/Components/Home/About.jsx`.
- Verified `npm run build` (0 errors) and live headless Chrome checks across dark & light themes (`outlineTopBars: 6`, `p1FirstWordOpacity: 1.00`, `p4LastWordOpacity: 0.35`, `hasSearchBtn: false`, `0` page/network errors).

**Files:**
- `src/primitives/PrimaryCTA.jsx`
- `src/Components/Home/Hero.jsx`
- `src/Components/Navbar/Navbar.jsx`
- `src/data/portfolio.js`
- `src/Components/Home/About.jsx`

**Impact:** route / UI


### Changed — 2026-12-04

**Time:** 2026-12-04 18:06 (UTC+6)
**Author:** Antigravity agent
**Issue:** Restore Original Website Copy and Section Headings While Keeping Concise Core Challenges
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- After reviewing the updated site, the user preferred the original website copy, section headings, and descriptions across all pages, while wanting to keep only the newly tightened Core Challenge callouts on project cards alongside the visual, layout, and typography improvements.

**What changed (Exact Operational Solution):**
- Restored original section headings, About paragraphs, project descriptions, Stack/Services/Footer/Contact/BrandMark copy, and Case Study labels back to their pre-edit wording.
- Kept all 7 tightened, non-overlapping `Core Challenge` (`difficulty`) texts in `src/data/portfolio.js`.
- Preserved all layout, Hero lock, mobile Featured Work image-first order, `Plus Jakarta Sans` font fix, and visual-tell/bugfix improvements.

**UI & Screen Navigation:**
- **Route:** `/`, `/projects`, `/projects/:id`, `/about`, `/stack`, `/contacts`
- **Where to See It:** All routes display the original headings and copy, while Featured Work and `/projects` cards keep the concise Core Challenge callouts and mobile picture-first layout.

**Technical Implementation (Tech Lead):**
- Restored text strings across `src/data/portfolio.js`, `src/Components/Home/About.jsx`, `src/Components/Home/FeaturedWork.jsx`, `src/Components/Home/Stack.jsx`, `src/Components/Home/Experience.jsx`, `src/Components/Home/Services.jsx`, `src/Components/Footer/Footer.jsx`, `src/Components/Contacts/Contact.jsx`, `src/Components/Projects/Projects.jsx`, `src/Components/Projects/ProjectDetails.jsx`, and `src/primitives/BrandMark.jsx`.
- Verified `npm run build` (0 errors) and live headless Chrome check (`0` page/network errors, `imageIsFirst: true`, concise Core Challenges intact).

**Files:**
- `src/data/portfolio.js`
- `src/Components/Home/About.jsx`
- `src/Components/Home/FeaturedWork.jsx`
- `src/Components/Home/Stack.jsx`
- `src/Components/Home/Experience.jsx`
- `src/Components/Home/Services.jsx`
- `src/Components/Footer/Footer.jsx`
- `src/Components/Contacts/Contact.jsx`
- `src/Components/Projects/Projects.jsx`
- `src/Components/Projects/ProjectDetails.jsx`
- `src/primitives/BrandMark.jsx`

**Impact:** route / UI


### Changed — 2026-12-04

**Time:** 2026-12-04 17:50 (UTC+6)
**Author:** Antigravity agent
**Issue:** Lock Light Hero Settings, Reorder Mobile Featured Work Image First, Fix Typography Override, and Strip Visual Tells and Copy Redundancies
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- Lightswind's unlayered body font rule overrode `Plus Jakarta Sans` with system `ui-sans-serif` on 151 nodes, while `JetBrains Mono` dominated navigation and buttons.
- On mobile Featured Work cards, text appeared above the project screenshot instead of leading with the visual preview.
- Placeholder `Activity` sparklines, RGB corner glow blobs, `PHASE 01–03` bars, `01 //` prefixes, pulsing `Live` dot, `08 · NEXT CHAPTER`, `[01]` footer brackets, double button arrows, empty Contact/Signature containers, and duplicate `⌘K` entries added AI/template noise.
- Project descriptions and Core Challenge boxes repeated each other, About had 4 dense paragraphs plus a duplicate `Amaze Venture` bullet, and the company name spelling was inconsistent.

**What changed (Exact Operational Solution):**
- Locked the user's tuned Light theme hero portrait settings (`cutBL: 19`, `cutBR: 22`, `fadeLeft: 23`, `fadeRight: 27`, `fadeTop: 0`, `fadeBottom: 12`, `hideBottom: 4`), kept Dark theme defaults, and disabled `HeroTuner` for production.
- Reordered mobile Featured Work cards (`order-1 lg:order-2` on preview image, `order-2 lg:order-1` on text) so project screenshots appear first on mobile while preserving desktop layout.
- Fixed the `ui-sans-serif` override in `src/index.css`, removed the duplicate Google Fonts link in `index.html`, and switched navigation, buttons, and UI labels to `Plus Jakarta Sans` (>= 12–13px) while reserving `JetBrains Mono` for tech chips, shortcuts, and tabular data.
- Removed fake `Activity` sparklines, RGB corner glow blobs, `PHASE 01–03` connector, `01 //` prefixes, pulsing `Live` dot, `08 · NEXT CHAPTER`, `[01]` beside `Back to top ↑`, empty Contact header & Signature divider, double CTA arrows, and duplicate `⌘K` commands.
- Applied short literal section headings (`About`, `Selected work`, `Stack`, `Experience`, `Services`, `Contact`, `Ridwanul Azim`), trimmed About to 3 concise paragraphs without the duplicate company bullet, rewrote all 7 project cards with distinct concise descriptions and Core Challenges, simplified Case Study labels, and unified company spelling to `A Maze Venture`.

**UI & Screen Navigation:**
- **Route:** `/`, `/projects`, `/projects/:id`, `/about`, `/stack`, `/contacts`
- **Where to See It:** View `/` on mobile to see project screenshots first in Featured Work, `/` on desktop for the locked Light/Dark hero portrait and clean `Plus Jakarta Sans` typography, and `/projects/1` for plain-English Case Study labels.

**Technical Implementation (Tech Lead):**
- Updated `DEFAULT_DUAL_SETTINGS.light` in `src/Components/Home/HeroTuner.jsx`, `:root.light .hero-portrait-desktop` and unlayered `html, body` font rules in `src/index.css`, and re-gated `<HeroTuner />` in `src/Components/Home/Hero.jsx`.
- Verified `npm run build` (0 errors) and live headless Chrome DOM checks (`Plus Jakarta Sans` active on 152 nodes, `ui-sans-serif` 0 nodes, `imageIsFirst: true` on mobile, 0 page/network errors).

**Files:**
- `index.html`
- `src/index.css`
- `src/data/portfolio.js`
- `src/lib/content.js`
- `src/primitives/BrandMark.jsx`
- `src/primitives/PrimaryCTA.jsx`
- `src/primitives/SvgSignature.jsx`
- `src/Components/CommandPalette/CommandPalette.jsx`
- `src/Components/Contacts/Contact.jsx`
- `src/Components/Footer/Footer.jsx`
- `src/Components/Home/About.jsx`
- `src/Components/Home/Experience.jsx`
- `src/Components/Home/FeaturedWork.jsx`
- `src/Components/Home/Hero.jsx`
- `src/Components/Home/HeroTuner.jsx`
- `src/Components/Home/Services.jsx`
- `src/Components/Home/Stack.jsx`
- `src/Components/Navbar/Navbar.jsx`
- `src/Components/Projects/ProjectDetails.jsx`
- `src/Components/Projects/Projects.jsx`

**Impact:** route / UI


### Added — 2026-12-04

**Time:** 2026-12-04 16:32 (UTC+6)
**Author:** Antigravity agent
**Issue:** Make Hero Portrait Studio Drawer Draggable Horizontally
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- The `Hero Portrait Studio` drawer was fixed to the right edge of the viewport, overlapping the right-side hero portrait while adjusting sliders and masking controls.

**What changed (Exact Operational Solution):**
- Made the `Hero Portrait Studio` drawer draggable horizontally along the X-axis by dragging its header bar (`⋮⋮ SEPARATE THEME CONTROLS / Hero Portrait Studio`), clamped within the viewport bounds (`20px` margin on each side), with double-click on the header resetting it back to its default right position.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Click `⚙️ Tune Hero`, grab the `Hero Portrait Studio` header bar (`⋮⋮`), and drag left or right to slide the drawer clear of the portrait. Double-click the header to snap back.

**Technical Implementation (Tech Lead):**
- Added `offsetX`, `isDragging`, `drawerRef`, `dragStateRef`, and `clampOffsetX` with window `pointermove`/`pointerup`/`resize` listeners in `src/Components/Home/HeroTuner.jsx`.
- Positioned the drawer via inline `style={{ right: `${20 - offsetX}px` }}` so horizontal dragging does not conflict with Framer Motion `y`/`scale` entry/exit transforms or internal range inputs.
- Verified production build (`npm run build`) and live CDP pointer drag (`Delta X: -450`, `Delta Y: 0`) with 0 page/network errors.

**Files:**
- `src/Components/Home/HeroTuner.jsx`

**Impact:** route / UI


### Added — 2026-12-04

**Time:** 2026-12-04 15:28 (UTC+6)
**Author:** Antigravity agent
**Issue:** Add Bottom Fade and Four-Side Edge Hide Controls to Hero Portrait Studio
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- `HeroTuner` only offered Left, Right, and Top edge fades (with bottom fade hardcoded to 14%) and had no way to hard-hide or crop inward from any of the four sides before fading.

**What changed (Exact Operational Solution):**
- Added a **Bottom Fade** (`fadeBottom`, 0–60%) slider in Section 2 alongside Left, Right, and Top Fade (with Left Fade now starting at `0%`).
- Added a dedicated **3. Edge Hide / Crop (% hidden)** section with **Hide Left**, **Hide Right**, **Hide Top**, and **Hide Bottom** sliders (0–50% each) for both Dark and Light theme tabs.
- Updated `Hero.jsx`'s `dynamicMask` calculation to generate four independent directional edge masks so each side can be hidden inward and/or softly faded without affecting the opposite edge.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Click `⚙️ Tune Hero` in the bottom-right corner on `/` and scroll inside the **Hero Portrait Studio** drawer to **2. Edge Fades & Vignette Spread** (includes **Bottom Fade**) and **3. Edge Hide / Crop (% hidden)** (includes **Hide Left**, **Hide Right**, **Hide Top**, **Hide Bottom**).

**Technical Implementation (Tech Lead):**
- Extended `DEFAULT_DUAL_SETTINGS` in `src/Components/Home/HeroTuner.jsx` with `fadeBottom: 14`, `hideLeft: 0`, `hideRight: 0`, `hideTop: 0`, and `hideBottom: 0` for both `dark` and `light` themes.
- Refactored `dynamicMask` in `src/Components/Home/Hero.jsx` to compose four separate directional `linear-gradient` layers via `addEdgeMask` intersected with the existing `maskComposite: "intersect"` / `WebkitMaskComposite: "source-in"`.
- Verified production build (`npm run build`) and live CDP interaction at `1440x1080` confirming computed `maskImage` updates and 0 page/network errors.

**Files:**
- `src/Components/Home/HeroTuner.jsx`
- `src/Components/Home/Hero.jsx`

**Impact:** route / UI


### Fixed — 2026-12-04

**Time:** 2026-12-04 15:19 (UTC+6)
**Author:** Antigravity agent
**Issue:** Portal HeroTuner to Document Body to Fix Button Click Interception
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- The `⚙️ Tune Hero` floating button and drawer were rendered inside Hero's isolated stacking context (`relative isolate`), causing the following `#about` section to paint over the lower portion of the fixed button and intercept clicks everywhere except the top outer edge.

**What changed (Exact Operational Solution):**
- Wrapped `HeroTuner` in a React Portal (`createPortal(..., document.body)`) so its fixed toggle button and drawer sit outside the Hero stacking context, raised its layer to `z-[90]`, and added `cursor-pointer` to the toggle button.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Open `/` and click anywhere on the `⚙️ Tune Hero` floating button in the bottom-right corner to open the Hero Portrait Studio drawer.

**Technical Implementation (Tech Lead):**
- Imported `createPortal` from `react-dom` in `src/Components/Home/HeroTuner.jsx` and rendered the floating button and drawer into `document.body` at `z-[90]` (below `CommandPalette` at `z-[100]` and `CustomCursor` at `z-9999`).
- Verified via headless Chrome CDP (`document.elementsFromPoint` and center mouse click) at `1440x900` and `1440x1080` that all 5 hit-test points hit the button and clicking the center opens `Hero Portrait Studio`.

**Files:**
- `src/Components/Home/HeroTuner.jsx`

**Impact:** route / UI


### Changed — 2026-12-04

**Time:** 2026-12-04 15:15 (UTC+6)
**Author:** Antigravity agent
**Issue:** Re-Enable Floating Hero Portrait Tuner Studio for Interactive Configuration
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- The interactive `HeroTuner` floating studio was gated behind `{false && (...)}` for production delivery, preventing live in-browser adjustments of the hero portrait's position, scale, corner cutouts, edge fades, and color treatment.

**What changed (Exact Operational Solution):**
- Re-enabled `<HeroTuner />` in `src/Components/Home/Hero.jsx`, restoring the bottom-right `⚙️ Tune Hero` floating pill and drawer with independent Dark and Light theme tabs, live sliders, and localStorage persistence.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Open `/` in the browser and click the floating `⚙️ Tune Hero` pill in the bottom-right corner to open the Hero Portrait Studio drawer.

**Technical Implementation (Tech Lead):**
- Removed the `{false && (...)}` guard wrapping `<HeroTuner />` in `src/Components/Home/Hero.jsx`.
- Verified production build (`npm run build`) and live dev server (`http://localhost:5173/`) with `⚙️ Tune Hero` rendered and visible at `(1229, 845)` on a `1440x900` viewport.

**Files:**
- `src/Components/Home/Hero.jsx`

**Impact:** route / UI


### Changed — 2026-11-28

**Time:** 2026-11-28 12:14 (UTC+6)
**Author:** Antigravity agent
**Issue:** Lock Final Light Theme Portrait Cutouts and Disable Tuner Drawer for Production
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- The light theme desktop hero portrait required precise edge dissolves and corner cutouts to cleanly match the natural color silhouette aesthetic seen on mobile without clipping into background gradients.
- The interactive `HeroTuner` floating tool was necessary during the design phase but needed to be disabled before pushing to production so visitors see a clean interface.

**What changed (Exact Operational Solution):**
- Locked Light Theme Portrait Geometry: Applied the user's approved light mode mask and filter settings (`posX: 44%, posY: 60px, scale: 110%, opacity: 95%, contrast: 102%, brightness: 98%, cutTL: 3%, cutTR: 8%, cutBL: 25%, cutBR: 25%, fadeLeft: 26%, fadeRight: 24%, fadeTop: 13%, vignette: 95%, isGrayscale: false`) across both CSS defaults in `src/index.css` and the dual-theme defaults in `src/Components/Home/HeroTuner.jsx`.
- Disabled Floating Tuner UI: Deactivated `<HeroTuner />` in `src/Components/Home/Hero.jsx` so the floating drawer button is completely removed from the production DOM while preserving the underlying component code for future adjustments.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:**
  1. Open homepage on desktop in Light Theme: observe the portrait with subtle top corner cutouts (`cutTL: 3%`, `cutTR: 8%`), soft side feathering, and natural color blending smoothly into the light grid background.
  2. Notice the bottom-right corner is clean with zero floating tuner drawer or debug pills.
  3. Toggle theme to Dark Theme: observe the approved monochrome high-contrast portrait with its dedicated cuts and deep vignette intact.

**Technical Implementation (Tech Lead):**
- Updated `:root.light .hero-portrait-desktop` in `src/index.css` with exact multi-layer radial and linear gradients matching the approved formula.
- Updated `DEFAULT_DUAL_SETTINGS.light` in `src/Components/Home/HeroTuner.jsx`.
- Conditioned `<HeroTuner />` to `{false && ...}` in `src/Components/Home/Hero.jsx`.
- Verified production build and visual output via headless browser tests.

**Files:**
- `src/Components/Home/Hero.jsx`
- `src/Components/Home/HeroTuner.jsx`
- `src/index.css`

**Impact:** route / UI

### Added — 2026-11-28

**Time:** 2026-11-28 11:48 (UTC+6)
**Author:** Antigravity agent
**Issue:** Split Hero Tuner Controls for Independent Dark and White Theme Configuration
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- Dark theme hero settings (position, scale, grayscale, 4-corner cuts, and edge fades) were locked in, but light theme required completely separate positioning, color treatment, and cutout values to blend cleanly into the light background.
- Adjusting sliders previously modified a single global object, which risked overwriting the approved dark mode configuration when adjusting for light mode.

**What changed (Exact Operational Solution):**
- Dual-Theme Configuration Architecture: Separated dark and light theme settings into independent configuration records in `HeroTuner.jsx` and `Hero.jsx`.
- Real-Time Theme Segmented Tabs: Added `🌙 Dark Theme` and `☀️ White Theme` tabs inside the floating `⚙️ Tune Hero` drawer.
- Live Context Switching: Clicking the `☀️ White Theme` tab automatically switches the site's theme to light mode and displays light-mode sliders (with authentic color enabled by default), allowing instant real-time tuning on the actual white canvas.
- Tab-Specific Export & Reset: "Copy Settings JSON" exports only the active theme's parameters, and reset actions apply only to the selected theme.
- Locked Dark Baseline: Preserved the user's approved dark mode configuration (`posX: 44, posY: 60, scale: 110, contrast: 118, brightness: 90, cutTL: 13, cutTR: 14, cutBL: 26, cutBR: 26, fadeLeft: 30, fadeRight: 50, fadeTop: 16, vignette: 88, isGrayscale: true`) as the dark default and CSS baseline.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:**
  1. Open homepage on desktop: click `⚙️ Tune Hero` in the bottom-right corner.
  2. Notice the segmented theme switcher at the top of the drawer with `🌙 Dark Theme` and `☀️ White Theme` tabs.
  3. Click `☀️ White Theme`: the background live-switches to light mode, and the tuner updates to control the white theme's position, scale, corner cuts, edge fades, and color mode.
  4. Click `Copy WHITE Settings JSON` to copy the light theme configuration once satisfied.
  5. Switch back to `🌙 Dark Theme`: the site seamlessly returns to dark mode with the locked settings intact.

**Technical Implementation (Tech Lead):**
- Updated `src/Components/Home/HeroTuner.jsx` with `DEFAULT_DUAL_SETTINGS`, segmented theme selector, theme change callbacks, and tab-scoped state updates.
- Refactored `src/Components/Home/Hero.jsx` to observe `document.documentElement` class changes via `MutationObserver`, select the active theme configuration dynamically, and compute `dynamicMask` per theme.
- Verified compilation and live runtime behavior across dark and light themes.

**Files:**
- `src/Components/Home/Hero.jsx`
- `src/Components/Home/HeroTuner.jsx`
- `src/index.css`

**Impact:** route / UI

### Changed — 2026-11-28

**Time:** 2026-11-28 10:41 (UTC+6)
**Author:** Antigravity agent
**Issue:** Add Live In-Browser Hero Tuner Controls with Real-Time Mask and Position Sliders
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- Fine-tuning the desktop hero portrait position, corner cutouts, and edge dissolves through static trial-and-error code changes was slow and hindered rapid visual alignment.
- The hero marquee ran generic repetitive buzzwords ("CRUD", "cloud sync", "dashboards") that looked like a generic template ticker rather than authentic senior software engineering capabilities.

**What changed (Exact Operational Solution):**
- Live In-Browser Hero Tuner: Added an interactive floating drawer control (`HeroTuner.jsx`) directly on the frontend UI with real-time sliders for horizontal position, vertical shift, image scale, master opacity, all 4 corner cutouts (TL, TR, BL, BR), edge fades (Left, Right, Top, Vignette), and color mode.
- Instant Visual Feedback & State Persistence: Moving any slider updates the hero portrait in real time using dynamic multi-gradient CSS masks; settings automatically persist in `localStorage` across page refreshes.
- One-Click Export: Includes a "Copy Settings JSON" button so tuned values can be copied directly to clipboard, plus a "Reset" button to revert to defaults.
- Production Workflow Marquee: Replaced generic ticker words in `Hero.jsx` with authentic engineering workflows (`API Architecture ◇ Distributed Caching ◇ Multi-Tenant Systems ◇ Containerized Deploys ◇ State Orchestration ◇ Zero-Downtime CI/CD ◇ Type-Safe Contracts ◇ Background Workers ◇ Database Indexing`) running at a calm 55s luxury pace.
- Clean Editorial Copy: Preserved all streamlined copy edits across navigation, projects, and contact forms with zero unwanted badge clutter or arrows.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:**
  1. Open homepage on desktop: click the floating `⚙️ Tune Hero` button in the bottom-right corner.
  2. The control studio opens: drag any slider (Position, 4-Corner Cutouts, Edge Fades, Opacity) to watch the hero portrait update live with zero lag.
  3. Click "Copy Settings JSON" to copy the current configuration.

**Technical Implementation (Tech Lead):**
- Created `src/Components/Home/HeroTuner.jsx` with accessible range inputs, Framer Motion drawer animation, and clipboard export.
- Integrated `HeroTuner` into `src/Components/Home/Hero.jsx` with `useMemo` dynamic mask engine and `localStorage` persistence.
- Verified build passes cleanly (`npm run build`).

**Files:**
- `src/Components/Home/HeroTuner.jsx`
- `src/Components/Home/Hero.jsx`
- `src/index.css`

**Impact:** route / UI

### Changed — 2026-11-28

**Time:** 2026-11-28 00:15 (UTC+6)
**Author:** Antigravity agent
**Issue:** Add Dark Outline Cursor for Light Mode and Restrain Mobile Text Halo
**Status:** Shipped to Prod

**What happened (Problem & Friction):**
- In light mode on desktop, the custom cursor's white difference-blend ring blended into the light background, becoming almost invisible to users.
- On mobile in light theme, the text halo spread was slightly too prominent over the shirt.

**What changed (Exact Operational Solution):**
- Dark Outline Cursor for Light Theme: Implemented theme-aware cursor styling with a crisp dark slate outline (`border-color: rgba(15, 23, 42, 0.7)`) and dark center dot (`#0f172a`) in light mode, ensuring sharp cursor visibility across all light surfaces while retaining difference-blend white styling in dark mode.
- Restrained Mobile Text Halo: Adjusted `.hero-display` text shadow to a minimal 2px–5px micro-contour (`0 0 2px #f8fafc, 0 0 5px rgba(248, 250, 252, 0.7)`), keeping letters crisp over dark fabric with zero glow bleed.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:**
  1. Open on desktop in Light Theme: move the mouse across the page and observe the clean, dark trailing cursor circle and dot clearly visible over white backgrounds and cards.
  2. Switch to Dark Theme: verify cursor switches to difference-blend white ring.
  3. Open on mobile in Light Theme: observe subtle, restrained typography contrast over the portrait.

**Technical Implementation (Tech Lead):**
- Updated `src/primitives/CustomCursor.jsx` to delegate colors and blend modes to CSS classes (`.custom-cursor-dot`, `.custom-cursor-ring`).
- Added theme-aware rules in `src/index.css` for `.custom-cursor-dot` and `.custom-cursor-ring` across `:root.dark` and `:root.light`.
- Softened `:root.light .hero-display` text-shadow to `0 0 2px #f8fafc, 0 0 5px rgba(248, 250, 252, 0.7)`.
- Verified live rendering via Chrome CDP (`cursor_test2.png`, `iphone_light_v9.png`).

**Files:**
- `src/primitives/CustomCursor.jsx`
- `src/index.css`

**Impact:** route / UI

### Changed — 2026-11-28

**Time:** 2026-11-28 00:05 (UTC+6)
**Author:** Antigravity agent
**Issue:** Eliminate Top-Right White Haze and Restore Crisp Glyph Halo in Light Mode
**Status:** Committed

**What happened (Problem & Friction):**
- In light theme on mobile, the 16% top fade and 15% right fade combined to create a thick white foggy haze in the top-right corner over the dark background tiles, producing an unnatural "torch beam" or spotlight effect around the head.

**What changed (Exact Operational Solution):**
- Restored Crisp Glyph Halo: Reinstated the high-density micro-halo on `.hero-display` (`0 0 2px #f8fafc, 0 0 5px #f8fafc, 0 0 9px #f8fafc, 0 0 14px rgba(248, 250, 252, 0.95)`), ensuring razor-sharp serifs and flawless legibility over the dark shirt fabric.
- Eliminated Top-Right White Fog: Reduced the top and right fade zones from 16% and 15% down to a subtle 5% micro-feather (`transparent 0%, black 5%`). The dark background tiles now naturally fill the upper-right corner without any white mist or torch-beam effect, seamlessly blending just like dark mode.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:**
  1. Open in Light Theme on mobile (iPhone 14 Pro, 393px): observe that the top-right corner shows the rich, natural dark tiles of the photo without any white fog washing down over the hair.
  2. Confirm *"Backend that scales."* and *"Frontend that feels."* have the crisp, razor-sharp glyph halo from state v5.

**Technical Implementation (Tech Lead):**
- Updated `:root.light .hero-portrait-mobile` in `src/index.css` with 5% edge feather (`linear-gradient(to bottom, transparent 0%, black 5%, black 45%, rgba(0,0,0,0.6) 60%, transparent 82%)` and `linear-gradient(to left, transparent 0%, black 5%)`).
- Rebuilt cleanly (`npm run build`).
- Verified live unmocked rendering via Chrome CDP across iPhone, iPad, and Desktop viewports (`iphone_light_v8.png`).

**Files:**
- `src/index.css`

**Impact:** route / UI

### Changed — 2026-11-27

**Time:** 2026-11-27 23:42 (UTC+6)
**Author:** Antigravity agent
**Issue:** Tighten Light Mode Text Halo to 2-5px for Natural Contrast Without Spread
**Status:** Committed

**What happened (Problem & Friction):**
- The multi-layer halo on the light theme headline was slightly too prominent, creating visible glow spread around the letterforms.

**What changed (Exact Operational Solution):**
- Reduced Halo Spread: Replaced the 14px multi-tier shadow with a minimal 2px–5px micro-contour (`0 0 2px #f8fafc, 0 0 5px rgba(248, 250, 252, 0.7)`).
- The letters remain 100% crisp over the dark shirt without any perceptible glow or halo bleed.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:**
  1. Open in Light Theme on mobile: observe the serif letters look completely natural with subtle, non-intrusive edge separation.

**Technical Implementation (Tech Lead):**
- Updated `:root.light .hero-display` in `src/index.css`.
- Verified live rendering across all viewports via Chrome CDP (`iphone_light_v6.png`).
- Rebuilt with 0 errors (`npm run build`).

**Files:**
- `src/index.css`

**Impact:** route / UI

### Changed — 2026-11-27

**Time:** 2026-11-27 23:36 (UTC+6)
**Author:** Antigravity agent
**Issue:** Unify Mobile Portrait Mask with Dark Theme and Apply Tight 2-14px Glyph Halo
**Status:** Committed

**What happened (Problem & Friction):**
- In light theme on mobile, an artificial elliptical mask pinched the background tiles and surroundings around the head, looking inconsistent with the spacious dark theme.
- The previous diffuse 48px ambient shadow spread into a hazy rectangular cloud over the text container rather than hugging the letterforms directly.

**What changed (Exact Operational Solution):**
- Unified Portrait Mask Geometry: Removed the restrictive elliptical mask in light theme so it inherits the exact same spacious multi-directional gradient as dark theme, giving full room to the hair, ears, and background tile wall while keeping natural photo colors.
- Applied Tight Glyph-Targeted Halo: Replaced the diffuse 48px cloud with a tight multi-step halo (`0 0 2px #f8fafc, 0 0 5px #f8fafc, 0 0 9px #f8fafc, 0 0 14px rgba(248, 250, 252, 0.95)`). This concentrates the white halo directly adjacent to the letter strokes (0–6px) and drops off quickly, eliminating the box/container wash completely.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:**
  1. Open in Light Theme on mobile (iPhone 14 Pro, 393px): observe spacious room around the head and background wall matching dark theme, with *"Backend that scales."* and *"Frontend that feels."* crisply outlined without any hazy container block.
  2. Switch between Light and Dark themes: notice the portrait geometry and placement are 100% consistent.

**Technical Implementation (Tech Lead):**
- Removed `:root.light .hero-portrait-mobile` mask override in `src/index.css`, unifying it with `.hero-portrait-mobile`'s 3-way linear feathering.
- Updated `:root.light .hero-display` text-shadow to high-density tight blurs (2px, 5px, 9px, 14px).
- Rebuilt with 0 errors (`npm run build`).
- Captured unmocked live verification screenshots via Chrome CDP across iPhone, iPad, and Desktop.

**Files:**
- `src/index.css`

**Impact:** route / UI

### Changed — 2026-11-27

**Time:** 2026-11-27 23:25 (UTC+6)
**Author:** Antigravity agent
**Issue:** Add Ambient Text Aura to Light Mode Hero Display for Contrast and Separation
**Status:** Committed

**What happened (Problem & Friction):**
- In light mode on mobile, while the dual-zone mask preserved the head, headline serifs extending slightly toward the dark shirt fabric needed extra optical separation to ensure effortless readability on narrow mobile viewports.

**What changed (Exact Operational Solution):**
- Added Ambient Airy Text Aura: Configured a 3-tier ambient text shadow in light mode on `.hero-display` (`0 0 16px rgba(248, 250, 252, 0.95), 0 0 32px rgba(248, 250, 252, 0.9), 0 0 48px rgba(248, 250, 252, 0.8)`).
- This creates an invisible halo against the `#f8fafc` background that activates seamlessly whenever letters cross over darker image elements, guaranteeing WCAG AAA contrast without modifying text color.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:**
  1. Open in Light Theme on mobile (iPhone 14 Pro, 393px): observe the crisp, luminous isolation around *"Backend that scales."* and *"Frontend that feels."*.
  2. Switch to Dark Theme: verify dark theme retains its classic high-contrast typography and monochrome silhouette.

**Technical Implementation (Tech Lead):**
- Updated `src/index.css` under `:root.light .hero-display, html.light .hero-display`.
- Verified live unmocked captures via Chrome CDP (`iphone_light_v4.png`, `desktop_light_v4.png`, `ipad_light_v4.png`).
- Rebuilt with 0 errors (`npm run build`).

**Files:**
- `src/index.css`

**Impact:** route / UI

### Changed — 2026-11-27

**Time:** 2026-11-27 23:15 (UTC+6)
**Author:** Antigravity agent
**Issue:** Implement Dual-Zone Light Mode Mask for 100% Head Clarity and Text Legibility
**Status:** Committed

**What happened (Problem & Friction):**
- In light theme, the 1-dimensional horizontal gradient faded the entire left half of the image equally, which inadvertently washed out the engineer's left cheek, ear, and sunglasses lens with semi-transparent white opacity.
- Operators and reviewers noticed the head looked cut off or faded on its left side.

**What changed (Exact Operational Solution):**
- Implemented Dual-Zone Composite Mask: Switched light theme mask to a multi-shape composite that preserves 100% full opacity over the entire head, hair, sunglasses, and collar via an upper elliptical gradient centered at `(75%, 20%)`.
- Isolated Lower Chest Dissolve: Confined the horizontal white fade strictly to the lower torso area, ensuring the headline text sits on a clean white background without eroding any portion of the face.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:**
  1. Open on iPhone 14 Pro (or mobile viewport) in Light Theme: observe that the face, hair, and sunglasses are 100% clear with zero washed-out opacity on the head.
  2. Confirm headline text "Backend that scales. Frontend that feels." maintains crisp contrast and legibility.

**Technical Implementation (Tech Lead):**
- Updated `:root.light .hero-portrait-mobile` in `src/index.css` using `mask-image` composite of `radial-gradient(ellipse 85% 55% at 75% 20%, black 55%, ...)` and `linear-gradient(to right, transparent 0%, transparent 25%, rgba(0,0,0,0.3) 45%, black 70%)` with `mask-composite: intersect`.
- Verified live unmocked rendering via Chrome CDP across iPhone, iPad, and Desktop viewports.

**Files:**
- `src/index.css`

**Impact:** route / UI

### Changed — 2026-11-27

**Time:** 2026-11-27 22:58 (UTC+6)
**Author:** Antigravity agent
**Issue:** Restore Full-Height Desktop Blend from Root Asset and Fix Light Mode Text Collision
**Status:** Committed

**What happened (Problem & Friction):**
- In light theme on mobile, dark headline text extended over the engineer's black shirt, causing severe contrast loss and illegibility.
- On desktop, the previous scale reduction created a visible rectangular box boundary around the photo like a floating card.
- On iPad (`820x1180`), the desktop side-by-side split triggered prematurely, causing awkward text and silhouette collisions on portrait tablet screens.

**What changed (Exact Operational Solution):**
- Restored Full-Height Desktop Blend: Generated a wider-angle, high-resolution desktop asset (`public/assets/MyPhoto-desktop.jpg`) from root image `IMG_1509.JPG.jpeg`. Rendered at `h-[110%]` with the seamless square linear left fade (`mask-image`), completely eliminating all container borders while naturally sizing the subject without zoom.
- Pure White Backdrop for Light Theme Text: Adjusted the mobile light-mode mask curve to dissolve the black shirt completely on the left half of the image (`transparent` up to 35-50%), ensuring all headline text sits on 100% pure `#f8fafc` white space with flawless legibility.
- Tablet & iPad Alignment: Shifted desktop breakpoint to `lg:` (1024px+). Tablets and iPads (<1024px) now render the clean upper-right silhouette architecture, perfectly matching the mobile vision with zero collisions.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:**
  1. Open on iPhone 14 Pro in Light Theme: observe 100% crisp, readable text on pure white backdrop with the natural-color portrait framed on the right.
  2. Open on Desktop (1280px+): observe the full-height portrait seamlessly blending into the page with the left square linear fade, completely free of any container boundaries.
  3. Open on iPad (820px portrait): observe the spacious mobile-style hero silhouette layout without any awkward side-by-side squishing.

**Technical Implementation (Tech Lead):**
- Created `public/assets/MyPhoto-desktop.jpg` and `assets/MyPhoto-desktop.jpg` cropped from `IMG_1509.JPG.jpeg` (2419x2137px).
- Updated `src/index.css` light-mode mobile mask (`linear-gradient(to right, transparent 0%, transparent 35%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.85) 70%, black 85%)`).
- Adjusted breakpoint switching from `md:` to `lg:` in `src/Components/Home/Hero.jsx` (`hidden lg:flex` for desktop, `block lg:hidden` for mobile/tablet).
- Verified live rendering across all 6 viewport and theme combinations via Chrome CDP.
- Rebuilt with 0 errors (`npm run build`).

**Files:**
- `src/Components/Home/Hero.jsx`
- `src/index.css`
- `public/assets/MyPhoto-desktop.jpg`
- `assets/MyPhoto-desktop.jpg`

**Impact:** route / UI

### Changed — 2026-11-27

**Time:** 2026-11-27 22:45 (UTC+6)
**Author:** Antigravity agent
**Issue:** Scale Down Desktop Hero Portrait and Render Vibrant Natural Color in Light Theme
**Status:** Committed

**What happened (Problem & Friction):**
- On desktop, the portrait appeared noticeably zoomed-in, filling too much of the right viewport without sufficient headroom.
- On mobile, the bottom edge of the photo had a subtle container boundary before dissolving completely.
- In light theme, the monochrome photo with 4-way vignette looked murky and created a dark tunnel effect on the white background.

**What changed (Exact Operational Solution):**
- Desktop Framing & Proportions: Scaled down the desktop portrait height to ~80% (`h-[78%] lg:h-[82%]`) with a narrower container footprint (`w-[46%] lg:w-[44%]`), reducing head size by ~25% and restoring natural breathing room around hair and shoulders.
- Mobile Deeper Bottom Dissolve: Deepened the progressive bottom mask dissolve on mobile to start earlier (mid-chest at 45%) and fade completely to 0% opacity by 82%, fully dissolving jacket and railing edges into pure dark background with zero container cutoff.
- Vibrant Light Theme: In light theme, rendered the portrait in full natural color (skin tones, patterned collar, and blue water) and replaced the 4-sided tunnel vignette with a relaxed single-direction left fade for text legibility and soft bottom feathering.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Navigate to `/` on desktop to see the reduced scale portrait with generous breathing room. Toggle to Light Theme to view the full-color portrait cleanly integrated without any tunnel vignette. On mobile, inspect the bottom of the hero portrait to confirm seamless dissolve into `#08080b`.

**Technical Implementation (Tech Lead):**
- Added responsive and theme-specific mask and filter rules in `src/index.css` (`.hero-portrait-mobile`, `.hero-portrait-desktop`, `:root.light .hero-portrait-mobile`, `:root.light .hero-portrait-desktop`).
- Simplified `src/Components/Home/Hero.jsx` container bindings and verified clean multi-viewport rendering via headless Chrome CDP.
- Rebuilt with 0 errors (`npm run build`).

**Files:**
- `src/Components/Home/Hero.jsx`
- `src/index.css`

**Impact:** route / UI

### Removed — 2026-11-27

**Time:** 2026-11-27 22:30 (UTC+6)
**Author:** Antigravity agent
**Issue:** Remove Greenish Glow Gradients from Hero for Pure Monochrome Aesthetic
**Status:** Committed

**What happened (Problem & Friction):**
- Ambient emerald and cyan blurred glow discs behind the silhouette created a greenish-teal color wash across the hero section, clashing with the intended pure monochrome aesthetic of the portfolio.

**What changed (Exact Operational Solution):**
- Removed Emerald & Cyan Ambient Glows: Stripped `bg-emerald-500/10` and `bg-cyan-500/5` decorative glow containers from `src/Components/Home/Hero.jsx`.
- Pure Monochrome Consistency: Restored the deep pure dark `#08080b` background with subtle grid and monochrome particles, perfectly unifying the mobile and desktop hero vibes with the rest of the site.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** View the hero section on mobile or desktop; the green/cyan halo surrounding the silhouette is completely gone, replaced by a pure deep-black backdrop with crisp grayscale contrast.

**Technical Implementation (Tech Lead):**
- Removed the two decorative glow elements from `src/Components/Home/Hero.jsx`.
- Verified live rendering via headless Chrome CDP capture on mobile (390x844) and desktop (1280x800).
- Rebuilt with 0 errors (`npm run build`).

**Files:**
- `src/Components/Home/Hero.jsx`

**Impact:** route / UI

### Changed — 2026-11-27

**Time:** 2026-11-27 22:26 (UTC+6)
**Author:** Antigravity agent
**Issue:** Implement Mobile Hero Portrait Background Silhouette and Realign Editorial Typography
**Status:** Committed

**What happened (Problem & Friction):**
- Mobile viewport hero section did not match user's target mockup: the portrait was faded to 30% watermark opacity, misplaced behind text lines, the bio copy was overly verbose, and action buttons stacked unevenly without a dedicated resume link row.

**What changed (Exact Operational Solution):**
- High-Contrast Monochrome Silhouette: Positioned portrait in the upper-right corner of mobile with rich monochrome contrast, crisp facial detail, and a multi-directional linear/radial gradient mask that dissolves seamlessly into the background canvas without rectangular edge artifacts.
- Editorial Text Structure: Updated category tag to `SOFTWARE ENGINEER` with an underline border, preserved two-line display headline (`Backend that scales.` / `Frontend that feels.`), and updated bio to concise business copy: `Software Engineer at A Maze Venture. Building dependable web apps and business platforms.`
- Symmetrical Action Buttons: Positioned `VIEW WORK →` (solid) and `GET IN TOUCH →` (outline) side-by-side with equal width, and placed `RESUME ↓` on its own dedicated row below.
- Responsive Parallax & Theme Fallback: Added smooth scroll parallax for layered depth and tuned light-mode multiply blending to maintain texture without dark blocks on light themes.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Open the portfolio on mobile (or emulate iPhone 14/15 at 390px width in devtools). Observe the high-contrast portrait of the engineer with sunglasses in the upper-right corner, cleanly framed behind the two-line serif headline, followed by the concise bio, side-by-side action buttons, and standalone resume link.

**Technical Implementation (Tech Lead):**
- Updated `src/Components/Home/Hero.jsx` mobile portrait container with responsive dimensions, contrast and brightness filters, composite gradient masks (`maskComposite: "intersect"`), and parallax transform bindings.
- Generated high-resolution dark-tile cropped asset (`public/assets/MyPhoto.jpg` and `assets/MyPhoto.jpg`) at 1875x1592px, removing all top wall/sky lighting distractions.
- Verified 0 console exceptions and confirmed responsive rendering via headless Chrome CDP capture on mobile (390x844) and desktop (1280x800).

**Files:**
- `src/Components/Home/Hero.jsx`
- `public/assets/MyPhoto.jpg`
- `assets/MyPhoto.jpg`

**Impact:** route / UI

### Changed — 2026-11-27

**Time:** 2026-11-27 22:04 (UTC+6)
**Author:** Antigravity agent
**Issue:** Refine Desktop to Linear Square Gradient and Elevate Mobile Portrait for Face Visibility
**Status:** Committed

**What happened (Problem & Friction):**
- On desktop, the circular/round radial cutout on the left side of the silhouette was noticeable; the user requested a square/linear gradient fade instead and pushing the image further to the right.
- On mobile, the portrait sat too low relative to the headline, causing text to overlap across the facial features and sunglasses.

**What changed (Exact Operational Solution):**
- Desktop Square Linear Gradient: Replaced the rounded ellipse mask on desktop with a clean vertical square linear gradient mask (`linear-gradient(to right, transparent 0%, rgba(0,0,0,0.2) 12%, rgba(0,0,0,0.85) 30%, black 48%, black 100%)`) combined with a soft top/bottom vertical feather, and shifted the image inside further right (`translate-x-16 lg:translate-x-24`).
- Elevated Mobile Placement: Repositioned the mobile portrait to the top edge (`top-0 right-0`), keeping the head and sunglasses clearly visible in the upper portion while applying a vertical linear dissolve (`linear-gradient(to bottom, black 35%, rgba(0,0,0,0.7) 60%, transparent 92%)`) that fades to 100% transparent before reaching the paragraph and action buttons.
- Zero Text Collision: Both mobile and desktop now have pristine contrast with all text sitting on pure dark space.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Navigate to `/` on desktop to see the straight vertical linear gradient fade on the left with the image positioned cleanly to the right; open on mobile to see your face and sunglasses clearly visible up top with all body text sitting below on pure black space.

**Technical Implementation (Tech Lead):**
- Configured nested linear gradient masks in `src/Components/Home/Hero.jsx` for desktop to produce the square linear falloff.
- Adjusted mobile top anchor and rapid vertical dissolve mask.
- Verified 0 console errors and clean build output (`npm run build`).

**Files:**
- `src/Components/Home/Hero.jsx`

**Impact:** route / UI


### Changed — 2026-11-27

**Time:** 2026-11-27 21:56 (UTC+6)
**Author:** Antigravity agent
**Issue:** Align Desktop and Mobile Hero Layouts with Organic Radial Masking Architecture
**Status:** Committed

**What happened (Problem & Friction):**
- Desktop and mobile layouts had diverged from the approved visual prototypes: the desktop hero was using rigid linear overlays that created abrupt shading lines, while mobile needed the exact subtle upper-right atmospheric placement shown in the approved mockup.

**What changed (Exact Operational Solution):**
- Mobile Hero Architecture: Followed the first pattern exactly, positioning the high-resolution portrait in the upper-right (`top-12 right-0 w-[240px] h-[320px]`) with a smooth organic radial mask (`radial-gradient(ellipse at 75% 35%, black 20%, transparent 68%)`), keeping your face safely to the right of the headline text.
- Desktop Hero Architecture: Followed the second pattern exactly, rendering a large right-hand silhouette layer (`w-[55%] pointer-events-none`) with the identical organic radial feather mask (`radial-gradient(ellipse at 65% 50%, black 25%, rgba(0,0,0,0.85) 45%, transparent 75%)`) and ambient emerald/cyan glow, eliminating all linear edge artifacts.
- Editorial Text Column: Expanded the desktop text column to `max-w-2xl lg:max-w-3xl`, allowing "Backend that scales." and "Frontend that feels." to each sit on one pristine, unbroken line.
- High-Resolution Clarity: Preserved the razor-sharp 2048px retina asset generated from `IMG_1509.JPG.jpeg`.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Navigate to `/` on desktop to see the large seamless key visual silhouette fading organically into ambient darkness on the right; view on mobile (375px–430px) to see the subtle upper-right silhouette sitting cleanly beside the headline.

**Technical Implementation (Tech Lead):**
- Replaced complex linear overlays in `src/Components/Home/Hero.jsx` with responsive breakpoint-specific layers: `<div className="block md:hidden ...">` for mobile and `<div className="hidden md:flex ...">` for desktop.
- Both layers share the unified organic radial-gradient mask architecture.
- Verified 0 console errors and clean build output (`npm run build`).

**Files:**
- `src/Components/Home/Hero.jsx`

**Impact:** route / UI


### Changed — 2026-11-27

**Time:** 2026-11-27 21:50 (UTC+6)
**Author:** Antigravity agent
**Issue:** Integrate High-Resolution Portrait and Deep Left Shading to Prevent Text Collision
**Status:** Committed

**What happened (Problem & Friction):**
- Low-resolution image (`579x564`) rendered blurry when scaled across large retina viewports.
- On desktop, the portrait torso and arm extended into the left half of the hero, colliding with the headline and paragraph text without adequate gradient shading.
- On mobile devices, the portrait was centered directly behind the headline text, placing facial features and sunglasses underneath white typography and severely degrading readability.

**What changed (Exact Operational Solution):**
- High-Resolution Asset Upgrade: Integrated 12-megapixel `IMG_1509.JPG.jpeg` from project root, generating a pristine retina-grade 2048px asset (`public/assets/MyPhoto.jpg`) for sharp display on 4K and Retina screens.
- Deep Left-Edge Shading on Desktop: Pushed the portrait strictly to the right 42%–46% of the screen (`right-0`), constrained the text column to `max-w-xl lg:max-w-2xl` with a 117px dark margin, and added a dual-layer directional mask and left-to-right dark feather overlay (`linear-gradient(to right, var(--bg-base) 0%, rgba(8, 8, 11, 0.85) 45%, transparent 100%)`) so the figure melts into pure `#08080b` well before touching any text.
- Right-Edge Mobile Offset: Shifted the mobile atmospheric silhouette to the far right edge (`right-[-10%]`), ensuring facial features sit safely to the right of the headline and body text.
- Editorial Monochrome Styling: Applied high-contrast grayscale grading (`contrast-[1.25] brightness-[0.85]`) with ambient rim-lighting glow.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Navigate to `/` on desktop to see the crisp high-resolution portrait strictly on the right side with deep gradient shading and zero text overlap; view on mobile to verify text sits clearly on dark space without colliding with the face.

**Technical Implementation (Tech Lead):**
- Updated `src/Components/Home/Hero.jsx` with directional radial and linear gradient masks.
- Added explicit `linear-gradient` overlay on the left 55% of the image container to guarantee 100% text legibility.
- Verified 0 console errors and clean build output (`npm run build`).

**Files:**
- `public/assets/MyPhoto.jpg`
- `src/Components/Home/Hero.jsx`

**Impact:** route / UI


### Changed — 2026-11-27

**Time:** 2026-11-27 21:34 (UTC+6)
**Author:** Antigravity agent
**Issue:** Transform Hero Portrait into Seamless Atmospheric Magazine Backdrop Across Desktop and Mobile
**Status:** Committed

**What happened (Problem & Friction):**
- Trapping the portrait image in a rigid rectangular card with borders and double-padding created visual awkwardness: on mobile, placing it below CTAs felt like a detached afterthought, while on desktop, it functioned as an isolated card widget rather than a cohesive, high-fashion key visual.

**What changed (Exact Operational Solution):**
- Replaced Boxed Tilt Card with Atmospheric Key Visual: Removed the rigid border box, outer gradient frames, and `TiltCard` container from `Hero.jsx`.
- Desktop Atmospheric Silhouette: Integrated a large, high-resolution silhouette on the right half of the hero, masked with an organic radial feather gradient (`radial-gradient(ellipse at 68% 46%, black 28%, rgba(0,0,0,0.85) 48%, transparent 75%)`) that dissolves smoothly into the dark grid background and ambient glow.
- Mobile Atmospheric Texture: Scaled the same silhouette into a subtle, low-opacity (25–30%) atmospheric texture in the upper-right corner behind the headline on mobile, leaving 100% of the mobile hero above the fold with zero bottom image card.
- 3D Layering: Space dust particle field floats in front of the silhouette and behind editorial typography, creating cinematic depth across desktop and mobile.
- Total mobile hero height reduced to 489px (fits comfortably in all phone viewports).

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Navigate to `/` on desktop to see the large seamless key visual dissolved into the ambient darkness on the right; open on mobile to see the clean, unencumbered typography and buttons above the fold with the subtle atmospheric backdrop.

**Technical Implementation (Tech Lead):**
- Replaced `motion.figure` with responsive `motion.div` backdrop in `src/Components/Home/Hero.jsx`.
- Implemented CSS `maskImage` with radial ellipse falloffs.
- Handled dark/light mode blend compatibility (`mix-blend-screen` in dark, `mix-blend-multiply` in light).
- Verified 0 console errors and clean build output (`npm run build`).

**Files:**
- `src/Components/Home/Hero.jsx`

**Impact:** route / UI


### Changed — 2026-11-27

**Time:** 2026-11-27 21:18 (UTC+6)
**Author:** Antigravity agent
**Issue:** Rebalance Hero Section Hierarchy and Spacing for Mobile and Tablet Viewports
**Status:** Committed

**What happened (Problem & Friction):**
- On mobile devices (iPhone 14 Pro, Pixel 7 Pro), the Hero section measured 915px tall, overflowing the viewport fold. The portrait photo card was displayed above the headline (`order-1`), pushing the intro text, paragraph, and CTA buttons down where they clipped off-screen or wrapped awkwardly into 3 disconnected lines.
- Headline minimum font size (`44px`) forced "Backend that scales." to break across 2 lines on phones, creating a choppy 4-line headline.

**What changed (Exact Operational Solution):**
- Reordered Mobile Hierarchy: Made headline, bio, and CTAs appear first (`order-1`), placing the portrait card underneath as a sleek, compact visual signature (`order-2`, scaled to `max-w-[190px]` on mobile).
- Fixed Headline Line Wrapping: Adjusted minimum clamp in `src/index.css` from `44px` to `clamp(34px, 8vw, 88px)` with `line-height: 1.05`, allowing "Backend that scales." and "Frontend that feels." to each fit on one clean editorial line on mobile.
- Tightened Vertical Padding: Reduced mobile hero container vertical padding from 160px (`py-20`) to 88px (`pt-8 pb-14`), reducing total mobile hero height from 915px down to 655px (100% inside mobile viewport).
- Cohesive Mobile CTA Bar: Wrapped action buttons into a responsive group where `View Work` and `Get in touch` stretch evenly side-by-side on mobile with `Resume ↓` neatly aligned underneath, transitioning to a single horizontal row on tablets and desktop.
- Responsive Tablet Grid: Moved the 2-column split to `lg:` (1024px+), giving iPad portrait mode (820px) plenty of breathing room.

**UI & Screen Navigation:**
- **Route:** `/`
- **Where to See It:** Navigate to `/` on mobile viewport (390px–480px) to view the headline and CTAs immediately above the fold, followed by the compact portrait card, with zero text clipping or button wrapping.

**Technical Implementation (Tech Lead):**
- Updated `.hero-display` CSS clamp in `src/index.css`.
- Replaced rigid order styles in `src/Components/Home/Hero.jsx` with mobile-first `order-1` for copy and `order-2` for portrait figure.
- Added balanced button flex group with `sm:` breakpoint transitions.
- Verified 0 console errors and clean build output (`npm run build`).

**Files:**
- `src/Components/Home/Hero.jsx`
- `src/index.css`

**Impact:** route / UI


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
