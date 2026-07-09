const { BasePage } = require('../base.page');
const { Routes } = require('../../constants/routes.constants');
const { EnvConfig } = require('../../config/env.config');

class MaintenancePage extends BasePage {
  constructor(page) {
    super(page);
    this.passwordInput = page.locator('input[type="password"]');
    this.confirmButton = page.getByRole('button', { name: 'Confirm' });
    this.purgeEmployeeLink = page.getByText('Purge Employee');
  }

  async open() {
    await this.navigate(Routes.MAINTENANCE);
  }

  async confirmPassword(password) {
    await this.passwordInput.fill(password ?? EnvConfig.credentials.admin.password);
    await this.confirmButton.click();
  }

  async purgeEmployee() {
    await this.purgeEmployeeLink.click();
    await this.confirmDialog();
  }
}

module.exports = { MaintenancePage };
