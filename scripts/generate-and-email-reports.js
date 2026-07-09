const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { generateCustomHtmlReport } = require('../src/utils/custom-html-report.util');
const { packageReports } = require('../src/utils/report-packager.util');
const { sendReportEmail } = require('../src/utils/email-report.util');

function runAllureGenerate() {
  const allureResults = path.resolve('reports/allure-results');
  const allureReport = path.resolve('reports/allure-report');

  if (!fs.existsSync(allureResults)) {
    console.log('No Allure results found. Skipping Allure report generation.');
    return;
  }

  try {
    console.log('Generating Allure report...');
    execSync(
      'npx allure generate reports/allure-results --clean -o reports/allure-report',
      { stdio: 'inherit' },
    );
    console.log(`Allure report generated at: ${allureReport}`);
  } catch (error) {
    console.warn('Allure generation failed. Install Java + allure-commandline if needed.');
    console.warn(error);
  }
}

function writeAllureEnvironment() {
  const envDir = path.resolve('reports/allure-results');
  if (!fs.existsSync(envDir)) return;

  const envContent = [
    `Environment=${process.env.ENV || 'qa'}`,
    `Browser=${process.env.BROWSER || 'chromium'}`,
    `Framework=Playwright + JavaScript`,
    `Application=OrangeHRM`,
    `ExecutedAt=${new Date().toISOString()}`,
  ].join('\n');

  fs.writeFileSync(path.join(envDir, 'environment.properties'), envContent);
}

async function main() {
  console.log('=== Generating Reports ===');

  writeAllureEnvironment();

  if (fs.existsSync('reports/test-results.json')) {
    const customPath = generateCustomHtmlReport();
    console.log(`Custom HTML report: ${customPath}`);
  } else {
    console.warn('reports/test-results.json not found. Run tests first.');
  }

  runAllureGenerate();

  const { customHtml, playwrightZip, allureZip } = await packageReports();
  console.log('Reports packaged successfully.');

  await sendReportEmail({
    attachments: [
      { filename: 'custom-summary.html', path: customHtml },
      { filename: 'playwright-html-report.zip', path: playwrightZip },
      { filename: 'allure-report.zip', path: allureZip },
    ],
  });

  console.log('=== Report pipeline complete ===');
}

main().catch((error) => {
  console.error('Report pipeline failed:', error);
  process.exit(1);
});
