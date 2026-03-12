export class LoginPage {
  constructor(page) {
    this.page = page;
    this.userNameInput = this.page.locator('[data-test="username"]');
    this.userPasswordInput = this.page.locator('[data-test="password"]');
    this.loginButton = this.page.locator('[data-test="login-button"]');
  }

  async navigate() {
    await this.page.goto("https://www.saucedemo.com");
  }

  async login(userName, password) {
    await this.userNameInput.fill(userName);
    await this.userPasswordInput.pressSequentially(password, { delay: 100 });
    await this.loginButton.click();
  }
}
