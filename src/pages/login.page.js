const { expect } = require('@playwright/test');
const { BasePage } = require('./base.page');
const { LoginLocators } = require('../locators/login.locators');
const { Routes } = require('../constants/routes.constants');
const { Messages } = require('../constants/messages.constants');
const { Logger } = require('../utils/logger');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = page.locator(LoginLocators.usernameInput);
    this.passwordInput = page.locator(LoginLocators.passwordInput);
    this.loginButton = page.locator(LoginLocators.loginButton);
    this.rememberMeCheckbox = page.locator(LoginLocators.rememberMe);
    this.errorAlert = page.locator(LoginLocators.errorAlert);
  }

  async open() {
    await this.navigate(Routes.LOGIN);
  }

  async login(username, password) {
    Logger.action(`Logging in as: ${username}`);
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  /**
   * @param {import('../types/user.types').Credentials} credentials
   */
  async loginWithCredentials(credentials) {
    await this.login(credentials.username, credentials.password);
  }

  /**
   * @param {import('../types/user.types').Credentials} credentials
   */
  async loginWithRememberMe(credentials) {
    await this.fill(this.usernameInput, credentials.username);
    await this.fill(this.passwordInput, credentials.password);
    await this.rememberMeCheckbox.click();
    await this.click(this.loginButton);
  }

  async verifyLoginPageLoaded() {
    await expect(this.page).toHaveURL(/auth\/login/);
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async verifyInvalidCredentialsError() {
    await expect(this.errorAlert).toBeVisible();
    await expect(this.errorAlert).toContainText(Messages.INVALID_CREDENTIALS);
  }

  async verifyRequiredFieldErrors() {
    const errors = this.page.locator('.oxd-input-field-error-message');
    await expect(errors.first()).toBeVisible();
  }

  async getErrorMessage() {
    return this.errorAlert.innerText();
  }

  async clickForgotPassword() {
    await this.page.locator(LoginLocators.forgotPasswordLink).click();
  }
}

module.exports = { LoginPage };
