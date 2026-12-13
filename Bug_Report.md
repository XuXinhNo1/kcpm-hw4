# Báo cáo Lỗi (Bug Report) — HW04 Automation Testing

- **Hệ thống kiểm thử (SUT)**: EShop SUT (`http://localhost:5173`, `http://localhost:5174`, `http://localhost:3000`)
- **Sinh viên thực hiện**: Dương Khánh Khải Hưng (`23120045`)
- **Kho lưu trữ & GitHub Issues**: https://github.com/XuXinhNo1/kcpm-hw4/issues
- **Tổng số lỗi độc lập phát hiện bởi bộ kiểm thử tự động**: **12 lỗi** (**6 lỗi FR-05**, **0 lỗi FR-11**, **6 lỗi FR-16**)

---

## 1. Bảng tổng hợp 12 lỗi phát hiện

| Mã lỗi | Tính năng | Mức độ | Ca kiểm thử bắt lỗi | Trình duyệt tái hiện | Tóm tắt lỗi |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **BUG-FR05-01** | FR-05 | Critical | `TC-FR05-08`, `TC-FR05-09` | Chromium, Firefox, WebKit | Lỗ hổng SQL Injection trên `GET /api/products?search=` (vượt điều kiện `OR` và crash HTTP 500 lộ lỗi SQLite). |
| **BUG-FR05-02** | FR-05 | High | `TC-FR05-10` | Chromium, Firefox, WebKit | Lỗ hổng XSS qua `dangerouslySetInnerHTML` hiển thị từ khóa tìm kiếm trong `Home.jsx`. |
| **BUG-FR05-03** | FR-05 | Medium | `TC-FR05-11` | Chromium, Firefox, WebKit | Hiển thị sai đơn vị tiền tệ (`VND` thay vì ký hiệu `₫` theo FR-05/FR-21). |
| **BUG-FR05-04** | FR-05 | Low | `TC-FR05-12` | Chromium, Firefox, WebKit | Toàn bộ ảnh sản phẩm để thuộc tính `alt=""` rỗng (vi phạm FR-05/FR-24). |
| **BUG-FR05-05** | FR-05 | Low | `TC-FR05-13` | Chromium, Firefox, WebKit | Trang chủ chứa đồng thời 2 thẻ `<h1>` (vi phạm FR-05/FR-21). |
| **BUG-FR05-06** | FR-05 | Medium | `TC-FR05-07`, `TC-FR05-14` | Chromium, Firefox, WebKit | Thiếu thông báo Empty State khi không tìm thấy sản phẩm và thiếu chỉ báo Loading khi tải dữ liệu. |
| **BUG-FR16-01** | FR-16 | Critical | `TC-FR16-05` | Chromium, Firefox, WebKit | Vi phạm tính nguyên tử All-or-Nothing: không rollback dòng hợp lệ khi file CSV có dòng lỗi. |
| **BUG-FR16-02** | FR-16 | High | `TC-FR16-06`, `TC-FR16-07`, `TC-FR16-08` | Chromium, Firefox, WebKit | Backend chấp nhận import sản phẩm giá `0`, giá âm (`-250000`) và giá chuỗi chữ (`"mot_tram_nghin"`). |
| **BUG-FR16-03** | FR-16 | Critical | `TC-FR16-12` | Chromium, Firefox, WebKit | Broken Access Control: tài khoản User thường (`role='user'`) gọi được `POST /api/admin/import-products` (HTTP 200 thay vì 403). |
| **BUG-FR16-04** | FR-16 | High | `TC-FR16-04`, `TC-FR16-04B` | Chromium, Firefox, WebKit | Parser CSV trên Frontend dùng `line.split(",")` làm lệch cột khi tên/mô tả chứa dấu phẩy hoặc dấu nháy kép `""` (vi phạm RFC 4180). |
| **BUG-FR16-05** | FR-16 | Medium | `TC-FR16-09` | Chromium, Firefox, WebKit | Input chọn file trên Web Admin thiếu thuộc tính `accept=".csv"` và không từ chối tệp `.txt`. |
| **BUG-FR16-06** | FR-16 | Medium | `TC-FR16-10B` | Chromium, Firefox | Không kiểm tra dòng header chuẩn `name,price,description,imageUrl,category_id`, vẫn bật nút Import với header sai (`title,cost,desc,img,cat`). |

---

## 2. Chi tiết từng lỗi & Minh chứng ảnh chụp màn hình

### BUG-FR05-01 — SQL Injection trên API tìm kiếm sản phẩm
- **Mức độ**: Critical (Bảo mật — vi phạm SEC-05)
- **Ca kiểm thử**: `TC-FR05-08`, `TC-FR05-09`
- **Tái hiện**: Nhập `' OR '1'='1` hoặc `'` vào ô `Tìm kiếm...` tại `http://localhost:5173/` rồi nhấn **Tìm**.
- **Kết quả mong đợi**: Dùng Parameterized Query; trả về 0 sản phẩm (HTTP 200), không lộ chi tiết CSDL.
- **Kết quả thực tế**: `' OR '1'='1` trả toàn bộ 5 sản phẩm; `'` trả HTTP `500` kèm HTML `<h1>Database Error</h1><p>SQLITE_ERROR: unrecognized token...</p>`.
- **Minh chứng**:
  ![BUG-FR05-01 SQLi](./screenshots/BUG-FR05-01-sqli.png)

### BUG-FR05-02 — Lỗ hổng XSS khi hiển thị từ khóa tìm kiếm
- **Mức độ**: High (Bảo mật — vi phạm FR-05, SEC-04)
- **Ca kiểm thử**: `TC-FR05-10`
- **Tái hiện**: Nhập `<h3 id="xss-probe">XSS</h3>` vào ô tìm kiếm và nhấn **Tìm**.
- **Kết quả mong đợi**: Ký tự HTML được escape thành văn bản thuần, không tồn tại phần tử `#xss-probe` trong DOM.
- **Kết quả thực tế**: `Home.jsx` dùng `dangerouslySetInnerHTML={{ __html: search }}`, render trực tiếp thẻ `<h3 id="xss-probe">` vào DOM.
- **Minh chứng**:
  ![BUG-FR05-02 XSS](./screenshots/BUG-FR05-02-xss.png)

### BUG-FR05-03 — Hiển thị sai đơn vị tiền tệ (`VND` thay vì `₫`)
- **Mức độ**: Medium (UI — vi phạm FR-05, FR-21)
- **Ca kiểm thử**: `TC-FR05-11`
- **Kết quả mong đợi**: Giá hiển thị phân cách hàng nghìn kèm ký hiệu `₫` (ví dụ `30,000,000 ₫`).
- **Kết quả thực tế**: Toàn bộ thẻ sản phẩm hiển thị `30,000,000 VND`.
- **Minh chứng**:
  ![BUG-FR05-03 Currency](./screenshots/BUG-FR05-03-currency.png)

### BUG-FR05-04 — Ảnh sản phẩm thiếu thuộc tính `alt` mô tả
- **Mức độ**: Low (Accessibility — vi phạm FR-05, FR-24)
- **Ca kiểm thử**: `TC-FR05-12`
- **Kết quả mong đợi**: Mọi thẻ `<img>` sản phẩm có thuộc tính `alt` khác rỗng mô tả sản phẩm.
- **Kết quả thực tế**: Tất cả 5 thẻ `<img>` trên trang chủ đều có `alt=""`.
- **Minh chứng**:
  ![BUG-FR05-04 Image Alt](./screenshots/BUG-FR05-04-alt.png)

### BUG-FR05-05 — Trang chủ vi phạm cấu trúc chứa 2 thẻ `<h1>`
- **Mức độ**: Low (DOM/SEO — vi phạm FR-05, FR-21)
- **Ca kiểm thử**: `TC-FR05-13`
- **Kết quả mong đợi**: Trang chủ có đúng 1 thẻ `<h1>` duy nhất (`Danh sách sản phẩm`).
- **Kết quả thực tế**: Trang chủ render thêm thẻ `<h1>Hiển thị 5 sản phẩm</h1>` ở cuối trang (tổng 2 thẻ `<h1>`).
- **Minh chứng**:
  ![BUG-FR05-05 Duplicate H1](./screenshots/BUG-FR05-05-h1.png)

### BUG-FR05-06 — Thiếu Empty State và Loading Indicator khi tìm kiếm
- **Mức độ**: Medium (UX — vi phạm FR-05, FR-24)
- **Ca kiểm thử**: `TC-FR05-07`, `TC-FR05-14`
- **Kết quả mong đợi**: Hiển thị thông báo Empty State thân thiện khi 0 kết quả và chỉ báo Loading khi request đang chờ.
- **Kết quả thực tế**: Khi tìm `NonExistentXYZ123`, vùng lưới hoàn toàn trống không có thông báo/icon; khi giữ request `GET /api/products?search=*` đang chờ, không có bất kỳ spinner hay văn bản loading nào.
- **Minh chứng**:
  ![BUG-FR05-06 Empty State](./screenshots/BUG-FR05-06-empty-state.png)

---

### BUG-FR16-01 — Vi phạm giao dịch nguyên tử (All-or-Nothing Rollback)
- **Mức độ**: Critical (Toàn vẹn dữ liệu — vi phạm FR-16)
- **Ca kiểm thử**: `TC-FR16-05`
- **Tái hiện**: Import file CSV gồm dòng 1 hợp lệ (`Sản phẩm hợp lệ phải được rollback`, `500000`) và dòng 2 rỗng tên (`""`, `300000`).
- **Kết quả mong đợi**: Rollback toàn bộ (`inserted = 0`), dòng 1 không được lưu vào CSDL.
- **Kết quả thực tế**: Backend trả `Import hoàn tất: 1/2 sản phẩm được thêm` kèm lỗi dòng 2; sản phẩm dòng 1 vẫn bị insert vào CSDL.
- **Minh chứng**:
  ![BUG-FR16-01 Rollback](./screenshots/BUG-FR16-01-rollback.png)

### BUG-FR16-02 — Chấp nhận import giá `0`, giá âm và giá không phải số
- **Mức độ**: High (Validation — vi phạm FR-16)
- **Ca kiểm thử**: `TC-FR16-06`, `TC-FR16-07`, `TC-FR16-08`
- **Kết quả mong đợi**: Từ chối import các dòng có `price <= 0` hoặc không phải số, không lưu vào CSDL.
- **Kết quả thực tế**: Backend không kiểm tra `price`, lưu thẳng `0`, `-250000` và `"mot_tram_nghin"` vào bảng `products` với HTTP 200.
- **Minh chứng**:
  ![BUG-FR16-02 Invalid Price](./screenshots/BUG-FR16-02-invalid-price.png)

### BUG-FR16-03 — Lỗ hổng phân quyền (Broken Access Control) trên API Import CSV
- **Mức độ**: Critical (Bảo mật — vi phạm FR-12, SEC-03)
- **Ca kiểm thử**: `TC-FR16-12`
- **Tái hiện**: Đăng nhập tài khoản User thường (`test@eshop.com`, `role='user'`), gửi `POST /api/admin/import-products` kèm JWT token của user đó.
- **Kết quả mong đợi**: HTTP `403 Forbidden`.
- **Kết quả thực tế**: Backend chỉ kiểm tra `authenticateToken` mà không kiểm tra `req.user.role === 'admin'`, trả về HTTP `200` và thêm sản phẩm thành công.

### BUG-FR16-04 — Parser CSV trên Frontend làm vỡ chuẩn RFC 4180
- **Mức độ**: High (Chức năng — vi phạm FR-16, RFC 4180)
- **Ca kiểm thử**: `TC-FR16-04`, `TC-FR16-04B`
- **Tái hiện**: Upload CSV có tên `"Bàn phím cơ, RGB Silent Switch",1200000,...` hoặc mô tả `"Âm thanh ""Hi-Res"", chống ồn chủ động"`.
- **Kết quả mong đợi**: Bảng xem trước giữ nguyên 5 cột đúng giá trị, không cắt đôi tại dấu phẩy nằm trong ngoặc kép.
- **Kết quả thực tế**: `frontend-admin/src/App.jsx` dùng `line.split(",")` làm cột `name` bị cắt thành `"Bàn phím cơ` và cột `price` bị lệch thành `RGB Silent Switch"`.
- **Minh chứng**:
  ![BUG-FR16-04 RFC 4180](./screenshots/BUG-FR16-04-rfc4180.png)

### BUG-FR16-05 — Thiếu ràng buộc đuôi file `.csv` trên giao diện Import
- **Mức độ**: Medium (Validation — vi phạm FR-16)
- **Ca kiểm thử**: `TC-FR16-09`
- **Kết quả mong đợi**: Thẻ `<input type="file">` có `accept=".csv"` và từ chối file `.txt`.
- **Kết quả thực tế**: Thẻ `<input type="file">` không có thuộc tính `accept` và vẫn cho chọn/parse file `invalid_format.txt`.
- **Minh chứng**:
  ![BUG-FR16-05 Extension](./screenshots/BUG-FR16-05-extension.png)

### BUG-FR16-06 — Không kiểm tra dòng header chuẩn của file CSV
- **Mức độ**: Medium (Validation — vi phạm FR-16)
- **Ca kiểm thử**: `TC-FR16-10B`
- **Tái hiện**: Upload file CSV có dòng header sai `title,cost,desc,img,cat`.
- **Kết quả mong đợi**: Từ chối file sai header, vô hiệu hóa nút Import và hiển thị thông báo lỗi.
- **Kết quả thực tế**: Giao diện vẫn hiển thị bảng xem trước với các cột sai và bật nút `Import 1 sản phẩm`.
- **Minh chứng**:
  ![BUG-FR16-06 Invalid Header](./screenshots/BUG-FR16-06-header.png)
