const { expect } = require('@playwright/test');

class InventoryPage {
  #page;

  constructor(page) {
    this.#page = page;
  }

  async verifyInventoryPage() {
    await this.#page.waitForURL('https://www.saucedemo.com/inventory.html');
  }

  async selectSortOption(option) {
    if (option === 'Price (low to high)') {
      await this.#page.waitForSelector('.product_sort_container');
      await this.#page.selectOption('.product_sort_container', 'lohi');
    } else {
      throw new Error(`Sort option "${option}" not implemented`);
    }
  }

  async verifyItemsSortedByPriceLowToHigh() {
    const priceElements = await this.#page.locator('.inventory_item_price').all();
    const prices = [];
    for (const element of priceElements) {
      const text = await element.textContent();
      const price = parseFloat(text.replace('$', ''));
      prices.push(price);
    }
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);
  }

  async addItemToCartByName(itemName) {
    const itemLocator = this.#page.locator('.inventory_item').filter({
      hasText: itemName,
    });
    const addToCartButton = itemLocator.locator('button:has-text("Add to cart")');
    await addToCartButton.click();
  }

  async goToCart() {
    await this.#page.click('.shopping_cart_link');
  }

}

module.exports = { InventoryPage };
