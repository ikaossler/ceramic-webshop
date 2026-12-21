import { test, expect } from '@playwright/test';

/*---------------------------------------------
--------------------TITEL-TEST-----------------
---------------------------------------------*/
test('webbshoppen laddas och visar rätt titel', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveTitle('FED25D | Inlämningsuppgift 1');
});

/*---------------------------------------------
--------------------FILTER-TEST----------------
---------------------------------------------*/
test('filtrering på kategori visar bara produkter i den kategorin', async ({ page }) => {
  // Arrange
  await page.goto('./');

  // Act: välj kategorin Decor
  await page.locator('#product-filter').selectOption('decor');

  // Assert: det finns decor-produkter, men inga från andra kategorier
  await expect(page.getByText('Category: decor').first()).toBeVisible();
  await expect(page.getByText('Category: drinkware')).toHaveCount(0);
  await expect(page.getByText('Category: dinnerware')).toHaveCount(0);
});