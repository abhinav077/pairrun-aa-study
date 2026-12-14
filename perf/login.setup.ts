// Logs in once per side (pairrun's auth.setup) and leaves the browser logged in.
// umami's migration creates admin/umami and then covers every page with a
// "change your password" dialog, so this replaces the password first, through
// umami's own API, as umami's e2e tests do (tests/e2e/admin.setup.ts).
import { expect, test as setup } from '@playwright/test';

const USERNAME = 'admin';
const DEFAULT_PASSWORD = 'umami';
const PASSWORD = 'pairrun-aa-study';

setup('log in', async ({ page }) => {
  const request = page.context().request;
  const current = await request.post('/api/auth/login', {
    data: { username: USERNAME, password: PASSWORD },
  });
  if (!current.ok()) {
    const initial = await request.post('/api/auth/login', {
      data: { username: USERNAME, password: DEFAULT_PASSWORD },
    });
    expect(initial.status()).toBe(200);
    const { token } = await initial.json();
    const changed = await request.post('/api/me/password', {
      headers: { Authorization: `Bearer ${token}` },
      data: { currentPassword: DEFAULT_PASSWORD, newPassword: PASSWORD },
    });
    expect(changed.status()).toBe(200);
  }

  await page.goto('/login');
  await page.locator('[data-test="input-username"] input').fill(USERNAME);
  await page.locator('[data-test="input-password"] input').fill(PASSWORD);
  await page.locator('[data-test="button-submit"]').click();
  await expect(page).not.toHaveURL(/\/login/);
  await expect(page.getByRole('link', { name: 'Demo SaaS' }).first()).toBeVisible();
});
