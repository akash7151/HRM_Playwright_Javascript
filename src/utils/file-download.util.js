const path = require('path');
const fs = require('fs');
const { Logger } = require('./logger');

const DOWNLOAD_DIR = path.resolve(__dirname, '../../downloads');

async function waitForDownload(page, triggerAction, fileName) {
  if (!fs.existsSync(DOWNLOAD_DIR)) {
    fs.mkdirSync(DOWNLOAD_DIR, { recursive: true });
  }

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    triggerAction(),
  ]);

  const suggestedName = fileName ?? download.suggestedFilename();
  const filePath = path.join(DOWNLOAD_DIR, suggestedName);
  await download.saveAs(filePath);
  Logger.action(`File downloaded: ${filePath}`);
  return filePath;
}

async function saveDownload(download, fileName) {
  if (!fs.existsSync(DOWNLOAD_DIR)) {
    fs.mkdirSync(DOWNLOAD_DIR, { recursive: true });
  }
  const suggestedName = fileName ?? download.suggestedFilename();
  const filePath = path.join(DOWNLOAD_DIR, suggestedName);
  await download.saveAs(filePath);
  return filePath;
}

module.exports = { waitForDownload, saveDownload };
