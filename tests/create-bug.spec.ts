import { expect, test } from '@playwright/test';
import users from '../users.json' with { type: 'json' };

const user = users[0];

test('logs in and creates a new bug', async ({ page }) => {
  const bugTitle = `Checkout page crashes ${Date.now()}`;
  const bugDescription = 'The checkout page crashes after applying a discount code.';

  await page.goto('/login');

  await page.getByLabel('Username').fill(user.username);
  await page.getByLabel('Password').fill(user.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/board$/);

  await page.getByRole('button', { name: 'New Bug' }).click();

  const dialog = page.getByRole('dialog', { name: 'Create bug' });
  await expect(dialog).toBeVisible();

  await dialog.getByLabel('Title').fill(bugTitle);
  await dialog.getByLabel('Severity').selectOption('high');
  await expect(dialog.getByLabel('Owner')).toHaveValue(user.username);
  await dialog.getByLabel('Description').fill(bugDescription);
  await dialog.getByRole('button', { name: 'Save' }).click();

  await expect(dialog).toBeHidden();
  const bugRow = page.getByRole('button', { name: new RegExp(`HIGH ${bugTitle} ${user.username}`) });
  await expect(bugRow).toBeVisible();
});