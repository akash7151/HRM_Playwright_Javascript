const { expect } = require('@playwright/test');
const { BasePage } = require('../base.page');
const { DashboardLocators } = require('../../locators/dashboard.locators');
const { Logger } = require('../../utils/logger');

class HeaderComponent extends BasePage {
  constructor(page) {
    super(page);
  }

  async openUserDropdown() {
    await this.click(this.page.locator(DashboardLocators.userDropdown));
  }

  async logout() {
    Logger.action('Logging out');
    await this.openUserDropdown();
    await this.page.getByRole('menuitem', { name: 'Logout' }).click();
    await this.page.waitForURL(/auth\/login/, { timeout: 15000 });
  }

  async getLoggedInUsername() {
    return this.page.locator(DashboardLocators.userDropdown).innerText();
  }

  async verifyUserLoggedIn(expectedName) {
    await expect(this.page.locator(DashboardLocators.userDropdown)).toContainText(expectedName);
  }
}

module.exports = { HeaderComponent };
