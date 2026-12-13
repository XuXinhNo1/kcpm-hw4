---
name: eshop-playwright-automation
description: >-
  End-to-end Playwright JavaScript automation testing workflow for any EShop SUT
  functional requirement (FR-XX). Use this skill whenever the user asks to create,
  design, implement, or run data-driven multi-browser (Chromium, Firefox, WebKit)
  automation tests for an EShop FR — for example: "Dựa vào skill, tạo automation
  test cho FR-XX".
---

# EShop Playwright Automation Skill

Follow this 6-phase workflow whenever asked to build and run Playwright JavaScript automation tests for an EShop SUT functional requirement (`FR-XX`).

For templates, assertion patterns, and known cross-browser pitfalls, consult [references/checklists.md](./references/checklists.md).

---

## Phase 1 — Requirement & SUT Discovery

1. Read the SRS section for the target `FR-XX` in `eshop-sut/README.md`, along with any cross-cutting requirements (FR-10 State Machine, FR-12 Access Control, FR-21–FR-24 GUI Standards, SEC-01–SEC-07).
2. Inspect the relevant SUT source files to understand exact routes, form controls, DOM elements, and backend endpoints:
   - Web Frontend (`http://localhost:5173`): `eshop-sut/frontend-web/src/pages/`
   - Web Admin (`http://localhost:5174`): `eshop-sut/frontend-admin/src/App.jsx`
   - Backend API (`http://localhost:3000`): `eshop-sut/backend/server.js`, `eshop-sut/backend/database.js`
3. **Strict Oracle Rule**: Expected results MUST come from `eshop-sut/README.md`. Never weaken assertions to make a genuine SUT bug pass.

---

## Phase 2 — Test Plan Design & Approval Gate

1. Add a section for `FR-XX` in `docs/Test_Plan.md` containing **at least 12 functional test cases** (target 14) covering Positive, Negative, Boundary/Edge, Security, and UI/Accessibility cases.
2. Every test case row must include:
   - `ID` (e.g., `TC-FRXX-01`)
   - `Phân loại`
   - `Yêu cầu` (linked to SRS)
   - `Dữ liệu đầu vào`
   - `Kết quả mong đợi`
3. Log the planning interaction in `docs/AI_Audit_Report.md` (Tool, timestamp, verbatim prompt, output summary).
4. **Approval Gate**: If the user did not explicitly request full unattended execution, pause after updating `docs/Test_Plan.md` for user review before writing scripts.

---

## Phase 3 — Harness & Matrix Runner Registration

1. Verify the automation harness exists (`package.json`, `playwright.config.js`, `scripts/run-matrix.cjs`).
2. Check `FEATURE_REGISTRY` in `scripts/run-matrix.cjs`. If `frXX` is not yet registered, add it with:
   - `code: 'FR-XX'`
   - `needsWeb`: `true` if targeting `http://localhost:5173`
   - `needsAdmin`: `true` if targeting `http://localhost:5174`
   - `specPattern`: `/^frXX([-.].*)?\.spec\.js$/i`
3. Keep `scripts/run-matrix.cjs` isolating SQLite per `<fr>-<browser>` cell under `.runtime/` and normalizing spec paths to POSIX `/` on Windows.

---

## Phase 4 — Data-Driven Script Implementation

1. Create `data/frXX.json` storing **all** test inputs and expected values (no hardcoded inline test arrays inside `.spec.js`).
2. Create `tests/frXX.spec.js` in plain JavaScript (do not add `// @ts-check` unless `@types/node` and `jsconfig.json` are configured):
   - Load data via `require('../data/frXX.json')`.
   - Use Playwright semantic locators (`getByRole`, `getByPlaceholder`, `getByText`) and exact row filters (`getByRole('cell', { name: exactText, exact: true })`).
   - Use **at least 3 distinct assertion patterns**:
     1. DOM visibility / count / exact text (`toBeVisible`, `toHaveCount`, `toHaveText`, `toContainText`)
     2. Attributes / disabled state / computed CSS (`toHaveAttribute`, `toBeDisabled`, `getComputedStyle`)
     3. Network / API status & DB readback (`response.status()`, JSON body readback)
   - Apply isolation & stability rules from [references/checklists.md](./references/checklists.md):
     - Use `randomUUID()` for dynamically created emails or product names.
     - Use `page.context().setStorageState(...)` to inject JWT tokens when login UI is outside the target FR.
     - Accept HTTP `[200, 304]` for repeated `GET` requests (Express ETag caching on Firefox/WebKit).
     - Match locale-sensitive numbers with `[.,]` (e.g., `30[.,]000[.,]000\s?₫`).
     - Hold loading requests with `page.route` + Promise gate and always release in `finally` (never `waitForTimeout`).
3. Validate syntax before running:
   ```powershell
   node -e "JSON.parse(require('fs').readFileSync('data/frXX.json','utf8')); console.log('JSON OK')"
   node --check tests/frXX.spec.js
   ```

---

## Phase 5 — Multi-Browser Execution & Verification

1. Run a fast smoke check on Chromium first:
   ```powershell
   npm test -- <MSSV> frXX chromium
   ```
2. Review any failures:
   - If caused by a script issue (flaky wait, wrong locator, HTTP 304, locale separator), fix the script and re-run.
   - If caused by a genuine SUT defect, keep the assertion strict per SRS.
3. Run the full **3-browser matrix** (`chromium`, `firefox`, `webkit`):
   ```powershell
   npm test -- <MSSV> frXX
   ```
4. Verify all 3 report directories exist and contain real outputs:
   - `reports/frXX-chromium/index.html` & `results.json`
   - `reports/frXX-firefox/index.html` & `results.json`
   - `reports/frXX-webkit/index.html` & `results.json`
   - Confirm each report visibly displays `Run by: <MSSV>` and an ISO-8601 timestamp.

---

## Phase 6 — Audit Trail, Bug Summary & Handoff

1. Update `docs/AI_Audit_Report.md` with Tool, timestamp, verbatim prompt, AI output, Verdict, Reasoning, and Student Fix. Never leave unescaped `|` characters inside Markdown table cells.
2. Summarize results in a clear table across Chromium, Firefox, and WebKit, separating PASS cases from genuine SUT defects (referencing screenshot evidence under `reports/frXX-<browser>/data/`).
3. Provide exact `git add` / `git commit` commands (committing `data/frXX.json`, `tests/frXX.spec.js`, `docs/Test_Plan.md`, `docs/AI_Audit_Report.md` — excluding `eshop-sut/`, `.runtime/`, `test-results/`, `*.zip`, and `reports/*/trace/`).
