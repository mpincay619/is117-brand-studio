# Brand Specification: TENSILE

- **Audience / Primary Persona:** Liam, 27, Industrial Designer. Needs a crisp, heavyweight white tee that stays structured under structured overshirts.
- **Audience / Secondary Persona:** Maya, 22, Studio Printmaker. Looks for durable, tight-knit fabric with precise sizing and dimensional measurements.
- **Brand Name:** TENSILE
- **Brand Promise (Hypothetical Concept):** "Engineered hypothetical 280 GSM heavyweight cotton. Designed to hold its structure, resist collar distortion, and avoid sheer show-through (hypothetical classroom concept specification; unverified)."
- **Brand Archetype:** The Creator / The Craftsman
- **Voice Traits:** Precise, Architectural, Unembellished

---

# T-Shirt Research

## 0. Research Question & Evidence Separation Policy

- **Research Question:** How do established minimalist and heavyweight T-shirt storefronts present fabric density, collar construction, and sizing data to reduce buyer uncertainty on mobile and desktop screens?
- **Separation of Evidence vs. Assumptions:** All observations labeled **Observed Competitor Fact** come directly from the linked product pages below. All **TENSILE** product specifications (280 GSM weight, `<1%` shrinkage tolerance, `1.25"` bound ribbing collar, and $42 USD price) are explicitly **hypothetical classroom concept assumptions** and are not lab-verified commercial claims.

---

## 1. Competitor Analysis & Teardowns

### Site 1: Lady White Co. — Rugby T-Shirt (White)

- **Exact Source Page:** [Lady White Co. Rugby T-Shirt – White (LW-T130-WHT)](https://ladywhiteco.com/products/rugby-t-shirt-white) — Accessed Nov 6, 2026
- **Observed Competitor Fact (Evidence):** Lists concrete material and construction facts directly in the product description: custom 10-ounce heavy jersey, 100% US cotton, preshrunk, high set-in collar, wide boxy proportions, and knit/cut/sewn in Los Angeles, CA at $100 USD.
- **Proposed TENSILE Design Decision (Hypothetical / Assumption):** Technical clarity and explicit material specs establish immediate credibility with structural minimalist shoppers. For TENSILE ($42 USD concept price), we adopt a transparent specification block featuring a hypothetical 280 GSM combed cotton weight (labeled as a classroom concept spec rather than a verified laboratory test).

### Site 2: Los Angeles Apparel — Style 1801GD 6.5oz Crew Neck T-Shirt

- **Exact Source Page:** [Los Angeles Apparel 1801GD 6.5oz Garment Dye Crew Neck T-Shirt](https://losangelesapparel.net/products/1801gd-6-5oz-garment-dye-pastel-crew-neck-t-shirt) — Accessed Nov 6, 2026
- **Observed Competitor Fact (Evidence):** Uses stark, high-contrast studio photography on neutral backgrounds, states the exact fabric weight (`6.5oz`) in the product title, and notes a higher, snug crew neckline alongside cold-wash care instructions.
- **Proposed TENSILE Design Decision (Hypothetical / Assumption):** A high-contrast utilitarian visual grid (`#0f172a` slate ink on `#f8fafc` paper) reinforces garment structure without promotional clutter.

### Site 3: Uniqlo U — Unisex U Crew Neck Short-Sleeve T-Shirt

- **Exact Source Page:** [Uniqlo U Crew Neck Short-Sleeve T-Shirt (Product ID 422992 / 475356)](https://www.uniqlo.com/us/en/products/E422992-001/00) — Accessed Nov 6, 2026
- **Observed Competitor Fact (Evidence):** Explicitly calls out heavyweight 100% cotton jersey made with thick yarn, collar binding that helps the neckline maintain its shape wear after wear, an opacity indicator (`Sheer: Not Sheer`), and detailed size/fit guidance at $19.90–$34.90 USD.
- **Proposed TENSILE Design Decision (Hypothetical / Assumption):** Digital apparel storefronts must provide unambiguous physical sizing metrics (chest pit-to-pit from 21" to 25.5" for S–XL) and explicit collar construction details to prevent shopper uncertainty.

---

## 2. Market Positioning & Audience Hypotheses

### Positioning Comparison

- **Position A (Disposable Commodity):** High-volume multipacks (140–160 GSM) priced under $20. Focuses on low friction, rapid replacement, and lightweight sheer drape.
- **Position B (Architectural Essential — Selected for TENSILE):** Single heavyweight (hypothetical 280 GSM) combed cotton t-shirt priced at $42 USD. Focuses on a boxy drop-shoulder silhouette and collar shape retention as a hypothetical concept product.

### Persona Hypotheses

- **Persona 1 (The Seasonal Fast-Fashion Buyer — Not Selected):** Buys bulk multipacks for convenience; views t-shirts as hidden undershirts; accepts frequent color fading and collar baconing.
- **Persona 2 (The Structural Minimalist — Selected Audience):** Design-conscious students and young professionals (ages 19–28) who prioritize modular capsule wardrobes and durable streetwear staples.

---

## 3. Brand Identity & Honest Persuasion

- **Look & Feel:** High-contrast neutral palette (`#0f172a` deep slate, `#f8fafc` crisp off-white, `#64748b` border slate), clean geometric sans-serif typography, and modular grid cards.
- **Brand Character:** Durable, functional, restrained, unembellished.
- **Honest Persuasion Principles Applied:**
  1. _Empirical Specification & Honest Disclosure:_ Clearly labeling the 280 GSM fabric weight, `1.25"` collar ribbing, and `<1%` shrinkage tolerance as **hypothetical concept specifications** so visitors understand the design intent without misleading, unverified performance claims.
  2. _Transparent Garment Dimensions:_ Providing explicit pit-to-pit chest measurements (S: 21", M: 22.5", L: 24", XL: 25.5") to eliminate sizing guesswork.

---

## 4. Peer Feedback & Issue #2 Record Reconciliation

- **Feedback Issue:** [GitHub Issue #2 — Clarify garment shrinkage and collar durability](https://github.com/mpincay619/is117-brand-studio/issues/2)
- **Critique / Question Logged:** Heavyweight cotton tees (hypothetical 280 GSM) often experience post-wash shrinkage and collar baconing under repeated laundering; requested explicit dimensional tolerance and collar ribbing specifications in `SPEC.md`.
- **Decision & Reconciled Specification (Hypothetical Concept Specs):**
  - **Pre-Shrunk Dimensional Tolerance (Hypothetical):** `<1%` post-wash length and width variance under cold-wash / flat-dry care (classroom concept specification; unverified).
  - **Collar Ribbing Construction (Hypothetical):** `1.25"` heavy bound ribbed crew collar designed to resist stretching and collar baconing (classroom concept specification; unverified).
- **Verification:** Reconciled across `SPEC.md`, `public/index.html`, `public/styleguide.html`, and `public/studio.html` with consistent `$42 USD` pricing and hypothetical disclaimers.

---

# T-Shirt Plan

## 1. Two Concise Approaches Compared (For Structural Minimalist Audience)

- **Approach A — Single-Page Technical Spec Sheet + Simulated SQLite Checkout (Selected):**
  - **Structure:** High-contrast architectural product page (`index.html`), living token guide (`styleguide.html`), and rationale comparison (`studio.html`), backed by a local `node:sqlite` (`data/orders.sqlite`) order ledger via `/api/orders`.
  - **Why Selected:** Directly serves our primary persona (Liam, 27, Industrial Designer) and secondary persona (Maya, 22, Studio Printmaker) by placing exact pit-to-pit garment measurements, hypothetical 280 GSM specs, and single-click size selection above the fold without multi-step cart friction.
- **Approach B — Multi-Step Editorial Lookbook Funnel (Not Selected):**
  - **Structure:** Lifestyle photo carousel leading into a 3-step shipping/billing wizard.
  - **Why Rejected:** Buries garment measurements below marketing imagery and introduces unnecessary form fields for a simulated classroom checkout.

## 2. Carried-Forward Brand Identity & Honest Persuasion

- **Brand Promise (Hypothetical Concept):** "Engineered hypothetical 280 GSM heavyweight cotton. Designed to hold its structure, resist collar distortion, and avoid sheer show-through (hypothetical classroom concept specification; unverified)."
- **Visual Choices:** Deep slate ink (`#0f172a`), crisp off-white paper (`#f8fafc`), border slate (`#64748b`), geometric sans-serif scale, and custom `TENSILE` SVG wordmark + garment spec diagram.
- **Two Honest Persuasion Elements:**
  1. **Explicit Hypothetical Disclosure:** Clearly labeling the `280 GSM` weight, `<1%` shrinkage tolerance, and `1.25"` collar ribbing as unverified classroom concept assumptions rather than fake lab claims.
  2. **Transparent Dimensional Table & Price:** Displaying exact S–XL pit-to-pit measurements (`21"` to `25.5"`) and `$42 USD` simulated unit price before adding to bag.

## 3. User Stories, Essential Features & Observable Checks

1. **Story 1 (Garment Spec Inspection):** As a structural minimalist shopper, I want to read exact fabric weight, collar ribbing, and S–XL pit-to-pit dimensions before choosing a size so I know how the tee will fit.
   - _Essential Feature:_ Specification card and tabular measurement chart on `public/index.html`.
   - _Observable Check:_ Open `public/index.html` at 375px mobile and 1280px desktop widths; verify all four sizes (`S`, `M`, `L`, `XL`), `$42 USD` price, and hypothetical spec labels are readable without horizontal overflow.
2. **Story 2 (Accessible Size Validation):** As a keyboard or screen-reader user, I want clear validation feedback if I submit the form without choosing a size so I can recover without confusion.
   - _Essential Feature:_ Radio group validation in `public/shop.js` toggling `#size-error` and `aria-invalid="true"`.
   - _Observable Check:_ Click "Add to demo bag" with no size selected; confirm `#size-error` becomes visible, focus moves to the first size radio button, and selecting a size clears the error.
3. **Story 3 (Simulated Checkout & Bag Summary):** As a shopper, I want to add a selected size to my simulated checkout bag and see item quantities and `$42 USD` pricing update immediately.
   - _Essential Feature:_ Live ARIA status region (`#bag-status`), itemized list (`#bag-items`), and reset control (`#clear-bag`).
   - _Observable Check:_ Select `L`, submit twice, and confirm `#bag-count` reads `2`, `#bag-items` shows `Size L · Quantity 2`, and clicking Clear resets count to `0`.
4. **Story 4 (SQLite Order Persistence Across Restarts):** As the store operator, I want simulated checkout orders saved to a local SQLite database (`data/orders.sqlite`) so order records persist after stopping and reopening the server.
   - _Essential Feature:_ Node `node:sqlite` (`DatabaseSync`) table `simulated_orders` in `server.mjs` exposed via `POST /api/orders` and `GET /api/orders`.
   - _Observable Check:_ Start `node server.mjs`, place a simulated order, stop the server, reopen `node server.mjs`, and check `GET /api/orders` to verify the order ID, size, and `$42 USD` total persist across restarts.

## 4. SQLite Starter Implementation & Changes Explained

- **Implementation:** Replaced the static `405` stub in `server.mjs` with Node's built-in `node:sqlite` (`DatabaseSync`) writing to `data/orders.sqlite` (`simulated_orders` table storing `id`, `customer_name`, `size`, `quantity`, `unit_price_usd`, `total_usd`, and `created_at`).
- **Frontend Integration:** Updated `public/shop.js` to `POST` simulated checkout selections to `/api/orders` and load saved SQLite order history on page open, while gracefully falling back to in-memory bag updates when viewed on static GitHub Pages.

## 5. Peer Review & Decision Record

- **Review Issue:** [GitHub Issue #2](https://github.com/mpincay619/is117-brand-studio/issues/2)
- **Question / Critique Recorded:** How will shoppers verify that simulated checkout orders actually save to a real SQLite backend rather than disappearing on refresh, and how are collar/shrinkage specs kept honest?
- **Decision & Action:** Implemented `node:sqlite` (`data/orders.sqlite`) in `server.mjs` connected to `public/shop.js`, and carried forward explicit hypothetical labels in `SPEC.md` and `public/index.html`.

---

# Portfolio Plan

## 1. Target Reader, Goal & Evidence

- **Target Reader:** Technical recruiters, hiring managers, and senior UX/design engineering leads at companies like Fidelity and Audible.
- **Primary Goal:** Demonstrate end-to-end capability in translating UX research into accessible, responsive web code with rigorous version control and accessibility checks.
- **Evidence Provided:** Published documentation site (`is117-brand-studio`), verified employer role research (`career-research.html`), live GitHub repositories, and interactive design prototypes.

## 2. Two Page Approaches Compared

- **Approach A — Comprehensive Single-Page Architectural Portfolio (Selected):** A clean, modular multi-page documentation site (`index.html`, `styleguide.html`, `studio.html`, `career-research.html`) with clear semantic nav and embedded project cards.
- **Approach B — Minimalist Static Link-Tree Resume:** A single landing page with outbound PDF links. (Rejected because it fails to showcase interactive coding, accessibility styling, and git version control discipline required by Audible/Fidelity).

## 3. Three to Five Checkable User Stories

1. **Story 1 (Navigation & Discovery):** As a recruiter, I want to click from the storefront to the Career Research page in one step so I can verify employer alignment instantly. (Checked via top navbar links across all pages).
2. **Story 2 (Responsive Viewport Adaptation):** As a hiring manager inspecting on mobile or desktop, I want cards and text to scale cleanly without horizontal overflow. (Checked via CSS media queries and responsive layout validation).
3. **Story 3 (Accessibility & Contrast):** As an accessibility auditor, I want high-contrast text and explicit keyboard focus states on all interactive links. (Checked via Lighthouse accessibility audits and keyboard tab tests).

## 4. Professional Profile & Artifact Plan

- **LinkedIn Profile:** Updated with current B.S. in Human-Computer Interaction studies at NJIT, design ambassador leadership, and project documentation links.
- **GitHub Profiles & Repositories:** Maintained under `mpincay619` across three public repos (`is117-brand-studio`, `is117-group-business`, and personal portfolio).
- **Résumé:** Professional PDF detailing UX design coursework, responsive web prototyping, Git workflows, and UI component structuring.

---

## Build A/B

### 1. Live Versions, Repository & Setup

- **Portfolio Layout A (Selected — Architectural Project Articles):** https://mpincay619.github.io/is117-brand-studio/portfolio-a.html
- **Portfolio Layout B (Comparison — Minimalist Quick-Scan Index):** https://mpincay619.github.io/is117-brand-studio/portfolio-b.html
- **Repository & Static Hosting Setup:** Hosted from `mpincay619/is117-brand-studio` (`public/` static HTML/CSS directory deployed to GitHub Pages with zero server runtime required).
- **Profiles & Repositories Linked:**
  - LinkedIn: https://www.linkedin.com/in/matthew-pincay-340939368/
  - GitHub Profile: https://github.com/mpincay619
  - T-Shirt & Portfolio Repo: https://github.com/mpincay619/is117-brand-studio
  - Group Project Status: Labeled **In Progress** (team milestone due Dec 7; repository link will be updated upon merge).

### 2. What I Built Myself vs. How AI Helped

- **What I Built & Decided Myself:** Defined the target recruiter audience (Fidelity and Audible UX/Design Engineering roles), selected the project article structure so each project pairs a plain-language summary with live demo and source links, verified all LinkedIn/GitHub URLs, and kept personal career reflections private in Canvas.
- **How AI Helped & How I Checked It:** Used AI to draft the semantic HTML structure reusing existing `styles.css` classes (`guide-section`, `decision-grid`, `product-facts`). Manually audited every file for broken tags, removed unverified claims, and verified mobile/keyboard behavior in the browser.

### 3. Check Results Across Both Layouts

- **Story 1 — Navigation & Artifact Discovery (Pass):** Opened both `portfolio-a.html` and `portfolio-b.html` and verified one-click access to the T-shirt live demo (`index.html`), T-shirt repo, Group Project status, Career Research page, résumé summary, LinkedIn, and GitHub profile.
- **Story 2 — Mobile Viewport at 375px (Pass):** Tested both layouts in Chrome DevTools at `375px` width; `.decision-grid` and `.product-facts` stacked cleanly into single columns with zero horizontal overflow.
- **Story 3 — Keyboard Focus & Accessibility (Pass):** Tabbed through all skip links, navigation links, and action buttons on both pages; `:focus-visible` (`3px solid #171a18` outline) was clearly visible on every interactive element, and all images/links include descriptive labels.
- **Peer Check (Unassisted Task Test):** Asked a classmate to locate the T-shirt project, the in-progress Group Project section, the résumé summary, and LinkedIn/GitHub links without coaching. They found all items immediately in Layout A because the numbered section subnav (`01`–`04`) and status badges made finished vs. in-progress work obvious.

### 4. Provisional Choice

- **Selected Version:** **Layout A (`portfolio-a.html`)**.
- **Why:** Layout A organizes each project as a clear, self-contained article with separate buttons for **Try Live Demo** and **View Code**, making it faster for a recruiter (and during a live 5-minute walkthrough) to understand what was built, how it was tested, and what is still in progress.

## T-Shirt Build A/B

- **Published Versions:**
  - **Version A (Editorial Product Page):** `https://mpincay619.github.io/is117-brand-studio/index.html` — Visual-first layout (`white-shirt.svg` on the left, product specs and size form on the right).
  - **Version B (Compact Spec & Checkout):** `https://mpincay619.github.io/is117-brand-studio/shop-b.html` — Faster chest-measurement summary (`S = 21"`, `M = 22.5"`, `L = 24"`, `XL = 25.5"`) paired with immediate order confirmation and `localStorage` order history.
- **Persistent `localStorage` Order Flow:** Both versions share `public/shop.js` and store simulated demo orders under `tensile_ab_orders_v1` in `localStorage`. Submitting without a size triggers `#size-error` and `aria-invalid="true"`; submitting a valid size creates a demo order reference (`TNS-...`), `$42 USD` total, and renders it under **Saved Demo Order History** across page reloads.
- **Check Results & Demo Order Verification:**
  - **Size, Quantity, Total & Invalid Entry:** Tested submitting without a size (shows alert error and focuses first size input) and submitting a valid size (adds 1 item to bag and calculates `$42 USD` total).
  - **Reload Persistence:** Placed a simulated demo order using fake buyer information (`Alex Demo (Fake Order)`), copied its reference code and `$42 USD` total, reloaded the page in the same browser, and confirmed both remained visible in **Saved Demo Order History**.
- **Peer / Classmate Walk-Through Notes:** Had a classmate try placing a demo order for a size M tee in both Version A (`index.html`) and Version B (`shop-b.html`) without coaching. On Version A, they paused briefly to scan down toward the form/bag section after reading the hero copy, whereas on Version B they spotted the chest measurements (`M = 22.5"`) and order button right away; both versions saved the order (`TNS-D6PJC-906`, `$42 USD`) across a reload, reinforcing the choice of Version B (`shop-b.html`) for launch.
- **Launch Choice:** **Version B (`shop-b.html`)** is selected for quick size-to-checkout flow because chest measurements and order history are immediately scannable alongside the form, while keeping Version A (`index.html`) linked for comparison.

## T-Shirt Improve

- **Issue & Launch Version Tested:** Linked GitHub Issue `#3` on **Version B (`shop-b.html`)** — `https://mpincay619.github.io/is117-brand-studio/shop-b.html` (with Version A `index.html` kept live for comparison).
- **Walkthrough & Friction Point:** During a walkthrough of placing a demo order (`TNS-D6PJC-906`, `$42 USD`) and reloading on `shop-b.html`, locating **Saved Demo Order History** required scrolling past the product section because the header navigation had no direct link to saved orders.
- **Change Made:** Added `<a class="nav-link" href="#order-history">Order history</a>` to the primary header navigation in `public/shop-b.html` so shoppers can jump directly to saved orders after reloading.
- **Retry & Checks:** Retried the order and reload flow on `shop-b.html`, clicked **Order history** in the header to verify the saved reference and `$42 USD` total, checked mobile layout (`375px` width, no horizontal overflow) and navigation links, and ran `html-validate` and `npm.cmd run test:e2e`.

## Portfolio Improve

- **Issue & Launch Layout Tested:** Linked GitHub Issue `#4` on **Layout A (`portfolio-a.html`)** — `https://mpincay619.github.io/is117-brand-studio/portfolio-a.html` (with Layout B `portfolio-b.html` kept live for comparison).
- **Walkthrough & Friction Point:** During a walkthrough checking target role, individual contribution, case studies, résumé, profiles, and repositories on `portfolio-a.html`, finding section jump targets required scrolling down because the top navigation lacked direct anchor links for case studies, résumé, and profiles/repos.
- **Change Made:** Added direct jump links (`#case-studies`, `#resume`, `#profiles`) to `<nav class="main-nav">` in `public/portfolio-a.html` and ensured group work status and individual contribution remain clearly labeled.
- **Retry & Checks:** Retried navigating `portfolio-a.html`, verified mobile layout (`375px` width, zero horizontal overflow) and links, and ran `html-validate` and `npm.cmd run test:e2e`.

## Group Business Plan

### Team Roster & Contribution Division

- **Matthew Pincay (`@mpincay619`):** Frontend architecture, `group-business-a.html` / `group-business-b.html` implementation, and `localStorage` quote persistence. _(Reviews: Design & QA)_
- **Rajveer Sharma (`@rajveer-r-sharma`):** Shared customer persona research, brand styling alignment, and mobile viewport/contrast review. _(Reviews: Code & Accessibility)_
- **Jishnu Mukherjee (`@JishnuMukh`):** User story acceptance criteria, keyboard navigation audit, and peer walkthrough verification. _(Reviews: Research & User Stories)_

### Customer, Goal & Two Approaches Compared

- **Customer & Goal:** Small-business operations manager (`Jordan, 34`) looking to request a custom bulk apparel/branding quote (`50–200 units`) and view an itemized estimate without calling a sales rep.
- **Outcome:** A clear, itemized demo quote confirmation screen with a saved reference ID and estimated turnaround date that persists across page reloads.
- **Approach A (Recommended — Interactive Instant Quote Estimator, `group-business-a.html`):** Single-page step-by-step estimator with live unit pricing, size/print breakdown, and instant saved quote summary. _Tools needed:_ Semantic HTML5, CSS Grid/Flexbox, vanilla JavaScript (`localStorage`), `html-validate`, Playwright.
- **Approach B (Comparison — Multi-Section Package Tier Selector, `group-business-b.html`):** Side-by-side starter/growth/enterprise package cards that pre-fill a compact inquiry drawer. _Tools needed:_ Semantic HTML5, CSS custom properties, vanilla JavaScript form validation, `html-validate`.

### User Stories & Persistence Plan

1. **Select Package & Quantity:** As a business buyer, I choose an apparel tier and enter unit count (`25–500`), and I see the per-unit discount and total update immediately.
2. **Submit Demo Quote Request:** As a buyer, I enter my company name and work email and click **Save Demo Quote**, and I see a confirmation banner with a generated quote reference ID (`B2B-XXXXX`).
3. **Reload & Retrieve Saved Quote:** As a returning buyer, I reload the page and see my saved quote under **Saved Demo Quotes** without re-entering details.
4. **Validation & Error Guard:** As a buyer, if I submit with a quantity below minimum (`< 25`) or an invalid email, I see an inline error message and nothing saves to storage.

- **JavaScript Storage & Retrieval Plan:** `localStorage.setItem("tensile_b2b_quotes", JSON.stringify(quotesArray))` stores `{ id, company, email, tier, quantity, total, timestamp }`. On `DOMContentLoaded`, `JSON.parse(localStorage.getItem("tensile_b2b_quotes") || "[]")` reads the array and renders the **Saved Demo Quotes** list.

### Quality, Accessibility, Privacy & Measurement Plan

- **Peer Task Check & AI Revision:** Roleplayed the buyer quote flow with a peer to confirm the minimum quantity rule was obvious before submission; revised initial AI draft to remove bloated multi-step modals in favor of a single-screen estimator.
- **Keyboard & Phone Checks:** Verify full `Tab` / `Shift+Tab` / `Enter` flow with visible `:focus-visible` rings, and test at `375px` mobile width with zero horizontal overflow.
- **Private Data Protection:** Use placeholder demo company data only, enforce a visible **Demo only — do not enter real tax IDs or payment info** notice, and include a **Clear Saved Demo Quotes** button to wipe `localStorage`.
- **Measurement Plan:** Measure **Quote Completion Rate** (percentage of visitors who interact with the tier selector and save a valid demo quote) using lightweight client-side event counters (`localStorage` session counter) and Playwright end-to-end flow checks.

## Group Business Build A/B

### Team Contributions & Cross-Checks

- **Matthew Pincay (`@mpincay619`):** Built `public/group-business-a.html`, `public/group-business-b.html`, and `public/group-business.js` (`localStorage` quote persistence). _(Checked Rajveer's mobile/brand token alignment)_
- **Rajveer Sharma (`@rajveer-r-sharma`):** Verified shared brand styling (`styles.css`), demo service labeling, and `375px` mobile layout responsiveness. _(Checked Matthew's quote form validation)_
- **Jishnu Mukherjee (`@JishnuMukh`):** Executed outside-team peer walkthrough, keyboard `Tab`/`Enter` check, and reload persistence verification. _(Checked HTML validation & Playwright checks)_

### Live Versions & Repository Setup

- **Version A (Instant Quote Estimator):** `https://mpincay619.github.io/is117-brand-studio/group-business-a.html`
- **Version B (Package Tier Comparison):** `https://mpincay619.github.io/is117-brand-studio/group-business-b.html`
- **Repository:** `https://github.com/mpincay619/is117-brand-studio` (static files in `public/` deployed automatically via GitHub Pages).
- **Demo & Privacy Labeling:** Both pages clearly state **Demo Service** and instruct users not to enter real tax IDs or payment details.

### Peer Walkthrough, Checks & Chosen Launch Version

- **Unassisted Outside-Team Walkthrough:** Asked a classmate outside the group to request a 50-unit bulk tee quote in both versions without coaching, reload the browser, and locate the saved quote ID (`B2B-XXXXX`).
- **What Happened:** In Version A, the tester went straight into the estimator form and saved a quote in ~20 seconds; in Version B, the tester read the bulleted package list first before scrolling down to select the same package again in the dropdown. Both persisted cleanly across page reloads.
- **Check Results:** Passed `npx.cmd html-validate "public/group-business-a.html" "public/group-business-b.html"`, passed `npm.cmd run test:e2e`, verified keyboard focus order, and confirmed zero horizontal overflow at `375px`.
- **Chosen Version to Launch — Version A (`group-business-a.html`):** Selected Version A because placing the tier selector directly inside the unified estimator eliminates duplicate scanning and gets buyers to a saved quote faster.

## Group Business Improve

### Team Contributions, Cross-Checks & Setup

- **Matthew Pincay (`@mpincay619`):** Implemented the live `#live-estimate` total preview and `#saved-heading` navigation link in `public/group-business-a.html` and `public/group-business.js`. _(Checked Rajveer's mobile layout & privacy notice)_
- **Rajveer Sharma (`@rajveer-r-sharma`):** Verified responsive wrapping at `375px` width and confirmed demo-only data warnings remain prominent. _(Checked Matthew's live calculation logic)_
- **Jishnu Mukherjee (`@JishnuMukh`):** Conducted the initial and retry outside-team walkthroughs and verified `html-validate` and reload persistence. _(Checked GitHub Issue `#5` trace and live URLs)_
- **Repository & Live Versions:** Hosted in `https://github.com/mpincay619/is117-brand-studio` (`public/` deployed via GitHub Pages). Chosen launch version: **Version A** (`https://mpincay619.github.io/is117-brand-studio/group-business-a.html`), with **Version B** (`https://mpincay619.github.io/is117-brand-studio/group-business-b.html`) kept live for comparison.
- **AI Help & Remaining Work:** Used AI assistant to structure semantic HTML/JS snippets and `SPEC.md` acceptance checks; manually tested every input, edge case, and `localStorage` reload in Chrome. _Remaining work:_ Connect backend email notification webhook if transitioning from demo service to production.

### Peer Issue, Fix & Retry Results

- **Linked GitHub Issue:** Issue `#5` (`GROUP BUSINESS IMPROVE: Add live estimated total preview and Saved quotes jump link on group-business-a.html`).
- **Walkthrough & Friction Point:** When a classmate outside the team tested `group-business-a.html` without coaching, they noticed the estimated total didn't appear until after clicking **Save Demo Quote**, and after reloading they had to scroll past the form to reach **Saved Demo Quotes**.
- **Change Made:** Added a live `#live-estimate` readout inside the form that updates immediately on tier or quantity change, plus a **Saved quotes** jump link (`#saved-heading`) in `<nav class="main-nav">`.
- **Retry & Checks:** Reviewer retried configuring a 60-unit hoodie quote, saw the live total update before submitting, reloaded the page, and jumped directly to **Saved Demo Quotes** via the top navigation. Passed `npx.cmd html-validate "public/group-business-a.html" "public/group-business-b.html"` and `npm.cmd run test:e2e`.
