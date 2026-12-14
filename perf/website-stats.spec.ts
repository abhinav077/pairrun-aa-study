// One seeded website's stats page (the busier of the two demo sites).
import { expect, test } from '@playwright/test';

test('website-stats', async ({ page }) => {
  await test.step('open websites', async () => {
    await page.goto('/websites');
    await expect(page.getByRole('link', { name: 'Demo SaaS' }).first()).toBeVisible();
  });
  await test.step('open Demo SaaS stats', async () => {
    await page.getByRole('link', { name: 'Demo SaaS' }).first().click();
    await expect(page).toHaveURL(/\/websites\/[0-9a-f-]+$/);
    await expect(page.getByText('Visitors').first()).toBeVisible();
  });
});
