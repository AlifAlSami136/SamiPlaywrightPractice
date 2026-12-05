import {Page , Locator } from "@playwright/test";

export class LoginPage {

 readonly LoginFeature: {


readonly loginButton: Locator;
readonly userNameInput: Locator;
readonly passwordInput: Locator;
readonly forgotPasswordLink: Locator;
readonly loginSubmitButton: Locator;

};
readonly HeaderLinks: {
    readonly logoutButton: Locator:
    readonly accountLink: Locator;
};

readonly ErrorMessages: {
    readonly wrongUserNameOrPasswordError: Locator;
    readonly emailFieldError: Locator;
    readonly passwordFieldError: Locator:
};

constructor(private page: page){

this.LoginFeature= {
    loginButton: this.page.locator("button[type='submit']");
    userNameInput: this.page.locator("input[placeholder='Username']");
    forgotPasswordLink: this.page.locator(".oxd-text.oxd-text--p.orangehrm-login-forgot-header");
        loginSubmitButton: this.page.locator("button[type='submit']");

}

this.HeaderLinks = {
    logoutButton: this.page.locator("body > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > header:nth-child(2) > div:nth-child(1) > div:nth-child(3) > ul:nth-child(1) > li:nth-child(1) > ul:nth-child(2) > li:nth-child(4) > a:nth-child(1)"),
      accountLink: this.page.locator(".oxd-userdropdown-tab"),

}

this.ErrorMessages = {
       wrongUserNameOrPasswordError: this.page.Locator("div[role='alert']");
     passwordFieldError: this.page.Locator(".oxd-text.oxd-text--span.oxd-input-field-error-message.oxd-input-group__message"):
emailFieldError: this.page.Locator("body > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(3) > form:nth-child(2) > div:nth-child(3) > div:nth-child(1) > span:nth-child(3)");


}



}



}

