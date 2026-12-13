const { randomUUID } = require('node:crypto');
const { test, expect } = require('@playwright/test');
const fr11Data = require('../data/fr11.json');

const apiBaseUrl = process.env.API_BASE_URL || 'http://localhost:3000';
const webBaseUrl = process.env.WEB_BASE_URL || 'http://localhost:5173';
const profilePath = fr11Data.guestCase.profilePath;
const ordersPath = '/api/orders/my-orders';

async function loginApi(request, { email, password }) {
  const response = await request.post(`${apiBaseUrl}/api/login`, { data: { email, password } });
  expect(response.ok(), 'Đăng nhập tài khoản thử nghiệm').toBe(true);
  return (await response.json()).token;
}

async function registerBuyer(request, { name, email, password }) {
  const uniqueEmail = email.replace('@', `+${randomUUID()}@`);
  const response = await request.post(`${apiBaseUrl}/api/register`, {
    data: { name, email: uniqueEmail, password },
  });
  expect(response.ok(), 'Tạo người mua độc lập cho ca kiểm thử').toBe(true);
  return loginApi(request, { email: uniqueEmail, password });
}

async function prepareOrders(request, buyer, orders) {
  const token = await registerBuyer(request, buyer);
  const needsAdmin = orders.some((order) => order.transitions?.length);
  const adminToken = needsAdmin ? await loginApi(request, fr11Data.adminCredentials) : null;
  const prepared = [];

  for (const order of orders) {
    const response = await request.post(`${apiBaseUrl}/api/checkout`, {
      headers: { Authorization: `Bearer ${token}` },
      data: { total_amount: order.total_amount, shipping_address: order.shipping_address },
    });
    expect(response.ok(), 'Tạo đơn hàng của tài khoản thử nghiệm').toBe(true);
    const { orderId } = await response.json();

    for (const status of order.transitions ?? []) {
      const update = await request.put(`${apiBaseUrl}/api/admin/orders/${orderId}/status`, {
        headers: { Authorization: `Bearer ${adminToken}` },
        data: { status },
      });
      expect(update.ok(), `Chuẩn bị đơn hàng ở trạng thái ${status}`).toBe(true);
    }
    prepared.push({ ...order, orderId });
  }

  return { token, orders: prepared };
}

async function openHistory(page, token) {
  await page.context().setStorageState({
    cookies: [],
    origins: [{ origin: new URL(webBaseUrl).origin, localStorage: [{ name: 'token', value: token }] }],
  });
  const [response] = await Promise.all([
    page.waitForResponse((res) =>
      new URL(res.url()).pathname === ordersPath && res.request().method() === 'GET'
    ),
    page.goto(profilePath, { waitUntil: 'domcontentloaded' }),
  ]);
  expect(response.ok(), 'Tải lịch sử bằng phiên của người mua').toBe(true);
  await expect(page.getByRole('heading', { name: fr11Data.emptyHistoryCase.expectedSectionHeading })).toBeVisible();
  return response;
}

function historyTable(page) {
  return page.getByRole('main').getByRole('table');
}

function orderRow(page, orderId) {
  return historyTable(page).getByRole('row').filter({
    has: page.getByRole('cell', { name: `#${orderId}`, exact: true }),
  });
}

function statusBadge(page, orderId) {
  return orderRow(page, orderId).getByRole('cell').nth(3).locator('span');
}

const { guestCase, emptyHistoryCase, isolatedBuyersCase, orderFieldsCase } = fr11Data;

test(`${guestCase.id}: ${guestCase.title}`, async ({ page }) => {
  await page.goto(profilePath);
  await expect(page.getByRole('main')).toContainText(guestCase.expectedPromptText);
  await expect(page.getByRole('heading', { name: guestCase.forbiddenHeading })).toHaveCount(0);
  await expect(historyTable(page)).toHaveCount(0);
});

test(`${emptyHistoryCase.id}: ${emptyHistoryCase.title}`, async ({ page, request }) => {
  const token = await registerBuyer(request, emptyHistoryCase.buyer);
  const response = await openHistory(page, token);
  expect(await response.json()).toEqual([]);
  await expect(page.getByText(emptyHistoryCase.expectedEmptyMessage, { exact: true })).toBeVisible();
  await expect(historyTable(page)).toHaveCount(0);
});

for (const tc of isolatedBuyersCase.cases) {
  test(`${tc.id}: ${tc.title}`, async ({ page, request }) => {
    const owner = isolatedBuyersCase[tc.owner];
    const other = isolatedBuyersCase[tc.other];
    const ownHistory = await prepareOrders(request, owner, owner.orders);
    const otherHistory = await prepareOrders(request, other, other.orders);
    await openHistory(page, ownHistory.token);

    const orderCells = historyTable(page).getByRole('cell', { name: /^#\d+$/ });
    await expect(orderCells).toHaveCount(ownHistory.orders.length);
    for (const { orderId } of ownHistory.orders) {
      await expect(orderRow(page, orderId)).toHaveCount(1);
    }
    for (const { orderId } of otherHistory.orders) {
      await expect(orderRow(page, orderId)).toHaveCount(0);
    }
  });
}

test(`${orderFieldsCase.id}: ${orderFieldsCase.title}`, async ({ page, request }) => {
  const { token, orders: [order] } = await prepareOrders(request, orderFieldsCase.buyer, [orderFieldsCase.order]);
  await openHistory(page, token);
  for (const header of orderFieldsCase.expectedTableHeaders) {
    await expect(historyTable(page).getByRole('columnheader', { name: header, exact: true })).toBeVisible();
  }
  await expect(orderRow(page, order.orderId).getByRole('cell').first()).toHaveText(`#${order.orderId}`);
});

test(`${orderFieldsCase.dateCase.id}: ${orderFieldsCase.dateCase.title}`, async ({ page, request }) => {
  const { token, orders: [order] } = await prepareOrders(request, orderFieldsCase.buyer, [orderFieldsCase.order]);
  const readback = await request.get(`${apiBaseUrl}${ordersPath}`, { headers: { Authorization: `Bearer ${token}` } });
  expect(readback.ok()).toBe(true);
  const stored = (await readback.json()).find(({ id }) => id === order.orderId);
  expect(stored?.created_at).toBeTruthy();

  await openHistory(page, token);
  const expectedDate = await page.evaluate((date) => new Date(date).toLocaleDateString(), stored.created_at);
  expect(expectedDate).not.toBe('Invalid Date');
  await expect(orderRow(page, order.orderId).getByRole('cell').nth(1)).toHaveText(expectedDate);
});

test(`${orderFieldsCase.amountCase.id}: ${orderFieldsCase.amountCase.title}`, async ({ page, request }) => {
  const { token, orders: [order] } = await prepareOrders(request, orderFieldsCase.buyer, [orderFieldsCase.order]);
  await openHistory(page, token);
  await expect(orderRow(page, order.orderId).getByRole('cell').nth(2))
    .toHaveText(new RegExp(`^${order.expectedAmountPattern}$`));
});

for (const tc of fr11Data.statusDisplayCases) {
  test(`${tc.id}: ${tc.title}`, async ({ page, request }) => {
    const { token, orders: [order] } = await prepareOrders(request, tc.buyer, [tc.order]);
    await openHistory(page, token);
    await expect(statusBadge(page, order.orderId)).toHaveText(order.expectedLabel);
  });
}

test(`${fr11Data.allStatusColorsCase.id}: ${fr11Data.allStatusColorsCase.title}`, async ({ page, request }) => {
  const tc = fr11Data.allStatusColorsCase;
  const { token, orders } = await prepareOrders(request, tc.buyer, tc.orders);
  await openHistory(page, token);
  const badgeColors = new Set();
  for (const { orderId } of orders) {
    const badge = statusBadge(page, orderId);
    await expect(badge).toBeVisible();
    badgeColors.add(await badge.evaluate((element) => {
      const style = getComputedStyle(element);
      return `${style.backgroundColor}|${style.color}`;
    }));
  }
  expect(badgeColors.size, 'Mỗi trạng thái có một phối màu badge riêng').toBe(tc.expectedDistinctColorCount);
});

test(`${fr11Data.reloadPersistenceCase.id}: ${fr11Data.reloadPersistenceCase.title}`, async ({ page, request }) => {
  const tc = fr11Data.reloadPersistenceCase;
  const { token, orders } = await prepareOrders(request, tc.buyer, tc.orders);
  await openHistory(page, token);
  const rows = historyTable(page).getByRole('cell', { name: /^#\d+$/ });
  await expect(rows).toHaveCount(orders.length);

  const [reloadResponse] = await Promise.all([
    page.waitForResponse(
      (res) =>
        new URL(res.url()).pathname === ordersPath && res.request().method() === 'GET'
    ),
    page.reload({ waitUntil: 'domcontentloaded' }),
  ]);
  expect(
    [200, 304],
    'Tải lại lịch sử trong cùng phiên phải trả HTTP 200 hoặc 304 (cache hợp lệ)'
  ).toContain(reloadResponse.status());
  await expect(rows).toHaveCount(orders.length);
  for (const order of orders) {
    const row = orderRow(page, order.orderId);
    await expect(row.getByRole('cell').nth(2)).toHaveText(new RegExp(`^${order.expectedAmountPattern}$`));
    await expect(statusBadge(page, order.orderId)).toHaveText(order.expectedLabel);
  }
});
