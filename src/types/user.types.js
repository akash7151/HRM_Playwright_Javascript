/**
 * Type definitions (JSDoc) — see consuming files for usage.
 * @typedef {Object} Credentials
 * @property {string} username
 * @property {string} password
 *
 * @typedef {Credentials & { role?: string, employeeName?: string, status?: string }} UserData
 *
 * @typedef {Object} EmployeeData
 * @property {string} firstName
 * @property {string} [middleName]
 * @property {string} lastName
 * @property {string} [employeeId]
 *
 * @typedef {Object} LeaveData
 * @property {string} leaveType
 * @property {string} fromDate
 * @property {string} toDate
 * @property {string} [comment]
 *
 * @typedef {Object} ApiResponse
 * @property {*} data
 * @property {Record<string, unknown>} [meta]
 * @property {number} status
 */

module.exports = {};
