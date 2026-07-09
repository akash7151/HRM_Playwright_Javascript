const { test } = require('../../../src/fixtures/test-fixtures');
const { EnvConfig } = require('../../../src/config/env.config');
const { getTestDataByKey } = require('../../../src/utils/test-data.util');

test.describe('PIM - Employee Management', () => {
  const searchEmployees = getTestDataByKey('employees.json', 'searchEmployees');

  test.beforeEach(async ({ loginPage, sidebar }) => {
    await loginPage.open();
    await loginPage.loginWithCredentials(EnvConfig.credentials.admin);
    await sidebar.goToPIM();
  });

  for (const employee of searchEmployees) {
    test(`Search employee: ${employee.name}`, async ({ employeeListPage }) => {
      await employeeListPage.searchEmployee(employee.name);
      if (employee.expectedInResults) {
        await employeeListPage.verifyEmployeeInResults(employee.name);
      }
    });
  }

  test('Navigate to add employee page', async ({ employeeListPage }) => {
    await employeeListPage.openAddEmployee();
    await employeeListPage.firstNameInput.waitFor({ state: 'visible' });
  });
});
