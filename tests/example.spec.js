import { test, expect } from '@playwright/test';

test('search for Harry Potter', async ({ page }) => {
  await page.goto('http://localhost:5173');

  await page.fill('input[name="title"]', 'Harry Potter');

  await page.click('text=Search');

  await expect(
      page.getByRole('heading', { name: /Harry Potter/i }).first()
  ).toBeVisible();
});
