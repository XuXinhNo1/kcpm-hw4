const fs = require('fs');
const path = require('path');
const { test, expect } = require('@playwright/test');

const dataPath = path.join(__dirname, '..', 'data', 'fr05.json');
const fr05Data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

async function submitSearch(page, query) {
  const searchInput = page.getByPlaceholder('Tìm kiếm...');
  const searchButton = page.getByRole('button', { name: 'Tìm', exact: true });
  await expect(searchInput).toBeVisible();
  await searchInput.fill(query);
  await expect(searchInput).toHaveValue(query);

  const [searchResponse] = await Promise.all([
    page.waitForResponse(
      (res) =>
        res.url().includes('/api/products?search=') &&
        res.request().method() === 'GET'
    ),
    searchButton.click(),
  ]);
  return searchResponse;
}

test.describe('FR-05: Xem danh sách & Tìm kiếm sản phẩm (Web Frontend)', () => {
  test.beforeEach(async ({ page }) => {
    const initialLoad = page.waitForResponse(
      (res) =>
        res.url().includes('/api/products') &&
        res.request().method() === 'GET' &&
        res.status() === 200
    );
    await page.goto('/');
    await initialLoad;
  });

  test(`${fr05Data.defaultCatalog.id}: ${fr05Data.defaultCatalog.title}`, async ({ page }) => {
    const productGrid = page.locator('main .grid');
    const productCards = productGrid.locator('> div');
    const productTitles = productCards.locator('h2');

    await expect(productGrid).toBeVisible();
    await expect(productCards).toHaveCount(fr05Data.defaultCatalog.expectedCount);
    await expect(productTitles).toHaveText(fr05Data.defaultCatalog.expectedProducts);

    for (let i = 0; i < fr05Data.defaultCatalog.expectedCount; i++) {
      const card = productCards.nth(i);
      await expect(card.locator('img')).toBeVisible();
      await expect(card.getByRole('link', { name: 'Xem chi tiết' })).toHaveAttribute(
        'href',
        /\/product\/\d+/
      );
      await expect(card.getByRole('button', { name: 'Thêm vào giỏ' })).toBeVisible();
    }
  });

  for (const tc of fr05Data.searchCases) {
    test(`${tc.id}: ${tc.title}`, async ({ page }) => {
      const productCards = page.getByRole('main').locator('.grid > div');
      const productTitles = productCards.locator('h2');

      const searchResponse = await submitSearch(page, tc.query);

      expect(searchResponse.status()).toBe(200);
      await expect(productCards).toHaveCount(tc.expectedCount);
      await expect(productTitles).toHaveText(tc.expectedProducts);
    });
  }

  test(`${fr05Data.clearSearchCase.id}: ${fr05Data.clearSearchCase.title}`, async ({ page }) => {
    const tc = fr05Data.clearSearchCase;
    const searchInput = page.getByPlaceholder('Tìm kiếm...');
    const searchButton = page.getByRole('button', { name: 'Tìm', exact: true });
    const productCards = page.locator('main .grid > div');
    const productTitles = productCards.locator('h2');

    await searchInput.fill(tc.initialQuery);
    const [filteredResponse] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes('/api/products?search=') &&
          res.request().method() === 'GET'
      ),
      searchButton.click(),
    ]);
    expect([200, 304]).toContain(filteredResponse.status());
    await expect(productTitles).toHaveText(tc.initialExpectedProducts);

    await searchInput.fill(tc.clearedQuery);
    await expect(searchInput).toHaveValue(tc.clearedQuery);
    const [resetResponse] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes('/api/products?search=') &&
          res.request().method() === 'GET'
      ),
      searchButton.click(),
    ]);

    expect([200, 304]).toContain(resetResponse.status());
    await expect(productCards).toHaveCount(tc.expectedCount);
    await expect(productTitles).toHaveText(tc.expectedProducts);
  });

  test(`${fr05Data.emptyStateCase.id}: ${fr05Data.emptyStateCase.title}`, async ({ page }) => {
    const tc = fr05Data.emptyStateCase;
    const searchInput = page.getByPlaceholder('Tìm kiếm...');
    const searchButton = page.getByRole('button', { name: 'Tìm', exact: true });
    const productCards = page.locator('main .grid > div');
    const emptyStateText = page
      .locator('main')
      .getByText(new RegExp(tc.expectedEmptyPattern, 'i'));

    await searchInput.fill(tc.query);
    const [searchResponse] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes('/api/products?search=') &&
          res.request().method() === 'GET'
      ),
      searchButton.click(),
    ]);

    expect(searchResponse.status()).toBe(200);
    await expect(productCards).toHaveCount(tc.expectedCount);
    await expect(
      emptyStateText.first(),
      'SRS FR-05/FR-24 yêu cầu hiển thị thông báo Empty State thân thiện khi không có kết quả tìm kiếm'
    ).toBeVisible();
  });

  test(`${fr05Data.loadingStateCase.id}: ${fr05Data.loadingStateCase.title}`, async ({ page }) => {
    const tc = fr05Data.loadingStateCase;
    const searchInput = page.getByPlaceholder('Tìm kiếm...');
    const searchButton = page.getByRole('button', { name: 'Tìm', exact: true });
    const productCards = page.locator('main .grid > div');
    const productTitles = productCards.locator('h2');

    let releaseRequest;
    const requestGate = new Promise((resolve) => {
      releaseRequest = resolve;
    });
    let markIntercepted;
    const intercepted = new Promise((resolve) => {
      markIntercepted = resolve;
    });

    await page.route('**/api/products?search=*', async (route) => {
      markIntercepted();
      await requestGate;
      await route.continue();
    });

    const responsePromise = page.waitForResponse(
      (res) =>
        res.url().includes('/api/products?search=') &&
        res.request().method() === 'GET'
    );

    await searchInput.fill(tc.query);
    await searchButton.click();
    await intercepted;

    const loadingIndicator = page
      .locator('main [role="status"], main [aria-busy="true"], main .animate-spin, main [data-testid="loading"]')
      .or(page.locator('main').getByText(new RegExp(tc.expectedLoadingPattern, 'i')));

    try {
      await expect(
        loadingIndicator.first(),
        'SRS FR-05 yêu cầu hiển thị trạng thái loading trong lúc đang tải dữ liệu'
      ).toBeVisible({ timeout: 2500 });
    } finally {
      releaseRequest();
      await page.unroute('**/api/products?search=*');
    }

    const searchResponse = await responsePromise;
    expect(searchResponse.status()).toBe(200);
    await expect(productCards).toHaveCount(tc.expectedCount);
    await expect(productTitles).toHaveText(tc.expectedProducts);
  });

  test(`${fr05Data.priceFormatCase.id}: ${fr05Data.priceFormatCase.title}`, async ({ page }) => {
    const tc = fr05Data.priceFormatCase;
    const productCards = page.locator('main .grid > div');
    const pricePattern = new RegExp(tc.expectedPricePattern);

    await expect(productCards).toHaveCount(tc.expectedCount);

    for (let i = 0; i < tc.expectedCount; i++) {
      const priceLocator = productCards.nth(i).locator('p');
      await expect(priceLocator).toBeVisible();
      await expect(
        priceLocator,
        `Sản phẩm #${i + 1}: SRS FR-05/FR-21 yêu cầu dùng ký hiệu ₫, không dùng ${tc.forbiddenCurrencyText}`
      ).not.toContainText(tc.forbiddenCurrencyText);
      await expect(
        priceLocator,
        `Sản phẩm #${i + 1}: giá phải đúng định dạng phân cách hàng nghìn kèm ký hiệu ₫`
      ).toHaveText(pricePattern);
    }
  });

  test(`${fr05Data.imageAltCase.id}: ${fr05Data.imageAltCase.title}`, async ({ page }) => {
    const tc = fr05Data.imageAltCase;
    const productImages = page.locator('main .grid > div img');
    const altPattern = new RegExp(tc.expectedAltPattern);
    const srcPattern = new RegExp(tc.expectedSrcPattern);

    await expect(productImages).toHaveCount(tc.expectedCount);

    for (let i = 0; i < tc.expectedCount; i++) {
      const img = productImages.nth(i);
      await expect(img).toBeVisible();
      await expect(img).toHaveAttribute('src', srcPattern);
      await expect(
        img,
        `Ảnh sản phẩm #${i + 1}: SRS FR-05/FR-24 yêu cầu thuộc tính alt mô tả không được rỗng`
      ).toHaveAttribute('alt', altPattern);
    }
  });

  test(`${fr05Data.headingStructureCase.id}: ${fr05Data.headingStructureCase.title}`, async ({ page }) => {
    const tc = fr05Data.headingStructureCase;
    const h1Headings = page.getByRole('heading', { level: 1 });

    await expect(h1Headings.first()).toBeVisible();
    await expect(h1Headings.first()).toHaveText(tc.expectedHeadingText);
    await expect(
      h1Headings,
      'SRS FR-05/FR-21 yêu cầu trang chủ chỉ có đúng 1 thẻ <h1> duy nhất trong DOM'
    ).toHaveCount(tc.expectedH1Count);
  });

  test(`${fr05Data.securityCases.sqliBypass.id}: ${fr05Data.securityCases.sqliBypass.title}`, async ({
    page,
  }) => {
    const tc = fr05Data.securityCases.sqliBypass;
    const searchInput = page.getByPlaceholder('Tìm kiếm...');
    const searchButton = page.getByRole('button', { name: 'Tìm', exact: true });
    const productCards = page.locator('main .grid > div');

    await searchInput.fill(tc.query);
    const [searchResponse] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes('/api/products?search=') &&
          res.request().method() === 'GET'
      ),
      searchButton.click(),
    ]);

    expect(searchResponse.status()).toBe(200);
    await expect(
      productCards,
      'SEC-05 yêu cầu dùng Parameterized Query, không trả toàn bộ danh sách sản phẩm khi gặp payload SQLi'
    ).toHaveCount(tc.expectedCount);
  });

  test(`${fr05Data.securityCases.sqliSyntaxCrash.id}: ${fr05Data.securityCases.sqliSyntaxCrash.title}`, async ({
    page,
  }) => {
    const tc = fr05Data.securityCases.sqliSyntaxCrash;
    const searchInput = page.getByPlaceholder('Tìm kiếm...');
    const searchButton = page.getByRole('button', { name: 'Tìm', exact: true });

    await searchInput.fill(tc.query);
    const [searchResponse] = await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes('/api/products?search=') &&
          res.request().method() === 'GET'
      ),
      searchButton.click(),
    ]);

    expect(
      searchResponse.status(),
      'SEC-05 yêu cầu xử lý an toàn ký tự nháy đơn, không trả HTTP 500'
    ).toBe(tc.expectedStatus);
    await expect(page.locator('main')).not.toContainText(
      new RegExp(tc.forbiddenErrorPattern, 'i')
    );
  });

  test(`${fr05Data.securityCases.xssEscape.id}: ${fr05Data.securityCases.xssEscape.title}`, async ({
    page,
  }) => {
    const tc = fr05Data.securityCases.xssEscape;
    const searchInput = page.getByPlaceholder('Tìm kiếm...');
    const searchButton = page.getByRole('button', { name: 'Tìm', exact: true });

    await searchInput.fill(tc.query);
    await Promise.all([
      page.waitForResponse(
        (res) =>
          res.url().includes('/api/products?search=') &&
          res.request().method() === 'GET'
      ),
      searchButton.click(),
    ]);

    await expect(
      page.locator(tc.forbiddenProbeSelector),
      'SRS FR-05 & SEC-04 yêu cầu escape từ khóa tìm kiếm, không render thẻ HTML độc hại'
    ).toHaveCount(0);
  });
});
