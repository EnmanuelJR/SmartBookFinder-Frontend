import { test, expect } from '@playwright/test';

test('add book to favorites', async ({ page }) => {

    await page.goto('http://localhost:5173');

    await page.fill('input[name="title"]', 'Dune');

    await page.click('text=Search');

    await expect(
        page.getByRole('heading', { name: /Dune/i }).first()
    ).toBeVisible();

    await page.click('text=❤️ Add to Favorites');

    await expect(page.locator('body'))
        .toContainText('Favorites');
});