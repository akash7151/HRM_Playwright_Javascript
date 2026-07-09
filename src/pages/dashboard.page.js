const { expect } = require('@playwright/test');
const { BasePage } = require('./base.page');
const { DashboardLocators } = require('../locators/dashboard.locators');
const { Routes } = require('../constants/routes.constants');
const { Messages } = require('../constants/messages.constants');

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async open() {
    await this.navigate(Routes.DASHBOARD);
  }

  async verifyDashboardLoaded() {
    await expect(this.page).toHaveURL(/dashboard/);
    await expect(this.page.locator(DashboardLocators.dashboardHeader)).toContainText(
      Messages.DASHBOARD_TITLE,
    );
  }

  async verifyQuickLaunchWidget() {
    await expect(this.page.locator('.orangehrm-quick-launch-card')).toBeVisible();
  }

  async verifyTimeAtWorkWidget() {
    await expect(this.page.locator('.orangehrm-time-at-work')).toBeVisible();
  }

  async verifyEmployeeDistributionWidget() {
    await expect(this.page.locator('.orangehrm-dashboard-widget')).first().toBeVisible();
  }

  async clickQuickLaunchItem(name) {
    await this.page.locator('.orangehrm-quick-launch-card').filter({ hasText: name }).click();
  }

  async refreshDashboard() {
    await this.page.reload();
    await this.verifyDashboardLoaded();
  }

  async verifyNavigationCardsVisible() {
    const widgets = this.page.locator('.orangehrm-dashboard-widget');
    await expect(widgets.first()).toBeVisible();
  }
}

module.exports = { DashboardPage };
