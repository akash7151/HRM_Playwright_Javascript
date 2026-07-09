const { EnvConfig } = require('../config/env.config');
const { Logger } = require('../utils/logger');
const { AuthApi } = require('../api/auth.api');
const { UserRole } = require('../enums/user-role.enum');

const tokenCache = new Map();

class AuthManager {
  constructor(request) {
    this.request = request;
    this.authApi = new AuthApi(request);
  }

  /**
   * @param {import('../types/user.types').Credentials} [credentials]
   */
  async getApiToken(credentials) {
    const creds = credentials ?? EnvConfig.credentials.admin;
    const cacheKey = creds.username;

    const cached = tokenCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      Logger.debug(`Using cached token for ${cacheKey}`);
      return cached.token;
    }

    const token = await this.authApi.login(creds.username, creds.password);
    tokenCache.set(cacheKey, {
      token,
      expiresAt: Date.now() + 30 * 60 * 1000,
    });
    return token;
  }

  /**
   * @param {string} role
   * @returns {import('../types/user.types').Credentials}
   */
  getCredentialsForRole(role) {
    return role === UserRole.ESS
      ? EnvConfig.credentials.ess
      : EnvConfig.credentials.admin;
  }

  clearTokenCache(username) {
    if (username) {
      tokenCache.delete(username);
    } else {
      tokenCache.clear();
    }
  }

  /**
   * @param {import('../types/user.types').Credentials} [credentials]
   */
  async getAuthHeaders(credentials) {
    const token = await this.getApiToken(credentials);
    return {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }
}

module.exports = { AuthManager };
