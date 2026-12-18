import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testMatch: 'interactions.spec.ts',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
  },
  projects: [
    { name: 'Desktop Chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } } },
    { name: 'Phone-size Chromium', use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium' } },
    { name: 'Narrow Chromium', use: { ...devices['iPhone SE'], defaultBrowserType: 'chromium', viewport: { width: 320, height: 680 } } },
  ],
});
