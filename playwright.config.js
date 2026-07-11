const { defineConfig, devices } = require('@playwright/test');
const { EnvConfig } = require('./src/config/env.config');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: EnvConfig.retries,
  workers: process.env.CI ? EnvConfig.workers : undefined,
  timeout: EnvConfig.timeout,
  expect: {
    timeout: 15_000,
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['junit', { outputFile: 'test-results/results.xml' }],
    [
      'allure-playwright',
      {
        resultsDir: 'reports/allure-results',
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          Environment: process.env.ENV || 'qa',
          Browser: process.env.BROWSER || 'chromium',
          Framework: 'Playwright + JavaScript',
          Application: 'OrangeHRM',
        },
      },
    ],
    ['json', { outputFile: 'reports/test-results.json' }],
  ],
  use: {
    baseURL: EnvConfig.baseUrl,
    headless: EnvConfig.headless,
    trace: EnvConfig.traceOnFailure ? 'on-first-retry' : 'off',
    screenshot: EnvConfig.screenshotOnFailure ? 'only-on-failure' : 'off',
    video: EnvConfig.videoOnFailure ? 'retain-on-failure' : 'off',
    actionTimeout: 20_000,
    navigationTimeout: 60_000,
    viewport: { width: 1920, height: 1080 },
    ignoreHTTPSErrors: true,
  },
  outputDir: 'test-results',
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.fixture\.js/,
      testDir: './src/fixtures',
      timeout: 120_000,
      retries: 2,
      use: {
        navigationTimeout: 60_000,
        actionTimeout: 30_000,
      },
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      dependencies: ['setup'],
    },
    {
      name: 'edge',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
      dependencies: ['setup'],
    },
    {
      name: 'api',
      testMatch: /tests\/api\/.*\.spec\.js/,
      use: { baseURL: EnvConfig.apiBaseUrl },
    },
  ],
});
