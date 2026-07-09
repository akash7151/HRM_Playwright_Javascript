const { test: setup, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { EnvConfig } = require('../config/env.config');
const path = require('path');

const authFile = path.join(__dirname, '../../playwright/.auth/user.json');

setup('authenticate as admin', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.loginWithCredentials(EnvConfig.credentials.admin);
  await expect(page).toHaveURL(/dashboard/);
  await page.context().storageState({ path: authFile });
});

module.exports = { test: setup };
