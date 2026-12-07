import { test, expect, Page } from '@playwright/test';

async function addTask(page: Page, text: string) {
  await page.locator('#new-task').fill(text);
  await page.locator('#add').click();
}

test.describe('Tasks', () => {
  test.beforeEach(async ({ page }) => page.goto('./tasks.html'));

  test('adds a task to the list', async ({ page }) => {
    await addTask(page, 'Buy milk');
    await expect(page.getByTestId('task')).toHaveCount(1);
    await expect(page.getByTestId('task')).toContainText('Buy milk');
  });

  test('completing a task lowers the remaining counter', async ({ page }) => {
    await addTask(page, 'Write report');
    await addTask(page, 'Call the dentist');
    await expect(page.locator('#left')).toHaveText('2 left');
    await page.getByTestId('task').first().locator('.toggle').check();
    await expect(page.locator('#left')).toHaveText('1 left');
  });

  test('the input invites the user to add a task', async ({ page }) => {
    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
  });

  test('opens the legacy task list address', async ({ page }) => {
    await page.goto('./todos.html');
    await expect(page.locator('#new-task')).toBeVisible();
    await addTask(page, 'Water the plants');
    await expect(page.getByTestId('task')).toHaveCount(1);
  });

  test('ignores a task made of spaces only', async ({ page }) => {
    await addTask(page, '   ');
    await expect(page.getByTestId('task')).toHaveCount(0);
    await expect(page.locator('#left')).toHaveText('0 left');
  });

  test('keeps tasks after a reload', async ({ page }) => {
    await addTask(page, 'First');
    await addTask(page, 'Second');
    await page.reload();
    await expect(page.getByTestId('task')).toHaveCount(2);
    await expect(page.getByTestId('task').nth(1)).toContainText('Second');
  });

  test('a finished task disappears from the active filter', async ({ page }) => {
    await addTask(page, 'Alpha');
    await addTask(page, 'Beta');
    await page.getByRole('button', { name: 'Active' }).click();
    // the toggled task leaves the list, so check() would re-read the next task's state
    await page.getByTestId('task').first().locator('.toggle').click();
    await expect(page.getByTestId('task')).toHaveCount(1);
    await expect(page.getByTestId('task')).toContainText('Beta');
  });

  test('escape leaves a task unchanged while editing', async ({ page }) => {
    await addTask(page, 'Original title');
    await page.getByTestId('task').locator('.label').dblclick();
    await page.locator('.edit').fill('Something else');
    await page.keyboard.press('Escape');
    await expect(page.locator('.edit')).toHaveCount(0);
    await expect(page.getByTestId('task')).toContainText('Original title');
  });
});
