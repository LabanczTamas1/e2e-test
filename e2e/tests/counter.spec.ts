import { test, expect } from '@playwright/test';

test.describe('Counter', () => {
  test.beforeEach(async ({ page }) => page.goto('./'));

  test('shows the heading', async ({ page }) => {
    await expect(page.locator('#title')).toHaveText('Counter');
  });

  test('starts at zero', async ({ page }) => {
    await expect(page.locator('#value')).toHaveText('0');
  });

  test('increments once per click', async ({ page }) => {
    await page.click('#count');
    await page.click('#count');
    await expect(page.locator('#value')).toHaveText('2');
  });
});
