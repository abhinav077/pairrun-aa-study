// A pairrun flow: a plain Playwright test. Each test.step is measured on its own.
// Record more steps with `npx playwright codegen http://localhost:3000` and paste them in.
// It also runs with `npx playwright test` if @playwright/test is installed.
import { expect, test } from '@playwright/test';

test('home', async ({ page }) => {
  await test.step('open home', async () => {
    await page.goto('/');
    // Wait for something the page shows once it's ready, like its main heading:
    // await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('body')).toBeVisible();
  });
});
