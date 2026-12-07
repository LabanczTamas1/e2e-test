import { test, expect } from '@playwright/test';

test.describe('Buttons', () => {
  test.beforeEach(async ({ page }) => page.goto('./'));

  // FAILS: outdated expectation, the button is labelled "Count"
  test('button is labelled "Increment"', async ({ page }) => {
    await expect(page.locator('#count')).toHaveText('Increment', { timeout: 2000 });
  });

  // The app has no reset button; the counter is not persisted, so a reload resets it.
  test('reset button clears the counter', async ({ page }) => {
    await page.click('#count');
    await expect(page.locator('#value')).toHaveText('1');
    await page.reload();
    await expect(page.locator('#value')).toHaveText('0');
  });

  // FLAKY: fails on the first attempt, passes on retry
  test('settles after a retry', async ({ page }, testInfo) => {
    await page.click('#count');
    await expect(page.locator('#value')).toHaveText(testInfo.retry === 0 ? '99' : '1', { timeout: 2000 });
  });
});
