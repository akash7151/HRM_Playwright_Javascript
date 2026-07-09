const path = require('path');
const dotenv = require('dotenv');
const { Environment } = require('../enums/environment.enum');

const envName = (process.env.ENV || 'qa').toLowerCase();
const envPath = path.resolve(__dirname, `../../.env.${envName}`);

dotenv.config({ path: envPath });

function getEnv(key, defaultValue = '') {
  return process.env[key] ?? defaultValue;
}

function getBool(key, defaultValue = false) {
  const value = process.env[key];
  if (value === undefined) return defaultValue;
  return value.toLowerCase() === 'true';
}

function getNumber(key, defaultValue) {
  const value = process.env[key];
  return value ? parseInt(value, 10) : defaultValue;
}

const EnvConfig = {
  env: getEnv('ENV', Environment.QA),
  baseUrl: getEnv('BASE_URL', 'https://opensource-demo.orangehrmlive.com'),
  apiBaseUrl: getEnv(
    'API_BASE_URL',
    'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2',
  ),
  credentials: {
    admin: {
      username: getEnv('ADMIN_USERNAME', 'Admin'),
      password: getEnv('ADMIN_PASSWORD', 'admin123'),
    },
    ess: {
      username: getEnv('ESS_USERNAME', 'ESS'),
      password: getEnv('ESS_PASSWORD', 'ess123'),
    },
  },
  browser: getEnv('BROWSER', 'chromium'),
  headless: getBool('HEADLESS', true),
  workers: getNumber('WORKERS', 2),
  timeout: getNumber('TIMEOUT', 60000),
  retries: getNumber('RETRIES', 2),
  screenshotOnFailure: getBool('SCREENSHOT_ON_FAILURE', true),
  videoOnFailure: getBool('VIDEO_ON_FAILURE', true),
  traceOnFailure: getBool('TRACE_ON_FAILURE', true),
  apiEnabled: getBool('API_ENABLED', false),
  oauth: {
    clientId: getEnv('OAUTH_CLIENT_ID', ''),
    clientSecret: getEnv('OAUTH_CLIENT_SECRET', ''),
    redirectUri: getEnv('OAUTH_REDIRECT_URI', 'http://localhost/callback'),
  },
};

module.exports = { EnvConfig };
module.exports.default = EnvConfig;
