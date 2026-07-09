const { test, expect } = require('../../src/fixtures/test-fixtures');
const { EnvConfig } = require('../../src/config/env.config');

test.describe('Dashboard Sanity Tests @sanity', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.loginWithCredentials(EnvConfig.credentials.admin);
  });

  test('Dashboard Loaded', async ({ dashboardPage }) => {
    await dashboardPage.verifyDashboardLoaded();
  });

  test('Widget Verification', async ({ dashboardPage }) => {
    await dashboardPage.verifyQuickLaunchWidget();
    await dashboardPage.verifyTimeAtWorkWidget();
    await dashboardPage.verifyEmployeeDistributionWidget();
  });

  test('Navigation Cards', async ({ dashboardPage }) => {
    await dashboardPage.verifyNavigationCardsVisible();
  });

  test('Refresh Dashboard', async ({ dashboardPage }) => {
    await dashboardPage.refreshDashboard();
  });
});
