const path = require('path');
const fs = require('fs');

const SCREENSHOT_DIR = path.resolve(__dirname, '../../screenshots');

async function captureScreenshot(page, name) {
  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }
  const timestamp = Date.now();
  const filePath = path.join(SCREENSHOT_DIR, `${name}-${timestamp}.png`);
  await page.screenshot({ path: filePath, fullPage: true });
  return filePath;
}

async function captureElementScreenshot(page, selector, name) {
  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }
  const timestamp = Date.now();
  const filePath = path.join(SCREENSHOT_DIR, `${name}-${timestamp}.png`);
  await page.locator(selector).screenshot({ path: filePath });
  return filePath;
}

module.exports = { captureScreenshot, captureElementScreenshot };
