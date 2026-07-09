const { test, expect } = require('../../../src/fixtures/test-fixtures');
const { EnvConfig } = require('../../../src/config/env.config');

test.describe('API - Authentication', () => {
  test.beforeEach(() => {
    test.skip(
      !EnvConfig.apiEnabled,
      'API tests require API_ENABLED=true (public demo uses OAuth2 — configure your own instance)',
    );
  });

  test('Login API returns valid token', async ({ authApi }) => {
    const token = await authApi.login(
      EnvConfig.credentials.admin.username,
      EnvConfig.credentials.admin.password,
    );
    expect(token).toBeTruthy();
    expect(typeof token).toBe('string');
  });

  test('Invalid login returns error status', async ({ authApi }) => {
    const status = await authApi.loginInvalid('baduser', 'badpass');
    expect(status).toBeGreaterThanOrEqual(400);
  });

  test('Token validation', async ({ authApi }) => {
    const token = await authApi.login(
      EnvConfig.credentials.admin.username,
      EnvConfig.credentials.admin.password,
    );
    const isValid = await authApi.validateToken(token);
    expect(isValid).toBe(true);
  });
});
