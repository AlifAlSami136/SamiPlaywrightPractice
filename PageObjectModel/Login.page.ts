import {Page, Locator} from "@playwright/test";

export class LoginPage{
readonly LoginForm:{
    readonly logo: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordLink: Locator;

};
readonly ErrorMessages:{
    readonly invalidCredentialsBanner: Locator;
    readonly fieldRequiredErrors: Locator;
    readonly requireErrorMessage: Locator;
};
readonly Dashboard:{
readonly heading: Locator;
readonly userDropdownTab: Locator;
readonly logoutMenuItem: Locator;
};


constructor(private page:page){

this.LoginForm = {
    logo: this.page.locator(await page.locator('div.orangehrm-login-branding'));
    usernameInput: this.page.locator('Username');
    passwordInput: this.page.locator('Password');
    loginButton: this.page.locator('button', { name: 'Login' });
    forgotPasswordLink: this.page.locator'Forgot your password?');
};
this.ErrorMessages = {
    invalidCredentialsBanner: this.page.locator('.oxd-alert-content-text');
    fieldRequiredErrors: this.page.locator('.oxd-input-field-error-message');
    requireErrorMessage: this.page.locator(await page.getByText('Required', { exact: true }));
};
this.Dashboard = {
    heading: this.page.locator('.oxd-topbar-header-breadcrumb h6');
    userDropdownTab: this.page.locator('.oxd-userdropdown-tab');
    logoutMenuItem: this.page.locator('menuitem', { name: 'Logout' });
};



    
}


}




