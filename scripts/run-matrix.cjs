#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const http = require('http');
const net = require('net');
const { spawn, spawnSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const SUT_DIR = path.join(ROOT_DIR, 'eshop-sut');
const BACKEND_DIR = path.join(SUT_DIR, 'backend');
const WEB_DIR = path.join(SUT_DIR, 'frontend-web');
const ADMIN_DIR = path.join(SUT_DIR, 'frontend-admin');
const RUNTIME_DIR = path.join(ROOT_DIR, '.runtime');
const TESTS_DIR = path.join(ROOT_DIR, 'tests');
const REPORTS_DIR = path.join(ROOT_DIR, 'reports');

const API_URL = 'http://localhost:3000';
const WEB_URL = 'http://localhost:5173';
const ADMIN_URL = 'http://localhost:5174';

const ALL_BROWSERS = ['chromium', 'firefox', 'webkit'];

const FEATURE_REGISTRY = {
  fr05: {
    code: 'FR-05',
    needsWeb: true,
    needsAdmin: false,
    specPattern: /^fr05([-.].*)?\.spec\.js$/i,
  },
  fr11: {
    code: 'FR-11',
    needsWeb: true,
    needsAdmin: false,
    specPattern: /^fr11([-.].*)?\.spec\.js$/i,
  },
  fr16: {
    code: 'FR-16',
    needsWeb: false,
    needsAdmin: true,
    specPattern: /^fr16([-.].*)?\.spec\.js$/i,
  },
};

const ALL_FEATURES = Object.keys(FEATURE_REGISTRY);

const activeChildren = new Set();

function printUsage() {
  console.log(`
Usage:
  npm test -- <MSSV> [feature] [browser]

Arguments:
  <MSSV>      Required student ID (e.g. 23120045)
  [feature]   Optional: fr05 | fr11 | fr16 | all | comma-separated (default: all)
              Also accepts FR-05, fr-05, FR-11, FR-16
  [browser]   Optional: chromium | firefox | webkit | all | comma-separated (default: all)

Examples:
  npm test -- 23120045
  npm test -- 23120045 fr05
  npm test -- 23120045 fr05 chromium
  npm test -- 23120045 FR-05,FR-11 chromium,firefox
`);
}

function normalizeFeatureToken(token) {
  const cleaned = String(token || '')
    .trim()
    .toLowerCase()
    .replace(/^fr[-_]?/, 'fr');
  return cleaned;
}

function parseArgs(argv) {
  if (!argv.length || argv.includes('--help') || argv.includes('-h')) {
    printUsage();
    process.exit(argv.length ? 0 : 1);
  }

  const studentId = String(argv[0] || '').trim();
  if (!studentId || studentId.startsWith('-')) {
    console.error('[run-matrix] Error: Missing <MSSV> as the first argument.');
    printUsage();
    process.exit(1);
  }

  const featureArg = (argv[1] || 'all').trim().toLowerCase();
  const browserArg = (argv[2] || 'all').trim().toLowerCase();

  let features;
  let explicitFeatureSelection = false;
  if (featureArg === 'all') {
    features = [...ALL_FEATURES];
  } else {
    explicitFeatureSelection = true;
    features = featureArg
      .split(',')
      .map(normalizeFeatureToken)
      .filter(Boolean);
    const invalidFeatures = features.filter((f) => !FEATURE_REGISTRY[f]);
    if (invalidFeatures.length > 0) {
      console.error(
        `[run-matrix] Error: Unknown feature(s): ${invalidFeatures.join(', ')}. Valid values: ${ALL_FEATURES.join(', ')}, all`
      );
      process.exit(1);
    }
    features = [...new Set(features)];
  }

  let browsers;
  if (browserArg === 'all') {
    browsers = [...ALL_BROWSERS];
  } else {
    browsers = browserArg
      .split(',')
      .map((b) => b.trim().toLowerCase())
      .filter(Boolean);
    const invalidBrowsers = browsers.filter((b) => !ALL_BROWSERS.includes(b));
    if (invalidBrowsers.length > 0) {
      console.error(
        `[run-matrix] Error: Unknown browser(s): ${invalidBrowsers.join(', ')}. Valid values: ${ALL_BROWSERS.join(', ')}, all`
      );
      process.exit(1);
    }
    browsers = [...new Set(browsers)];
  }

  return { studentId, features, explicitFeatureSelection, browsers };
}

function findSpecFilesForFeature(feature) {
  if (!fs.existsSync(TESTS_DIR)) return [];
  const { specPattern } = FEATURE_REGISTRY[feature];
  return fs
    .readdirSync(TESTS_DIR)
    .filter((name) => specPattern.test(name))
    .sort()
    .map((name) => path.join(TESTS_DIR, name));
}

function ensureRuntimePreloader() {
  fs.mkdirSync(RUNTIME_DIR, { recursive: true });
  const preloaderPath = path.join(RUNTIME_DIR, 'sqlite-redirect.cjs');
  const preloaderCode = `'use strict';
const path = require('path');
const originalResolve = path.resolve;
path.resolve = function (...args) {
  const resolved = originalResolve.apply(this, args);
  const overridePath = process.env.ESHOP_TEST_DB_PATH;
  if (overridePath && path.basename(resolved).toLowerCase() === 'database.sqlite') {
    return overridePath;
  }
  return resolved;
};
`;
  fs.writeFileSync(preloaderPath, preloaderCode, 'utf8');
  return preloaderPath;
}

function isPortOpen(port, host = '127.0.0.1') {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    socket.setTimeout(500);
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('timeout', () => {
      socket.destroy();
      resolve(false);
    });
    socket.once('error', () => {
      socket.destroy();
      resolve(false);
    });
    socket.connect(port, host);
  });
}

function httpGetStatus(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      res.resume();
      resolve(res.statusCode || 0);
    });
    req.setTimeout(2000, () => {
      req.destroy();
      resolve(0);
    });
    req.on('error', () => resolve(0));
  });
}

async function waitForUrl(url, label, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const status = await httpGetStatus(url);
    if (status >= 200 && status < 500) {
      return;
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for ${label} at ${url}`);
}

async function waitForPortClosed(port, timeoutMs = 10_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const open = await isPortOpen(port);
    if (!open) return;
    await new Promise((r) => setTimeout(r, 200));
  }
}

function killProcessTree(child) {
  if (!child || child.killed || !child.pid) return;
  try {
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], {
        stdio: 'ignore',
      });
    } else {
      try {
        process.kill(-child.pid, 'SIGTERM');
      } catch (_) {
        child.kill('SIGTERM');
      }
    }
  } catch (_) {
    // Ignore errors if process already exited
  }
  activeChildren.delete(child);
}

function killAllActiveChildren() {
  for (const child of Array.from(activeChildren)) {
    killProcessTree(child);
  }
}

function spawnService(label, cmd, args, options) {
  const logFile = path.join(RUNTIME_DIR, `${label}.log`);
  const logStream = fs.createWriteStream(logFile, { flags: 'a' });
  const child = spawn(cmd, args, {
    ...options,
    stdio: ['ignore', 'pipe', 'pipe'],
    detached: process.platform !== 'win32',
  });
  activeChildren.add(child);
  child.stdout.pipe(logStream);
  child.stderr.pipe(logStream);
  child.on('exit', () => {
    activeChildren.delete(child);
    logStream.end();
  });
  return child;
}

async function startViteFrontend(name, dir, port) {
  if (await isPortOpen(port)) {
    throw new Error(
      `Port ${port} is already in use. Please stop the existing process before running tests.`
    );
  }
  const viteBin = path.join(dir, 'node_modules', 'vite', 'bin', 'vite.js');
  let child;
  if (fs.existsSync(viteBin)) {
    child = spawnService(
      name,
      process.execPath,
      [viteBin, '--port', String(port), '--strictPort', '--host', 'localhost'],
      { cwd: dir, env: { ...process.env } }
    );
  } else {
    const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    child = spawnService(
      name,
      npmCmd,
      ['run', 'dev', '--', '--port', String(port), '--strictPort', '--host', 'localhost'],
      {
        cwd: dir,
        env: { ...process.env },
        shell: process.platform === 'win32',
      }
    );
  }
  await waitForUrl(`http://localhost:${port}`, name, 30_000);
  return child;
}

async function startIsolatedBackend(preloaderPath, dbFilePath, cellLabel) {
  if (await isPortOpen(3000)) {
    throw new Error(
      'Port 3000 is already in use. Please stop any running EShop backend before executing run-matrix.'
    );
  }

  for (const suffix of ['', '-wal', '-shm', '-journal']) {
    const target = `${dbFilePath}${suffix}`;
    if (fs.existsSync(target)) {
      fs.unlinkSync(target);
    }
  }

  const child = spawnService(
    `backend-${cellLabel}`,
    process.execPath,
    ['-r', preloaderPath, path.join(BACKEND_DIR, 'server.js')],
    {
      cwd: BACKEND_DIR,
      env: {
        ...process.env,
        ESHOP_TEST_DB_PATH: dbFilePath,
      },
    }
  );

  await waitForUrl(`${API_URL}/api/products`, `Backend (${cellLabel})`, 20_000);
  return child;
}

function getPlaywrightRunnerCommand() {
  const localCli = path.join(ROOT_DIR, 'node_modules', '@playwright', 'test', 'cli.js');
  if (fs.existsSync(localCli)) {
    return { cmd: process.execPath, baseArgs: [localCli] };
  }
  const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  return { cmd: npxCmd, baseArgs: ['playwright'] };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stampHtmlAndJsonReports(reportDir, meta) {
  const indexPath = path.join(reportDir, 'index.html');
  if (fs.existsSync(indexPath)) {
    let html = fs.readFileSync(indexPath, 'utf8');
    const titleText = `Run by: ${meta.studentId} | ${meta.featureCode} (${meta.browser}) | ${meta.timestamp}`;

    if (/<title>[\s\S]*?<\/title>/i.test(html)) {
      html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(titleText)}</title>`);
    }

    html = html.replace(
      /<meta\s+name=['"]color-scheme['"]\s+content=['"][^'"]*['"]\s*\/?>/i,
      `<meta name='color-scheme' content='light only'>`
    );

    const themeMarker = 'id="hw04-report-theme"';
    if (!html.includes(themeMarker)) {
      const lightStyle = `<style ${themeMarker}>:root,html,body{color-scheme:light only !important;background:#ffffff !important;color:#1f2328 !important;}.test-file-test{background:#ffffff !important;color:#1f2328 !important;}.test-file-test:hover{background:#f6f8fa !important;}.test-file-title,.test-file-test-title,.chip-header,.chip-body,.header-view-status-container{color:#1f2328 !important;}</style>`;
      html = html.replace(/<\/head>/i, `${lightStyle}</head>`);
    }

    const bannerMarker = 'id="hw04-run-attribution"';
    if (!html.includes(bannerMarker)) {
      const banner = `<div ${bannerMarker} style="background:#0f172a;color:#f8fafc;padding:8px 16px;font-family:system-ui,-apple-system,sans-serif;font-size:13px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;border-bottom:2px solid #38bdf8;"><strong>Run by: ${escapeHtml(meta.studentId)}</strong><span>Feature: ${escapeHtml(meta.featureCode)}</span><span>Browser: ${escapeHtml(meta.browser)}</span><span>Timestamp: ${escapeHtml(meta.timestamp)}</span></div>`;
      html = html.replace(/<body([^>]*)>/i, `<body$1>${banner}`);
    }
    fs.writeFileSync(indexPath, html, 'utf8');
  }

  const jsonPath = path.join(reportDir, 'results.json');
  if (fs.existsSync(jsonPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      parsed.runAttribution = {
        runBy: `Run by: ${meta.studentId}`,
        studentId: meta.studentId,
        timestamp: meta.timestamp,
        feature: meta.feature,
        featureCode: meta.featureCode,
        browser: meta.browser,
      };
      fs.writeFileSync(jsonPath, JSON.stringify(parsed, null, 2), 'utf8');
    } catch (err) {
      console.warn(`[run-matrix] Warning: Could not enrich ${jsonPath}: ${err.message}`);
    }
  }
}

function summarizeJsonReport(reportDir) {
  const jsonPath = path.join(reportDir, 'results.json');
  if (!fs.existsSync(jsonPath)) {
    return { expected: 0, unexpected: 0, skipped: 0, flaky: 0 };
  }
  try {
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const stats = data.stats || {};
    return {
      expected: stats.expected || 0,
      unexpected: stats.unexpected || 0,
      skipped: stats.skipped || 0,
      flaky: stats.flaky || 0,
    };
  } catch (_) {
    return { expected: 0, unexpected: 0, skipped: 0, flaky: 0 };
  }
}

function runPlaywrightCell({ specFiles, feature, browser, studentId, timestamp, reportDir }) {
  fs.mkdirSync(reportDir, { recursive: true });
  const { cmd, baseArgs } = getPlaywrightRunnerCommand();
  const relativeSpecs = specFiles.map((f) =>
    path.relative(ROOT_DIR, f).replace(/\\/g, '/')
  );
  const args = [...baseArgs, 'test', ...relativeSpecs, `--project=${browser}`];

  const env = {
    ...process.env,
    RUN_STUDENT_ID: studentId,
    RUN_TIMESTAMP: timestamp,
    RUN_FEATURE: feature,
    RUN_BROWSER: browser,
    REPORT_DIR: reportDir,
    WEB_BASE_URL: WEB_URL,
    ADMIN_BASE_URL: ADMIN_URL,
    API_BASE_URL: API_URL,
  };

  const result = spawnSync(cmd, args, {
    cwd: ROOT_DIR,
    env,
    stdio: 'inherit',
    shell: process.platform === 'win32' && cmd.endsWith('.cmd'),
  });

  if (result.error) {
    throw result.error;
  }

  return result.status ?? 1;
}

async function main() {
  const { studentId, features, explicitFeatureSelection, browsers } = parseArgs(
    process.argv.slice(2)
  );

  // Resolve spec files ONLY for the requested features so FR-05 can run even when FR-11/FR-16 have no files yet.
  const runnableFeatures = [];
  for (const feature of features) {
    const specFiles = findSpecFilesForFeature(feature);
    if (specFiles.length === 0) {
      if (explicitFeatureSelection) {
        console.error(
          `[run-matrix] Error: No test spec found for ${FEATURE_REGISTRY[feature].code} in ${TESTS_DIR} (expected ${feature}.spec.js or ${feature}-*.spec.js).`
        );
        process.exit(1);
      } else {
        console.log(
          `[run-matrix] Skipping ${FEATURE_REGISTRY[feature].code}: no spec file found in tests/ yet.`
        );
      }
    } else {
      runnableFeatures.push({ feature, specFiles });
    }
  }

  if (runnableFeatures.length === 0) {
    console.error(
      `[run-matrix] No runnable test specs found in ${TESTS_DIR}. Add tests/fr05.spec.js, tests/fr11.spec.js, or tests/fr16.spec.js first.`
    );
    process.exit(1);
  }

  const preloaderPath = ensureRuntimePreloader();
  const needsWeb = runnableFeatures.some((item) => FEATURE_REGISTRY[item.feature].needsWeb);
  const needsAdmin = runnableFeatures.some((item) => FEATURE_REGISTRY[item.feature].needsAdmin);

  const handleSignal = (signal) => {
    console.log(`\n[run-matrix] Received ${signal}. Stopping SUT services...`);
    killAllActiveChildren();
    process.exit(130);
  };
  process.on('SIGINT', handleSignal);
  process.on('SIGTERM', handleSignal);

  const summaryRows = [];
  let webProc = null;
  let adminProc = null;
  let hasAnyFailure = false;

  try {
    console.log(`[run-matrix] Student ID : ${studentId}`);
    console.log(
      `[run-matrix] Features   : ${runnableFeatures.map((r) => FEATURE_REGISTRY[r.feature].code).join(', ')}`
    );
    console.log(`[run-matrix] Browsers   : ${browsers.join(', ')}`);

    if (needsWeb) {
      console.log(`[run-matrix] Starting frontend-web at ${WEB_URL}...`);
      webProc = await startViteFrontend('frontend-web', WEB_DIR, 5173);
    }
    if (needsAdmin) {
      console.log(`[run-matrix] Starting frontend-admin at ${ADMIN_URL}...`);
      adminProc = await startViteFrontend('frontend-admin', ADMIN_DIR, 5174);
    }

    for (const { feature, specFiles } of runnableFeatures) {
      const featureCode = FEATURE_REGISTRY[feature].code;
      for (const browser of browsers) {
        const cellLabel = `${feature}-${browser}`;
        const timestamp = new Date().toISOString();
        const reportDir = path.join(REPORTS_DIR, cellLabel);
        const dbFilePath = path.join(RUNTIME_DIR, `test-${cellLabel}.sqlite`);

        console.log(`\n============================================================`);
        console.log(`[run-matrix] Running ${featureCode} on ${browser}`);
        console.log(`[run-matrix] Run by: ${studentId} | Timestamp: ${timestamp}`);
        console.log(`[run-matrix] SQLite DB : ${path.relative(ROOT_DIR, dbFilePath)}`);
        console.log(`[run-matrix] Report Dir: ${path.relative(ROOT_DIR, reportDir)}`);
        console.log(`============================================================`);

        let backendProc = null;
        let exitCode = 1;
        try {
          backendProc = await startIsolatedBackend(preloaderPath, dbFilePath, cellLabel);
          exitCode = runPlaywrightCell({
            specFiles,
            feature,
            browser,
            studentId,
            timestamp,
            reportDir,
          });
        } finally {
          if (backendProc) {
            killProcessTree(backendProc);
            await waitForPortClosed(3000, 10_000);
          }
        }

        stampHtmlAndJsonReports(reportDir, {
          studentId,
          timestamp,
          feature,
          featureCode,
          browser,
        });

        const stats = summarizeJsonReport(reportDir);
        if (exitCode !== 0) hasAnyFailure = true;

        summaryRows.push({
          cell: cellLabel,
          passed: stats.expected,
          failed: stats.unexpected,
          skipped: stats.skipped,
          exitCode,
          report: path.relative(ROOT_DIR, path.join(reportDir, 'index.html')),
        });
      }
    }
  } finally {
    console.log('\n[run-matrix] Stopping local SUT services...');
    if (webProc) killProcessTree(webProc);
    if (adminProc) killProcessTree(adminProc);
    killAllActiveChildren();
  }

  console.log('\n==================== MATRIX RUN SUMMARY ====================');
  for (const row of summaryRows) {
    console.log(
      `  ${row.cell.padEnd(16)} | passed: ${String(row.passed).padStart(2)} | failed: ${String(row.failed).padStart(2)} | skipped: ${String(row.skipped).padStart(2)} | ${row.report}`
    );
  }
  console.log('============================================================');

  process.exit(hasAnyFailure ? 1 : 0);
}

main().catch((err) => {
  console.error('[run-matrix] Fatal error:', err.message);
  killAllActiveChildren();
  process.exit(1);
});
