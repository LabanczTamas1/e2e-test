import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  reporter: [['list']],
  use: { baseURL: process.env.E2E_BASE_URL || process.env.APP_URL || 'http://localhost:53995' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
