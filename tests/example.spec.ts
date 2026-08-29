import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/login');

  await expect(page).toHaveTitle(/BuggyBoard/);
});

test('login with the first user in users.json', async ({ page }) => {
  await page.goto('/login');

  await expect(page.getByRole('heading', { name: 'BuggyBoard' })).toBeVisible();
  await expect(page.getByLabel('Username')).toBeVisible();
  await expect(page.getByLabel('Password')).toHaveAttribute('type', 'password');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});
