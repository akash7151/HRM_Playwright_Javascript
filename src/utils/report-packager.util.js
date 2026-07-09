const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

async function zipDirectory(sourceDir, outputZip) {
  const absoluteSource = path.resolve(sourceDir);
  const absoluteOutput = path.resolve(outputZip);

  if (!fs.existsSync(absoluteSource)) {
    throw new Error(`Directory not found for zipping: ${absoluteSource}`);
  }

  fs.mkdirSync(path.dirname(absoluteOutput), { recursive: true });

  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(absoluteOutput);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => resolve(absoluteOutput));
    archive.on('error', reject);

    archive.pipe(output);
    archive.directory(absoluteSource, false);
    archive.finalize();
  });
}

async function packageReports() {
  const artifactsDir = path.resolve('reports/artifacts');
  fs.mkdirSync(artifactsDir, { recursive: true });

  const customHtml = path.resolve('reports/custom/index.html');
  const playwrightZip = path.join(artifactsDir, 'playwright-html-report.zip');
  const allureZip = path.join(artifactsDir, 'allure-report.zip');

  if (fs.existsSync(path.resolve('reports/html'))) {
    await zipDirectory('reports/html', playwrightZip);
  } else {
    console.warn('Playwright HTML report not found at reports/html');
  }

  if (fs.existsSync(path.resolve('reports/allure-report'))) {
    await zipDirectory('reports/allure-report', allureZip);
  } else {
    console.warn('Allure report not found at reports/allure-report');
  }

  return { customHtml, playwrightZip, allureZip };
}

module.exports = { zipDirectory, packageReports };
