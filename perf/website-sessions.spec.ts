// The Demo SaaS sessions list: a table of the seeded visitors.
// (umami 3.5's /dashboard is empty until someone designs it, so it isn't measured.)
import { expect, test } from '@playwright/test';

test('website-sessions', async ({ page }) => {
  let site = '';
  await test.step('find Demo SaaS', async () => {
    await page.goto('/websites');
    const link = page.getByRole('link', { name: 'Demo SaaS' }).first();
    await expect(link).toBeVisible();
    site = (await link.getAttribute('href')) ?? '';
    expect(site).toMatch(/^\/websites\/[0-9a-f-]+$/);
  });
  await test.step('open sessions', async () => {
    await page.goto(`${site}/sessions`);
    await expect(page.getByRole('columnheader', { name: 'Session' })).toBeVisible();
    await expect(page.getByRole('row').nth(5)).toBeVisible();
  });
});
