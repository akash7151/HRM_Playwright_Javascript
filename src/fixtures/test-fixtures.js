const { test: base, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { DashboardPage } = require('../pages/dashboard.page');
const { UserManagementPage } = require('../pages/admin/user-management.page');
const { EmployeeListPage } = require('../pages/pim/employee.page');
const { LeavePage } = require('../pages/leave/leave.page');
const { TimePage } = require('../pages/time/time.page');
const { RecruitmentPage } = require('../pages/recruitment/recruitment.page');
const { PerformancePage } = require('../pages/performance/performance.page');
const { DirectoryPage } = require('../pages/directory/directory.page');
const { MaintenancePage } = require('../pages/maintenance/maintenance.page');
const { ClaimPage } = require('../pages/claim/claim.page');
const { BuzzPage } = require('../pages/buzz/buzz.page');
const { SidebarComponent } = require('../pages/components/sidebar.component');
const { HeaderComponent } = require('../pages/components/header.component');
const { AuthApi } = require('../api/auth.api');
const { EmployeeApi } = require('../api/employee.api');
const { UserApi } = require('../api/user.api');
const { LeaveApi } = require('../api/leave.api');
const { AuthManager } = require('../helpers/auth-manager');
const { EnvConfig } = require('../config/env.config');
const { UserRole } = require('../enums/user-role.enum');
const path = require('path');

const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  userManagementPage: async ({ page }, use) => {
    await use(new UserManagementPage(page));
  },
  employeeListPage: async ({ page }, use) => {
    await use(new EmployeeListPage(page));
  },
  leavePage: async ({ page }, use) => {
    await use(new LeavePage(page));
  },
  timePage: async ({ page }, use) => {
    await use(new TimePage(page));
  },
  recruitmentPage: async ({ page }, use) => {
    await use(new RecruitmentPage(page));
  },
  performancePage: async ({ page }, use) => {
    await use(new PerformancePage(page));
  },
  directoryPage: async ({ page }, use) => {
    await use(new DirectoryPage(page));
  },
  maintenancePage: async ({ page }, use) => {
    await use(new MaintenancePage(page));
  },
  claimPage: async ({ page }, use) => {
    await use(new ClaimPage(page));
  },
  buzzPage: async ({ page }, use) => {
    await use(new BuzzPage(page));
  },
  sidebar: async ({ page }, use) => {
    await use(new SidebarComponent(page));
  },
  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },
  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },
  employeeApi: async ({ request }, use) => {
    await use(new EmployeeApi(request));
  },
  userApi: async ({ request }, use) => {
    await use(new UserApi(request));
  },
  leaveApi: async ({ request }, use) => {
    await use(new LeaveApi(request));
  },
  authManager: async ({ request }, use) => {
    await use(new AuthManager(request));
  },
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: path.join(__dirname, '../../playwright/.auth/user.json'),
    });
    const page = await context.newPage();
    await use(page);
    await context.close();
  },
  adminPage: async ({ page, loginPage }, use) => {
    await loginPage.open();
    await loginPage.loginWithCredentials(EnvConfig.credentials.admin);
    await use(page);
  },
});

async function setupAdminAuth(page) {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.loginWithCredentials(EnvConfig.credentials.admin);
}

function getCredentials(role = UserRole.ADMIN) {
  return role === UserRole.ESS ? EnvConfig.credentials.ess : EnvConfig.credentials.admin;
}

module.exports = {
  test,
  expect,
  setupAdminAuth,
  getCredentials,
};
