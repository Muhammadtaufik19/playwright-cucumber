
# Playwright with Cucumber Starter

This is a starter project for Behavior-Driven Development (BDD) testing using Playwright and Cucumber. It provides a baseline setup to write and run automated tests for web applications.

Inspired by: https://github.com/adamcegielka/playwright-cucumber-bdd-typescript

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

## How to Run

1. **Install dependencies:**
   ```
   npm install
   ```

2. **Run the tests:**
   ```
   npm run cucumber
   ```

   This will execute all Cucumber feature files located in `src/tests/features/` using the configuration in `config/cucumber.js`.

3. **View test reports:**
   - HTML report: `reports/cucumber-report.html`
   - JSON report: `reports/cucumber-report.json`

## Project Structure

- `src/tests/features/`: Contains Cucumber feature files (.feature)
- `src/tests/step-definitions/`: Contains step definition files (.js)
- `src/page-objects/`: Contains Page Object Model classes (.js)
- `config/cucumber.js`: Cucumber configuration
- `src/tests/playwright.config.js`: Playwright world setup

## Writing Tests

- Add new features in `src/tests/features/`
- Implement step definitions in `src/tests/step-definitions/`
- Use Page Objects in `src/page-objects/` for better maintainability

## Configuration

- Tests run in headless mode by default (configurable in `src/tests/playwright.config.js`)
- Default timeout is 10 seconds (configurable in `config/cucumber.js`)
- Reports are generated in the `reports/` directory
