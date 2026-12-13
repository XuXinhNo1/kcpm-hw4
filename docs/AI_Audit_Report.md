# AI Audit Report — HW04: Automation Testing
---

## 1. Thông tin Sinh viên & Tuyên bố Sử dụng AI

| Trường thông tin | Giá trị |
| :--- | :--- |
| **Họ và tên sinh viên** | Dương Khánh Khải Hưng |
| **Mã số sinh viên (MSSV)** | `23120045` |
| **Lớp / Khóa** | CS423 / CSC13003 — Kiểm thử phần mềm (AI-Augmented 2026) |
| **Mã bài tập** | HW04-AI (Automation Testing) |
| **Ngày bắt đầu ghi nhận** | 2026-12-13 |
| **Sử dụng công cụ AI?** | `[x] Yes`  `[ ] No` |
| **Công cụ AI sử dụng** | Antigravity (Google Deepmind AI Coding Assistant) |

**Tuyên bố bắt buộc (HW04 Section 9):**
> *"I use AI tools for the following tasks: designing the functional test plan for FR-05, FR-11 (Web), and FR-16, scaffolding data-driven Playwright automation scripts, and structuring documentation templates. Every AI-generated artifact is reviewed, verified against the SUT and SRS, and refined by me."*

---

## 2. Quy ước Ghi nhận Nhật ký (Audit Log Schema)

Mỗi tương tác với AI được lưu thành một **Artifact** theo cấu trúc chuẩn gồm đầy đủ:
1. **Artifact ID & Giai đoạn**: Định danh duy nhất và bước công việc (Thiết kế Test Plan / Sinh Script FR-05 / Sinh Script FR-11 / Sinh Script FR-16 / Tinh chỉnh & Sửa lỗi).
2. **Công cụ AI (Tool)**: Tên công cụ/mô hình AI được sử dụng.
3. **Thời điểm (Date & Time)**: Ngày giờ thực tế theo định dạng ISO-8601 (`YYYY-MM-DD HH:mm (UTC+7)`).
4. **Prompt (Nguyên văn)**: Dán nguyên văn câu lệnh người dùng gửi cho AI (không diễn giải lại).
5. **Đầu ra của AI (AI Output)**: Tóm tắt hoặc trích nguyên văn sản phẩm AI tạo ra kèm đường dẫn tệp tương ứng.
6. **Đánh giá kiểm toán (Verdict)**: `VALID` / `INVALID` / `INCOMPLETE` *(do sinh viên tự đánh giá sau khi rà soát)*.
7. **Lập luận (Reasoning — ISTQB / SRS / RFC)**: Căn cứ đánh giá theo chuẩn ISTQB, đặc tả SRS (`eshop-sut/README.md`), hoặc chuẩn kỹ thuật (RFC 4180, OWASP, WCAG).
8. **Chỉnh sửa của sinh viên (Student Fix)**: Ghi rõ những điểm sinh viên đã sửa/bổ sung so với đầu ra gốc của AI.

---

## 3. Bảng Nhật ký Kiểm toán AI (Audit Table)

| Artifact | Công cụ & Thời điểm | Prompt (Nguyên văn) | Đầu ra của AI (AI Output) | Đánh giá (Verdict) | Lập luận (ISTQB / SRS / RFC) | Chỉnh sửa của sinh viên (Student Fix) |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| **Artifact #1**<br>*(Thiết kế Test Plan & Cấu trúc AI Audit Report)* | **Tool:** Antigravity<br>**Time:** `2026-12-13 21:40 (UTC+7)` | `"Đọc 2026.HW04.Automation Testing_En.pdf, Main_Report_HW2.pdf và đặc tả trong eshop-sut/README.md. Tôi dự kiến làm FR-05, FR-11 trên web và FR-16. Tạo /docs/Test_Plan.md với ít nhất 12 ca chức năng cho mỗi FR. Mỗi ca có ID, yêu cầu, dữ liệu đầu vào và kết quả mong đợi. Tạo docs/AI_Audit_Report.md với cấu trúc lưu công cụ, thời điểm, prompt và đầu ra. Dừng sau phần thiết kế để tôi duyệt trước khi viết script."` | Tạo 2 tệp:<br>1. `docs/Test_Plan.md`: Thiết kế 42 ca kiểm thử chức năng (14 ca cho FR-05, 14 ca cho FR-11 Web, 14 ca cho FR-16) kèm phân loại, dữ liệu đầu vào, kết quả mong đợi theo SRS và chiến lược DDT/multi-browser.<br>2. `docs/AI_Audit_Report.md`: Khung nhật ký kiểm toán AI bám sát mẫu `[AI-02]` và HW04 Section 9–10. | *(Chờ sinh viên duyệt)* | *(Sinh viên điền sau khi duyệt: đối chiếu `eshop-sut/README.md`, ISTQB FL §4.2–4.3, RFC 4180)* | *(Sinh viên điền các điều chỉnh nếu có trước khi chuyển sang bước viết script)* |
| **Artifact #2**<br>*(Khung dự án Playwright & Matrix Runner)* | **Tool:** Antigravity<br>**Time:** `2026-12-13 22:03 (UTC+7)` | `"Tạo package.json, .gitignore, playwright.config.js, scripts/install-browsers.cjs và scripts/run-matrix.cjs. Dùng Playwright JavaScript với Chromium, Firefox và WebKit. Runner nhận npm test -- <MSSV> [tính năng] [trình duyệt], khởi động SUT cục bộ với SQLite thử nghiệm riêng và tự dừng dịch vụ sau khi chạy. Cho phép chạy riêng FR-05 ngay cả khi FR-11 và FR-16 chưa có tệp dữ liệu. Mỗi lượt xuất HTML và JSON thật dưới reports/<fr>-<browser>/. Report hiện Run by: <MSSV> và timestamp ISO. Bỏ qua node_modules, .runtime, test-results và ZIP trong Git. Tạo khung trước, chưa viết ca kiểm thử."` | Tạo khung dự án Playwright JS gồm:<br>1. `package.json`: script `install:browsers`, `test` (`run-matrix.cjs`), dependency `@playwright/test`.<br>2. `.gitignore`: bỏ qua `node_modules/`, `.runtime/`, `test-results/`, `*.zip`.<br>3. `playwright.config.js`: 3 project (`chromium`, `firefox`, `webkit`), HTML + JSON reporter, metadata `Run by: <MSSV>` & ISO timestamp.<br>4. `scripts/install-browsers.cjs`: cài đặt 3 trình duyệt Playwright.<br>5. `scripts/run-matrix.cjs`: tự động khởi động SUT với SQLite cô lập trong `.runtime/`, chỉ kiểm tra spec của tính năng được chọn, xuất HTML & JSON vào `reports/<fr>-<browser>/`, gắn banner `Run by: <MSSV>` + ISO timestamp và tự dừng toàn bộ tiến trình con sau khi chạy. | *(Chờ sinh viên duyệt)* | *(Sinh viên điền sau khi rà soát thực thi và cấu trúc report theo HW04 Section 6 & 11)* | *(Sinh viên điền các điều chỉnh nếu có)* |
| **Artifact #3**<br>*(FR-05: Danh mục mặc định & Tìm kiếm cơ bản)* | **Tool:** Antigravity<br>**Time:** `2026-12-13 22:11 (UTC+7)` | `"dựa trên ca tôi đã duyệt trong docs/Test_Plan.md. Đọc SUT để tìm cách thao tác trên giao diện. Dùng kết quả mong đợi từ đặc tả. Lưu đầu vào và kỳ vọng trong JSON riêng, dùng locator và assertion của Playwright. Chỉ triển khai nhóm ca của bước này. Cho tôi xem tệp đã sửa và lệnh để tự chạy; tôi sẽ tự commit. Viết ca danh mục mặc định và tìm kiếm theo tên đầy đủ, từ khóa con, hoa/thường và tiếng Việt có dấu. Đối chiếu chính xác danh sách kết quả"` | Tạo bộ dữ liệu và kịch bản kiểm thử tự động nhóm đầu của FR-05:<br>1. `data/fr05.json`: lưu dữ liệu đầu vào và danh sách kỳ vọng cho `TC-FR05-01` (danh mục mặc định 5 sản phẩm) và 6 ca tìm kiếm (`TC-FR05-02A` tên đầy đủ, `TC-FR05-02`/`TC-FR05-02B` từ khóa con, `TC-FR05-03A`/`TC-FR05-03B` hoa/thường, `TC-FR05-04` tiếng Việt có dấu).<br>2. `tests/fr05.spec.js`: đọc dữ liệu từ `data/fr05.json`, thao tác qua Playwright locator (`getByPlaceholder`, `getByRole`, `locator`) và đối chiếu chính xác số lượng + danh sách tên sản phẩm (`toHaveCount`, `toHaveText`, `toHaveAttribute`, `toHaveValue`, HTTP `200`). | *(Chờ sinh viên duyệt)* | *(Sinh viên điền sau khi chạy thử và rà soát selector/wait/assertion)* | *(Sinh viên điền các điều chỉnh nếu có)* |
| **Artifact #4**<br>*(FR-05: Xóa từ khóa, Empty State & Loading State)* | **Tool:** Antigravity<br>**Time:** `2026-12-13 22:50 (UTC+7)` | `"dựa trên ca tôi đã duyệt trong docs/Test_Plan.md. Đọc SUT để tìm cách thao tác trên giao diện. Dùng kết quả mong đợi từ đặc tả. Lưu đầu vào và kỳ vọng trong JSON riêng, dùng locator và assertion của Playwright. Chỉ triển khai nhóm ca của bước này. Cho tôi xem tệp đã sửa và lệnh để tự chạy; tôi sẽ tự commit. Thêm ca xóa từ khóa, tìm không có kết quả và trạng thái loading. Với loading, giữ request đang chờ để kiểm tra giao diện rồi giải phóng request."` | Bổ sung 3 ca vào `data/fr05.json` và `tests/fr05.spec.js`:<br>1. `TC-FR05-06`: lọc `iPhone`, xóa trắng ô tìm kiếm và khôi phục đủ 5 sản phẩm mặc định.<br>2. `TC-FR05-07`: tìm `NonExistentXYZ123`, kiểm tra 0 sản phẩm và hiển thị thông báo Empty State theo FR-05/FR-24.<br>3. `TC-FR05-14`: chặn và giữ request `GET /api/products?search=*` bằng `page.route` + Promise gate để kiểm tra loading indicator, luôn giải phóng request trong khối `finally` rồi kiểm tra kết quả sau khi tải xong. | *(Chờ sinh viên duyệt)* | *(Sinh viên điền sau khi chạy thử: lưu ý `TC-FR05-07` và `TC-FR05-14` kỳ vọng FAIL do lỗi thật `BUG-FR05-06` trên SUT)* | *(Sinh viên điền các điều chỉnh nếu có)* |
| **Artifact #5**<br>*(FR-05: Định dạng giá, Alt ảnh & Số thẻ h1)* | **Tool:** Antigravity<br>**Time:** `2026-12-13 22:56 (UTC+7)` | `"dựa trên ca tôi đã duyệt trong docs/Test_Plan.md. Đọc SUT để tìm cách thao tác trên giao diện. Dùng kết quả mong đợi từ đặc tả. Lưu đầu vào và kỳ vọng trong JSON riêng, dùng locator và assertion của Playwright. Chỉ triển khai nhóm ca của bước này. Cho tôi xem tệp đã sửa và lệnh để tự chạy; tôi sẽ tự commit. Thêm ca định dạng giá, mô tả alt của ảnh và số thẻ h1. Kiểm tra cả DOM lẫn nội dung hiển thị theo yêu cầu"` | Bổ sung 3 ca UI/DOM vào `data/fr05.json` và `tests/fr05.spec.js`:<br>1. `TC-FR05-11`: kiểm tra hiển thị giá phân cách hàng nghìn kèm ký hiệu `₫` và không dùng `VND`.<br>2. `TC-FR05-12`: kiểm tra thẻ `<img>` hiển thị, `src` hợp lệ và thuộc tính DOM `alt` không rỗng.<br>3. `TC-FR05-13`: kiểm tra nội dung tiêu đề `"Danh sách sản phẩm"` và tổng số thẻ `<h1>` trong DOM bằng đúng `1`. | *(Chờ sinh viên duyệt)* | *(Sinh viên điền sau khi chạy thử: cả 3 ca kỳ vọng phát hiện các lỗi thật `BUG-FR05-03`, `BUG-FR05-04`, `BUG-FR05-05` trên SUT)* | *(Sinh viên điền các điều chỉnh nếu có)* |
| **Artifact #4**<br>*(Script tự động FR-11 Web)* | **Tool:** *(Điền khi thực hiện)*<br>**Time:** `YYYY-MM-DD HH:mm (UTC+7)` | *(Dán nguyên văn prompt)* | *(Ghi nhận script `tests/fr11-order-history.spec.ts` và file data tương ứng)* | *(VALID / INVALID / INCOMPLETE)* | *(Lập luận về state machine FR-10, auth isolation)* | *(Chỉnh sửa thực tế)* |
| **Artifact #5**<br>*(Script tự động FR-16)* | **Tool:** *(Điền khi thực hiện)*<br>**Time:** `YYYY-MM-DD HH:mm (UTC+7)` | *(Dán nguyên văn prompt)* | *(Ghi nhận script `tests/fr16-csv-import.spec.ts` và các file CSV test)* | *(VALID / INVALID / INCOMPLETE)* | *(Lập luận về RFC 4180, rollback atomicity, RBAC)* | *(Chỉnh sửa thực tế)* |

*(Ghi chú: Tiếp tục bổ sung các dòng Artifact #6, #7, ... cho mỗi vòng tương tác tinh chỉnh, sửa selector/wait, hoặc viết Agent Skill.)*

---

## 4. Tổng hợp Độ chính xác của AI (Summary of AI Accuracy)

*(Cập nhật sau khi hoàn tất toàn bộ các vòng kiểm toán trước khi nộp bài)*

| Chỉ số (Metric) | Số lượng (Count) | Tỷ lệ (Percentage) |
| :--- | :---: | :---: |
| **Tổng số Artifact do AI sinh ra được kiểm toán** | `1` *(đang cập nhật)* | `100%` |
| **VALID** (Chính xác, chấp nhận nguyên bản) | `0` | `0%` |
| **INVALID** (Sai lệch; bị từ chối / viết lại) | `0` | `0%` |
| **INCOMPLETE** (Chấp nhận sau khi chỉnh sửa/bổ sung) | `0` | `0%` |

---

## 5. AI Critique (200–300 từ — Bắt buộc theo HW04 Section 10)

> *(Sinh viên hoàn thiện đoạn phê bình 200–300 từ sau khi hoàn tất quá trình sinh, review và chạy toàn bộ automation script. Cần trả lời đủ 3 câu hỏi bắt buộc:)*
> 1. AI đã làm sai, thiên lệch hoặc bỏ sót ở đâu (ví dụ: selector mong manh, assertion yếu, thiếu ca biên, flaky wait)?
> 2. Tại sao AI không phát hiện ra vấn đề đó (chất lượng prompt, giới hạn mô hình, hay đặc thù tính năng của SUT)?
> 3. Nguyên tắc hợp tác với AI mà sinh viên rút ra được qua bài tập HW04 này là gì?

`[Placeholder — Hoàn thiện sau khi review và chạy xong các automation script]`

---

## 6. Tuyên bố Công khai Bắt buộc & Chữ ký (Mandatory Disclosure)

> *"The test plan, automation scripts, and test datasets were initially generated with assistance from Antigravity; I reviewed and modified [section X], added [edge cases / selector & wait fixes Y, Z]; the AI Critique and final verification were completed by me. The detailed AI Audit Report is attached as Appendix A. I confirm I did not use AI to generate any artifact listed in the prohibited category (such as fabricated HTML reports or demo video narration)."*

| Thông tin xác nhận | Chi tiết |
| :--- | :--- |
| **Họ và tên sinh viên** | Dương Khánh Khải Hưng |
| **MSSV** | `23120045` |
| **Môn học** | CS423 / CSC13003 – Software Testing |
| **Ngày ký xác nhận** | *(Cập nhật ngày nộp bài)* |
| **Chữ ký** | *(Sinh viên ký tên)* |
