const { ApiClient } = require('../helpers/api-client');
const { ApiRoutes } = require('../constants/routes.constants');
const { Logger } = require('../utils/logger');
const { EnvConfig } = require('../config/env.config');

class AuthApi {
  constructor(request) {
    this.client = new ApiClient(request);
  }

  /**
   * Direct login (OrangeHRM instances with legacy/simple auth endpoint).
   * Public demo site uses OAuth2 — set API_ENABLED=true on instances that support this.
   */
  async login(username, password) {
    const response = await this.client.post(ApiRoutes.AUTH, {
      username,
      password,
    });

    if (!response.ok()) {
      const body = await response.text();
      throw new Error(`Login API failed: ${response.status()} - ${body}`);
    }

    const body = await response.json();
    Logger.info(`API login successful for user: ${username}`);
    return body.token;
  }

  async loginInvalid(username, password) {
    const response = await this.client.post(ApiRoutes.AUTH, {
      username,
      password,
    });
    return response.status();
  }

  async validateToken(token) {
    const response = await this.client.get('/pim/employees', {
      Authorization: `Bearer ${token}`,
    });
    return response.ok();
  }

  /**
   * OAuth2 token exchange (OrangeHRM 5.4+).
   * Requires OAUTH_CLIENT_ID, OAUTH_CLIENT_SECRET, OAUTH_REDIRECT_URI in environment.
   */
  async getOAuthToken(authCode, codeVerifier) {
    const response = await this.client.post(
      '/oauth2/token',
      new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: EnvConfig.oauth.clientId,
        client_secret: EnvConfig.oauth.clientSecret,
        redirect_uri: EnvConfig.oauth.redirectUri,
        code: authCode,
        code_verifier: codeVerifier,
      }).toString(),
      { 'Content-Type': 'application/x-www-form-urlencoded' },
    );

    if (!response.ok()) {
      throw new Error(`OAuth token exchange failed: ${response.status()}`);
    }

    const body = await response.json();
    return body.access_token;
  }
}

module.exports = { AuthApi };
