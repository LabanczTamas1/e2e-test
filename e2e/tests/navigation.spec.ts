import { test, expect } from '@playwright/test';

test('the counter page links to the task list', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('link', { name: 'Tasks' }).click();
  await expect(page).toHaveURL(/tasks\.html$/);
  await expect(page.locator('#title')).toHaveText('Tasks');
});
