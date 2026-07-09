const { test } = require('../../src/fixtures/test-fixtures');
const { EnvConfig } = require('../../src/config/env.config');

test.describe('E2E - Admin Workflow @e2e', () => {
  test('Login -> Dashboard -> Admin -> Search User -> Logout', async ({
    loginPage,
    dashboardPage,
    sidebar,
    userManagementPage,
    header,
  }) => {
    await loginPage.open();
    await loginPage.loginWithCredentials(EnvConfig.credentials.admin);
    await dashboardPage.verifyDashboardLoaded();
    await sidebar.goToAdmin();
    await userManagementPage.searchUser('Admin');
    await userManagementPage.verifyUserInResults('Admin');
    await header.logout();
    await loginPage.verifyLoginPageLoaded();
  });
});
