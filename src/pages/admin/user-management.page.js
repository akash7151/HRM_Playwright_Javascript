const { expect } = require('@playwright/test');
const { BasePage } = require('../base.page');
const { Routes } = require('../../constants/routes.constants');
const { CommonLocators } = require('../../locators/common.locators');

class UserManagementPage extends BasePage {
  constructor(page) {
    super(page);
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.usernameInput = page.locator('input').filter({ has: page.locator('[name="username"]') }).or(
      page.locator('.oxd-grid-2').filter({ hasText: 'Username' }).locator('input'),
    );
    this.passwordInput = page.locator('.oxd-grid-2').filter({ hasText: 'Password' }).locator('input');
    this.roleDropdown = page.locator('.oxd-select-text').first();
    this.employeeNameInput = page.locator('.oxd-autocomplete-text-input');
    this.statusDropdown = page.locator('.oxd-select-text').last();
    this.saveButton = page.locator(CommonLocators.saveButton);
    this.searchUsernameInput = page.locator('.oxd-input').filter({ hasText: '' }).first();
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
  }

  async open() {
    await this.navigate(Routes.ADMIN_USERS);
  }

  async clickAdd() {
    await this.addButton.click();
  }

  /**
   * @param {import('../../types/user.types').UserData} userData
   */
  async createUser(userData) {
    await this.clickAdd();
    await this.page.locator('.oxd-grid-2').filter({ hasText: 'User Role' }).locator('.oxd-select-text').click();
    await this.page.getByRole('option', { name: userData.role ?? 'ESS' }).click();
    if (userData.employeeName) {
      await this.employeeNameInput.fill(userData.employeeName);
      await this.page.getByRole('option', { name: userData.employeeName }).click();
    }
    await this.page.locator('input').nth(1).fill(userData.username);
    await this.page.locator('input[type="password"]').fill(userData.password);
    await this.page.locator('.oxd-grid-2').filter({ hasText: 'Status' }).locator('.oxd-select-text').click();
    await this.page.getByRole('option', { name: userData.status ?? 'Enabled' }).click();
    await this.saveButton.click();
  }

  async searchUser(username) {
    await this.page.locator('.oxd-input').first().fill(username);
    await this.searchButton.click();
  }

  async resetSearch() {
    await this.resetButton.click();
  }

  async verifyUserInResults(username) {
    await expect(this.page.locator(CommonLocators.tableRows).filter({ hasText: username })).toBeVisible();
  }

  async deleteUser(username) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: username });
    await row.locator('.oxd-icon-button').last().click();
    await this.confirmDialog();
  }

  async toggleUserStatus(username) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: username });
    await row.locator('.oxd-switch-input').click();
  }
}

module.exports = { UserManagementPage };
