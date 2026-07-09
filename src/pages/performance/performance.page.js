const { BasePage } = require('../base.page');
const { Routes } = require('../../constants/routes.constants');
const { CommonLocators } = require('../../locators/common.locators');

class PerformancePage extends BasePage {
  constructor(page) {
    super(page);
    this.configureTab = page.getByRole('link', { name: 'Configure' });
    this.manageReviewsTab = page.getByRole('link', { name: 'Manage Reviews' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.saveButton = page.locator(CommonLocators.saveButton);
  }

  async open() {
    await this.navigate(Routes.PERFORMANCE);
  }

  async addKPI(description, minRate, maxRate) {
    await this.configureTab.click();
    await this.page.getByRole('link', { name: 'KPIs' }).click();
    await this.page.getByRole('button', { name: 'Add' }).click();
    await this.page.locator('.oxd-textarea').fill(description);
    await this.page.locator('.oxd-input').first().fill(minRate);
    await this.page.locator('.oxd-input').nth(1).fill(maxRate);
    await this.saveButton.click();
  }

  async searchReview(employeeName) {
    await this.manageReviewsTab.click();
    await this.page.locator('.oxd-autocomplete-text-input').fill(employeeName);
    await this.page.getByRole('option').first().click();
    await this.searchButton.click();
  }

  async addReviewComment(comment) {
    await this.page.locator('.oxd-textarea').fill(comment);
    await this.saveButton.click();
  }

  async setRating(rating) {
    await this.page.locator(`.oxd-rating input[value="${rating}"]`).click();
    await this.saveButton.click();
  }
}

module.exports = { PerformancePage };
