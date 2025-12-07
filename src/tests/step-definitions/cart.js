const { When, Then } = require("@cucumber/cucumber");

const { InventoryPage } = require("../../page-objects/InventoryPage");
const { Cart } = require("../../page-objects/CartPage");

When("The user adds {string} to the cart", async function (itemName) {
  this.inventoryPage = new InventoryPage(this.page);
  await this.inventoryPage.addItemToCartByName(itemName);
});

Then("The item should be checkout successfully", async function () {
  await this.inventoryPage.goToCart();
  this.cart = new Cart(this.page);
  await this.cart.checkoutItem();
  await this.cart.verifySuccessfulCheckout();
});
