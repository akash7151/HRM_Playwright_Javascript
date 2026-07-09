const { BasePage } = require('../base.page');
const { Routes } = require('../../constants/routes.constants');
const { CommonLocators } = require('../../locators/common.locators');

class RecruitmentPage extends BasePage {
  constructor(page) {
    super(page);
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.emailInput = page.locator('.oxd-grid-2').filter({ hasText: 'Email' }).locator('input');
    this.saveButton = page.locator(CommonLocators.saveButton);
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async open() {
    await this.navigate(Routes.RECRUITMENT);
  }

  async addCandidate(firstName, lastName, email) {
    await this.addButton.click();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.saveButton.click();
  }

  async searchCandidate(name) {
    await this.page.locator('.oxd-input').first().fill(name);
    await this.searchButton.click();
  }

  async uploadResume(filePath) {
    await this.page.locator('input[type="file"]').setInputFiles(filePath);
  }

  async scheduleInterview(candidateName) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: candidateName });
    await row.click();
    await this.page.getByRole('button', { name: 'Schedule Interview' }).click();
    await this.page.locator(CommonLocators.saveButton).click();
  }

  async rejectCandidate(candidateName) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: candidateName });
    await row.locator('.oxd-icon-button').first().click();
    await this.confirmDialog();
  }

  async hireCandidate(candidateName) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: candidateName });
    await row.click();
    await this.page.getByRole('button', { name: 'Hire' }).click();
    await this.page.locator(CommonLocators.saveButton).click();
  }

  async deleteCandidate(candidateName) {
    const row = this.page.locator(CommonLocators.tableRows).filter({ hasText: candidateName });
    await row.locator('.oxd-icon-button').last().click();
    await this.confirmDialog();
  }
}

module.exports = { RecruitmentPage };
