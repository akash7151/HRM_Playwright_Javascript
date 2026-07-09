const { BasePage } = require('../base.page');
const { DashboardLocators } = require('../../locators/dashboard.locators');
const { Routes } = require('../../constants/routes.constants');
const { Logger } = require('../../utils/logger');

class SidebarComponent extends BasePage {
  constructor(page) {
    super(page);
  }

  async navigateToModule(moduleName) {
    Logger.action(`Navigating to module: ${moduleName}`);
    await this.page.locator(DashboardLocators.sideMenu).getByText(moduleName, { exact: true }).click();
    await this.page.waitForLoadState('networkidle');
  }

  async goToAdmin() {
    await this.navigateToModule('Admin');
  }

  async goToPIM() {
    await this.navigateToModule('PIM');
  }

  async goToLeave() {
    await this.navigateToModule('Leave');
  }

  async goToTime() {
    await this.navigateToModule('Time');
  }

  async goToRecruitment() {
    await this.navigateToModule('Recruitment');
  }

  async goToPerformance() {
    await this.navigateToModule('Performance');
  }

  async goToDashboard() {
    await this.navigate(Routes.DASHBOARD);
  }

  async goToDirectory() {
    await this.navigateToModule('Directory');
  }

  async goToMaintenance() {
    await this.navigateToModule('Maintenance');
  }

  async goToClaim() {
    await this.navigateToModule('Claim');
  }

  async goToBuzz() {
    await this.navigateToModule('Buzz');
  }
}

module.exports = { SidebarComponent };
