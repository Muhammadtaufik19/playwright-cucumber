const { setWorldConstructor, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

class CustomWorld {
  constructor() {
    this.browser = null;
    this.page = null;
    this.loginPage = null;
    this.inventoryPage = null;
  }

  async initBrowser() {
    this.browser = await chromium.launch({ headless: false });
    this.page = await this.browser.newPage();
    await this.page.setDefaultTimeout(10000);
  }

  async closeBrowser() {
    if (this.browser) {
      if (this.browser.process()) {
        this.browser.process().kill('SIGKILL');
      }
      await this.browser.close();
    }
  }
}
setWorldConstructor(CustomWorld);
