import { test } from '@root/Utilities/fixtures/base.fixture';

test.describe('Login validation', { tag: ['@auth', '@login'] }, () => {
  test('sanity: the login page shows all expected elements', { tag: ['@smoke'] }, async ({ loginActions }) => {
    await loginActions.LoginPageShouldShowAllExpectedElements();
  });

  test('valid login: logs in with the correct username and password', { tag: ['@e2e', '@smoke'] }, async ({ loginActions }) => {
    await loginActions.UserShouldLoginWithValidCredentials();
  });

  test('invalid login: shows an error for a wrong password', async ({ loginActions }) => {
    await loginActions.UserShouldSeeErrorWithWrongPassword();
  });

  test('invalid login: shows an error for an unregistered username', async ({ loginActions }) => {
    await loginActions.UserShouldSeeErrorWithUnregisteredUsername();
  });

  test('validation: rejects an empty username', async ({ loginActions }) => {
    await loginActions.UserShouldSeeErrorWithEmptyUsername();
  });

  test('navigation: the forgot-password link opens the reset-password page', async ({ loginActions }) => {
    await loginActions.UserShouldBeAbleToOpenForgotPasswordPage();
  });

  test('session: a logged-in user can log back out to the login page', { tag: ['@e2e'] }, async ({ loginActions }) => {
    await loginActions.UserShouldBeAbleToLoginAndThenLogout();
  });
});