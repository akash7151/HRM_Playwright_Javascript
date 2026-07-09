const { ApiClient } = require('../helpers/api-client');
const { AuthManager } = require('../helpers/auth-manager');
const { ApiRoutes } = require('../constants/routes.constants');

class EmployeeApi {
  constructor(request) {
    this.client = new ApiClient(request);
    this.authManager = new AuthManager(request);
  }

  async getEmployees(limit = 50) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.get(`${ApiRoutes.EMPLOYEES}?limit=${limit}`, headers);
    return response.json();
  }

  async getEmployee(empNumber) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.get(`${ApiRoutes.EMPLOYEES}/${empNumber}`, headers);
    return response.json();
  }

  /**
   * @param {import('../types/user.types').EmployeeData} employee
   */
  async createEmployee(employee) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.post(
      ApiRoutes.EMPLOYEES,
      {
        firstName: employee.firstName,
        lastName: employee.lastName,
        employeeId: employee.employeeId,
      },
      headers,
    );
    return response.json();
  }

  /**
   * @param {Partial<import('../types/user.types').EmployeeData>} data
   */
  async updateEmployee(empNumber, data) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.put(`${ApiRoutes.EMPLOYEES}/${empNumber}`, data, headers);
    return response.json();
  }

  async deleteEmployee(empNumber) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.delete(`${ApiRoutes.EMPLOYEES}/${empNumber}`, headers);
    return response.status();
  }
}

module.exports = { EmployeeApi };
