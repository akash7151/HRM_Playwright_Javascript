const { test, expect } = require('../../../src/fixtures/test-fixtures');
const { EnvConfig } = require('../../../src/config/env.config');
const { getTestDataByKey } = require('../../../src/utils/test-data.util');

test.describe('Admin - User Management', () => {
  const searchUsers = getTestDataByKey('users.json', 'searchUsers');

  test.beforeEach(async ({ loginPage, sidebar }) => {
    await loginPage.open();
    await loginPage.loginWithCredentials(EnvConfig.credentials.admin);
    await sidebar.goToAdmin();
  });

  for (const user of searchUsers) {
    test(`Search user: ${user.username}`, async ({ userManagementPage }) => {
      await userManagementPage.searchUser(user.username);
      if (user.expectedInResults) {
        await userManagementPage.verifyUserInResults(user.username);
      }
    });
  }

  test('Reset search clears results', async ({ userManagementPage }) => {
    await userManagementPage.searchUser('Admin');
    await userManagementPage.resetSearch();
    await expect(userManagementPage.getPage().locator('.oxd-table-body')).toBeVisible();
  });
});
