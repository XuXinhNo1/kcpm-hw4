# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr16.spec.js >> FR-16: Import Sản phẩm từ CSV (Web Admin) >> TC-FR16-07: Từ chối nhập sản phẩm có giá âm và không lưu vào CSDL
- Location: tests\fr16.spec.js:327:5

# Error details

```
Error: SRS FR-16 yêu cầu không thêm sản phẩm nào vào CSDL khi dòng dữ liệu không hợp lệ

expect(received).toBe(expected) // Object.is equality

Expected: 10
Received: 11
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
        - button "Import 1 sản phẩm" [ref=e23] [cursor=pointer]
      - paragraph [ref=e25]: "✅ Import hoàn tất: 1/1 sản phẩm được thêm"
    - generic [ref=e26]:
      - heading "Thêm sản phẩm mới" [level=3] [ref=e27]
      - generic [ref=e28]:
        - textbox "Tên sản phẩm" [required] [ref=e29]
        - spinbutton "Giá tiền" [ref=e30]
        - textbox "URL Ảnh" [ref=e31]
        - textbox "Mô tả" [ref=e32]
        - combobox [ref=e33]:
          - option "Điện thoại" [selected]
          - option "Laptop"
          - option "Phụ kiện"
      - button "Lưu sản phẩm" [ref=e34] [cursor=pointer]
    - table [ref=e35]:
      - rowgroup [ref=e36]:
        - row [ref=e37]:
          - columnheader "Ảnh" [ref=e38]
          - columnheader "Tên SP" [ref=e39]
          - columnheader "Giá" [ref=e40]
          - columnheader "Hành động" [ref=e41]
      - rowgroup [ref=e42]:
        - row [ref=e43]:
          - cell [ref=e44]:
            - img "iPhone 15 Pro Max" [ref=e45]
          - cell "iPhone 15 Pro Max" [ref=e46]
          - cell "30000000 ₫" [ref=e47]
          - cell [ref=e48]:
            - button "Sửa" [ref=e49] [cursor=pointer]
            - button "Xóa" [ref=e50] [cursor=pointer]
        - row [ref=e51]:
          - cell [ref=e52]:
            - img "Samsung Galaxy S24 Ultra" [ref=e53]
          - cell "Samsung Galaxy S24 Ultra" [ref=e54]
          - cell "28000000 ₫" [ref=e55]
          - cell [ref=e56]:
            - button "Sửa" [ref=e57] [cursor=pointer]
            - button "Xóa" [ref=e58] [cursor=pointer]
        - row [ref=e59]:
          - cell [ref=e60]:
            - img "MacBook Pro M3" [ref=e61]
          - cell "MacBook Pro M3" [ref=e62]
          - cell "45000000 ₫" [ref=e63]
          - cell [ref=e64]:
            - button "Sửa" [ref=e65] [cursor=pointer]
            - button "Xóa" [ref=e66] [cursor=pointer]
        - row [ref=e67]:
          - cell [ref=e68]:
            - img "Tai nghe AirPods Pro 2" [ref=e69]
          - cell "Tai nghe AirPods Pro 2" [ref=e70]
          - cell "6000000 ₫" [ref=e71]
          - cell [ref=e72]:
            - button "Sửa" [ref=e73] [cursor=pointer]
            - button "Xóa" [ref=e74] [cursor=pointer]
        - row [ref=e75]:
          - cell [ref=e76]:
            - img "Bàn phím cơ Keychron Q1" [ref=e77]
          - cell "Bàn phím cơ Keychron Q1" [ref=e78]
          - cell "4000000 ₫" [ref=e79]
          - cell [ref=e80]:
            - button "Sửa" [ref=e81] [cursor=pointer]
            - button "Xóa" [ref=e82] [cursor=pointer]
        - row [ref=e83]:
          - cell [ref=e84]:
            - img "Sạc dự phòng Anker 20000mAh [4ce46fab]" [ref=e85]
          - cell "Sạc dự phòng Anker 20000mAh [4ce46fab]" [ref=e86]
          - cell "1250000 ₫" [ref=e87]
          - cell [ref=e88]:
            - button "Sửa" [ref=e89] [cursor=pointer]
            - button "Xóa" [ref=e90] [cursor=pointer]
        - row [ref=e91]:
          - cell [ref=e92]:
            - img "Chuột không dây Logitech MX Master 3S [d7d1d07d]" [ref=e93]
          - cell "Chuột không dây Logitech MX Master 3S [d7d1d07d]" [ref=e94]
          - cell "2490000 ₫" [ref=e95]
          - cell [ref=e96]:
            - button "Sửa" [ref=e97] [cursor=pointer]
            - button "Xóa" [ref=e98] [cursor=pointer]
        - row [ref=e99]:
          - cell [ref=e100]:
            - img "Tai nghe chụp tai Sony WH-1000XM5 [d7d1d07d]" [ref=e101]
          - cell "Tai nghe chụp tai Sony WH-1000XM5 [d7d1d07d]" [ref=e102]
          - cell "8490000 ₫" [ref=e103]
          - cell [ref=e104]:
            - button "Sửa" [ref=e105] [cursor=pointer]
            - button "Xóa" [ref=e106] [cursor=pointer]
        - row [ref=e107]:
          - cell [ref=e108]:
            - img "Tem dán bảo vệ giá biên 1đ [a5a01767]" [ref=e109]
          - cell "Tem dán bảo vệ giá biên 1đ [a5a01767]" [ref=e110]
          - cell "1 ₫" [ref=e111]
          - cell [ref=e112]:
            - button "Sửa" [ref=e113] [cursor=pointer]
            - button "Xóa" [ref=e114] [cursor=pointer]
        - row [ref=e115]:
          - cell [ref=e116]:
            - img "Sản phẩm giá bằng 0" [ref=e117]
          - cell "Sản phẩm giá bằng 0" [ref=e118]
          - cell "0 ₫" [ref=e119]
          - cell [ref=e120]:
            - button "Sửa" [ref=e121] [cursor=pointer]
            - button "Xóa" [ref=e122] [cursor=pointer]
        - row [ref=e123]:
          - cell [ref=e124]:
            - img "Sản phẩm giá âm" [ref=e125]
          - cell "Sản phẩm giá âm" [ref=e126]
          - cell "-250000 ₫" [ref=e127]
          - cell [ref=e128]:
            - button "Sửa" [ref=e129] [cursor=pointer]
            - button "Xóa" [ref=e130] [cursor=pointer]
```

# Test source

```ts
  265 |           ).toHaveText(expectedRow[colName]);
  266 |         }
  267 |       }
  268 |     });
  269 |   }
  270 | 
  271 |   test(`${fr16Data.invalidExtensionCase.id}: ${fr16Data.invalidExtensionCase.title}`, async ({
  272 |     page,
  273 |     request,
  274 |   }) => {
  275 |     const tc = fr16Data.invalidExtensionCase;
  276 |     await openAdminProductsTab(page, request);
  277 | 
  278 |     const importSection = getImportSection(page);
  279 |     const fileInput = importSection.locator('input[type="file"]');
  280 | 
  281 |     await expect(
  282 |       fileInput,
  283 |       'SRS FR-16 yêu cầu chỉ chấp nhận file có phần mở rộng .csv (thuộc tính accept=".csv")'
  284 |     ).toHaveAttribute('accept', new RegExp(tc.expectedAcceptPattern, 'i'));
  285 | 
  286 |     await fileInput.setInputFiles({
  287 |       name: tc.fileName,
  288 |       mimeType: tc.mimeType,
  289 |       buffer: Buffer.from(tc.contentLines.join('\n'), 'utf8'),
  290 |     });
  291 | 
  292 |     await expect(importSection.getByRole('table')).toHaveCount(0);
  293 |     await expect(
  294 |       importSection.getByRole('button', { name: /Import/i })
  295 |     ).toBeDisabled();
  296 |     await expect(importSection).toContainText(new RegExp(tc.expectedErrorPattern, 'i'));
  297 |   });
  298 | 
  299 |   test(`${fr16Data.invalidHeaderCase.id}: ${fr16Data.invalidHeaderCase.title}`, async ({
  300 |     page,
  301 |     request,
  302 |   }) => {
  303 |     const tc = fr16Data.invalidHeaderCase;
  304 |     await openAdminProductsTab(page, request);
  305 | 
  306 |     const importSection = getImportSection(page);
  307 |     const fileInput = importSection.locator('input[type="file"]');
  308 | 
  309 |     await fileInput.setInputFiles({
  310 |       name: tc.fileName,
  311 |       mimeType: 'text/csv',
  312 |       buffer: Buffer.from(tc.csvLines.join('\n'), 'utf8'),
  313 |     });
  314 | 
  315 |     const importButton = importSection.getByRole('button', { name: /Import/i });
  316 |     await expect(
  317 |       importButton,
  318 |       'SRS FR-16 yêu cầu dòng đầu tiên đúng header chuẩn; không được cho phép Import khi header sai'
  319 |     ).toBeDisabled();
  320 |     await expect(
  321 |       importSection,
  322 |       'Hệ thống phải thông báo lỗi khi dòng header CSV không đúng chuẩn'
  323 |     ).toContainText(new RegExp(tc.expectedErrorPattern, 'i'));
  324 |   });
  325 | 
  326 |   for (const tc of fr16Data.invalidRowImportCases) {
  327 |     test(`${tc.id}: ${tc.title}`, async ({ page, request }) => {
  328 |       await openAdminProductsTab(page, request);
  329 | 
  330 |       const beforeRes = await request.get(`${API_BASE_URL}/api/products`);
  331 |       expect(beforeRes.ok()).toBe(true);
  332 |       const beforeProducts = await beforeRes.json();
  333 | 
  334 |       const importSection = getImportSection(page);
  335 |       const fileInput = importSection.locator('input[type="file"]');
  336 | 
  337 |       await fileInput.setInputFiles({
  338 |         name: tc.fileName,
  339 |         mimeType: 'text/csv',
  340 |         buffer: buildCsvBuffer(fr16Data.expectedHeaders, tc.rows),
  341 |       });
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
> 365 |       ).toBe(beforeProducts.length);
      |         ^ Error: SRS FR-16 yêu cầu không thêm sản phẩm nào vào CSDL khi dòng dữ liệu không hợp lệ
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
  442 |     ).toBe(0);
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
```