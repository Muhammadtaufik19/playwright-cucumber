class LoginPage {
  page;

  constructor(page) {
    this.page = page;
  }

  async navigateToLogin() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async enterUsername(username) {
    await this.page.fill('#user-name', username);
  }

  async enterPassword(password) {
    await this.page.fill('#password', password);
  }

  async clickLoginButton() {
    await this.page.click('#login-button');
  }

  async getErrorMessage() {
    return this.page.textContent('.error-message');
  }
}

module.exports = { LoginPage };
