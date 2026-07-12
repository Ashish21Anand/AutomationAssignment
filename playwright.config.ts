import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';
export default defineConfig({
  testDir: './tests',

  fullyParallel: false,
  workers: 1,

  reporter: 'html',

  use: {
    headless: false,

    trace: 'on-first-retry',

    launchOptions: {
      slowMo: 1000,
    },
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});