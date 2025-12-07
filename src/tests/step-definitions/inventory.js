const { Given, When, Then } = require("@cucumber/cucumber");

const { InventoryPage } = require("../../page-objects/InventoryPage");

Given("A user succesfully landing at inventory page", async function () {
  this.inventoryPage = new InventoryPage(this.page);
  await this.inventoryPage.verifyInventoryPage();
});

When("The user click on the sort dropdown and selects {string}", async function (option) {
  await this.inventoryPage.selectSortOption(option);
  
});

Then("The items should be sorted by price from low to high", async function () {
  await this.inventoryPage.verifyItemsSortedByPriceLowToHigh();
});
