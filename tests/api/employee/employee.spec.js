const { test, expect } = require('../../../src/fixtures/test-fixtures');
const { EnvConfig } = require('../../../src/config/env.config');

test.describe('API - Employee', () => {
  test.beforeEach(() => {
    test.skip(
      !EnvConfig.apiEnabled,
      'API tests require API_ENABLED=true (public demo uses OAuth2 — configure your own instance)',
    );
  });

  test('GET employees list', async ({ employeeApi }) => {
    const response = await employeeApi.getEmployees(10);
    expect(response).toBeDefined();
  });

  test('GET single employee', async ({ employeeApi }) => {
    const response = await employeeApi.getEmployee(1);
    expect(response).toBeDefined();
  });
});
