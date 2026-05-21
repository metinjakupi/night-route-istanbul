# NightRoute Real Product MVP Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Turn the single-file NightRoute Istanbul prototype into a credible real MVP with maintainable data, source/confidence controls, basic QA, and a deployable public site.

**Architecture:** Keep the first real product as a static web app deployed on GitHub Pages to move fast. Split risky tourist-area content into versioned JSON files, validate them with tests, and keep the UI as a Leaflet frontend that loads structured data. Backend/user accounts/report submission come after the data and trust layer are solid.

**Tech Stack:** HTML/CSS/vanilla JS, Leaflet, OpenStreetMap tiles for prototype, Node.js test scripts, GitHub Pages.

---

## Phase 1: Trustworthy static MVP

### Task 1: Add data schema and validation tests

**Objective:** Define what a real risk area must contain and prevent publishing unsourced/unsafe data.

**Files:**
- Create: `data/areas.json`
- Create: `data/pois.json`
- Create: `data/reports.json`
- Create: `tests/validate-data.test.js`
- Modify: `package.json`

**Acceptance criteria:**
- Every area has id, name, coordinates, score 1-5, confidence, source summary, last_checked, and user-facing advice.
- Tests fail if any area uses absolute language like “dangerous” without qualification.
- Tests fail if any public claim lacks source/confidence metadata.

**Verification:**
- Run: `npm test`
- Expected: all validation tests pass.

### Task 2: Move hardcoded map data out of `index.html`

**Objective:** Make the UI load data from JSON instead of embedded JS arrays.

**Files:**
- Modify: `index.html`
- Read: `data/areas.json`, `data/pois.json`, `data/reports.json`

**Acceptance criteria:**
- Site renders areas, POIs, reports, and route suggestions from JSON.
- If JSON loading fails, UI shows a clear error state.
- GitHub Pages live URL still works.

**Verification:**
- Run: `python3 -m http.server 3000`
- Open: `http://localhost:3000`
- Check browser console: no JS errors.

### Task 3: Add first source-backed Istanbul dataset draft

**Objective:** Replace “sample only” text with explicitly labeled source-backed draft records.

**Files:**
- Modify: `data/areas.json`
- Create: `docs/data-methodology.md`

**Acceptance criteria:**
- Each area has source fields, even if marked `needs_verification`.
- Public UI shows confidence and last checked date.
- Methodology explains scoring and says this is not official crime data.

**Verification:**
- Run: `npm test`
- Read methodology for wording.

### Task 4: Add landing/value sections below the map for SEO

**Objective:** Make the product understandable to visitors and search engines, not just a tool UI.

**Files:**
- Modify: `index.html`

**Acceptance criteria:**
- Mobile page can scroll from map to sections: “How it works”, “What we track”, “Limitations”, “For hotels/hostels”.
- No fake claims or fake testimonials.
- Primary CTA: “Check Taksim at night” / “Open map”.

**Verification:**
- Browser visual check desktop and mobile width.

### Task 5: Add GitHub Actions CI

**Objective:** Run validation on every push.

**Files:**
- Create: `.github/workflows/ci.yml`

**Acceptance criteria:**
- CI runs `npm test` on push.
- GitHub Actions shows passing run.

**Verification:**
- Run: `gh run list --limit 3` after push.

---

## Phase 2: Product validation

### Task 6: Create user research/data collection sheet template

**Objective:** Prepare a repeatable way to collect trustworthy Istanbul safety notes.

**Files:**
- Create: `docs/research-template.md`

**Acceptance criteria:**
- Template includes area, claim, source URL, source type, local reviewer, confidence, last checked date, and user-facing wording.

### Task 7: Add issue templates for data corrections

**Objective:** Let users report incorrect/risky claims safely through GitHub issues before we build a backend.

**Files:**
- Create: `.github/ISSUE_TEMPLATE/data-correction.yml`
- Create: `.github/ISSUE_TEMPLATE/new-risk-signal.yml`

**Acceptance criteria:**
- Templates collect source and prevent defamatory unsupported claims.

---

## Phase 3: Later real backend

Do not build this yet. Build only after Phase 1 data quality is proven.

- Moderated report submission backend
- Admin review dashboard
- Database for areas/reports/sources
- Abuse protection / rate limiting
- Proper tile provider API key
- Optional hotel/hostel embeddable widget
- Optional city expansion beyond Istanbul
