const { Logger } = require('./logger');

async function retry(fn, options = {}) {
  const { maxAttempts = 3, delayMs = 1000, label = 'operation' } = options;
  let lastError;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      Logger.warn(`Retry ${attempt}/${maxAttempts} failed for ${label}: ${lastError.message}`);
      if (attempt < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }

  throw lastError ?? new Error(`Retry failed for ${label}`);
}

module.exports = { retry };
