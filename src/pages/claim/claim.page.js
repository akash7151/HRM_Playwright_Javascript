const { BasePage } = require('../base.page');
const { Routes } = require('../../constants/routes.constants');
const { CommonLocators } = require('../../locators/common.locators');

class ClaimPage extends BasePage {
  constructor(page) {
    super(page);
    this.submitClaimButton = page.getByRole('button', { name: 'Submit Claim' });
    this.eventDropdown = page.locator('.oxd-select-text').first();
    this.currencyDropdown = page.locator('.oxd-select-text').nth(1);
    this.remarksInput = page.locator('.oxd-textarea');
    this.saveButton = page.locator(CommonLocators.saveButton);
  }

  async open() {
    await this.navigate(Routes.CLAIM);
  }

  async submitClaim(event, remarks) {
    await this.submitClaimButton.click();
    await this.eventDropdown.click();
    await this.page.getByRole('option', { name: event }).click();
    await this.remarksInput.fill(remarks);
    await this.saveButton.click();
  }

  async approveClaim(employeeName) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: employeeName });
    await row.locator('.oxd-icon-button').first().click();
    await this.page.getByRole('button', { name: 'Approve' }).click();
  }

  async rejectClaim(employeeName) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: employeeName });
    await row.locator('.oxd-icon-button').nth(1).click();
    await this.confirmDialog();
  }

  async editClaim(employeeName, remarks) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: employeeName });
    await row.click();
    await this.remarksInput.fill(remarks);
    await this.saveButton.click();
  }
}

module.exports = { ClaimPage };
