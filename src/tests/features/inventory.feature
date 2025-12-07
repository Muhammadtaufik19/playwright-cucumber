@smoke-test @inventory
Feature: Inventory Page Access

Background:
  Given A web browser is at the saucelabs login page
  When A user logs in with account "standard_user"
  Then the url will contains the inventory subdirectory

Scenario: Sort Item Displays Products
  Given A user successfully landing at inventory page
  When The user click on the sort dropdown and selects "Price (low to high)"
  Then The items should be sorted by price from low to high

Scenario: Checkout Functionality
  Given A user successfully landing at cart page
  When The user adds "Sauce Labs Backpack" to the cart
  Then The item should be checkout successfully
