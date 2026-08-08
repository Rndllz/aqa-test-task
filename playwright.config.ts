import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',
  use: {
    baseURL: process.env.BASE_URL ?? 'https://qa-a.recruitment.mediamarslab.com',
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
