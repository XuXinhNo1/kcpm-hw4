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
| **Artifact #2**<br>*(Cấu hình Playwright & Data-Driven)* | **Tool:** *(Điền khi thực hiện)*<br>**Time:** `YYYY-MM-DD HH:mm (UTC+7)` | *(Dán nguyên văn prompt)* | *(Ghi nhận cấu hình `playwright.config.ts`, cấu trúc `data/*.json`, `data/*.csv`, reporter có `"Run by: 23120045"`)* | *(VALID / INVALID / INCOMPLETE)* | *(Lập luận)* | *(Chỉnh sửa thực tế)* |
| **Artifact #3**<br>*(Script tự động FR-05)* | **Tool:** *(Điền khi thực hiện)*<br>**Time:** `YYYY-MM-DD HH:mm (UTC+7)` | *(Dán nguyên văn prompt)* | *(Ghi nhận script `tests/fr05-product-search.spec.ts` và file data tương ứng)* | *(VALID / INVALID / INCOMPLETE)* | *(Lập luận về selector, wait, assertion)* | *(Chỉnh sửa thực tế)* |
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
