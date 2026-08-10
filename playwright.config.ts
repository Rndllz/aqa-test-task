import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }], ['./custom-reporter.ts']],
  use: {
    baseURL: process.env.BASE_URL || 'https://qa-a.recruitment.mediamarslab.com',
    trace: 'on-first-retry',
    extraHTTPHeaders: {
      'X-Access-Key': process.env.X_ACCESS_KEY ?? '',
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
