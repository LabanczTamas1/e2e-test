import { defineConfig, devices } from '@playwright/test';

// The trailing slash keeps page.goto('./') inside the app's sub-path (e.g. /e2e-test/).
const baseURL = (process.env.E2E_BASE_URL || process.env.APP_URL || 'http://localhost:53995').replace(/\/?$/, '/');

export default defineConfig({
  testDir: 'tests',
  reporter: [['list']],
  use: { baseURL },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
