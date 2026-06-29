import { spawn } from 'node:child_process';

const appUrl = 'http://127.0.0.1:5173';
const forwardedArgs = process.argv.slice(2);

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function waitForApp() {
  const startedAt = Date.now();
  while (Date.now() - startedAt < 30000) {
    try {
      const response = await fetch(appUrl);
      if (response.ok) return;
    } catch {
      // Retry while Vite starts.
    }
    await wait(400);
  }
  throw new Error(`Vite did not become available at ${appUrl}`);
}

function run(command, args, options = {}) {
  return spawn(command, args, {
    cwd: process.cwd(),
    shell: false,
    windowsHide: true,
    ...options
  });
}

const vite = run(
  process.execPath,
  ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5173'],
  { stdio: 'ignore' }
);

let exitCode = 1;

try {
  await waitForApp();

  exitCode = await new Promise((resolve) => {
    const playwright = run(
      process.execPath,
      ['node_modules/@playwright/test/cli.js', 'test', '-c', 'playwright.unit.config.js', ...forwardedArgs],
      { stdio: 'inherit' }
    );

    playwright.on('close', (code) => resolve(code ?? 1));
  });
} finally {
  if (!vite.killed) {
    vite.kill();
  }
}

process.exit(exitCode);
