const path = require('path');
const dotenv = require('dotenv');

const envName = (process.env.ENV || 'qa').toLowerCase();
dotenv.config({ path: path.resolve(__dirname, `../../.env.${envName}`) });
dotenv.config({ path: path.resolve(__dirname, '../../.env.report') });

function getEnv(key, defaultValue = '') {
  return process.env[key] ?? defaultValue;
}

function getBool(key, defaultValue = false) {
  const value = process.env[key];
  if (value === undefined) return defaultValue;
  return value.toLowerCase() === 'true';
}

const EmailConfig = {
  enabled: getBool('EMAIL_REPORTS_ENABLED', true),
  smtp: {
    host: getEnv('SMTP_HOST', 'smtp.gmail.com'),
    port: parseInt(getEnv('SMTP_PORT', '587'), 10),
    secure: getBool('SMTP_SECURE', false),
    user: getEnv('SMTP_USER', ''),
    pass: getEnv('SMTP_PASS', ''),
  },
  from: getEnv('SMTP_FROM', getEnv('SMTP_USER', 'orangehrm-automation@noreply.com')),
  recipients: getEnv(
    'REPORT_RECIPIENTS',
    'akashdake9@gmail.com,akashdake16@gmail.com',
  )
    .split(',')
    .map((email) => email.trim())
    .filter(Boolean),
  subjectPrefix: getEnv('REPORT_EMAIL_SUBJECT', '[OrangeHRM Automation]'),
};

module.exports = { EmailConfig };
module.exports.default = EmailConfig;
