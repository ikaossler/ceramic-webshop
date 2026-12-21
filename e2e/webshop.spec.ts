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

/*---------------------------------------------
--------------------SORT-TEST------------------
---------------------------------------------*/
test('sortering på ptis low to hight visar billigast först', async ({ page }) => {
    // Arrange
    await page.goto('./');

    // Act: sortera på priis lågt till högt
    await page.locator('#product-sort').selectOption('low');

    // Hämta alla pristexter på sidan, i den ordning de visas 
    const priceTexts = await page.getByText(/Price: \d+ kr/).allTextContents();

    // Plocka bara de siffrorna: "Price: 300 kr" -> 300
    const prices = priceTexts.map((text) => Number(text.match(/\d+/)![0]));

    // Gör en kopia att jämföra med
    const sortedPrices = [...prices].sort((a, b) => a - b);

    // Assert: priserna på sidan ska redan vara sorterade
    expect(prices).toEqual(sortedPrices);
})