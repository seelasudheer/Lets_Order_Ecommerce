import { After, AfterAll, Before, BeforeAll, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';

setDefaultTimeout(60 * 1000);

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:5173';
let viteServer;

async function waitForApp() {
  const startedAt = Date.now();
  while (Date.now() - startedAt < 30000) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) {
        return;
      }
    } catch {
      // The server can take a few seconds to boot; retry until the timeout.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Lets Order app did not start at ${baseUrl}`);
}

BeforeAll(async function () {
  if (!process.env.BASE_URL) {
    const command = process.platform === 'win32' ? 'cmd.exe' : 'npm';
    const args = process.platform === 'win32' ? ['/d', '/s', '/c', 'npm.cmd run dev'] : ['run', 'dev'];
    viteServer = spawn(command, args, {
      cwd: process.cwd(),
      stdio: 'ignore'
    });
  }

  await waitForApp();
  globalThis.__LETS_ORDER_BROWSER__ = await chromium.launch({ headless: true });
});

Before(async function () {
  this.browser = globalThis.__LETS_ORDER_BROWSER__;
  this.page = await this.browser.newPage();
});

After(async function () {
  await this.page?.close();
});

AfterAll(async function () {
  await globalThis.__LETS_ORDER_BROWSER__?.close();

  if (viteServer) {
    viteServer.kill();
  }
});
