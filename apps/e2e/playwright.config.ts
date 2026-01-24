import { defineConfig } from '@playwright/test';

const webUrl = process.env.WEB_URL ?? 'http://localhost:3002';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  webServer: [
    {
      command: 'pnpm start:prod',
      cwd: '../api',
      port: 3001,
      reuseExistingServer: false,
    },
    {
      command: 'pnpm start:prod',
      cwd: '../web',
      port: 3002,
      reuseExistingServer: false,
    },
  ],
  outputDir: '../../coverage/e2e/test-results',
  use: {
    baseURL: webUrl,
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chrome',
      use: { browserName: 'chromium', channel: 'chrome' },
    },
    {
      name: 'edge',
      use: { browserName: 'chromium', channel: 'msedge' },
    },
    {
      name: 'firefox',
      use: { browserName: 'firefox' },
    },
  ],
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: '../../coverage/e2e/report' }],
    ['junit', { outputFile: '../../coverage/e2e/junit.xml' }],
  ],
});
