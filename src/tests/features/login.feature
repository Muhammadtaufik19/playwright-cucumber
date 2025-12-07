@Login
Feature: Login
     Feature Login page will work depending on the user credentials.

    @smoke-test
    Scenario: Sucess Login
    Given A web browser is at the saucelabs login page
    When A user logs in with account "standard_user"
    Then the url will contains the inventory subdirectory
