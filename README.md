# HW04 — Automation Testing on EShop SUT

- **Sinh viên**: Dương Khánh Khải Hưng — **MSSV**: `23120045`
- **Môn học**: Kiểm thử Phần mềm (CS423 / CSC13003) — FIT @ HCMUS
- **GitHub Repository (Public)**: https://github.com/XuXinhNo1/kcpm-hw4
- **GitHub Issues**: https://github.com/XuXinhNo1/kcpm-hw4/issues
- **Video Demo chính (Task 2)**: https://youtu.be/5Op_qChlflg
- **Video Demo Agent Skill (Mục 7)**: https://youtu.be/WcjnAcxnvLc

---

## 1. Bảng Tổng kết Kiểm thử (Test Summary Report)

| Chỉ tiêu | Giá trị |
| :--- | :--- |
| **Số tính năng tự động hóa** | **3** (`FR-05` Pool A, `FR-11 Web` Pool B, `FR-16` Pool C) |
| **Số test case đã tự động hóa** | **48** (`FR-05`: 17 ca, `FR-11`: 14 ca, `FR-16`: 17 ca — tất cả ≥ 12 ca/FR) |
| **Số lượt chạy trình duyệt** | **9** (`Chromium`, `Firefox`, `WebKit` × 3 tính năng) |
| **Tổng số lượt thực thi test case** | **144** (`48 × 3 trình duyệt`) |
| **Số lượt thực thi PASS** | **94** (`FR-05`: 27, `FR-11`: 42, `FR-16`: 25) |
| **Số lượt thực thi FAIL** | **50** (`FR-05`: 24, `FR-11`: 0, `FR-16`: 26 — phản ánh lỗi thật trên SUT) |
| **Số lỗi độc lập (Bugs) phát hiện** | **12** (`FR-05`: 6 lỗi, `FR-11`: 0 lỗi, `FR-16`: 6 lỗi — xem `Bug_Report.md`) |
| **Số Git commit sửa file `.spec.js`** | **9** (vượt mốc tối thiểu 8 commit — xem `git_commit_log.txt`) |
| **Video Demo chính (Unlisted)** | https://youtu.be/5Op_qChlflg |
| **Video Demo Agent Skill (Unlisted)** | https://youtu.be/WcjnAcxnvLc |

### Chi tiết theo từng lượt trình duyệt

| Tính năng | Chromium | Firefox | WebKit | Thư mục báo cáo HTML & JSON |
| :--- | :---: | :---: | :---: | :--- |
| **FR-05** (17 ca) | 9 PASS / 8 FAIL | 9 PASS / 8 FAIL | 9 PASS / 8 FAIL | `reports/fr05-{chromium,firefox,webkit}/` |
| **FR-11** (14 ca) | 14 PASS / 0 FAIL | 14 PASS / 0 FAIL | 14 PASS / 0 FAIL | `reports/fr11-{chromium,firefox,webkit}/` |
| **FR-16** (17 ca) | 8 PASS / 9 FAIL | 8 PASS / 9 FAIL | 9 PASS / 8 FAIL | `reports/fr16-{chromium,firefox,webkit}/` |

---

## 2. Bảng Tự Đánh Giá (Self-Assessment Table — HW04 Section 15)

| No. | Criteria | Grade | Self-Assessed Grade | Minh chứng & Ghi chú |
| :---: | :--- | :---: | :---: | :--- |
| 1 | Task 1 - Feature A (FR-05) | 25 | **25** | 17 ca DDT (`data/fr05.json`, `tests/fr05.spec.js`), chạy 3 trình duyệt đồng nhất, bắt đủ 6 lỗi thật (SQLi, XSS, VND, `alt`, `h1`, Empty/Loading), sửa payload XSS & HTTP 304. |
| 1 | Task 1 - Feature B (FR-11 Web) | 25 | **25** | 14 ca độc lập (`data/fr11.json`, `tests/fr11.spec.js`), tái cấu trúc dùng `randomUUID`, `setStorageState`, ARIA role locator, PASS 14/14 trên cả 3 trình duyệt. |
| 1 | Task 1 - Feature C (FR-16) | 25 | **25** | 17 ca DDT (`data/fr16.json`, `tests/fr16.spec.js`), kiểm tra RFC 4180, rollback All-or-Nothing, validation giá/header/file và RBAC 403/401, bắt đủ 6 lỗi thật. |
| 2 | Task 2 — Demo video | 15 | **15** | Video Unlisted tiếng Việt ≥ 5 phút (https://youtu.be/5Op_qChlflg), có `whoami` + `hostname`, chạy end-to-end 3 trình duyệt, mở HTML report và trình bày các lỗi AI đã sửa. |
| 3 | Agent Skills | 10 | **10** | Đóng gói chuẩn Antigravity tại `.agents/skills/eshop-playwright-automation/` (`SKILL.md` + `references/checklists.md`) kèm video demo end-to-end (https://youtu.be/WcjnAcxnvLc). |
| | **Total** | **100** | **100** | Đủ 9 báo cáo HTML/JSON (`Run by: 23120045` + ISO timestamp), 9 commit `.spec.js`, đầy đủ báo cáo Markdown + PDF. |

---

## 3. Hướng dẫn Chạy Nhanh

```powershell
# 1. Cài dependencies và 3 trình duyệt Playwright (Chromium, Firefox, WebKit)
npm install
npm run install:browsers

# 2. Chạy toàn bộ ma trận 9 lượt (tự khởi động SUT với SQLite cô lập và tự dừng sau khi chạy)
npm test -- 23120045

# 3. Hoặc chạy riêng từng tính năng / trình duyệt
npm test -- 23120045 fr05
npm test -- 23120045 fr11 chromium
npm test -- 23120045 fr16
```

---

## 4. Cấu trúc Thư mục Nộp bài

- `README.md` — Bảng tổng kết kiểm thử, bảng tự đánh giá (Self-Assessment) và hướng dẫn chạy
- `Main_Report.md` & `Main_Report.pdf` — Báo cáo chính (kết quả 9 lượt chạy, Review / Gap Analysis, tổng hợp lỗi, Agent Skill & video)
- `AI_Audit_Report.md` & `AI_Audit_Report.pdf` — Nhật ký kiểm toán AI (13 Artifact) và bảng tổng hợp độ chính xác
- `AI_Critique.md` & `AI_Critique.pdf` — Đoạn phê bình AI (267 từ, theo Mục 10 HW04)
- `Bug_Report.md` & `Bug_Report.pdf` — Báo cáo chi tiết 12 lỗi độc lập kèm minh chứng ảnh chụp màn hình
- `screenshots/` — 11 ảnh chụp màn hình minh chứng lỗi cho `Bug_Report` và GitHub Issues
- `git_commit_log.txt` — Lịch sử Git commit đầy đủ (9 commit sửa file `.spec.js`)
- `repository_link.md` & `youtube_links.md` — Đường dẫn GitHub repo công khai và 2 video YouTube Unlisted
- `docs/Test_Plan.md` — Kế hoạch kiểm thử chi tiết cho FR-05, FR-11 (Web) và FR-16
- `tests/` — 3 bộ kiểm thử Playwright JS (`fr05.spec.js`, `fr11.spec.js`, `fr16.spec.js`)
- `data/` — 3 tệp dữ liệu DDT (`fr05.json`, `fr11.json`, `fr16.json`)
- `scripts/` — `install-browsers.cjs`, `run-matrix.cjs`
- `playwright.config.js`, `package.json`, `package-lock.json` — Cấu hình Playwright đa trình duyệt (Chromium, Firefox, WebKit)
- `reports/` — 9 báo cáo HTML & JSON thật (`reports/fr{05,11,16}-{chromium,firefox,webkit}/`) hiển thị `Run by: 23120045` và ISO timestamp
- `.agents/skills/eshop-playwright-automation/` — Agent Skill tái sử dụng (`SKILL.md` và `references/checklists.md`)
