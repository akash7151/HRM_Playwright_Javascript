const { Logger } = require('./logger');

async function uploadFile(page, selector, filePath) {
  Logger.action(`Uploading file: ${filePath}`);
  await page.locator(selector).setInputFiles(filePath);
}

async function uploadFileByLabel(page, label, filePath) {
  Logger.action(`Uploading file via label "${label}": ${filePath}`);
  await page.getByLabel(label).setInputFiles(filePath);
}

module.exports = { uploadFile, uploadFileByLabel };
