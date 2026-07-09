const { Timeouts } = require('../constants/timeouts.constants');

async function waitForVisible(locator, timeout = Timeouts.MEDIUM) {
  await locator.waitFor({ state: 'visible', timeout });
}

async function waitForHidden(locator, timeout = Timeouts.MEDIUM) {
  await locator.waitFor({ state: 'hidden', timeout });
}

async function waitForNetworkIdle(page, timeout = Timeouts.MEDIUM) {
  await page.waitForLoadState('networkidle', { timeout });
}

async function waitForUrl(page, urlPattern, timeout = Timeouts.MEDIUM) {
  await page.waitForURL(urlPattern, { timeout });
}

async function waitForSpinnerToDisappear(page, spinnerSelector = '.oxd-loading-spinner') {
  const spinner = page.locator(spinnerSelector);
  if (await spinner.isVisible({ timeout: 2000 }).catch(() => false)) {
    await spinner.waitFor({ state: 'hidden', timeout: Timeouts.LONG });
  }
}

module.exports = {
  waitForVisible,
  waitForHidden,
  waitForNetworkIdle,
  waitForUrl,
  waitForSpinnerToDisappear,
};
