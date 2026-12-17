import { Page } from '@playwright/test';
import ActionUtils from '@root/Utilities/ActionUtils';
import { LoginPage } from '@root/PageObjectModel/Login.page';
import { urlFor, env } from '@root/Utilities/config/env.config';

export class LoginHelper {
  private runner: ActionUtils;
  private loginPage: LoginPage;

  constructor(page: Page) {
    this.runner = new ActionUtils(page);
    this.loginPage = new LoginPage(page);
  }

  async GoToLoginPage(): Promise<void> {
    await this.runner.NavigateToUrl(urlFor());
  }

  async EnterCredentials(username: string, password: string): Promise<void> {
    await this.runner.TypeText(this.loginPage.LoginForm.usernameInput, username);
    await this.runner.TypeText(this.loginPage.LoginForm.passwordInput, password);
  }

  async SubmitLogin(): Promise<void> {
    await this.runner.ClickElement(this.loginPage.LoginForm.loginButton);
  }

  async LoginWithCredentials(username: string, password: string): Promise<void> {
    await this.GoToLoginPage();
    await this.EnterCredentials(username, password);
    await this.SubmitLogin();
  }

  async AssertLoggedIntoDashboard(): Promise<void> {
    await this.runner.AssertUrlMatches(/dashboard/i);
    await this.runner.AssertElementVisible(this.loginPage.Dashboard.heading);
  }

  async AssertInvalidCredentialsError(): Promise<void> {
    await this.runner.AssertElementVisible(this.loginPage.ErrorMessages.invalidCredentialsBanner);
  }

  async AssertUsernameRequiredError(): Promise<void> {
    await this.runner.AssertElementVisible(this.loginPage.ErrorMessages.fieldRequiredErrors.first());
  }

  async AssertPasswordRequiredError(): Promise<void> {
    await this.runner.AssertElementVisible(this.loginPage.ErrorMessages.fieldRequiredErrors.first());
  }

  async AssertBothFieldsRequiredErrors(): Promise<void> {
    const count = await this.runner.CountElements(this.loginPage.ErrorMessages.fieldRequiredErrors);
    if (count !== 2) throw new Error(`Expected 2 required-field errors, found ${count}`);
  }

  async OpenForgotPasswordPage(): Promise<void> {
    await this.runner.ClickElement(this.loginPage.LoginForm.forgotPasswordLink);
    await this.runner.AssertUrlMatches(/requestPasswordResetCode/i);
  }

  async Logout(): Promise<void> {
    await this.runner.ClickElement(this.loginPage.Dashboard.userDropdownTab);
    await this.runner.ClickElement(this.loginPage.Dashboard.logoutMenuItem);
    await this.runner.AssertElementVisible(this.loginPage.LoginForm.loginButton);
  }
}