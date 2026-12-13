// @ts-check
const path = require('path');
const { defineConfig, devices } = require('@playwright/test');

const studentId = process.env.RUN_STUDENT_ID || 'UNKNOWN';
const runTimestamp = process.env.RUN_TIMESTAMP || new Date().toISOString();
const runFeature = process.env.RUN_FEATURE || 'all';
const runBrowser = process.env.RUN_BROWSER || 'all';
const reportDir =
  process.env.REPORT_DIR ||
  path.join(__dirname, 'reports', `${runFeature}-${runBrowser}`);

const webBaseUrl = process.env.WEB_BASE_URL || 'http://localhost:5173';
const adminBaseUrl = process.env.ADMIN_BASE_URL || 'http://localhost:5174';
const apiBaseUrl = process.env.API_BASE_URL || 'http://localhost:3000';

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 30_000,
  expect: {
    timeout: 7_000,
  },
  outputDir: path.join(__dirname, 'test-results', `${runFeature}-${runBrowser}`),
  metadata: {
    runBy: `Run by: ${studentId}`,
    studentId,
    timestamp: runTimestamp,
    feature: runFeature,
    browser: runBrowser,
    webBaseUrl,
    adminBaseUrl,
    apiBaseUrl,
  },
  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: reportDir,
        open: 'never',
        title: `Run by: ${studentId} | ${runFeature.toUpperCase()} (${runBrowser}) | ${runTimestamp}`,
      },
    ],
    [
      'json',
      {
        outputFile: path.join(reportDir, 'results.json'),
      },
    ],
  ],
  use: {
    baseURL: webBaseUrl,
    headless: true,
    viewport: { width: 1280, height: 800 },
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
