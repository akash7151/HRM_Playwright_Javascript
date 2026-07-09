const { BasePage } = require('../base.page');
const { Routes } = require('../../constants/routes.constants');
const { CommonLocators } = require('../../locators/common.locators');

class TimePage extends BasePage {
  constructor(page) {
    super(page);
    this.punchInButton = page.getByRole('button', { name: 'Punch In' });
    this.punchOutButton = page.getByRole('button', { name: 'Punch Out' });
    this.employeeNameInput = page.locator('.oxd-autocomplete-text-input');
    this.viewButton = page.getByRole('button', { name: 'View' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.approveButton = page.getByRole('button', { name: 'Approve' });
    this.rejectButton = page.getByRole('button', { name: 'Reject' });
  }

  async open() {
    await this.navigate(Routes.TIME);
  }

  async punchIn(note) {
    await this.punchInButton.click();
    if (note) {
      await this.page.locator('.oxd-textarea').fill(note);
    }
    await this.page.locator(CommonLocators.saveButton).click();
  }

  async punchOut(note) {
    await this.punchOutButton.click();
    if (note) {
      await this.page.locator('.oxd-textarea').fill(note);
    }
    await this.page.locator(CommonLocators.saveButton).click();
  }

  async viewEmployeeTimesheet(employeeName) {
    await this.employeeNameInput.fill(employeeName);
    await this.page.getByRole('option', { name: employeeName }).click();
    await this.viewButton.click();
  }

  async submitTimesheet() {
    await this.submitButton.click();
    await this.confirmDialog();
  }

  async approveTimesheet() {
    await this.approveButton.click();
    await this.confirmDialog();
  }

  async rejectTimesheet() {
    await this.rejectButton.click();
    await this.confirmDialog();
  }

  async editTimesheetEntry(hours) {
    await this.page.locator('.oxd-input').first().fill(hours);
    await this.page.locator(CommonLocators.saveButton).click();
  }
}

module.exports = { TimePage };
