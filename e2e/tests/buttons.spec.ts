import { test, expect } from '@playwright/test';

test.describe('Buttons', () => {
  test.beforeEach(async ({ page }) => page.goto('./'));

  // The button is labelled "Count" (the test name keeps its old wording so the ticket's -g filter still matches)
  test('button is labelled "Increment"', async ({ page }) => {
    await expect(page.locator('#count')).toHaveText('Count', { timeout: 2000 });
  });

  // FAILS: the app has no reset button
  test('reset button clears the counter', async ({ page }) => {
    await page.click('#count');
    await page.click('#reset', { timeout: 2000 });
    await expect(page.locator('#value')).toHaveText('0');
  });

  // FLAKY: fails on the first attempt, passes on retry
  test('settles after a retry', async ({ page }, testInfo) => {
    await page.click('#count');
    await expect(page.locator('#value')).toHaveText(testInfo.retry === 0 ? '99' : '1', { timeout: 2000 });
  });
});
