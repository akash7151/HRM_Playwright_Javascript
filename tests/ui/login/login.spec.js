const { test, expect } = require('../../../src/fixtures/test-fixtures');
const { EnvConfig } = require('../../../src/config/env.config');

test.describe('Login UI Tests', () => {
  test('Login page displays correctly', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.verifyLoginPageLoaded();
    await expect(loginPage.getPage()).toHaveTitle(/OrangeHRM/);
  });

  test('Valid admin login redirects to dashboard', async ({ loginPage, dashboardPage }) => {
    await loginPage.open();
    await loginPage.loginWithCredentials(EnvConfig.credentials.admin);
    await dashboardPage.verifyDashboardLoaded();
  });

  test('Invalid credentials show error', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('InvalidUser', 'wrongpass');
    await loginPage.verifyInvalidCredentialsError();
  });
});
