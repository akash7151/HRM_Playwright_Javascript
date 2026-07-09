const { test, expect } = require('../../src/fixtures/test-fixtures');
const { EnvConfig } = require('../../src/config/env.config');

test.describe('Login Smoke Tests @smoke', () => {
  test('Valid Admin Login', async ({ loginPage, dashboardPage }) => {
    await loginPage.open();
    await loginPage.loginWithCredentials(EnvConfig.credentials.admin);
    await dashboardPage.verifyDashboardLoaded();
  });

  test('Logout', async ({ loginPage, dashboardPage, header }) => {
    await loginPage.open();
    await loginPage.loginWithCredentials(EnvConfig.credentials.admin);
    await dashboardPage.verifyDashboardLoaded();
    await header.logout();
    await loginPage.verifyLoginPageLoaded();
  });
});
