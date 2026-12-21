import { test, expect } from '@playwright/test';

test('webshoppen laddas och visar rätt titel', async ({ page }) => {
    // Arrange + Act: Öppna webshoppen
    await page.goto('./');

    // Assert: fliken i webbläsaren ska ha rätt titel
    await expect(page).toHaveTitle('FED25D | Inlämningsuppgift 1');
});