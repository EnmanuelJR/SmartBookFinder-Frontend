import { test, expect } from '@playwright/test';

test('shows error when title and author are empty', async ({ page }) => {
    await page.goto('http://localhost:5173');

    const dialogPromise = page.waitForEvent('dialog');

    await page.click('text=Search');

    const dialog = await dialogPromise;

    expect(dialog.message()).toContain('Search failed');

    await dialog.accept();
});

test('shows error when search has insufficient results', async ({ page }) => {
    await page.goto('http://localhost:5173');

    await page.fill('input[name="title"]', 'zzzzzzzzzzzzzzzzzzzzzzzzzz');

    const dialogPromise = page.waitForEvent('dialog');

    await page.click('text=Search');

    const dialog = await dialogPromise;

    expect(dialog.message()).toContain('Search failed');

    await dialog.accept();
});