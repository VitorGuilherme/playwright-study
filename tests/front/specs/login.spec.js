import { expect, test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

//Data
import { invalidUser, validUser } from "../data/users";

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
});

test.describe("tests related to the authentication features", () => {
  test("should be able to navigate to page", async ({ page }) => {
    await expect(page.getByText("Swag Labs")).toBeVisible();
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });

  test("should be able to login successfully", async ({ page }) => {
    //arrange
    const loginPage = new LoginPage(page);

    //act
    await loginPage.login(validUser.username, validUser.password);

    //assert
    await expect(page).toHaveURL(/inventory/);
  });

  test("should not be able to login without username", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login("", validUser.password);

    await expect(
      page.getByText("Epic sadface: Username is required"),
    ).toBeVisible();
  });

  test("should not be able to login with invalid username", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(invalidUser.username, validUser.password);

    await expect(
      page.getByText(
        "Epic sadface: Username and password do not match any user in this service",
      ),
    ).toBeVisible();
  });

  test("should not be able to login without password", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(validUser.username, "");

    await expect(
      page.getByText("Epic sadface: Password is required"),
    ).toBeVisible();
  });

  test("should not be able to login with an invalid password", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(validUser.username, invalidUser.password);

    await expect(
      page.getByText(
        "Epic sadface: Username and password do not match any user in this service",
      ),
    ).toBeVisible();
  });

  test("should be able to logout", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(validUser.username, validUser.password);

    await page.locator("#react-burger-menu-btn").click();
    await page.getByText("Logout").click();

    await expect(page.getByText("Swag Labs")).toBeVisible();
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });
});
