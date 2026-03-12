export class CartPage {
  constructor(page) {
    this.page = page;

    this.addBackPackBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    this.addBikeLightBtn = page.locator(
      '[data-test="add-to-cart-sauce-labs-bike-light"]'
    );
    this.shoppingCartIcon = page.locator(".shopping_cart_link");

    this.checkoutBtn = page.locator('[data-test="checkout"]');

    this.firstNameInput = page.getByPlaceholder("First Name");
    this.lastNameInput = page.getByPlaceholder("Last Name");
    this.zipCodeInput = page.getByPlaceholder("Zip/Postal Code");
    this.continueBtn = page.locator('[data-test="continue"]');

    this.finishBtn = page.locator('[data-test="finish"]');
  }

  async addItemToCart() {
    await this.addBackPackBtn.click();
    await this.shoppingCartIcon.click();
  }

  async addItemsToCart() {
    await this.addBackPackBtn.click();
    await this.addBikeLightBtn.click();
    await this.shoppingCartIcon.click();
  }

  async checkout(name, lastName, zipCode) {
    await this.checkoutBtn.click();
    await this.firstNameInput.fill(name);
    await this.lastNameInput.fill(lastName);
    await this.zipCodeInput.fill(zipCode);
    await this.continueBtn.click();
  }

  async finish() {
    await this.finishBtn.waitFor({ state: "visible" });
    await this.finishBtn.click();
  }
}
