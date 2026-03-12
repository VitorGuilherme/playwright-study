import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

//Fixtures
import { validUser } from "../utils/users";

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();

  await loginPage.login(validUser.username, validUser.password);
});

test.describe("tests related to navigation and filtering items", () => {
  test("should be able to visualize items from home page", async ({ page }) => {
    await expect(page.getByText("Swag Labs")).toBeVisible();
    await expect(page.getByText("Name (A to Z)").first()).toBeVisible();
    await expect(page.getByText("29.99")).toBeVisible();
    await expect(page.getByText("Products")).toBeVisible();
  });

  test("should be able to filter items from A - Z to Z - A ", async ({
    page,
  }) => {
    await page.locator('[data-test="product-sort-container"]').click();
    await page
      .locator('[data-test="product-sort-container"]')
      .selectOption("za");

    await expect(page.getByText("Name (Z to A)").first()).toBeVisible();
    await expect(
      page.getByText("Test.allTheThings() T-Shirt (Red)")
    ).toBeVisible();
    await expect(
      page
        .getByText(
          "This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton."
        )
        .first()
    ).toBeVisible();
  });
  
});
