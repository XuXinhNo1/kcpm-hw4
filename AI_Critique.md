# AI Critique — HW04: Automation Testing

- **Môn học**: Kiểm thử Phần mềm (CS423 / CSC13003) — FIT @ HCMUS
- **Sinh viên**: Dương Khánh Khải Hưng — **MSSV**: `23120045`
- **Bài tập**: HW04-AI — Automation Testing (Mục 10: AI Critique, 200–300 từ)
- **Ngày thực hiện**: `2026-12-14`

---

## Đánh giá Phản biện Quá trình Hợp tác với AI (267 từ)

# AI Critique — HW04: Automation Testing

- **Môn học**: Kiểm thử Phần mềm (CS423 / CSC13003) — FIT @ HCMUS
- **Sinh viên**: Dương Khánh Khải Hưng — **MSSV**: `23120045`
- **Bài tập**: HW04-AI — Automation Testing (Mục 10: AI Critique, 200–300 từ)
- **Ngày thực hiện**: `2026-12-14`

---

## Đánh giá Phản biện Quá trình Hợp tác với AI (267 từ)

Trong quá trình hợp tác với AI (Antigravity) để xây dựng bộ kiểm thử tự động Playwright cho FR-05, FR-11 (Web) và FR-16 trên EShop SUT, AI giúp tăng tốc rõ rệt khâu tạo khung dự án, tách dữ liệu JSON và sinh mã mẫu, nhưng vẫn bộc lộ nhiều sai sót nếu không được rà soát kỹ. Cụ thể, AI mắc 3 nhóm lỗi thực tế: thứ nhất, lỗi môi trường Windows trong `run-matrix.cjs` khi truyền đường dẫn chứa dấu `\` khiến Playwright hiểu `\f` thành ký tự regex form-feed và báo không tìm thấy test; thứ hai, lỗi kiểm thử bảo mật khi đặt dấu nháy đơn trong payload XSS (`<h3 id='xss-probe'>`), kích hoạt lỗi SQLi HTTP 500 trước khi giao diện render kết quả, khiến ca XSS bị PASS giả và bỏ lọt lỗ hổng thật; thứ ba, lỗi giả định đơn trình duyệt khi kiểm tra cứng `HTTP 200`, gây FAIL giả trên Firefox và WebKit do ETag cache trả về `304 Not Modified`, bên cạnh đó các ca FR-11 ban đầu còn gộp nhiều kỳ vọng và phụ thuộc form `/login`. Nguyên nhân là AI sinh mã theo mẫu tĩnh mà không trực tiếp thực thi trên cả 3 trình duyệt hay quan sát tương tác dây chuyền giữa các lỗi trong SUT. Nguyên tắc quan trọng em rút ra là luôn xem mã AI tạo như bản nháp cần kiểm chứng thực nghiệm: con người phải nắm chắc đặc tả SRS, kiểm tra mọi ca FAIL/PASS bất thường trên đủ trình duyệt và chủ động tinh chỉnh kiến trúc kiểm thử.
