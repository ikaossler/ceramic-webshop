import { test, expect } from "@playwright/test";

/*---------------------------------------------
--------------------TITEL-TEST-----------------
---------------------------------------------*/
test("webbshoppen laddas och visar rätt titel", async ({ page }) => {
  await page.goto("./");
  await expect(page).toHaveTitle("FED25D | Inlämningsuppgift 1");
});

/*---------------------------------------------
--------------------FILTER-TEST----------------
---------------------------------------------*/
test("filtrering på kategori visar bara produkter i den kategorin", async ({
  page,
}) => {
  // Arrange
  await page.goto("./");

  // Act: välj kategorin Decor
  await page.locator("#product-filter").selectOption("decor");

  // Assert: det finns decor-produkter, men inga från andra kategorier
  await expect(page.getByText("Category: decor").first()).toBeVisible();
  await expect(page.getByText("Category: drinkware")).toHaveCount(0);
  await expect(page.getByText("Category: dinnerware")).toHaveCount(0);
});

/*---------------------------------------------
--------------------SORT-TEST------------------
---------------------------------------------*/
test("sortering på pris lågt till högt visar billigast först", async ({
  page,
}) => {
  // Arrange
  await page.goto("./");

  // Act: sortera på pris lågt till högt
  await page.locator("#product-sort").selectOption("low");

  // Hämta alla pristexter på sidan, i den ordning de visas
  const priceTexts = await page.getByText(/Price: \d+ kr/).allTextContents();

  // Plocka bara ut siffrorna: "Price: 300 kr" -> 300
  const prices = priceTexts.map((text) => Number(text.match(/\d+/)![0]));

  // Gör en sorterad kopia att jämföra med
  const sortedPrices = [...prices].sort((a, b) => a - b);

  // Assert: priserna på sidan ska redan vara sorterade
  expect(prices).toEqual(sortedPrices);
});

/*---------------------------------------------
--------------------CART-TEST------------------
---------------------------------------------*/
test("en köpt produkt hamnar i varukorgen", async ({ page }) => {
  // Arrange
  await page.goto("./");

  // Act: köp den första produkten (varukorgen öppnas automatiskt)
  await page.getByRole("button", { name: "+" }).first().click();
  await page.getByRole("button", { name: "Buy" }).first().click();

  // Assert: varukorgen visar 1 st och en summa
  await expect(page.getByText("1 st")).toBeVisible();
  await expect(page.getByText(/Sum: \d+ kr/)).toBeVisible();
});

/*---------------------------------------------
--------------------MONDAY-BUG-TEST------------
---------------------------------------------*/
test("måndagsrabatten visas INTE på en tisdag", async ({ page }) => {
  // Arrange: låtsas att det är tisdag 15 december 2026 kl. 12.00
  await page.clock.setFixedTime(new Date("2026-12-15T12:00:00"));
  await page.goto("./");

  // Act: köp en produkt (varukorgen öppnas automatiskt)
  await page.getByRole("button", { name: "+" }).first().click();
  await page.getByRole("button", { name: "Buy" }).first().click();

  // Assert: ingen text om måndagsrabatt ska finnas
  await expect(page.getByText("Monday discount")).toHaveCount(0);
});

/*---------------------------------------------
--------------------EMAIL-TEST (NEGATIVT FALL)-
---------------------------------------------*/
test("ogiltig e-post ger felmeddelande, giltig e-post tar bort det", async ({
  page,
}) => {
  // Arrange: lägg en vara i varukorgen och gå till kassan
  await page.goto("./");
  await page.getByRole("button", { name: "+" }).first().click();
  await page.getByRole("button", { name: "Buy" }).first().click();

  // Varukorgen öppnas automatiskt efter Buy, så vi väntar in Checkout-knappen
  const checkoutButton = page.locator("#checkout-btn");
  await expect(checkoutButton).toBeVisible();
  await checkoutButton.click();

  const emailField = page.locator("#email");
  const errorMessage = page.getByText("Please enter a valid email address");

  // Act: skriv en ogiltig e-post
  await emailField.fill("ika@mail");

  // Assert: felmeddelandet syns
  await expect(errorMessage).toBeVisible();

  // Act: rätta till e-posten
  await emailField.fill("ika@mail.se");

  // Assert: felmeddelandet försvinner
  await expect(errorMessage).toBeHidden();
});
