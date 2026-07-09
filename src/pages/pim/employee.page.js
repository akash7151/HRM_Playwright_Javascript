const { expect } = require('@playwright/test');
const { BasePage } = require('../base.page');
const { Routes } = require('../../constants/routes.constants');
const { CommonLocators } = require('../../locators/common.locators');

class EmployeeListPage extends BasePage {
  constructor(page) {
    super(page);
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.middleNameInput = page.locator('input[name="middleName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.employeeIdInput = page.locator('.oxd-grid-2').filter({ hasText: 'Employee Id' }).locator('input');
    this.saveButton = page.locator(CommonLocators.saveButton);
    this.searchEmployeeNameInput = page.locator('.oxd-input').first();
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async open() {
    await this.navigate(Routes.PIM_EMPLOYEES);
  }

  async openAddEmployee() {
    await this.navigate(Routes.PIM_ADD_EMPLOYEE);
  }

  /**
   * @param {import('../../types/user.types').EmployeeData} employee
   */
  async addEmployee(employee) {
    await this.openAddEmployee();
    await this.firstNameInput.fill(employee.firstName);
    if (employee.middleName) {
      await this.middleNameInput.fill(employee.middleName);
    }
    await this.lastNameInput.fill(employee.lastName);
    if (employee.employeeId) {
      await this.employeeIdInput.fill(employee.employeeId);
    }
    await this.saveButton.click();
  }

  async uploadEmployeeImage(filePath) {
    await this.page.locator('input[type="file"]').setInputFiles(filePath);
  }

  async searchEmployee(name) {
    await this.searchEmployeeNameInput.fill(name);
    await this.searchButton.click();
  }

  async verifyEmployeeInResults(name) {
    await expect(
      this.page.locator(CommonLocators.tableRows).filter({ hasText: name }),
    ).toBeVisible();
  }

  async editEmployee(name) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: name });
    await row.click();
  }

  async deleteEmployee(name) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: name });
    await row.locator('.oxd-icon-button').last().click();
    await this.confirmDialog();
  }

  async fillPersonalDetails(data) {
    if (data.nickname) {
      await this.page.locator('.oxd-grid-2').filter({ hasText: 'Nickname' }).locator('input').fill(data.nickname);
    }
    if (data.nationality) {
      await this.page.locator('.oxd-grid-2').filter({ hasText: 'Nationality' }).locator('.oxd-select-text').click();
      await this.page.getByRole('option', { name: data.nationality }).click();
    }
    await this.saveButton.click();
  }

  async terminateEmployee() {
    await this.page.getByRole('button', { name: 'Terminate Employment' }).click();
    await this.page.locator('.oxd-textarea').fill('Automated termination');
    await this.page.locator(CommonLocators.saveButton).click();
    await this.confirmDialog();
  }
}

module.exports = { EmployeeListPage };
