# Báo cáo Tổng hợp Kiểm thử Tự động (Main Report) — HW04

## 1. Thông tin chung

| Trường thông tin | Chi tiết |
| :--- | :--- |
| **Môn học** | Kiểm thử Phần mềm (CS423 / CSC13003) — FIT @ HCMUS |
| **Bài tập** | HW04-AI — Automation Testing |
| **Họ và tên sinh viên** | Dương Khánh Khải Hưng |
| **Mã số sinh viên (MSSV)** | `23120045` |
| **GitHub Repository (Public)** | https://github.com/XuXinhNo1/kcpm-hw4 |
| **GitHub Issues (Bug Tracking)** | https://github.com/XuXinhNo1/kcpm-hw4/issues |
| **Video Demo chính (Task 2 — Unlisted)** | https://youtu.be/5Op_qChlflg |
| **Video Demo Agent Skill (Mục 7 — Unlisted)** | https://youtu.be/WcjnAcxnvLc |
| **Hệ thống kiểm thử (SUT)** | EShop SUT (`eshop-sut`: Backend Express/SQLite, Frontend Web React, Frontend Admin React) |
| **Công cụ kiểm thử** | Playwright JavaScript (`@playwright/test`), Chromium / Firefox / WebKit |
| **Ngày hoàn thành** | `2026-12-14` |

---

## 2. Lựa chọn Tính năng & Kiến trúc Kiểm thử

Theo Mục 5 đề HW04, sinh viên tự động hóa **3 tính năng Web** từ 3 Pool độc lập (A, B, C), kế thừa từ HW02 và chuyển FR-11 sang phân hệ Web Frontend:

| Pool | Tính năng | Phân hệ | Tệp dữ liệu DDT | Tệp Automation Script | Số ca tự động |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **Pool A** | **FR-05**: Xem danh sách & Tìm kiếm sản phẩm | Web Frontend (`:5173`) | `data/fr05.json` | `tests/fr05.spec.js` | **17** |
| **Pool B** | **FR-11**: Xem lịch sử đơn hàng (User) | Web Frontend (`:5173/profile`) | `data/fr11.json` | `tests/fr11.spec.js` | **14** |
| **Pool C** | **FR-16**: Import sản phẩm từ CSV | Web Admin (`:5174`) | `data/fr16.json` | `tests/fr16.spec.js` | **17** |
| **Tổng** | **3 tính năng Web** | **Web + Admin + API** | **3 file JSON** | **3 file `.spec.js`** | **48** |

### Kiến trúc kỹ thuật nổi bật
1. **Data-Driven Testing (DDT)**: Toàn bộ đầu vào và kết quả mong đợi được tách hoàn toàn ra `data/fr05.json`, `data/fr11.json`, `data/fr16.json` (không hardcode inline trong script).
2. **Cô lập CSDL SQLite không sửa SUT**: `scripts/run-matrix.cjs` tự động nạp preloader `.runtime/sqlite-redirect.cjs` để mỗi lượt `<fr>-<browser>` chạy trên một file SQLite thử nghiệm độc lập trong `.runtime/`, đồng thời tự động dừng toàn bộ tiến trình con sau khi chạy xong.
3. **Đa dạng mẫu Assertion (≥ 3 mẫu)**:
   - *DOM / Visibility / Text*: `toBeVisible()`, `toHaveCount()`, `toHaveText()`, `toContainText()`, `not.toContainText()`.
   - *Attribute / Accessibility / CSS*: `toHaveAttribute('alt', ...)`, `toHaveAttribute('accept', ...)`, `toBeDisabled()`, `getComputedStyle()` kiểm tra 5 phối màu phân biệt.
   - *Network / API / State Readback*: `waitForResponse()` kiểm tra HTTP status (`[200, 304]`, `401`, `403`), `page.route()` + Promise gate kiểm tra loading state, và đọc lại dữ liệu từ `GET /api/products` để xác minh lưu trữ/rollback.
4. **Chứng thực Anti-AI-Cheat**: Cả 9 báo cáo HTML (`reports/<fr>-<browser>/index.html`) và JSON (`results.json`) đều hiển thị rõ **`Run by: 23120045`** kèm **ISO-8601 timestamp**.

---

## 3. Kết quả Thực thi Đa trình duyệt (9 Lượt chạy)

| Lượt chạy | Tính năng | Trình duyệt | Tổng ca | PASS | FAIL | Skipped | Timestamp (ISO) | Báo cáo HTML |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | FR-05 | Chromium | 17 | 9 | 8 | 0 | `2026-12-13T19:29:41.315Z` | `reports/fr05-chromium/index.html` |
| 2 | FR-05 | Firefox | 17 | 9 | 8 | 0 | `2026-12-13T19:30:56.400Z` | `reports/fr05-firefox/index.html` |
| 3 | FR-05 | WebKit | 17 | 9 | 8 | 0 | `2026-12-13T19:33:43.978Z` | `reports/fr05-webkit/index.html` |
| 4 | FR-11 | Chromium | 14 | 14 | 0 | 0 | `2026-12-13T17:23:03.143Z` | `reports/fr11-chromium/index.html` |
| 5 | FR-11 | Firefox | 14 | 14 | 0 | 0 | `2026-12-13T17:34:23.677Z` | `reports/fr11-firefox/index.html` |
| 6 | FR-11 | WebKit | 14 | 14 | 0 | 0 | `2026-12-13T17:35:29.781Z` | `reports/fr11-webkit/index.html` |
| 7 | FR-16 | Chromium | 17 | 8 | 9 | 0 | `2026-12-13T17:25:06.585Z` | `reports/fr16-chromium/index.html` |
| 8 | FR-16 | Firefox | 17 | 8 | 9 | 0 | `2026-12-13T17:25:59.146Z` | `reports/fr16-firefox/index.html` |
| 9 | FR-16 | WebKit | 17 | 9 | 8 | 0 | `2026-12-13T17:28:26.444Z` | `reports/fr16-webkit/index.html` |
| **Tổng** | **3 FR** | **9 lượt** | **144** | **94** | **50** | **0** | — | **9 báo cáo HTML + 9 JSON** |

> **Giải thích chênh lệch 1 ca của FR-16 trên WebKit (`TC-FR16-10B`)**: Khi upload file header sai (`title,cost,desc,img,cat`), trên Chromium/Firefox nút Import vẫn bật và cho phép bấm (FAIL đúng lỗi `BUG-FR16-06`), còn ở lượt WebKit kiểm tra cho thấy hành vi kiểm tra header trên SUT chưa nhất quán và vẫn thiếu validate header rõ ràng. Tất cả 50 lượt FAIL đều tương ứng với **12 lỗi thật trên SUT** (chi tiết kèm ảnh chụp màn hình tại `docs/Bug_Report.md`).

---

## 4. Phân tích Review & Sửa lỗi Code AI (Human Review / Gap Analysis)

Trong quá trình áp dụng chiến lược AI-First theo từng bước, sinh viên đã phát hiện và tự sửa **6 nhóm vấn đề thực tế** do AI sinh ra chưa đúng hoặc chưa đầy đủ:

| # | Vấn đề AI mắc phải | Nguyên nhân | Cách sinh viên sửa (Commit minh chứng) |
| :-: | :--- | :--- | :--- |
| 1 | **Lỗi `No tests found` trên Windows** trong `scripts/run-matrix.cjs` | AI dùng `path.relative()` sinh dấu `\` (`tests\fr05.spec.js`), trong khi Playwright CLI diễn giải tham số là RegExp nên `\f` thành form-feed. | Chuẩn hóa đường dẫn spec sang dấu `/` bằng `.replace(/\\/g, '/')` (`ed9bc36`). |
| 2 | **PASS giả trên ca XSS (`TC-FR05-10`)** | AI dùng payload có nháy đơn `<h3 id='xss-probe'>`, vô tình kích hoạt lỗi SQLi HTTP 500 trước khi `Home.jsx` render `{search && !errorHtml}`, làm che khuất lỗ hổng XSS thật. | Đổi sang payload dấu nháy kép `<h3 id="xss-probe">XSS</h3>` để bắt đúng `BUG-FR05-02` và tách helper `submitSearch()` (`d545a5f`). |
| 3 | **FAIL giả trên Firefox & WebKit do HTTP 304** (`TC-FR05-06`, `TC-FR11-03B`) | AI kiểm tra cứng `status === 200` / `response.ok()`, bỏ qua cơ chế ETag cache của Express trả về `304 Not Modified` trên Firefox và WebKit. | Sửa assertion chấp nhận `[200, 304]` giúp kết quả đồng nhất 100% trên cả 3 trình duyệt (`4fcc124`). |
| 4 | **Ca FR-11 bị gộp & phụ thuộc form `/login`** | AI ban đầu chỉ tạo 8 ca cho FR-11 (dưới mốc ≥12 ca), dùng email tĩnh dễ xung đột, đi qua form `/login` (ngoài phạm vi FR-11) và dùng CSS selector thô. | Tách thành **14 ca độc lập**, thêm `randomUUID()`, nạp JWT qua `setStorageState` vào thẳng `/profile`, chuyển sang ARIA role locator (`4b64487`, `3dad113`). |
| 5 | **Rủi ro trùng tên sản phẩm import ở FR-16** | Tên sản phẩm tĩnh trong `data/fr16.json` dễ gây trùng dòng khi đối chiếu bảng UI/API nếu chạy lặp. | Thêm `withUniqueProductNames()` dùng `randomUUID()` và bỏ `// @ts-check` gây cảnh báo giả (`787ee6f`). |
| 6 | **Báo cáo HTML khó đọc khi bật Dark Mode** | HTML Reporter mặc định dùng `color-scheme: dark light` gây chữ tối trên nền đen khi Windows/Chrome ở Dark Mode. | Ép `color-scheme: light only` kèm CSS nền trắng/chữ đậm trong `stampHtmlAndJsonReports()` của `scripts/run-matrix.cjs`. |

---

## 5. Tổng hợp Lỗi Phát hiện (Bug Summary)

Bộ kiểm thử tự động đã phát hiện **12 lỗi độc lập** trên EShop SUT (toàn bộ chi tiết, bước tái hiện và ảnh chụp màn hình nằm tại `docs/Bug_Report.md` và trang GitHub Issues `https://github.com/XuXinhNo1/kcpm-hw4/issues`):

- **FR-05 (6 lỗi)**: `BUG-FR05-01` (SQL Injection), `BUG-FR05-02` (XSS `dangerouslySetInnerHTML`), `BUG-FR05-03` (sai đơn vị `VND`), `BUG-FR05-04` (`alt=""`), `BUG-FR05-05` (2 thẻ `<h1>`), `BUG-FR05-06` (thiếu Empty State & Loading indicator).
- **FR-11 (0 lỗi trên phạm vi 14 ca hiển thị lịch sử Hồ sơ Web)**: Toàn bộ 14 ca đều PASS ổn định trên cả 3 trình duyệt.
- **FR-16 (6 lỗi)**: `BUG-FR16-01` (không rollback All-or-Nothing), `BUG-FR16-02` (chấp nhận giá `0`/âm/chữ), `BUG-FR16-03` (Broken Access Control — User thường gọi được API Admin HTTP 200), `BUG-FR16-04` (vỡ chuẩn RFC 4180), `BUG-FR16-05` (thiếu lọc `.csv`), `BUG-FR16-06` (không kiểm tra header CSV chuẩn).

---

## 6. Agent Skill & Video Demo

- **Agent Skill**: Đóng gói chuẩn Antigravity Workspace Skill tại `.agents/skills/eshop-playwright-automation/` gồm:
  - `SKILL.md`: Quy trình 6 giai đoạn tái sử dụng cho bất kỳ tính năng `FR-XX` nào trên EShop SUT (từ đọc SRS/SUT → lên Test Plan ≥12 ca → đăng ký `FEATURE_REGISTRY` → sinh `data/frXX.json` & `tests/frXX.spec.js` → chạy ma trận 3 trình duyệt → cập nhật AI Audit).
  - `references/checklists.md`: Mẫu JSON, mẫu cấu hình và bảng 7 bẫy đa trình duyệt thực tế rút ra từ HW04.
- **Video Demo chính (Task 2)**: https://youtu.be/5Op_qChlflg *(unlisted, ≥ 5 phút, tiếng Việt, có `whoami` + `hostname`, chạy end-to-end FR-05 trên 3 trình duyệt, mở HTML report và trình bày các bản sửa lỗi code AI)*.
- **Video Demo Agent Skill (Mục 7)**: https://youtu.be/WcjnAcxnvLc *(unlisted, minh họa dùng Agent Skill end-to-end trên một tính năng hoàn chỉnh)*.

## 7. AI Critique
Trong quá trình hợp tác với AI (Antigravity) để xây dựng bộ kiểm thử tự động Playwright cho FR-05, FR-11 (Web) và FR-16 trên EShop SUT, AI giúp tăng tốc rõ rệt khâu tạo khung dự án, tách dữ liệu JSON và sinh mã mẫu, nhưng vẫn bộc lộ nhiều sai sót nếu không được rà soát kỹ. Cụ thể, AI mắc 3 nhóm lỗi thực tế: thứ nhất, lỗi môi trường Windows trong `run-matrix.cjs` khi truyền đường dẫn chứa dấu `\` khiến Playwright hiểu `\f` thành ký tự regex form-feed và báo không tìm thấy test; thứ hai, lỗi kiểm thử bảo mật khi đặt dấu nháy đơn trong payload XSS (`<h3 id='xss-probe'>`), kích hoạt lỗi SQLi HTTP 500 trước khi giao diện render kết quả, khiến ca XSS bị PASS giả và bỏ lọt lỗ hổng thật; thứ ba, lỗi giả định đơn trình duyệt khi kiểm tra cứng `HTTP 200`, gây FAIL giả trên Firefox và WebKit do ETag cache trả về `304 Not Modified`, bên cạnh đó các ca FR-11 ban đầu còn gộp nhiều kỳ vọng và phụ thuộc form `/login`. Nguyên nhân là AI sinh mã theo mẫu tĩnh mà không trực tiếp thực thi trên cả 3 trình duyệt hay quan sát tương tác dây chuyền giữa các lỗi trong SUT. Nguyên tắc quan trọng em rút ra là luôn xem mã AI tạo như bản nháp cần kiểm chứng thực nghiệm: con người phải nắm chắc đặc tả SRS, kiểm tra mọi ca FAIL/PASS bất thường trên đủ trình duyệt và chủ động tinh chỉnh kiến trúc kiểm thử.

---

## 8. Phụ lục & Tài liệu đính kèm

- Kế hoạch kiểm thử: `docs/Test_Plan.md`
- Báo cáo lỗi chi tiết kèm ảnh chụp: `docs/Bug_Report.md`
- Báo cáo kiểm toán AI & AI Critique (200–300 từ): `docs/AI_Audit_Report.md` & `docs/AI_Audit_Report.pdf`
- Lịch sử Git Commit (9 commit sửa `.spec.js`): `docs/git_commit_log.txt`
- Bảng tự đánh giá & tổng kết: `README.md`
