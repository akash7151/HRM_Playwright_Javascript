const { EnvConfig } = require('../config/env.config');
const { Logger } = require('../utils/logger');
const { Timeouts } = require('../constants/timeouts.constants');

class ApiClient {
  constructor(request, baseUrl = EnvConfig.apiBaseUrl) {
    this.request = request;
    this.baseUrl = baseUrl;
  }

  async logResponse(method, url, response) {
    const status = response.status();
    Logger.response(`${method} ${url} => ${status}`);
    if (status >= 400) {
      const body = await response.text().catch(() => '');
      Logger.error(`API Error: ${body}`);
    }
  }

  async get(endpoint, headers) {
    const url = `${this.baseUrl}${endpoint}`;
    Logger.request(`GET ${url}`);
    const response = await this.request.get(url, {
      headers,
      timeout: Timeouts.API,
    });
    await this.logResponse('GET', url, response);
    return response;
  }

  async post(endpoint, data, headers) {
    const url = `${this.baseUrl}${endpoint}`;
    Logger.request(`POST ${url}`, data);
    const response = await this.request.post(url, {
      data,
      headers,
      timeout: Timeouts.API,
    });
    await this.logResponse('POST', url, response);
    return response;
  }

  async put(endpoint, data, headers) {
    const url = `${this.baseUrl}${endpoint}`;
    Logger.request(`PUT ${url}`, data);
    const response = await this.request.put(url, {
      data,
      headers,
      timeout: Timeouts.API,
    });
    await this.logResponse('PUT', url, response);
    return response;
  }

  async delete(endpoint, headers) {
    const url = `${this.baseUrl}${endpoint}`;
    Logger.request(`DELETE ${url}`);
    const response = await this.request.delete(url, {
      headers,
      timeout: Timeouts.API,
    });
    await this.logResponse('DELETE', url, response);
    return response;
  }
}

module.exports = { ApiClient };
