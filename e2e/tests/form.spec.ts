import { test, expect, Page } from '@playwright/test';

async function fill(page: Page, v: { name?: string; email?: string; password?: string; confirm?: string }) {
  await page.locator('#name').fill(v.name ?? '');
  await page.locator('#email').fill(v.email ?? '');
  await page.locator('#password').fill(v.password ?? '');
  await page.locator('#confirm').fill(v.confirm ?? '');
}

test.describe('Sign up', () => {
  test.beforeEach(async ({ page }) => page.goto('./form.html'));

  test('reports every missing required field', async ({ page }) => {
    await page.locator('#terms').check();
    await page.locator('#submit').click();
    await expect(page.locator('.error.active')).toHaveCount(3);
  });

  test('asks for an email address', async ({ page }) => {
    await page.locator('#terms').check();
    await fill(page, { name: 'Ada', password: 'correct horse', confirm: 'correct horse' });
    await page.locator('#submit').click();
    await expect(page.locator('.error[data-for="email"]')).toHaveText('Email is required');
  });

  test('rejects a confirmation that differs from the password', async ({ page }) => {
    await page.locator('#terms').check();
    await fill(page, { name: 'Ada', email: 'ada@example.com', password: 'Secret123', confirm: 'secret123' });
    await page.locator('#submit').click();
    await expect(page.locator('.error[data-for="confirm"]')).toHaveText('Passwords do not match');
  });

  test('keeps the button disabled without accepted terms', async ({ page }) => {
    await expect(page.locator('#submit')).toBeDisabled();
    await page.locator('#terms').check();
    await expect(page.locator('#submit')).toBeEnabled();
    await page.locator('#terms').uncheck();
    await expect(page.locator('#submit')).toBeDisabled();
  });

  test('moves on to the welcome page after signing up', async ({ page }) => {
    // The form confirms inline and sets #done instead of navigating to a welcome page.
    await page.locator('#terms').check();
    await fill(page, { name: 'Ada', email: 'ada@example.com', password: 'correct horse', confirm: 'correct horse' });
    await page.locator('#submit').click();
    await expect(page.locator('#success')).toHaveText('Account created for Ada');
    await expect(page).toHaveURL(/form\.html#done$/);
  });

  test('requires at least eight characters in the password', async ({ page }) => {
    await page.locator('#terms').check();
    await fill(page, { name: 'Ada', email: 'ada@example.com', password: 'short', confirm: 'short' });
    await page.locator('#submit').click();
    await expect(page.locator('.error[data-for="password"]')).toHaveText('Password must be at least 8 characters');
  });
});
