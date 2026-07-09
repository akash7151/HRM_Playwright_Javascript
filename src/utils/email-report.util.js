const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const { EmailConfig } = require('../config/email.config');
const { Logger } = require('./logger');

/**
 * @typedef {Object} EmailAttachment
 * @property {string} filename
 * @property {string} path
 *
 * @typedef {Object} SendReportEmailOptions
 * @property {string} [subject]
 * @property {string} [summaryHtml]
 * @property {EmailAttachment[]} [attachments]
 */

async function sendReportEmail(options = {}) {
  if (!EmailConfig.enabled) {
    Logger.info('Email reports disabled (EMAIL_REPORTS_ENABLED=false)');
    return;
  }

  if (!EmailConfig.smtp.user || !EmailConfig.smtp.pass) {
    Logger.warn(
      'SMTP credentials not configured. Set SMTP_USER and SMTP_PASS in .env.report to send emails.',
    );
    return;
  }

  if (EmailConfig.recipients.length === 0) {
    Logger.warn('No report recipients configured.');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: EmailConfig.smtp.host,
    port: EmailConfig.smtp.port,
    secure: EmailConfig.smtp.secure,
    auth: {
      user: EmailConfig.smtp.user,
      pass: EmailConfig.smtp.pass,
    },
  });

  const env = process.env.ENV || 'qa';
  const subject =
    options.subject ??
    `${EmailConfig.subjectPrefix} Test Report - ${env.toUpperCase()} - ${new Date().toLocaleDateString()}`;

  const validAttachments = (options.attachments ?? []).filter((a) => fs.existsSync(a.path));

  if (validAttachments.length === 0) {
    Logger.warn('No report attachments found to email.');
    return;
  }

  const mailOptions = {
    from: `"OrangeHRM Automation" <${EmailConfig.from}>`,
    to: EmailConfig.recipients.join(', '),
    subject,
    html:
      options.summaryHtml ??
      `
      <div style="font-family:Arial,sans-serif;max-width:600px">
        <h2 style="color:#e65100">OrangeHRM Automation Report</h2>
        <p>Your test execution reports are attached.</p>
        <ul>
          <li><strong>Custom HTML Summary</strong> - Executive test summary</li>
          <li><strong>Playwright HTML Report</strong> - Detailed interactive report (zipped)</li>
          <li><strong>Allure Report</strong> - Allure test report (zipped)</li>
        </ul>
        <p style="color:#666;font-size:13px">
          Environment: ${env.toUpperCase()}<br/>
          Generated: ${new Date().toLocaleString()}
        </p>
      </div>`,
    attachments: validAttachments.map((a) => ({
      filename: a.filename,
      path: path.resolve(a.path),
    })),
  };

  const info = await transporter.sendMail(mailOptions);
  Logger.info(`Report email sent to: ${EmailConfig.recipients.join(', ')}`, {
    messageId: info.messageId,
  });
}

module.exports = { sendReportEmail };
