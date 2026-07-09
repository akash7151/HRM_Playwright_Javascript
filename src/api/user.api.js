const { ApiClient } = require('../helpers/api-client');
const { AuthManager } = require('../helpers/auth-manager');
const { ApiRoutes } = require('../constants/routes.constants');

class UserApi {
  constructor(request) {
    this.client = new ApiClient(request);
    this.authManager = new AuthManager(request);
  }

  /**
   * @param {import('../types/user.types').UserData} user
   */
  async createUser(user) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.post(
      ApiRoutes.USERS,
      {
        username: user.username,
        password: user.password,
        status: true,
        userRoleId: user.role === 'Admin' ? 1 : 2,
        empNumber: 1,
      },
      headers,
    );
    return response.json();
  }

  /**
   * @param {Partial<import('../types/user.types').UserData>} data
   */
  async updateUser(userId, data) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.put(`${ApiRoutes.USERS}/${userId}`, data, headers);
    return response.json();
  }

  async deleteUser(userId) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.delete(`${ApiRoutes.USERS}/${userId}`, headers);
    return response.status();
  }

  async searchUsers(username) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.get(
      `${ApiRoutes.USERS}?username=${encodeURIComponent(username)}`,
      headers,
    );
    return response.json();
  }
}

module.exports = { UserApi };
