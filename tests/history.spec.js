import { test, expect } from '@playwright/test';

test('history section is displayed', async ({ page }) => {
    await page.goto('http://localhost:5173');

    await page.fill('input[name="title"]', 'Harry Potter');

    await page.click('text=Search');

    await expect(
        page.getByText('Search History')
    ).toBeVisible();
});