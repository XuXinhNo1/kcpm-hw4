# Reference Checklists — EShop Playwright Automation

## 1. Feature Registry Entry (`scripts/run-matrix.cjs`)

When adding a new feature `frXX` (for example `fr07`), register it in `FEATURE_REGISTRY`:

```js
fr07: {
  code: 'FR-07',
  needsWeb: true,
  needsAdmin: false,
  specPattern: /^fr07([-.].*)?\.spec\.js$/i,
},
```

- Pool A & Pool B features (`FR-01` → `FR-11`): `needsWeb: true, needsAdmin: false`
- Pool C features (`FR-12` → `FR-19`): `needsWeb: false, needsAdmin: true` (set `needsWeb: true` only if the test also verifies storefront UI)

---

## 2. Data-Driven JSON Skeleton (`data/frXX.json`)

```json
{
  "feature": "FR-XX",
  "credentials": {
    "user": { "email": "test@eshop.com", "password": "Test1234!" },
    "admin": { "email": "admin@eshop.com", "password": "Admin123!" }
  },
  "positiveCases": [
    {
      "id": "TC-FRXX-01",
      "title": "Mô tả ca kiểm thử theo SRS",
      "input": {},
      "expected": {}
    }
  ],
  "negativeCases": [],
  "boundaryCases": [],
  "securityCases": []
}
```

---

## 3. Cross-Browser & SUT Pitfalls Checklist

| Pitfall | Symptom | Fix |
| :--- | :--- | :--- |
| **Windows path backslash** | `Error: No tests found` when passing `tests\frXX.spec.js` to Playwright CLI | Normalize with `.replace(/\\/g, '/')` in `run-matrix.cjs` |
| **Express ETag HTTP 304** | `response.ok()` or `status() === 200` fails on Firefox/WebKit on repeated `GET` | Assert `expect([200, 304]).toContain(response.status())` |
| **Locale thousand separator** | `toLocaleString()` outputs `,` in Chromium vs `.` in vi-VN locale | Match currency regex with `[.,]` (e.g., `30[.,]000[.,]000\s?₫`) |
| **Single-quote XSS masked by SQLi** | Payload with `'` triggers SQLite 500 before XSS renders | Use double-quoted HTML probe (`<h3 id="xss-probe">XSS</h3>`) |
| **Loading state route hang** | Test hangs on teardown if loading assertion fails while route is paused | Always call `releaseRequest()` and `page.unroute(...)` inside `finally` |
| **Row ID prefix collision** | `filter({ hasText: '#1' })` matches `#10`, `#11` | Filter with `page.getByRole('cell', { name: '#1', exact: true })` |
| **Unescaped `|` in Markdown tables** | Breaks columns in `docs/AI_Audit_Report.md` | Write `A` và `B` instead of `A|B` inside table cells |

---

## 4. HW04 Verification Checklist Before Submission

- [ ] ≥ 12 automated test cases per feature in `tests/frXX.spec.js`
- [ ] All test data externalized in `data/frXX.json` (no inline hardcoded arrays)
- [ ] ≥ 3 distinct Playwright assertion patterns used
- [ ] Executed across all 3 browsers (`chromium`, `firefox`, `webkit`) via `npm test -- <MSSV> frXX`
- [ ] Real HTML & JSON reports present in `reports/frXX-<browser>/` showing `Run by: <MSSV>` and ISO timestamp
- [ ] Genuine SUT failures logged with screenshots in `docs/Bug_Report.md` and GitHub Issues
- [ ] `docs/AI_Audit_Report.md` updated with verbatim prompt, timestamp, output, verdict, reasoning, and fix
- [ ] ≥ 8 meaningful Git commits modifying `tests/*.spec.js`
