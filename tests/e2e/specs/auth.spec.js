// Sign in, roles and sign out in a real browser.
// Needs MongoDB, the server and the client running, and an Admin account:
//   cd server && node src/scripts/createUser.js Admin admin@gymflow.com "Admin" "password123"
import { test, expect } from '@playwright/test';

const EMAIL = process.env.E2E_ADMIN_EMAIL || 'admin@gymflow.com';
const PASSWORD = process.env.E2E_ADMIN_PASSWORD || 'password123';

async function signIn(page, role, password) {
  await page.goto('/');
  await page.getByRole('button', { name: role, exact: true }).click();
  await page.getByPlaceholder('Enter your email address').fill(EMAIL);
  await page.getByPlaceholder('Enter your password').fill(password);
  await page.getByRole('button', { name: /sign in/i }).click();
}

test('there is no public sign-up', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(/create an account|register/i)).toHaveCount(0);
});

test('rejects a wrong password', async ({ page }) => {
  await signIn(page, 'Admin', 'wrong-password');
  await expect(page.getByRole('status')).toContainText('Incorrect email, password or role.');
});

test('rejects the wrong role', async ({ page }) => {
  await signIn(page, 'Member', PASSWORD);
  await expect(page.getByRole('status')).toContainText('Incorrect email, password or role.');
});

test('stays signed in after refresh, then signs out', async ({ page }) => {
  await signIn(page, 'Admin', PASSWORD);
  await expect(page.getByRole('button', { name: /log out/i })).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: /log out/i }).click();
  await expect(page.getByPlaceholder('Enter your email address')).toBeVisible();
});
