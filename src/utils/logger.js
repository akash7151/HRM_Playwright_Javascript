const fs = require('fs');
const path = require('path');

const LOG_DIR = path.resolve(__dirname, '../../logs');

function ensureLogDir() {
  if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
  }
}

function getLogFileName() {
  const date = new Date().toISOString().split('T')[0];
  return path.join(LOG_DIR, `test-${date}.log`);
}

function writeLog(level, message, meta) {
  ensureLogDir();
  const timestamp = new Date().toISOString();
  const metaStr = meta ? ` | ${JSON.stringify(meta)}` : '';
  const line = `[${timestamp}] [${level}] ${message}${metaStr}\n`;
  fs.appendFileSync(getLogFileName(), line);
  if (process.env.CI !== 'true') {
    console.log(line.trim());
  }
}

const Logger = {
  info: (message, meta) => writeLog('INFO', message, meta),
  warn: (message, meta) => writeLog('WARN', message, meta),
  error: (message, meta) => writeLog('ERROR', message, meta),
  debug: (message, meta) => writeLog('DEBUG', message, meta),
  action: (message, meta) => writeLog('ACTION', message, meta),
  request: (message, meta) => writeLog('REQUEST', message, meta),
  response: (message, meta) => writeLog('RESPONSE', message, meta),
};

module.exports = { Logger };
module.exports.default = Logger;
