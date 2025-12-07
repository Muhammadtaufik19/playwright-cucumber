const { expect } = require('@playwright/test');

class Cart {
  #page;

  constructor(page) {
    this.#page = page;
  }

  async verifyCartPage() {
    await this.#page.waitForURL('https://www.saucedemo.com/cart.html');
  }

  async checkoutItem() {
    await this.#page.click('#checkout');
    await this.#page.fill('#first-name', 'John');
    await this.#page.fill('#last-name', 'Doe');
    await this.#page.fill('#postal-code', '12345');
    await this.#page.click('#continue');
    await this.#page.click('#finish');
  }

  async verifySuccessfulCheckout() {
    await expect(this.#page.locator('.complete-header')).toHaveText('Thank you for your order!');
  }
}

module.exports = { Cart };
