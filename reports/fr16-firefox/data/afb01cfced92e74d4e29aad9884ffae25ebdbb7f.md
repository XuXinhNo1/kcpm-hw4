# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr16.spec.js >> FR-16: Import Sản phẩm từ CSV (Web Admin) >> TC-FR16-05: Lô CSV gồm dòng hợp lệ rồi đến dòng lỗi phải báo lỗi và rollback toàn bộ (không lưu dòng hợp lệ)
- Location: tests\fr16.spec.js:391:3

# Error details

```
Error: SRS FR-16 (All-or-Nothing): khi có dòng lỗi, số sản phẩm được thêm phải là 0

expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 1
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - heading "EShop Admin" [level=1] [ref=e5]
    - list [ref=e6]:
      - listitem [ref=e7] [cursor=pointer]: Dashboard
      - listitem [ref=e8] [cursor=pointer]: Danh mục
      - listitem [ref=e9] [cursor=pointer]: Sản phẩm
      - listitem [ref=e10] [cursor=pointer]: Mã Giảm Giá
      - listitem [ref=e11] [cursor=pointer]: Đơn hàng
      - listitem [ref=e12] [cursor=pointer]: Người dùng
      - listitem [ref=e13] [cursor=pointer]: Đăng xuất
  - generic [ref=e15]:
    - heading "Quản lý Sản phẩm" [level=2] [ref=e16]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "📂 Import sản phẩm từ CSV" [level=3] [ref=e19]
        - link "Tải file mẫu (template.csv)" [ref=e20] [cursor=pointer]:
          - /url: data:text/csv;charset=utf-8,…
      - generic [ref=e21]:
        - button "Choose File" [ref=e22]
        - button "Import 2 sản phẩm" [ref=e23] [cursor=pointer]
      - generic [ref=e24]:
        - paragraph [ref=e25]: "✅ Import hoàn tất: 1/2 sản phẩm được thêm"
        - list [ref=e26]:
          - listitem [ref=e27]: "Hàng 3: Thiếu tên sản phẩm"
    - generic [ref=e28]:
      - heading "Thêm sản phẩm mới" [level=3] [ref=e29]
      - generic [ref=e30]:
        - textbox "Tên sản phẩm" [required] [ref=e31]
        - spinbutton "Giá tiền" [ref=e32]
        - textbox "URL Ảnh" [ref=e33]
        - textbox "Mô tả" [ref=e34]
        - combobox [ref=e35]:
          - option "Điện thoại" [selected]
          - option "Laptop"
          - option "Phụ kiện"
      - button "Lưu sản phẩm" [ref=e36] [cursor=pointer]
    - table [ref=e37]:
      - rowgroup [ref=e38]:
        - row [ref=e39]:
          - columnheader "Ảnh" [ref=e40]
          - columnheader "Tên SP" [ref=e41]
          - columnheader "Giá" [ref=e42]
          - columnheader "Hành động" [ref=e43]
      - rowgroup [ref=e44]:
        - row [ref=e45]:
          - cell [ref=e46]:
            - img "iPhone 15 Pro Max" [ref=e47]
          - cell "iPhone 15 Pro Max" [ref=e48]
          - cell "30000000 ₫" [ref=e49]
          - cell [ref=e50]:
            - button "Sửa" [ref=e51] [cursor=pointer]
            - button "Xóa" [ref=e52] [cursor=pointer]
        - row [ref=e53]:
          - cell [ref=e54]:
            - img "Samsung Galaxy S24 Ultra" [ref=e55]
          - cell "Samsung Galaxy S24 Ultra" [ref=e56]
          - cell "28000000 ₫" [ref=e57]
          - cell [ref=e58]:
            - button "Sửa" [ref=e59] [cursor=pointer]
            - button "Xóa" [ref=e60] [cursor=pointer]
        - row [ref=e61]:
          - cell [ref=e62]:
            - img "MacBook Pro M3" [ref=e63]
          - cell "MacBook Pro M3" [ref=e64]
          - cell "45000000 ₫" [ref=e65]
          - cell [ref=e66]:
            - button "Sửa" [ref=e67] [cursor=pointer]
            - button "Xóa" [ref=e68] [cursor=pointer]
        - row [ref=e69]:
          - cell [ref=e70]:
            - img "Tai nghe AirPods Pro 2" [ref=e71]
          - cell "Tai nghe AirPods Pro 2" [ref=e72]
          - cell "6000000 ₫" [ref=e73]
          - cell [ref=e74]:
            - button "Sửa" [ref=e75] [cursor=pointer]
            - button "Xóa" [ref=e76] [cursor=pointer]
        - row [ref=e77]:
          - cell [ref=e78]:
            - img "Bàn phím cơ Keychron Q1" [ref=e79]
          - cell "Bàn phím cơ Keychron Q1" [ref=e80]
          - cell "4000000 ₫" [ref=e81]
          - cell [ref=e82]:
            - button "Sửa" [ref=e83] [cursor=pointer]
            - button "Xóa" [ref=e84] [cursor=pointer]
        - row [ref=e85]:
          - cell [ref=e86]:
            - img "Sạc dự phòng Anker 20000mAh [4ce46fab]" [ref=e87]
          - cell "Sạc dự phòng Anker 20000mAh [4ce46fab]" [ref=e88]
          - cell "1250000 ₫" [ref=e89]
          - cell [ref=e90]:
            - button "Sửa" [ref=e91] [cursor=pointer]
            - button "Xóa" [ref=e92] [cursor=pointer]
        - row [ref=e93]:
          - cell [ref=e94]:
            - img "Chuột không dây Logitech MX Master 3S [d7d1d07d]" [ref=e95]
          - cell "Chuột không dây Logitech MX Master 3S [d7d1d07d]" [ref=e96]
          - cell "2490000 ₫" [ref=e97]
          - cell [ref=e98]:
            - button "Sửa" [ref=e99] [cursor=pointer]
            - button "Xóa" [ref=e100] [cursor=pointer]
        - row [ref=e101]:
          - cell [ref=e102]:
            - img "Tai nghe chụp tai Sony WH-1000XM5 [d7d1d07d]" [ref=e103]
          - cell "Tai nghe chụp tai Sony WH-1000XM5 [d7d1d07d]" [ref=e104]
          - cell "8490000 ₫" [ref=e105]
          - cell [ref=e106]:
            - button "Sửa" [ref=e107] [cursor=pointer]
            - button "Xóa" [ref=e108] [cursor=pointer]
        - row [ref=e109]:
          - cell [ref=e110]:
            - img "Tem dán bảo vệ giá biên 1đ [a5a01767]" [ref=e111]
          - cell "Tem dán bảo vệ giá biên 1đ [a5a01767]" [ref=e112]
          - cell "1 ₫" [ref=e113]
          - cell [ref=e114]:
            - button "Sửa" [ref=e115] [cursor=pointer]
            - button "Xóa" [ref=e116] [cursor=pointer]
        - row [ref=e117]:
          - cell [ref=e118]:
            - img "Sản phẩm giá bằng 0" [ref=e119]
          - cell "Sản phẩm giá bằng 0" [ref=e120]
          - cell "0 ₫" [ref=e121]
          - cell [ref=e122]:
            - button "Sửa" [ref=e123] [cursor=pointer]
            - button "Xóa" [ref=e124] [cursor=pointer]
        - row [ref=e125]:
          - cell [ref=e126]:
            - img "Sản phẩm giá âm" [ref=e127]
          - cell "Sản phẩm giá âm" [ref=e128]
          - cell "-250000 ₫" [ref=e129]
          - cell [ref=e130]:
            - button "Sửa" [ref=e131] [cursor=pointer]
            - button "Xóa" [ref=e132] [cursor=pointer]
        - row [ref=e133]:
          - cell [ref=e134]:
            - img "Sản phẩm giá chữ" [ref=e135]
          - cell "Sản phẩm giá chữ" [ref=e136]
          - cell "mot_tram_nghin ₫" [ref=e137]
          - cell [ref=e138]:
            - button "Sửa" [ref=e139] [cursor=pointer]
            - button "Xóa" [ref=e140] [cursor=pointer]
        - row [ref=e141]:
          - cell [ref=e142]:
            - img "Sản phẩm hợp lệ phải được rollback" [ref=e143]
          - cell "Sản phẩm hợp lệ phải được rollback" [ref=e144]
          - cell "500000 ₫" [ref=e145]
          - cell [ref=e146]:
            - button "Sửa" [ref=e147] [cursor=pointer]
            - button "Xóa" [ref=e148] [cursor=pointer]
```

# Test source

```ts
  342 | 
  343 |       const importButton = importSection.getByRole('button', {
  344 |         name: `Import ${tc.rows.length} sản phẩm`,
  345 |         exact: true,
  346 |       });
  347 |       await expect(importButton).toBeEnabled();
  348 | 
  349 |       const [importResponse] = await Promise.all([
  350 |         page.waitForResponse(
  351 |           (res) =>
  352 |             new URL(res.url()).pathname === '/api/admin/import-products' &&
  353 |             res.request().method() === 'POST'
  354 |         ),
  355 |         importButton.click(),
  356 |       ]);
  357 | 
  358 |       const afterRes = await request.get(`${API_BASE_URL}/api/products`);
  359 |       expect(afterRes.ok()).toBe(true);
  360 |       const afterProducts = await afterRes.json();
  361 | 
  362 |       expect(
  363 |         afterProducts.length,
  364 |         'SRS FR-16 yêu cầu không thêm sản phẩm nào vào CSDL khi dòng dữ liệu không hợp lệ'
  365 |       ).toBe(beforeProducts.length);
  366 | 
  367 |       if (tc.forbiddenProductName) {
  368 |         const persisted = afterProducts.find((p) => p.name === tc.forbiddenProductName);
  369 |         expect(
  370 |           persisted,
  371 |           `Sản phẩm không hợp lệ "${tc.forbiddenProductName}" không được tồn tại trong CSDL`
  372 |         ).toBeUndefined();
  373 |       }
  374 | 
  375 |       const body = await importResponse.json().catch(() => ({}));
  376 |       const hasBackendError =
  377 |         importResponse.status() >= 400 ||
  378 |         (Array.isArray(body.errors) && body.errors.length > 0);
  379 |       expect(
  380 |         hasBackendError,
  381 |         'Backend phải trả về lỗi hoặc danh sách errors rõ ràng cho dòng không hợp lệ'
  382 |       ).toBe(true);
  383 | 
  384 |       await expect(
  385 |         importSection,
  386 |         'Giao diện phải hiển thị thông báo lỗi/lý do rõ ràng sau khi import dòng không hợp lệ'
  387 |       ).toContainText(new RegExp(tc.expectedErrorPattern, 'i'));
  388 |     });
  389 |   }
  390 | 
  391 |   test(`${fr16Data.atomicRollbackCase.id}: ${fr16Data.atomicRollbackCase.title}`, async ({
  392 |     page,
  393 |     request,
  394 |   }) => {
  395 |     const tc = fr16Data.atomicRollbackCase;
  396 |     await openAdminProductsTab(page, request);
  397 | 
  398 |     const beforeRes = await request.get(`${API_BASE_URL}/api/products`);
  399 |     expect(beforeRes.ok()).toBe(true);
  400 |     const beforeProducts = await beforeRes.json();
  401 | 
  402 |     const importSection = getImportSection(page);
  403 |     const fileInput = importSection.locator('input[type="file"]');
  404 | 
  405 |     await fileInput.setInputFiles({
  406 |       name: tc.fileName,
  407 |       mimeType: 'text/csv',
  408 |       buffer: buildCsvBuffer(fr16Data.expectedHeaders, tc.rows),
  409 |     });
  410 | 
  411 |     const importButton = importSection.getByRole('button', {
  412 |       name: `Import ${tc.rows.length} sản phẩm`,
  413 |       exact: true,
  414 |     });
  415 |     await expect(importButton).toBeEnabled();
  416 | 
  417 |     const [importResponse] = await Promise.all([
  418 |       page.waitForResponse(
  419 |         (res) =>
  420 |           new URL(res.url()).pathname === '/api/admin/import-products' &&
  421 |           res.request().method() === 'POST'
  422 |       ),
  423 |       importButton.click(),
  424 |     ]);
  425 | 
  426 |     const body = await importResponse.json().catch(() => ({}));
  427 | 
  428 |     // 1. Kiểm tra báo lỗi dòng không hợp lệ trên giao diện
  429 |     await expect(
  430 |       importSection,
  431 |       'Giao diện phải hiển thị báo lỗi chi tiết cho dòng bị thiếu tên'
  432 |     ).toContainText(new RegExp(tc.expectedErrorPattern, 'i'));
  433 | 
  434 |     // 2. Xác minh toàn bộ giao dịch đã rollback (dòng hợp lệ KHÔNG được lưu)
  435 |     const afterRes = await request.get(`${API_BASE_URL}/api/products`);
  436 |     expect(afterRes.ok()).toBe(true);
  437 |     const afterProducts = await afterRes.json();
  438 | 
  439 |     expect(
  440 |       body.inserted || 0,
  441 |       'SRS FR-16 (All-or-Nothing): khi có dòng lỗi, số sản phẩm được thêm phải là 0'
> 442 |     ).toBe(0);
      |       ^ Error: SRS FR-16 (All-or-Nothing): khi có dòng lỗi, số sản phẩm được thêm phải là 0
  443 |     expect(
  444 |       afterProducts.length,
  445 |       'SRS FR-16 (All-or-Nothing): tổng số sản phẩm trong CSDL phải giữ nguyên sau rollback'
  446 |     ).toBe(beforeProducts.length);
  447 | 
  448 |     const leakedProduct = afterProducts.find((p) => p.name === tc.validRowProductName);
  449 |     expect(
  450 |       leakedProduct,
  451 |       `Dòng hợp lệ "${tc.validRowProductName}" phải bị rollback và không tồn tại trong CSDL`
  452 |     ).toBeUndefined();
  453 | 
  454 |     const productsTable = getProductsTable(page);
  455 |     await expect(
  456 |       productsTable.getByRole('cell', { name: tc.validRowProductName, exact: true })
  457 |     ).toHaveCount(0);
  458 |   });
  459 | 
  460 |   test(`${fr16Data.headerOnlyCsvCase.id}: ${fr16Data.headerOnlyCsvCase.title}`, async ({
  461 |     page,
  462 |     request,
  463 |   }) => {
  464 |     const tc = fr16Data.headerOnlyCsvCase;
  465 |     await openAdminProductsTab(page, request);
  466 | 
  467 |     const importSection = getImportSection(page);
  468 |     const fileInput = importSection.locator('input[type="file"]');
  469 | 
  470 |     await fileInput.setInputFiles({
  471 |       name: tc.fileName,
  472 |       mimeType: 'text/csv',
  473 |       buffer: Buffer.from(tc.csvLines.join('\n'), 'utf8'),
  474 |     });
  475 | 
  476 |     await expect(importSection.getByRole('table')).toHaveCount(0);
  477 |     await expect(
  478 |       importSection.getByRole('button', { name: /Import/i })
  479 |     ).toBeDisabled();
  480 |   });
  481 | 
  482 |   test(`${fr16Data.rbacSecurityCases.userRoleForbidden.id}: ${fr16Data.rbacSecurityCases.userRoleForbidden.title}`, async ({
  483 |     request,
  484 |   }) => {
  485 |     const tc = fr16Data.rbacSecurityCases.userRoleForbidden;
  486 |     const loginRes = await request.post(`${API_BASE_URL}/api/login`, {
  487 |       data: fr16Data.rbacSecurityCases.regularUserCredentials,
  488 |     });
  489 |     expect(loginRes.ok()).toBe(true);
  490 |     const { token } = await loginRes.json();
  491 | 
  492 |     const importRes = await request.post(`${API_BASE_URL}/api/admin/import-products`, {
  493 |       headers: { Authorization: `Bearer ${token}` },
  494 |       data: { products: tc.payload },
  495 |     });
  496 | 
  497 |     expect(
  498 |       importRes.status(),
  499 |       'SRS FR-12 & SEC-03 yêu cầu từ chối tài khoản role=user với HTTP 403 Forbidden'
  500 |     ).toBe(tc.expectedStatus);
  501 |   });
  502 | 
  503 |   test(`${fr16Data.rbacSecurityCases.unauthenticatedUnauthorized.id}: ${fr16Data.rbacSecurityCases.unauthenticatedUnauthorized.title}`, async ({
  504 |     request,
  505 |   }) => {
  506 |     const tc = fr16Data.rbacSecurityCases.unauthenticatedUnauthorized;
  507 | 
  508 |     const importRes = await request.post(`${API_BASE_URL}/api/admin/import-products`, {
  509 |       data: { products: tc.payload },
  510 |     });
  511 | 
  512 |     expect(
  513 |       importRes.status(),
  514 |       'SRS FR-12 & SEC-02 yêu cầu từ chối request thiếu JWT Token với HTTP 401 Unauthorized'
  515 |     ).toBe(tc.expectedStatus);
  516 |   });
  517 | });
  518 | 
```