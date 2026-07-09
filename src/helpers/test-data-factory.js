const {
  randomEmployeeId,
  randomFirstName,
  randomLastName,
  randomPassword,
  randomUsername,
} = require('../utils/random-data.util');
const { getFutureDate } = require('../utils/date.util');
const { UserRole } = require('../enums/user-role.enum');

class TestDataFactory {
  /**
   * @param {Partial<import('../types/user.types').EmployeeData>} [overrides]
   * @returns {import('../types/user.types').EmployeeData}
   */
  static createEmployee(overrides = {}) {
    return {
      firstName: randomFirstName(),
      lastName: randomLastName(),
      employeeId: randomEmployeeId(),
      ...overrides,
    };
  }

  /**
   * @param {Partial<import('../types/user.types').UserData>} [overrides]
   * @returns {import('../types/user.types').UserData}
   */
  static createUser(overrides = {}) {
    return {
      username: randomUsername(),
      password: randomPassword(),
      role: UserRole.ESS,
      employeeName: 'Peter Anderson',
      status: 'Enabled',
      ...overrides,
    };
  }

  /**
   * @param {Partial<import('../types/user.types').LeaveData>} [overrides]
   * @returns {import('../types/user.types').LeaveData}
   */
  static createLeave(overrides = {}) {
    return {
      leaveType: 'CAN - Personal',
      fromDate: getFutureDate(1),
      toDate: getFutureDate(2),
      comment: 'Automated leave request',
      ...overrides,
    };
  }
}

module.exports = { TestDataFactory };
