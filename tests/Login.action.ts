import { Page } from '@playwright/test';
import { LoginHelper } from '@root/Utilities/Helper/Login.helper';
import { env } from '@root/Utilities/config/env.config';
import { validCredentials, generateUnregisteredUsername } from '@root/Utilities/testData/login.data';

export default class LoginAction {
  private loginHelper: LoginHelper;

  constructor(page: Page) {
    this.loginHelper = new LoginHelper(page);
  }

  async LoginPageShouldShowAllExpectedElements(): Promise<void> {
    await this.loginHelper.GoToLoginPage();
  }

  async UserShouldLoginWithValidCredentials(): Promise<void> {
    await this.loginHelper.LoginWithCredentials(validCredentials.username, validCredentials.password);
    await this.loginHelper.AssertLoggedIntoDashboard();
  }

  async UserShouldSeeErrorWithWrongPassword(): Promise<void> {
    await this.loginHelper.LoginWithCredentials(validCredentials.username, env.WRONG_PASSWORD);
    await this.loginHelper.AssertInvalidCredentialsError();
  }

  async UserShouldSeeErrorWithUnregisteredUsername(): Promise<void> {
    await this.loginHelper.LoginWithCredentials(generateUnregisteredUsername(), validCredentials.password);
    await this.loginHelper.AssertInvalidCredentialsError();
  }

  async UserShouldSeeErrorWithEmptyUsername(): Promise<void> {
    await this.loginHelper.GoToLoginPage();
    await this.loginHelper.EnterCredentials('', validCredentials.password);
    await this.loginHelper.SubmitLogin();
    await this.loginHelper.AssertUsernameRequiredError();
  }

  async UserShouldBeAbleToOpenForgotPasswordPage(): Promise<void> {
    await this.loginHelper.GoToLoginPage();
    await this.loginHelper.OpenForgotPasswordPage();
  }

  async UserShouldBeAbleToLoginAndThenLogout(): Promise<void> {
    await this.loginHelper.LoginWithCredentials(validCredentials.username, validCredentials.password);
    await this.loginHelper.AssertLoggedIntoDashboard();
    await this.loginHelper.Logout();
  }
}