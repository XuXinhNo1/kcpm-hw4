const { randomUUID } = require('node:crypto');
const { test, expect } = require('@playwright/test');
const fr16Data = require('../data/fr16.json');

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';
const ADMIN_BASE_URL = process.env.ADMIN_BASE_URL || 'http://localhost:5174';

function withUniqueProductNames(rows) {
  const tag = randomUUID().slice(0, 8);
  return rows.map((row) => ({
    ...row,
    name: row.name ? `${row.name} [${tag}]` : row.name,
  }));
}

function buildCsvBuffer(headers, rows) {
  const lines = [
    headers.join(','),
    ...rows.map((row) => headers.map((h) => String(row[h] ?? '')).join(',')),
  ];
  return Buffer.from(lines.join('\n'), 'utf8');
}

async function loginAdminApi(request) {
  const res = await request.post(`${API_BASE_URL}/api/login`, {
    data: fr16Data.adminCredentials,
  });
  expect(res.ok(), 'Đăng nhập tài khoản Admin').toBe(true);
  const body = await res.json();
  return body.token;
}

async function openAdminProductsTab(page, request) {
  const adminToken = await loginAdminApi(request);
  await page.context().setStorageState({
    cookies: [],
    origins: [
      {
        origin: new URL(ADMIN_BASE_URL).origin,
        localStorage: [{ name: 'adminToken', value: adminToken }],
      },
    ],
  });

  const productsLoaded = page.waitForResponse(
    (res) =>
      new URL(res.url()).pathname === '/api/products' &&
      res.request().method() === 'GET' &&
      res.status() === 200
  );
  await page.goto(ADMIN_BASE_URL, { waitUntil: 'domcontentloaded' });
  await productsLoaded;

  await page.locator('li', { hasText: /^Sản phẩm$/ }).click();
  await expect(page.getByRole('heading', { name: 'Quản lý Sản phẩm' })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: /Import sản phẩm từ CSV/i })
  ).toBeVisible();
}

function getImportSection(page) {
  return page
    .locator('div.bg-blue-50')
    .filter({ has: page.getByRole('heading', { name: /Import sản phẩm từ CSV/i }) });
}

function getProductsTable(page) {
  return page
    .getByRole('table')
    .filter({ has: page.getByRole('columnheader', { name: 'Tên SP', exact: true }) });
}

test.describe('FR-16: Import Sản phẩm từ CSV (Web Admin)', () => {
  test(`${fr16Data.templateDownloadCase.id}: ${fr16Data.templateDownloadCase.title}`, async ({
    page,
    request,
  }) => {
    const tc = fr16Data.templateDownloadCase;
    await openAdminProductsTab(page, request);

    const importSection = getImportSection(page);
    const templateLink = importSection.getByRole('link', {
      name: new RegExp(tc.linkNamePattern, 'i'),
    });

    await expect(templateLink).toBeVisible();
    await expect(templateLink).toHaveAttribute('download', tc.expectedDownloadFilename);

    const href = await templateLink.getAttribute('href');
    expect(href, 'Liên kết tải mẫu phải dùng data URI CSV').toMatch(
      /^data:text\/csv/i
    );

    const encodedPayload = String(href).split(',').slice(1).join(',');
    const decodedCsv = decodeURIComponent(encodedPayload).trim();
    const csvLines = decodedCsv.split(/\r?\n/);

    expect(csvLines.length).toBeGreaterThanOrEqual(tc.expectedMinimumLines);
    expect(csvLines[0]).toBe(tc.expectedHeaderLine);
    expect(csvLines[1].split(',').length).toBe(fr16Data.expectedHeaders.length);
  });

  test(`${fr16Data.previewColumnsCase.id}: ${fr16Data.previewColumnsCase.title}`, async ({
    page,
    request,
  }) => {
    const tc = fr16Data.previewColumnsCase;
    await openAdminProductsTab(page, request);

    const importSection = getImportSection(page);
    const fileInput = importSection.locator('input[type="file"]');

    await fileInput.setInputFiles({
      name: tc.fileName,
      mimeType: 'text/csv',
      buffer: buildCsvBuffer(fr16Data.expectedHeaders, tc.rows),
    });

    await expect(
      importSection.getByText(`Xem trước (${tc.rows.length} dòng):`)
    ).toBeVisible();

    const previewTable = importSection.getByRole('table');
    await expect(previewTable).toBeVisible();

    for (const header of fr16Data.expectedHeaders) {
      await expect(
        previewTable.getByRole('columnheader', { name: header, exact: true })
      ).toBeVisible();
    }

    const previewRows = previewTable.locator('tbody tr');
    await expect(previewRows).toHaveCount(tc.rows.length);

    for (let i = 0; i < tc.rows.length; i++) {
      const rowData = tc.rows[i];
      const cells = previewRows.nth(i).getByRole('cell');
      await expect(cells).toHaveCount(fr16Data.expectedHeaders.length);
      for (let col = 0; col < fr16Data.expectedHeaders.length; col++) {
        const key = fr16Data.expectedHeaders[col];
        await expect(cells.nth(col)).toHaveText(String(rowData[key]));
      }
    }

    const importButton = importSection.getByRole('button', {
      name: `Import ${tc.rows.length} sản phẩm`,
      exact: true,
    });
    await expect(importButton).toBeEnabled();
  });

  for (const tc of [
    fr16Data.singleRowImportCase,
    fr16Data.multiRowImportCase,
    fr16Data.minPriceBoundaryCase,
  ]) {
    test(`${tc.id}: ${tc.title}`, async ({ page, request }) => {
      await openAdminProductsTab(page, request);
      const uniqueRows = withUniqueProductNames(tc.rows);

      const beforeRes = await request.get(`${API_BASE_URL}/api/products`);
      expect(beforeRes.ok()).toBe(true);
      const beforeProducts = await beforeRes.json();

      const importSection = getImportSection(page);
      const fileInput = importSection.locator('input[type="file"]');

      await fileInput.setInputFiles({
        name: tc.fileName,
        mimeType: 'text/csv',
        buffer: buildCsvBuffer(fr16Data.expectedHeaders, uniqueRows),
      });

      const importButton = importSection.getByRole('button', {
        name: `Import ${uniqueRows.length} sản phẩm`,
        exact: true,
      });
      await expect(importButton).toBeEnabled();

      const [importResponse, refreshResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            new URL(res.url()).pathname === '/api/admin/import-products' &&
            res.request().method() === 'POST'
        ),
        page.waitForResponse(
          (res) =>
            new URL(res.url()).pathname === '/api/products' &&
            res.request().method() === 'GET' &&
            res.status() === 200
        ),
        importButton.click(),
      ]);

      expect(importResponse.status()).toBe(200);
      expect(refreshResponse.status()).toBe(200);

      const importBody = await importResponse.json();
      expect(importBody.inserted).toBe(tc.expectedInserted);
      expect(importBody.errors).toEqual([]);

      await expect(importSection).toContainText(
        `Import hoàn tất: ${tc.expectedInserted}/${uniqueRows.length} sản phẩm được thêm`
      );

      // Xác minh dữ liệu đọc lại từ Backend API sau khi nhập
      const afterRes = await request.get(`${API_BASE_URL}/api/products`);
      expect(afterRes.ok()).toBe(true);
      const afterProducts = await afterRes.json();
      expect(afterProducts.length).toBe(beforeProducts.length + tc.expectedInserted);

      const productsTable = getProductsTable(page);
      for (const expectedRow of uniqueRows) {
        const stored = afterProducts.find((p) => p.name === expectedRow.name);
        expect(stored, `Phải đọc lại được sản phẩm "${expectedRow.name}" từ CSDL`).toBeTruthy();
        expect(Number(stored.price)).toBe(expectedRow.price);
        expect(stored.description).toBe(expectedRow.description);
        expect(stored.imageUrl).toBe(expectedRow.imageUrl);
        expect(Number(stored.category_id)).toBe(expectedRow.category_id);

        const uiRow = productsTable.getByRole('row').filter({
          has: page.getByRole('cell', { name: expectedRow.name, exact: true }),
        });
        await expect(uiRow).toHaveCount(1);
        await expect(uiRow.getByRole('cell').nth(2)).toHaveText(`${expectedRow.price} ₫`);
      }
    });
  }

  for (const tc of fr16Data.rfc4180PreviewCases) {
    test(`${tc.id}: ${tc.title}`, async ({ page, request }) => {
      await openAdminProductsTab(page, request);

      const importSection = getImportSection(page);
      const fileInput = importSection.locator('input[type="file"]');

      await fileInput.setInputFiles({
        name: tc.fileName,
        mimeType: 'text/csv',
        buffer: Buffer.from(tc.csvLines.join('\n'), 'utf8'),
      });

      const previewTable = importSection.getByRole('table');
      await expect(previewTable).toBeVisible();

      for (const header of fr16Data.expectedHeaders) {
        await expect(
          previewTable.getByRole('columnheader', { name: header, exact: true })
        ).toBeVisible();
      }

      const previewRows = previewTable.locator('tbody tr');
      await expect(previewRows).toHaveCount(tc.expectedPreviewRows.length);

      for (let i = 0; i < tc.expectedPreviewRows.length; i++) {
        const expectedRow = tc.expectedPreviewRows[i];
        const cells = previewRows.nth(i).getByRole('cell');
        await expect(cells).toHaveCount(fr16Data.expectedHeaders.length);

        for (let col = 0; col < fr16Data.expectedHeaders.length; col++) {
          const colName = fr16Data.expectedHeaders[col];
          await expect(
            cells.nth(col),
            `Dòng ${i + 1}, cột "${colName}" phải giữ nguyên giá trị đúng theo chuẩn RFC 4180`
          ).toHaveText(expectedRow[colName]);
        }
      }
    });
  }

  test(`${fr16Data.invalidExtensionCase.id}: ${fr16Data.invalidExtensionCase.title}`, async ({
    page,
    request,
  }) => {
    const tc = fr16Data.invalidExtensionCase;
    await openAdminProductsTab(page, request);

    const importSection = getImportSection(page);
    const fileInput = importSection.locator('input[type="file"]');

    await expect(
      fileInput,
      'SRS FR-16 yêu cầu chỉ chấp nhận file có phần mở rộng .csv (thuộc tính accept=".csv")'
    ).toHaveAttribute('accept', new RegExp(tc.expectedAcceptPattern, 'i'));

    await fileInput.setInputFiles({
      name: tc.fileName,
      mimeType: tc.mimeType,
      buffer: Buffer.from(tc.contentLines.join('\n'), 'utf8'),
    });

    await expect(importSection.getByRole('table')).toHaveCount(0);
    await expect(
      importSection.getByRole('button', { name: /Import/i })
    ).toBeDisabled();
    await expect(importSection).toContainText(new RegExp(tc.expectedErrorPattern, 'i'));
  });

  test(`${fr16Data.invalidHeaderCase.id}: ${fr16Data.invalidHeaderCase.title}`, async ({
    page,
    request,
  }) => {
    const tc = fr16Data.invalidHeaderCase;
    await openAdminProductsTab(page, request);

    const importSection = getImportSection(page);
    const fileInput = importSection.locator('input[type="file"]');

    await fileInput.setInputFiles({
      name: tc.fileName,
      mimeType: 'text/csv',
      buffer: Buffer.from(tc.csvLines.join('\n'), 'utf8'),
    });

    const importButton = importSection.getByRole('button', { name: /Import/i });
    await expect(
      importButton,
      'SRS FR-16 yêu cầu dòng đầu tiên đúng header chuẩn; không được cho phép Import khi header sai'
    ).toBeDisabled();
    await expect(
      importSection,
      'Hệ thống phải thông báo lỗi khi dòng header CSV không đúng chuẩn'
    ).toContainText(new RegExp(tc.expectedErrorPattern, 'i'));
  });

  for (const tc of fr16Data.invalidRowImportCases) {
    test(`${tc.id}: ${tc.title}`, async ({ page, request }) => {
      await openAdminProductsTab(page, request);

      const beforeRes = await request.get(`${API_BASE_URL}/api/products`);
      expect(beforeRes.ok()).toBe(true);
      const beforeProducts = await beforeRes.json();

      const importSection = getImportSection(page);
      const fileInput = importSection.locator('input[type="file"]');

      await fileInput.setInputFiles({
        name: tc.fileName,
        mimeType: 'text/csv',
        buffer: buildCsvBuffer(fr16Data.expectedHeaders, tc.rows),
      });

      const importButton = importSection.getByRole('button', {
        name: `Import ${tc.rows.length} sản phẩm`,
        exact: true,
      });
      await expect(importButton).toBeEnabled();

      const [importResponse] = await Promise.all([
        page.waitForResponse(
          (res) =>
            new URL(res.url()).pathname === '/api/admin/import-products' &&
            res.request().method() === 'POST'
        ),
        importButton.click(),
      ]);

      const afterRes = await request.get(`${API_BASE_URL}/api/products`);
      expect(afterRes.ok()).toBe(true);
      const afterProducts = await afterRes.json();

      expect(
        afterProducts.length,
        'SRS FR-16 yêu cầu không thêm sản phẩm nào vào CSDL khi dòng dữ liệu không hợp lệ'
      ).toBe(beforeProducts.length);

      if (tc.forbiddenProductName) {
        const persisted = afterProducts.find((p) => p.name === tc.forbiddenProductName);
        expect(
          persisted,
          `Sản phẩm không hợp lệ "${tc.forbiddenProductName}" không được tồn tại trong CSDL`
        ).toBeUndefined();
      }

      const body = await importResponse.json().catch(() => ({}));
      const hasBackendError =
        importResponse.status() >= 400 ||
        (Array.isArray(body.errors) && body.errors.length > 0);
      expect(
        hasBackendError,
        'Backend phải trả về lỗi hoặc danh sách errors rõ ràng cho dòng không hợp lệ'
      ).toBe(true);

      await expect(
        importSection,
        'Giao diện phải hiển thị thông báo lỗi/lý do rõ ràng sau khi import dòng không hợp lệ'
      ).toContainText(new RegExp(tc.expectedErrorPattern, 'i'));
    });
  }

  test(`${fr16Data.atomicRollbackCase.id}: ${fr16Data.atomicRollbackCase.title}`, async ({
    page,
    request,
  }) => {
    const tc = fr16Data.atomicRollbackCase;
    await openAdminProductsTab(page, request);

    const beforeRes = await request.get(`${API_BASE_URL}/api/products`);
    expect(beforeRes.ok()).toBe(true);
    const beforeProducts = await beforeRes.json();

    const importSection = getImportSection(page);
    const fileInput = importSection.locator('input[type="file"]');

    await fileInput.setInputFiles({
      name: tc.fileName,
      mimeType: 'text/csv',
      buffer: buildCsvBuffer(fr16Data.expectedHeaders, tc.rows),
    });

    const importButton = importSection.getByRole('button', {
      name: `Import ${tc.rows.length} sản phẩm`,
      exact: true,
    });
    await expect(importButton).toBeEnabled();

    const [importResponse] = await Promise.all([
      page.waitForResponse(
        (res) =>
          new URL(res.url()).pathname === '/api/admin/import-products' &&
          res.request().method() === 'POST'
      ),
      importButton.click(),
    ]);

    const body = await importResponse.json().catch(() => ({}));

    // 1. Kiểm tra báo lỗi dòng không hợp lệ trên giao diện
    await expect(
      importSection,
      'Giao diện phải hiển thị báo lỗi chi tiết cho dòng bị thiếu tên'
    ).toContainText(new RegExp(tc.expectedErrorPattern, 'i'));

    // 2. Xác minh toàn bộ giao dịch đã rollback (dòng hợp lệ KHÔNG được lưu)
    const afterRes = await request.get(`${API_BASE_URL}/api/products`);
    expect(afterRes.ok()).toBe(true);
    const afterProducts = await afterRes.json();

    expect(
      body.inserted || 0,
      'SRS FR-16 (All-or-Nothing): khi có dòng lỗi, số sản phẩm được thêm phải là 0'
    ).toBe(0);
    expect(
      afterProducts.length,
      'SRS FR-16 (All-or-Nothing): tổng số sản phẩm trong CSDL phải giữ nguyên sau rollback'
    ).toBe(beforeProducts.length);

    const leakedProduct = afterProducts.find((p) => p.name === tc.validRowProductName);
    expect(
      leakedProduct,
      `Dòng hợp lệ "${tc.validRowProductName}" phải bị rollback và không tồn tại trong CSDL`
    ).toBeUndefined();

    const productsTable = getProductsTable(page);
    await expect(
      productsTable.getByRole('cell', { name: tc.validRowProductName, exact: true })
    ).toHaveCount(0);
  });

  test(`${fr16Data.headerOnlyCsvCase.id}: ${fr16Data.headerOnlyCsvCase.title}`, async ({
    page,
    request,
  }) => {
    const tc = fr16Data.headerOnlyCsvCase;
    await openAdminProductsTab(page, request);

    const importSection = getImportSection(page);
    const fileInput = importSection.locator('input[type="file"]');

    await fileInput.setInputFiles({
      name: tc.fileName,
      mimeType: 'text/csv',
      buffer: Buffer.from(tc.csvLines.join('\n'), 'utf8'),
    });

    await expect(importSection.getByRole('table')).toHaveCount(0);
    await expect(
      importSection.getByRole('button', { name: /Import/i })
    ).toBeDisabled();
  });

  test(`${fr16Data.rbacSecurityCases.userRoleForbidden.id}: ${fr16Data.rbacSecurityCases.userRoleForbidden.title}`, async ({
    request,
  }) => {
    const tc = fr16Data.rbacSecurityCases.userRoleForbidden;
    const loginRes = await request.post(`${API_BASE_URL}/api/login`, {
      data: fr16Data.rbacSecurityCases.regularUserCredentials,
    });
    expect(loginRes.ok()).toBe(true);
    const { token } = await loginRes.json();

    const importRes = await request.post(`${API_BASE_URL}/api/admin/import-products`, {
      headers: { Authorization: `Bearer ${token}` },
      data: { products: tc.payload },
    });

    expect(
      importRes.status(),
      'SRS FR-12 & SEC-03 yêu cầu từ chối tài khoản role=user với HTTP 403 Forbidden'
    ).toBe(tc.expectedStatus);
  });

  test(`${fr16Data.rbacSecurityCases.unauthenticatedUnauthorized.id}: ${fr16Data.rbacSecurityCases.unauthenticatedUnauthorized.title}`, async ({
    request,
  }) => {
    const tc = fr16Data.rbacSecurityCases.unauthenticatedUnauthorized;

    const importRes = await request.post(`${API_BASE_URL}/api/admin/import-products`, {
      data: { products: tc.payload },
    });

    expect(
      importRes.status(),
      'SRS FR-12 & SEC-02 yêu cầu từ chối request thiếu JWT Token với HTTP 401 Unauthorized'
    ).toBe(tc.expectedStatus);
  });
});
