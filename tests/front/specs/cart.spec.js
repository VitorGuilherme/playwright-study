import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { CartPage } from "../pages/CartPage";

//Fixtures
import { validUser } from "../data/users";

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();

  await loginPage.login(validUser.username, validUser.password);
});

test.describe("test related to the cart and checkout", () => {
  test("should be able to add item to the cart", async ({ page }) => {
    const cart = new CartPage(page);
    await cart.addItemToCart();

    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.getByText("$29.99")).toBeVisible();
  });

  test("should be able to add multiple items to the cart", async ({ page }) => {
    const cart = new CartPage(page);
    await cart.addItemsToCart();

    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.getByText("Sauce Labs Bike Light")).toBeVisible();
    await expect(page.getByText("$29.99")).toBeVisible();
    await expect(page.getByText("$9.99")).toBeVisible();
  });

  test("should be able to remove item to the cart", async ({ page }) => {
    const cart = new CartPage(page);
    await cart.addItemToCart();
    await page.getByText("Remove").click();

    await expect(page.getByText("Sauce Labs Backpack")).not.toBeVisible();
    await expect(page.getByText("$29.99")).not.toBeVisible();
  });

  test("should be able to finish a sale", async ({ page }) => {
    const cart = new CartPage(page);
    await cart.addItemToCart();
    const name = "teste";
    const lastName = "teste 2";
    const postalCode = "1231234";

    await cart.checkout(name, lastName, postalCode);
    await cart.finish();

    await expect(page.getByText("Checkout: Complete!")).toBeVisible();
    await expect(page.getByText("Thank you for your order!")).toBeVisible();
    await expect(
      page.getByText(
        "Your order has been dispatched, and will arrive just as fast as the pony can get there!"
      )
    ).toBeVisible();
  });

  test("should not be able to finish a sale without name", async ({ page }) => {
    const cart = new CartPage(page);
    await cart.addItemToCart();
    const name = "";
    const lastName = "teste 2";
    const postalCode = "1231234";

    await cart.checkout(name, lastName, postalCode);

    await expect(
      page.locator(".input_error.form_input.error").first()
    ).toBeVisible();
    await expect(page.getByText("Error: First Name is required")).toBeVisible();
  });

  test("should not be able to finish a sale without a lastName", async ({
    page,
  }) => {
    const cart = new CartPage(page);
    await cart.addItemToCart();
    const name = "teste";
    const lastName = "";
    const postalCode = "1231234";

    await cart.checkout(name, lastName, postalCode);

    await expect(
      page.locator(".input_error.form_input.error").nth(1)
    ).toBeVisible();
    await expect(page.getByText("Error: Last Name is required")).toBeVisible();
  });

  test("should not be able to finish a sale without postal code", async ({
    page,
  }) => {
    const cart = new CartPage(page);
    await cart.addItemToCart();
    const name = "teste";
    const lastName = "teste 2";
    const postalCode = "";

    await cart.checkout(name, lastName, postalCode);

    await expect(
      page.locator(".input_error.form_input.error").nth(2)
    ).toBeVisible();
    await expect(
      page.getByText("Error: Postal Code is required")
    ).toBeVisible();
  });
});
