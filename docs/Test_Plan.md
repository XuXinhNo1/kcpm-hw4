# Kế hoạch Kiểm thử Tự động (Automation Test Plan) — HW04

## 1. Thông tin chung

| Hạng mục | Chi tiết |
| :--- | :--- |
| **Môn học** | Kiểm thử Phần mềm (CS423 / CSC13003) — FIT @ HCMUS |
| **Bài tập** | HW04 — Automation Testing |
| **Sinh viên** | Dương Khánh Khải Hưng — MSSV: `23120045` |
| **Hệ thống kiểm thử (SUT)** | EShop SUT (`eshop-sut`) |
| **Tài liệu tham chiếu** | `2026.HW04.Automation Testing_En.pdf`, `Main_Report_HW2.pdf`, `eshop-sut/README.md` |
| **Ngày lập kế hoạch** | 2026-12-13 |
| **Trạng thái** | Chờ duyệt thiết kế (trước khi viết automation script) |

---

## 2. Phạm vi & Lựa chọn Tính năng (Feature Selection)

Theo mục 5 của đề bài HW04, sinh viên tự động hóa **3 tính năng Web** thuộc 3 nhóm độc lập (**Pool A, Pool B, Pool C**) và không sử dụng Pool D (Mobile):

| Pool | Mã FR | Tên tính năng | Phân hệ kiểm thử | Ghi chú đối chiếu với HW02 |
| :--- | :--- | :--- | :--- | :--- |
| **Pool A** | **FR-05** | Xem danh sách & Tìm kiếm sản phẩm | Web Frontend (`http://localhost:5173`) | Giữ nguyên từ HW02 (19 test cases Domain + BVA, 6 lỗi đã phát hiện). |
| **Pool B** | **FR-11** | Xem lịch sử đơn hàng & Hủy đơn hàng (User) | Web Frontend (`http://localhost:5173/profile`) | Chuyển từ phiên bản Mobile (Pool D trong HW02) sang phiên bản Web Frontend để đáp ứng yêu cầu 1 tính năng Pool B trên Web của HW04. |
| **Pool C** | **FR-16** | Import sản phẩm từ file CSV | Web Admin (`http://localhost:5174`) & Backend API | Giữ nguyên từ HW02 (13 test cases Domain + BVA, 5 lỗi đã phát hiện). |

---

## 3. Môi trường & Kiến trúc Kiểm thử Tự động Dự kiến

### 3.1. Môi trường SUT
- **Backend API**: `http://localhost:3000` (Node.js + Express + SQLite)
- **Web Frontend**: `http://localhost:5173` (React + Vite + Tailwind CSS)
- **Web Admin**: `http://localhost:5174` (React + Vite + Tailwind CSS)
- **Tài khoản mặc định**:
  - Admin: `admin@eshop.com` / `Admin123!`
  - User test: `test@eshop.com` / `Test1234!`

### 3.2. Chiến lược Tự động hóa (Đáp ứng yêu cầu HW04)
- **Framework**: Playwright (`@playwright/test`).
- **Data-Driven Testing (DDT)**: Toàn bộ dữ liệu đầu vào (từ khóa tìm kiếm, payload bảo mật, kịch bản trạng thái đơn hàng, dữ liệu file `.csv` import) sẽ được tách riêng ra các tệp `.json` / `.csv` trong thư mục `data/` (không hardcode inline trong script).
- **Trình duyệt (Multi-browser)**: Chạy đủ **3 trình duyệt** (`Chromium`, `Firefox`, `WebKit`) cho cả 3 tính năng (tối thiểu **9 lượt chạy trình duyệt**).
- **Báo cáo HTML**: Playwright HTML Reporter / Allure hiển thị rõ `"Run by: 23120045"` kèm ISO timestamp.
- **Mẫu Assertion (≥ 3 mẫu khác nhau)**:
  1. **DOM & Visibility / Text Assertions**: `expect(locator).toBeVisible()`, `toContainText()`, `toHaveCount()`.
  2. **Attribute / CSS / Accessibility Assertions**: `toHaveAttribute()`, `toHaveClass()`, `toBeDisabled()`, `toHaveCSS()`.
  3. **API / Network & State Assertions**: `expect(response.status()).toBe(...)`, kiểm tra JSON body, và xác minh trạng thái dữ liệu sau khi reload trang.
- **Nguyên tắc Oracle**: Kết quả mong đợi (Expected Result) được xây dựng **nghiêm ngặt theo đặc tả SRS** (`eshop-sut/README.md`). Các ca kiểm thử thất bại do lỗi thật trên SUT sẽ được ghi nhận vào Bug Report & GitHub Issues kèm ảnh chụp màn hình.

---

## 4. Thiết kế Ca Kiểm thử Chức năng (Functional Test Cases)

Tổng cộng: **42 ca kiểm thử** (14 ca cho mỗi FR — vượt mức tối thiểu 12 ca/FR).

---

### 4.1. FR-05 — Xem danh sách & Tìm kiếm sản phẩm (Web Frontend)

**URL kiểm thử**: `http://localhost:5173/`  
**Đặc tả áp dụng**: FR-05, FR-21, FR-24, SEC-04, SEC-05 (`eshop-sut/README.md`).

| ID | Phân loại | Yêu cầu (Requirement) | Dữ liệu đầu vào (Input Data) | Kết quả mong đợi (Expected Result) |
| :--- | :--- | :--- | :--- | :--- |
| **TC-FR05-01** | Positive | Hiển thị danh sách tất cả sản phẩm dạng lưới (grid) khi tải trang chủ (FR-05). | Truy cập `GET /` (`http://localhost:5173/`), không nhập từ khóa tìm kiếm. | Trang chủ hiển thị lưới sản phẩm gồm đầy đủ 5 sản phẩm seed (`iPhone 15 Pro Max`, `Samsung Galaxy S24 Ultra`, `MacBook Pro M3`, `Tai nghe AirPods Pro 2`, `Bàn phím cơ Keychron Q1`), mỗi thẻ có ảnh, tên, giá và nút thao tác. |
| **TC-FR05-02** | Positive | Tìm kiếm sản phẩm theo chuỗi con chữ cái thông thường (FR-05). | `search = "iPhone"` → nhấn nút **Tìm**. | Danh sách lọc và chỉ hiển thị đúng 1 sản phẩm khớp: `iPhone 15 Pro Max`. |
| **TC-FR05-03** | Positive | Tìm kiếm không phân biệt chữ hoa/chữ thường (FR-05). | `search = "samsung"` (và bộ dữ liệu `"IPHONE"` trong DDT). | Trả về đúng sản phẩm tương ứng (`Samsung Galaxy S24 Ultra` / `iPhone 15 Pro Max`) bất kể chữ hoa hay chữ thường. |
| **TC-FR05-04** | Positive | Tìm kiếm sản phẩm bằng tiếng Việt có dấu (FR-05). | `search = "Bàn phím"` → nhấn nút **Tìm**. | Hiển thị đúng 1 sản phẩm khớp: `Bàn phím cơ Keychron Q1`. |
| **TC-FR05-05** | Boundary | Tìm kiếm tại biên dưới độ dài từ khóa `L = 1` (FR-05, BVA). | `search = "i"` → nhấn nút **Tìm**. | Hiển thị các sản phẩm có tên chứa ký tự `i` (`iPhone 15 Pro Max`, `Tai nghe AirPods Pro 2`, `Bàn phím cơ Keychron Q1`), không phát sinh lỗi. |
| **TC-FR05-06** | Boundary | Tìm kiếm với chuỗi rỗng (`L = 0`) và chuỗi chỉ gồm khoảng trắng (FR-05, BVA). | Lần 1: `search = ""`; Lần 2: `search = "   "` → nhấn nút **Tìm**. | Không báo lỗi hệ thống; khi `search = ""` hiển thị lại toàn bộ danh sách sản phẩm mặc định; chuỗi toàn khoảng trắng được xử lý an toàn. |
| **TC-FR05-07** | Negative / Empty State | Hiển thị trạng thái trống (Empty State) khi không tìm thấy sản phẩm khớp (FR-05, FR-24). | `search = "NonExistentXYZ123"` → nhấn nút **Tìm**. | Không hiển thị thẻ sản phẩm nào; giao diện hiển thị khu vực **Empty State** gồm icon/hình minh họa và thông báo thân thiện (ví dụ: *"Không tìm thấy sản phẩm"*). |
| **TC-FR05-08** | Security (SQLi) | Chống lỗ hổng SQL Injection dạng vượt điều kiện `OR` trên ô tìm kiếm (SEC-05). | `search = "' OR '1'='1"` → nhấn nút **Tìm**. | Từ khóa được xử lý như chuỗi thường qua Parameterized Query; trả về 0 sản phẩm (hiển thị Empty State), **không** trả về toàn bộ danh sách sản phẩm trong CSDL. |
| **TC-FR05-09** | Security (SQLi) | Chống lỗi sập truy vấn (SQLite Syntax Error) khi nhập ký tự nháy đơn (SEC-05). | `search = "'"` → nhấn nút **Tìm**. | Hệ thống xử lý an toàn (trả về 0 sản phẩm), **không** trả về mã lỗi HTTP 500 và **không** hiển thị thông báo lỗi cấu trúc CSDL (`Database Error` / `SQLITE_ERROR`) ra UI. |
| **TC-FR05-10** | Security (XSS) | Hiển thị an toàn từ khóa tìm kiếm, không render mã HTML/JS (FR-05, SEC-04). | `search = "<h3 id='xss-probe' style='color:red'>XSS</h3>"` → nhấn nút **Tìm**. | Từ khóa được escape thành văn bản thuần; không tồn tại phần tử `#xss-probe` được render dưới dạng DOM HTML trong vùng hiển thị kết quả tìm kiếm. |
| **TC-FR05-11** | UI / Format | Hiển thị giá sản phẩm đúng đơn vị tiền tệ `₫` và phân cách hàng nghìn (FR-05, FR-21). | Tải trang chủ và kiểm tra văn bản giá của từng sản phẩm. | Mọi giá sản phẩm đều có dấu phân cách hàng nghìn và đơn vị `₫` (ví dụ: `30,000,000 ₫` hoặc `30.000.000 ₫`), **không** hiển thị chữ `VND`. |
| **TC-FR05-12** | UI / A11y | Ảnh sản phẩm hiển thị đầy đủ và có thuộc tính `alt` mô tả không rỗng (FR-05, FR-24). | Tải trang chủ và kiểm tra tất cả thẻ `<img>` trong lưới sản phẩm. | Mọi thẻ `<img>` đều tải thành công (`naturalWidth > 0`) và có thuộc tính `alt` khác rỗng mô tả nội dung/tên sản phẩm. |
| **TC-FR05-13** | UI / Structure | Cấu trúc tiêu đề trang chủ chỉ có đúng 1 thẻ `<h1>` duy nhất (FR-05, FR-21). | Tải trang chủ (khi có danh sách sản phẩm) và đếm số thẻ `<h1>` trong DOM. | Số lượng thẻ `<h1>` trên trang phải bằng đúng `1` (`expect(page.locator('h1')).toHaveCount(1)`). |
| **TC-FR05-14** | UI / Feedback | Hiển thị trạng thái **loading** khi đang tải dữ liệu sản phẩm (FR-05). | Giả lập độ trễ mạng (`delay = 1500ms`) cho request `GET /api/products` khi tải trang/tìm kiếm. | Trong thời gian chờ API phản hồi, giao diện phải hiển thị chỉ báo tải dữ liệu (spinner, `role="status"`, hoặc văn bản *"Đang tải..."*) và ẩn đi khi dữ liệu đã tải xong. |

---

### 4.2. FR-11 — Xem lịch sử đơn hàng & Hủy đơn hàng trên Web (Web Frontend)

**URL kiểm thử**: `http://localhost:5173/profile`  
**Đặc tả áp dụng**: FR-11, FR-10 (Order State Machine), FR-21, FR-24, SEC-02 (`eshop-sut/README.md`).

| ID | Phân loại | Yêu cầu (Requirement) | Dữ liệu đầu vào (Input Data) | Kết quả mong đợi (Expected Result) |
| :--- | :--- | :--- | :--- | :--- |
| **TC-FR11-01** | Negative / Auth | Chặn xem lịch sử đơn hàng khi người dùng chưa đăng nhập (FR-11, SEC-02). | Truy cập trực tiếp `http://localhost:5173/profile` ở trạng thái chưa có token/chưa đăng nhập. | Hiển thị thông báo *"Vui lòng đăng nhập"*, không hiển thị bảng lịch sử đơn hàng hay dữ liệu cá nhân. |
| **TC-FR11-02** | Positive / Empty State | Hiển thị trạng thái trống khi người dùng đã đăng nhập nhưng chưa có đơn hàng nào (FR-11, FR-24). | Đăng nhập tài khoản mới đăng ký (chưa từng checkout) → truy cập `/profile`. | Khu vực "Lịch sử đơn hàng" hiển thị thông báo *"Bạn chưa có đơn hàng nào."* và không hiển thị bảng rỗng bị lỗi. |
| **TC-FR11-03** | Positive | Hiển thị đầy đủ thông tin các cột lịch sử đơn hàng của người dùng (FR-11). | Đăng nhập `test@eshop.com`, tạo sẵn ít nhất 1 đơn hàng (`total_amount = 30000000`) → truy cập `/profile`. | Bảng lịch sử đơn hàng hiển thị đủ: **Mã ĐH** (`#<id>`), **Ngày đặt** (định dạng ngày hợp lệ), **Tổng tiền** (`30,000,000 ₫` hoặc `30.000.000 ₫`), và **Trạng thái**. |
| **TC-FR11-04** | Positive / Isolation | Người dùng chỉ xem được đơn hàng của chính mình, không lộ đơn của người khác (FR-11). | Tạo đơn hàng `OrderA` cho User A (`test@eshop.com`) và `OrderB` cho User B (tài khoản mới) → đăng nhập User A vào `/profile`. | Danh sách đơn hàng của User A chứa `#OrderA` và **không** chứa `#OrderB`. |
| **TC-FR11-05** | Positive / i18n & Color | Dịch đúng tiếng Việt và phân biệt màu sắc cho trạng thái `pending` và `confirmed` (FR-11). | Tạo 2 đơn hàng của `test@eshop.com`: đơn 1 ở trạng thái `pending`, đơn 2 được Admin chuyển sang `confirmed`. | Đơn `pending` hiển thị nhãn **"Chờ xác nhận"** (màu vàng); đơn `confirmed` hiển thị nhãn **"Đã xác nhận"** (màu xanh tím/indigo); màu sắc hai badge phải khác nhau. |
| **TC-FR11-06** | Positive / i18n & Color | Dịch đúng tiếng Việt và phân biệt màu sắc cho 3 trạng thái `shipping`, `delivered`, `canceled` (FR-11). | Tạo 3 đơn hàng của `test@eshop.com` ở 3 trạng thái: `shipping`, `delivered`, `canceled`. | Hiển thị đúng nhãn tiếng Việt tương ứng: **"Đang giao"** (xanh dương), **"Đã giao"** (xanh lá), **"Đã hủy"** (đỏ); cả 5 trạng thái có màu sắc phân biệt rõ ràng. |
| **TC-FR11-07** | Positive / State Machine | Cho phép người dùng hủy đơn hàng ở trạng thái `pending` trên giao diện Web (FR-10, FR-11). | Đơn hàng của `test@eshop.com` đang ở trạng thái `pending` → bấm nút **"Hủy đơn"**. | Nút **"Hủy đơn"** hiển thị; sau khi bấm hủy, API thành công, trạng thái đơn cập nhật thành **"Đã hủy"** (`canceled`) và nút **"Hủy đơn"** bị ẩn. |
| **TC-FR11-08** | Positive / State Machine | Cho phép người dùng hủy đơn hàng ở trạng thái `confirmed` trên giao diện Web (FR-10, FR-11). | Đơn hàng của `test@eshop.com` đã được Admin xác nhận (`confirmed`) → bấm nút **"Hủy đơn"**. | Nút **"Hủy đơn"** hiển thị; sau khi bấm hủy, đơn chuyển sang trạng thái **"Đã hủy"** (`canceled`) và nút **"Hủy đơn"** bị ẩn. |
| **TC-FR11-09** | Negative / State Machine | Cấm người dùng tự hủy đơn hàng đã chuyển sang trạng thái `shipping` (FR-10). | Đơn hàng của `test@eshop.com` ở trạng thái `shipping` → kiểm tra UI `/profile` và thử gọi `PUT /api/orders/:id/cancel`. | Trên UI, nút **"Hủy đơn"** phải bị **ẩn** (không cho User hủy); nếu gọi trực tiếp API hủy, backend phải từ chối bằng **HTTP 400** và giữ nguyên trạng thái `shipping`. |
| **TC-FR11-10** | Negative / Final State | Không cho phép hủy đơn hàng đã ở trạng thái kết thúc `delivered` (FR-10). | Đơn hàng của `test@eshop.com` ở trạng thái `delivered` → kiểm tra UI `/profile` và thử gọi `PUT /api/orders/:id/cancel`. | Trên UI không hiển thị nút **"Hủy đơn"**; gọi trực tiếp API hủy trả về **HTTP 400** với thông báo lỗi phù hợp và trạng thái vẫn là `delivered`. |
| **TC-FR11-11** | Negative / Final State | Không cho phép hủy lại đơn hàng đã ở trạng thái kết thúc `canceled` (FR-10). | Đơn hàng của `test@eshop.com` ở trạng thái `canceled` → kiểm tra UI `/profile` và thử gọi `PUT /api/orders/:id/cancel`. | Trên UI không hiển thị nút **"Hủy đơn"**; gọi trực tiếp API hủy trả về **HTTP 400** và không làm thay đổi dữ liệu. |
| **TC-FR11-12** | Security / IDOR | Chặn người dùng hủy đơn hàng thuộc về người dùng khác (FR-11, SEC-02). | User B gửi `PUT /api/orders/{orderId_of_UserA}/cancel` kèm JWT Token của User B. | Hệ thống từ chối với **HTTP 404** hoặc **403**; trạng thái đơn hàng của User A giữ nguyên (`pending`). |
| **TC-FR11-13** | Security / Auth | API lịch sử đơn hàng từ chối truy cập khi thiếu hoặc sai JWT Token (SEC-02). | Gọi `GET /api/orders/my-orders` không có header `Authorization` và với token sai (`Bearer invalid.token`). | Trả về **HTTP 401 Unauthorized** (khi thiếu token) và **HTTP 403 Forbidden** (khi token không hợp lệ). |
| **TC-FR11-14** | UI / Standards | Tuân thủ tiêu chuẩn giao diện trên trang Hồ sơ & Lịch sử đơn hàng (FR-21, FR-23). | Đăng nhập `test@eshop.com`, truy cập `/profile` khi có ít nhất 1 đơn `pending`. | Trang có đúng **1 thẻ `<h1>`** duy nhất (FR-21); nút **"Hủy đơn"** dùng tông màu đỏ cảnh báo (FR-21); nút đăng xuất trên thanh điều hướng có nhãn **"Đăng xuất"** (FR-23). |

#### Đối chiếu ca Playwright của FR-11

Bộ tự động gồm 14 ca trên giao diện Hồ sơ. Mỗi ID dưới đây tương ứng một kết quả riêng trong Playwright trên mỗi trình duyệt.

| ID tự động | Số ca | Kỳ vọng độc lập |
| --- | ---: | --- |
| `TC-FR11-01`, `TC-FR11-02` | 2 | Khách được yêu cầu đăng nhập. Người mua đã đăng nhập và chưa có đơn thấy trạng thái trống. |
| `TC-FR11-03`, `TC-FR11-03C`, `TC-FR11-03D` | 3 | Đủ cột và đúng mã đơn. Ngày đặt khớp dữ liệu đơn. Tiền đúng giá trị, có phân cách và ký hiệu ₫. |
| `TC-FR11-04`, `TC-FR11-04B` | 2 | Hồ sơ Alpha chỉ hiện đơn Alpha. Hồ sơ Beta chỉ hiện đơn Beta. |
| `TC-FR11-05A`, `TC-FR11-05B`, `TC-FR11-06A`, `TC-FR11-06C`, `TC-FR11-06D` | 5 | Kiểm tra riêng nhãn tiếng Việt của `pending`, `confirmed`, `shipping`, `delivered`, `canceled`. |
| `TC-FR11-06B` | 1 | Năm trạng thái có phối màu badge khác nhau khi cùng hiển thị. |
| `TC-FR11-03B` | 1 | Lịch sử và trạng thái từng đơn vẫn hiển thị đúng sau khi tải lại trang trong cùng phiên. |

Các ca hủy đơn, gọi API trực tiếp và chuẩn chung của toàn trang trong bảng thiết kế được giữ làm tham chiếu và nằm ngoài 14 ca tự động FR-11 nêu trên.

---

### 4.3. FR-16 — Import Sản phẩm từ CSV (Web Admin)

**URL kiểm thử**: `http://localhost:5174/` → Đăng nhập Admin → Tab **Sản phẩm** (`📂 Import sản phẩm từ CSV`)  
**Đặc tả áp dụng**: FR-16, FR-12, SEC-02, SEC-03 (`eshop-sut/README.md`).

| ID | Phân loại | Yêu cầu (Requirement) | Dữ liệu đầu vào (Input Data) | Kết quả mong đợi (Expected Result) |
| :--- | :--- | :--- | :--- | :--- |
| **TC-FR16-01** | Positive | Admin import thành công file `.csv` hợp lệ gồm nhiều sản phẩm (FR-16). | File `valid_products.csv` chứa 2 dòng sản phẩm hợp lệ (`name != ""`, `price > 0`, đủ 5 cột chuẩn), đăng nhập tài khoản `admin@eshop.com`. | Bảng xem trước hiển thị đúng 2 dòng; sau khi bấm **Import**, hiển thị báo cáo thành công (`2/2 sản phẩm được thêm`) và cả 2 sản phẩm xuất hiện trong bảng danh sách sản phẩm. |
| **TC-FR16-02** | Boundary | Import sản phẩm tại giá biên hợp lệ nhỏ nhất `price = 1` (FR-16, BVA). | File `boundary_price_min.csv` có 1 sản phẩm với `price = 1`. | Hệ thống chấp nhận, import thành công `1/1` sản phẩm và lưu đúng giá `1` vào CSDL. |
| **TC-FR16-03** | Positive / Unicode | Import file `.csv` chứa dữ liệu tiếng Việt có dấu UTF-8 (FR-16). | File `vietnamese_utf8.csv` có tên/mô tả tiếng Việt (VD: `Chuột không dây Logitech,850000,Thiết kế công thái học,...`). | Bảng xem trước và danh sách sản phẩm sau khi import hiển thị chính xác ký tự tiếng Việt có dấu, không lỗi mã hóa. |
| **TC-FR16-04** | Positive / RFC 4180 | Hỗ trợ các trường chứa dấu phẩy bọc trong dấu nháy kép theo chuẩn RFC 4180 (FR-16). | File `rfc4180_comma.csv` chứa dòng: `"Bàn phím cơ, RGB Silent Switch",1200000,"Switch êm, đèn nền RGB",https://placehold.co/300,3`. | Bảng xem trước và dữ liệu sau import giữ nguyên đúng 5 cột: cột `name` = `Bàn phím cơ, RGB Silent Switch`, cột `price` = `1200000`, **không** bị cắt đôi làm lệch cột. |
| **TC-FR16-05** | Negative / Atomicity | Rollback toàn bộ giao dịch (All-or-Nothing) khi file CSV có dòng lỗi xen lẫn dòng đúng (FR-16). | File `mixed_valid_invalid.csv`: Dòng 1 hợp lệ (`name = "SP Hop Le", price = 500000`), Dòng 2 rỗng tên (`name = "", price = 300000`). | Hệ thống báo lỗi rõ ràng ở dòng 2 (thiếu tên) và **rollback toàn bộ** — `inserted = 0`, sản phẩm ở Dòng 1 **không** được thêm vào CSDL. |
| **TC-FR16-06** | Negative / Boundary | Từ chối import khi sản phẩm có giá tại biên không hợp lệ `price = 0` (FR-16, BVA). | File `invalid_price_zero.csv` chứa sản phẩm có `price = 0`. | Hệ thống từ chối import (HTTP 400 / báo lỗi giá phải là số dương `> 0`), không thêm sản phẩm giá `0` vào CSDL. |
| **TC-FR16-07** | Negative / Boundary | Từ chối import khi sản phẩm có giá âm `price < 0` (FR-16, BVA). | File `invalid_price_negative.csv` chứa sản phẩm có `price = -250000`. | Hệ thống từ chối import (HTTP 400 / báo lỗi giá không được âm), không thêm sản phẩm vào CSDL. |
| **TC-FR16-08** | Negative | Từ chối import khi giá sản phẩm không phải là số (`NaN` / chuỗi chữ) (FR-16). | File `invalid_price_text.csv` chứa sản phẩm có `price = "mot_tram_nghin"`. | Hệ thống từ chối import, hiển thị thông báo lỗi validation cụ thể cho cột `price` và rollback không thêm bản ghi lỗi vào CSDL. |
| **TC-FR16-09** | Negative / File Type | Chỉ chấp nhận tệp tin có phần mở rộng `.csv`, từ chối file sai định dạng (FR-16). | Thử chọn/upload file `invalid_format.txt` (không phải `.csv`) và kiểm tra thuộc tính `accept` của `<input type="file">`. | Thẻ `<input type="file">` có thuộc tính `accept=".csv"`; khi upload file `.txt`, giao diện từ chối và hiển thị thông báo lỗi định dạng tệp không hợp lệ. |
| **TC-FR16-10** | Edge / Empty Data | Xử lý file `.csv` chỉ chứa dòng header, không có dòng dữ liệu nào (FR-16). | File `header_only.csv` chỉ có 1 dòng: `name,price,description,imageUrl,category_id`. | Không có dòng xem trước, nút **Import** ở trạng thái vô hiệu hóa (`disabled`), không cho phép gửi request import rỗng. |
| **TC-FR16-11** | Negative / Reporting | Hiển thị báo cáo chi tiết số dòng thành công, số dòng lỗi và lý do khi toàn bộ dòng đều lỗi (FR-16). | File `all_invalid.csv` gồm 2 dòng đều rỗng `name`. | Báo cáo kết quả hiển thị rõ: `0` dòng thành công, `2` dòng lỗi kèm danh sách lý do cụ thể cho từng dòng (`Hàng 2`, `Hàng 3`). |
| **TC-FR16-12** | Security / RBAC | Ngăn chặn tài khoản User thường (`role = 'user'`) gọi API Import của Admin (FR-12, SEC-03). | Đăng nhập `test@eshop.com` lấy JWT Token → gửi `POST /api/admin/import-products` với payload hợp lệ. | Backend từ chối với mã **HTTP 403 Forbidden**, không có sản phẩm nào được thêm vào CSDL. |
| **TC-FR16-13** | Security / Auth | Ngăn chặn khách vãng lai (không có JWT Token) gọi API Import (FR-12, SEC-02). | Gửi `POST /api/admin/import-products` không kèm header `Authorization`. | Backend từ chối với mã **HTTP 401 Unauthorized**. |
| **TC-FR16-14** | UI / Usability | Kiểm tra liên kết tải file mẫu CSV (`template_import.csv`) đúng cấu trúc header (FR-16). | Tại mục Import CSV trên Web Admin, kiểm tra thẻ `<a>` "Tải file mẫu (template.csv)". | Liên kết hiển thị rõ, có thuộc tính `download` kết thúc bằng `.csv`, và nội dung `href` chứa đúng header chuẩn `name,price,description,imageUrl,category_id`. |

---

## 5. Tổng hợp Phân bổ Ca Kiểm thử

| Tính năng | Positive | Negative | Boundary / Edge | Security | UI / A11y / Usability | Tổng cộng |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **FR-05 (Web Frontend)** | 4 | 1 | 2 | 3 | 4 | **14** |
| **FR-11 (Web Frontend)** | 6 | 3 | 0 | 2 | 3 *(gồm Empty/Format/Structure)* | **14** |
| **FR-16 (Web Admin)** | 3 | 5 | 2 | 2 | 2 *(gồm Template/Empty)* | **14** |
| **Tổng cộng** | **13** | **9** | **4** | **7** | **9** | **42** |

---

> **Ghi chú duyệt thiết kế**: Tài liệu này dừng ở bước thiết kế Test Plan theo yêu cầu. Sau khi sinh viên duyệt danh sách 42 ca kiểm thử trên, bước tiếp theo sẽ tiến hành khởi tạo dự án Playwright, tách bộ dữ liệu DDT (`.json`/`.csv`), sinh và tinh chỉnh từng automation script cho FR-05, FR-11 (Web), FR-16, và chạy đa trình duyệt (Chromium, Firefox, WebKit).
