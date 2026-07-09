const { BasePage } = require('../base.page');
const { Routes } = require('../../constants/routes.constants');
const { CommonLocators } = require('../../locators/common.locators');

class LeavePage extends BasePage {
  constructor(page) {
    super(page);
    this.applyLeaveTab = page.getByRole('link', { name: 'Apply' });
    this.leaveListTab = page.getByRole('link', { name: 'Leave List' });
    this.leaveTypeDropdown = page.locator('.oxd-select-text').first();
    this.fromDateInput = page.locator('input').filter({ has: page.locator('[placeholder="yyyy-dd-mm"]') }).first();
    this.toDateInput = page.locator('input').filter({ has: page.locator('[placeholder="yyyy-dd-mm"]') }).last();
    this.commentInput = page.locator('.oxd-textarea');
    this.applyButton = page.locator(CommonLocators.saveButton);
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async open() {
    await this.navigate(Routes.LEAVE);
  }

  async openApplyLeave() {
    await this.navigate(Routes.LEAVE_APPLY);
  }

  /**
   * @param {import('../../types/user.types').LeaveData} leave
   */
  async applyLeave(leave) {
    await this.openApplyLeave();
    await this.leaveTypeDropdown.click();
    await this.page.getByRole('option', { name: leave.leaveType }).click();
    await this.fromDateInput.fill(leave.fromDate);
    await this.toDateInput.fill(leave.toDate);
    if (leave.comment) {
      await this.commentInput.fill(leave.comment);
    }
    await this.applyButton.click();
  }

  async approveLeave(employeeName) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: employeeName });
    await row.locator('.oxd-icon-button').first().click();
    await this.page.getByRole('button', { name: 'Approve' }).click();
  }

  async rejectLeave(employeeName, comment) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: employeeName });
    await row.locator('.oxd-icon-button').nth(1).click();
    if (comment) {
      await this.commentInput.fill(comment);
    }
    await this.page.getByRole('button', { name: 'Reject' }).click();
  }

  async cancelLeave(employeeName) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: employeeName });
    await row.locator('.oxd-icon-button').last().click();
    await this.confirmDialog();
  }

  async searchLeave(employeeName) {
    await this.page.locator('.oxd-autocomplete-text-input').fill(employeeName);
    await this.page.getByRole('option').first().click();
    await this.searchButton.click();
  }

  async verifyLeaveApplied() {
    await this.waitForToast();
  }
}

module.exports = { LeavePage };
