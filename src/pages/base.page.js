const { expect } = require('@playwright/test');
const { EnvConfig } = require('../config/env.config');
const { Logger } = require('../utils/logger');
const { waitForSpinnerToDisappear } = require('../utils/wait.util');
const { retry } = require('../utils/retry.util');
const { CommonLocators } = require('../locators/common.locators');
const { Timeouts } = require('../constants/timeouts.constants');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  getPage() {
    return this.page;
  }

  async navigate(path) {
    const url = path.startsWith('http') ? path : `${EnvConfig.baseUrl}${path}`;
    Logger.action(`Navigating to: ${url}`);

    await retry(
      async () => {
        await this.page.goto(url, {
          timeout: Timeouts.NAVIGATION,
          waitUntil: 'domcontentloaded',
        });
        await waitForSpinnerToDisappear(this.page);
      },
      { maxAttempts: 3, delayMs: 2000, label: `navigate to ${url}` },
    );
  }

  async click(locator) {
    Logger.action(`Clicking: ${locator}`);
    await locator.click();
    await waitForSpinnerToDisappear(this.page);
  }

  async fill(locator, value) {
    Logger.action(`Filling field with value: ${value}`);
    await locator.clear();
    await locator.fill(value);
  }

  async selectDropdownOption(dropdown, optionText) {
    Logger.action(`Selecting dropdown option: ${optionText}`);
    await dropdown.click();
    await this.page.getByRole('option', { name: optionText, exact: true }).click();
    await waitForSpinnerToDisappear(this.page);
  }

  async getPageTitle() {
    return this.page.title();
  }

  async getBreadcrumbText() {
    return this.page.locator(CommonLocators.breadcrumb).innerText();
  }

  async waitForToast(message) {
    const toast = this.page.locator(CommonLocators.toastMessage);
    await expect(toast).toBeVisible({ timeout: Timeouts.MEDIUM });
    if (message) {
      await expect(toast).toContainText(message);
    }
  }

  async confirmDialog() {
    await this.page.locator(CommonLocators.confirmButton).click();
    await waitForSpinnerToDisappear(this.page);
  }

  async getTableRowCount() {
    return this.page.locator(CommonLocators.tableRows).count();
  }

  async isSpinnerVisible() {
    return this.page.locator(CommonLocators.loadingSpinner).isVisible();
  }
}

module.exports = { BasePage };
