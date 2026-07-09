const { ApiClient } = require('../helpers/api-client');
const { AuthManager } = require('../helpers/auth-manager');
const { ApiRoutes } = require('../constants/routes.constants');

class LeaveApi {
  constructor(request) {
    this.client = new ApiClient(request);
    this.authManager = new AuthManager(request);
  }

  async applyLeave(data) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.post(ApiRoutes.LEAVE, data, headers);
    return response.json();
  }

  async getLeaveRequests() {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.get(ApiRoutes.LEAVE, headers);
    return response.json();
  }

  async approveLeave(leaveId) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.put(
      `${ApiRoutes.LEAVE}/${leaveId}`,
      { action: 'APPROVE' },
      headers,
    );
    return response.json();
  }

  async rejectLeave(leaveId, comment) {
    const headers = await this.authManager.getAuthHeaders();
    const response = await this.client.put(
      `${ApiRoutes.LEAVE}/${leaveId}`,
      { action: 'REJECT', comment },
      headers,
    );
    return response.json();
  }
}

module.exports = { LeaveApi };
