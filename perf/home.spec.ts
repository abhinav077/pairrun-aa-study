// The front page, logged in: umami sends it to the websites list.
import { expect, test } from '@playwright/test';

test('home', async ({ page }) => {
  await test.step('open home', async () => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Demo SaaS' }).first()).toBeVisible();
  });
});
