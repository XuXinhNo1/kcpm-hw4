#!/usr/bin/env node
'use strict';

const path = require('path');
const fs = require('fs');
const { spawnSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const BROWSERS = ['chromium', 'firefox', 'webkit'];
const extraArgs = process.argv.slice(2);

function getPlaywrightCli() {
  const localCli = path.join(ROOT_DIR, 'node_modules', '@playwright', 'test', 'cli.js');
  if (fs.existsSync(localCli)) {
    return { cmd: process.execPath, args: [localCli, 'install', ...BROWSERS, ...extraArgs] };
  }
  const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  return { cmd: npxCmd, args: ['playwright', 'install', ...BROWSERS, ...extraArgs] };
}

function main() {
  console.log(`[install-browsers] Installing Playwright browsers: ${BROWSERS.join(', ')}`);
  const { cmd, args } = getPlaywrightCli();

  const result = spawnSync(cmd, args, {
    cwd: ROOT_DIR,
    stdio: 'inherit',
    shell: process.platform === 'win32' && cmd.endsWith('.cmd'),
  });

  if (result.error) {
    console.error('[install-browsers] Failed to run Playwright installer:', result.error.message);
    process.exit(1);
  }

  if (result.status !== 0) {
    console.error(`[install-browsers] Installer exited with code ${result.status}`);
    process.exit(result.status || 1);
  }

  console.log('[install-browsers] All browsers installed successfully.');
}

main();
