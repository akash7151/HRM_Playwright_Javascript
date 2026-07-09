const { BasePage } = require('../base.page');
const { Routes } = require('../../constants/routes.constants');

class DirectoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.locator('.oxd-input').first();
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.jobTitleDropdown = page.locator('.oxd-select-text').first();
    this.locationDropdown = page.locator('.oxd-select-text').last();
  }

  async open() {
    await this.navigate(Routes.DIRECTORY);
  }

  async searchEmployee(name) {
    await this.searchInput.fill(name);
    await this.searchButton.click();
  }

  async filterByJobTitle(jobTitle) {
    await this.jobTitleDropdown.click();
    await this.page.getByRole('option', { name: jobTitle }).click();
    await this.searchButton.click();
  }

  async filterByLocation(location) {
    await this.locationDropdown.click();
    await this.page.getByRole('option', { name: location }).click();
    await this.searchButton.click();
  }
}

module.exports = { DirectoryPage };
