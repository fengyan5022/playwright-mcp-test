import { test, expect } from '@playwright/test';
import users from '../users.json' with { type: 'json' };

const [firstUser] = users;

test.describe('Test group', () => {
  test('seed', { tag: '@seed' }, async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel('Username').fill(firstUser.username);
    await page.getByLabel('Password').fill(firstUser.password);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/board$/);
    await expect(page.getByRole('heading', { name: 'BuggyBoard' })).toBeVisible();
  });
});
