# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr16.spec.js >> FR-16: Import Sản phẩm từ CSV (Web Admin) >> TC-FR16-04B: Xem trước CSV có mô tả chứa dấu phẩy và dấu nháy kép thoát theo RFC 4180 giữ nguyên đúng 5 cột
- Location: tests\fr16.spec.js:231:5

# Error details

```
Error: Dòng 1, cột "description" phải giữ nguyên giá trị đúng theo chuẩn RFC 4180

expect(locator).toHaveText(expected) failed

Locator:  locator('div.bg-blue-50').filter({ has: getByRole('heading', { name: /Import sản phẩm từ CSV/i }) }).getByRole('table').locator('tbody tr').first().getByRole('cell').nth(2)
Expected: "Âm thanh \"Hi-Res\", chống ồn chủ động"
Received: "\"Âm thanh \"\"Hi-Res\"\""
Timeout:  7000ms

Call log:
  - Dòng 1, cột "description" phải giữ nguyên giá trị đúng theo chuẩn RFC 4180 locator('div.bg-blue-50').filter({ has: getByRole('heading', { name: /Import sản phẩm từ CSV/i }) }).getByRole('table').locator('tbody tr').first().getByRole('cell').nth(2) with timeout 7000ms
  - waiting for locator('div.bg-blue-50').filter({ has: getByRole('heading', { name: /Import sản phẩm từ CSV/i }) }).getByRole('table').locator('tbody tr').first().getByRole('cell').nth(2)
    18 × locator resolved to <td class="p-1 border">"Âm thanh ""Hi-Res""</td>
       - unexpected value ""Âm thanh ""Hi-Res"""

```

```yaml
- cell "\"Âm thanh \"\"Hi-Res\"\""
```

# Test source

```ts
  165 |       const importSection = getImportSection(page);
  166 |       const fileInput = importSection.locator('input[type="file"]');
  167 | 
  168 |       await fileInput.setInputFiles({
  169 |         name: tc.fileName,
  170 |         mimeType: 'text/csv',
  171 |         buffer: buildCsvBuffer(fr16Data.expectedHeaders, uniqueRows),
  172 |       });
  173 | 
  174 |       const importButton = importSection.getByRole('button', {
  175 |         name: `Import ${uniqueRows.length} sản phẩm`,
  176 |         exact: true,
  177 |       });
  178 |       await expect(importButton).toBeEnabled();
  179 | 
  180 |       const [importResponse, refreshResponse] = await Promise.all([
  181 |         page.waitForResponse(
  182 |           (res) =>
  183 |             new URL(res.url()).pathname === '/api/admin/import-products' &&
  184 |             res.request().method() === 'POST'
  185 |         ),
  186 |         page.waitForResponse(
  187 |           (res) =>
  188 |             new URL(res.url()).pathname === '/api/products' &&
  189 |             res.request().method() === 'GET' &&
  190 |             res.status() === 200
  191 |         ),
  192 |         importButton.click(),
  193 |       ]);
  194 | 
  195 |       expect(importResponse.status()).toBe(200);
  196 |       expect(refreshResponse.status()).toBe(200);
  197 | 
  198 |       const importBody = await importResponse.json();
  199 |       expect(importBody.inserted).toBe(tc.expectedInserted);
  200 |       expect(importBody.errors).toEqual([]);
  201 | 
  202 |       await expect(importSection).toContainText(
  203 |         `Import hoàn tất: ${tc.expectedInserted}/${uniqueRows.length} sản phẩm được thêm`
  204 |       );
  205 | 
  206 |       // Xác minh dữ liệu đọc lại từ Backend API sau khi nhập
  207 |       const afterRes = await request.get(`${API_BASE_URL}/api/products`);
  208 |       expect(afterRes.ok()).toBe(true);
  209 |       const afterProducts = await afterRes.json();
  210 |       expect(afterProducts.length).toBe(beforeProducts.length + tc.expectedInserted);
  211 | 
  212 |       const productsTable = getProductsTable(page);
  213 |       for (const expectedRow of uniqueRows) {
  214 |         const stored = afterProducts.find((p) => p.name === expectedRow.name);
  215 |         expect(stored, `Phải đọc lại được sản phẩm "${expectedRow.name}" từ CSDL`).toBeTruthy();
  216 |         expect(Number(stored.price)).toBe(expectedRow.price);
  217 |         expect(stored.description).toBe(expectedRow.description);
  218 |         expect(stored.imageUrl).toBe(expectedRow.imageUrl);
  219 |         expect(Number(stored.category_id)).toBe(expectedRow.category_id);
  220 | 
  221 |         const uiRow = productsTable.getByRole('row').filter({
  222 |           has: page.getByRole('cell', { name: expectedRow.name, exact: true }),
  223 |         });
  224 |         await expect(uiRow).toHaveCount(1);
  225 |         await expect(uiRow.getByRole('cell').nth(2)).toHaveText(`${expectedRow.price} ₫`);
  226 |       }
  227 |     });
  228 |   }
  229 | 
  230 |   for (const tc of fr16Data.rfc4180PreviewCases) {
  231 |     test(`${tc.id}: ${tc.title}`, async ({ page, request }) => {
  232 |       await openAdminProductsTab(page, request);
  233 | 
  234 |       const importSection = getImportSection(page);
  235 |       const fileInput = importSection.locator('input[type="file"]');
  236 | 
  237 |       await fileInput.setInputFiles({
  238 |         name: tc.fileName,
  239 |         mimeType: 'text/csv',
  240 |         buffer: Buffer.from(tc.csvLines.join('\n'), 'utf8'),
  241 |       });
  242 | 
  243 |       const previewTable = importSection.getByRole('table');
  244 |       await expect(previewTable).toBeVisible();
  245 | 
  246 |       for (const header of fr16Data.expectedHeaders) {
  247 |         await expect(
  248 |           previewTable.getByRole('columnheader', { name: header, exact: true })
  249 |         ).toBeVisible();
  250 |       }
  251 | 
  252 |       const previewRows = previewTable.locator('tbody tr');
  253 |       await expect(previewRows).toHaveCount(tc.expectedPreviewRows.length);
  254 | 
  255 |       for (let i = 0; i < tc.expectedPreviewRows.length; i++) {
  256 |         const expectedRow = tc.expectedPreviewRows[i];
  257 |         const cells = previewRows.nth(i).getByRole('cell');
  258 |         await expect(cells).toHaveCount(fr16Data.expectedHeaders.length);
  259 | 
  260 |         for (let col = 0; col < fr16Data.expectedHeaders.length; col++) {
  261 |           const colName = fr16Data.expectedHeaders[col];
  262 |           await expect(
  263 |             cells.nth(col),
  264 |             `Dòng ${i + 1}, cột "${colName}" phải giữ nguyên giá trị đúng theo chuẩn RFC 4180`
> 265 |           ).toHaveText(expectedRow[colName]);
      |             ^ Error: Dòng 1, cột "description" phải giữ nguyên giá trị đúng theo chuẩn RFC 4180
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
  365 |       ).toBe(beforeProducts.length);
```