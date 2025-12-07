const { Given, When, Then } = require("@cucumber/cucumber");

const { expect } = require("@playwright/test");
const { LoginPage } = require('../../page-objects/LoginPage');
const { userAccounts } = require('../config');

Given('A web browser is at the saucelabs login page', async function () {
  await this.initBrowser();
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.navigateToLogin();
});

When('A user logs in with account {string}', async function (accountType) {
  const user = userAccounts.find((user) => user.username === accountType);
  if (!user) {
    throw new Error(`User account type ${accountType} not found in test data.`);
  }
  await this.loginPage.enterUsername(user.username);
  await this.loginPage.enterPassword(user.password);
  await this.loginPage.clickLoginButton();
});

Then('the url will contains the inventory subdirectory', async function () {
  await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
});
