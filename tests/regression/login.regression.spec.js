const { test, expect } = require('../../src/fixtures/test-fixtures');
const { getTestData } = require('../../src/utils/test-data.util');
const { EnvConfig } = require('../../src/config/env.config');

test.describe('Login Regression Tests @regression', () => {
  const loginData = getTestData('login-data.json');

  test('Valid Admin Login', async ({ loginPage, dashboardPage }) => {
    await loginPage.open();
    await loginPage.loginWithCredentials(EnvConfig.credentials.admin);
    await dashboardPage.verifyDashboardLoaded();
  });

  for (const data of loginData.invalidLogins) {
    test(`Negative: ${data.scenario}`, async ({ loginPage }) => {
      await loginPage.open();
      await loginPage.login(data.username, data.password);

      if (data.scenario.startsWith('blank')) {
        await loginPage.verifyRequiredFieldErrors();
      } else {
        await loginPage.verifyInvalidCredentialsError();
      }
    });
  }

  test('Remember Me checkbox is visible', async ({ loginPage }) => {
    await loginPage.open();
    await expect(loginPage.rememberMeCheckbox).toBeVisible();
  });
});
