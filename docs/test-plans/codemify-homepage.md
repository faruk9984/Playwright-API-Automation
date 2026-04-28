# Codemify Homepage — Test Plan

## Scope
- Page: Codemify homepage (`https://codemify.com/`)
- Includes: page load, header/navigation, hero & CTAs, footer, forms (if present), images, links, accessibility, responsiveness, basic performance.

## Environment
- Browsers: Chromium, Firefox, WebKit.
- Viewports: Desktop (1366x768), Tablet (768x1024), Mobile (375x812).
- Network: Normal; optionally Slow 3G for perf profiling.
- Tools: Playwright, `axe-core` (or `axe-playwright`), Lighthouse/WebPageTest for performance.

## Test Types
- Smoke: page loads with no JS errors.
- Functional: navigation links, CTA actions, forms.
- Accessibility: ARIA attributes, keyboard navigation, contrast.
- Responsiveness: layout across breakpoints.
- Performance: FCP, LCP, TTI baselines.
- Regression: critical flows after changes.

## High-Level Acceptance Criteria
- Homepage loads (HTTP 200) and renders the main content.
- No critical JS errors in console during load.
- Primary CTAs work and navigate correctly.
- No critical/serious accessibility violations (automated).
- No broken internal links.

## Priority Test Cases (Manual + Automatable)

- **Load Home (Smoke)**
  1. Steps: Open homepage.
  2. Expected: Page loads, no console errors.
  3. Priority: High.
  4. Automatable: Yes (Playwright).

- **Title & Meta**
  1. Steps: Check `<title>` and meta description.
  2. Expected: Title contains product name; meta description exists.
  3. Priority: High.

- **Header & Navigation**
  1. Steps: Verify logo visible; click primary nav items.
  2. Expected: Navigation or scroll to section.
  3. Priority: High.

- **Primary CTA(s)**
  1. Steps: Click hero CTA(s).
  2. Expected: Navigate to expected page/modal or open external link.
  3. Priority: High.

- **Footer Links**
  1. Steps: Click footer links (privacy, terms, social).
  2. Expected: Links resolve (no 4xx/5xx).
  3. Priority: Medium.

- **Contact/Subscribe Form (if present)**
  1. Steps: Submit valid and invalid inputs.
  2. Expected: Validation errors for invalid inputs; success for valid.
  3. Priority: High.

- **Accessibility Quick Scan**
  1. Steps: Run `axe` scan and keyboard-only navigation checks.
  2. Expected: No critical/serious violations.
  3. Priority: High.

- **Responsive Layouts**
  1. Steps: Test mobile/tablet/desktop viewports; check menu and hero.
  2. Expected: No overlapping elements; menu usable on mobile.
  3. Priority: High.

- **Broken Links & Resources**
  1. Steps: Crawl links/assets on the page.
  2. Expected: No 4xx/5xx responses for primary links/resources.
  3. Priority: Medium.

- **Performance Baseline**
  1. Steps: Capture LCP/FCP via Lighthouse or Playwright trace.
  2. Expected: Document baseline metrics for comparison.
  3. Priority: Medium.

## Test Data / Inputs
- Valid/invalid email addresses for subscribe forms.
- Typical user input values for form fields.
- List of external domains for link validation.

## Automation Recommendations
- Place tests under `tests/` (e.g., `tests/home.spec.ts`).
- Use Playwright Test for automation:
  - Run all tests: `npx playwright test`
  - Run specific file: `npx playwright test tests/home.spec.ts`
  - Run by name: `npx playwright test -g "loads without JS errors (smoke)"`
- Accessibility:
  - Install `axe-core` (`npm i -D axe-core`) and inject it into pages or use `axe-playwright`.
- Performance:
  - Use Lighthouse or Playwright tracing + `lighthouse` for scripted runs.

## Reporting & Bug Template
- Include: environment, browser, viewport, step-by-step repro, screenshots, console logs, HAR/trace where available.
- Severity levels: Critical / High / Medium / Low.
- Use Playwright HTML report (`npx playwright show-report`) and attach Lighthouse results for perf issues.

## Exploratory Charters
- Keyboard-only navigation: ensure primary interactions are reachable.
- Image audit: find images missing `alt` attributes.
- CTA audit: verify CTAs lead to intended domains.

---

*Generated: 2025-12-08*
