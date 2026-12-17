import { test as base, BrowserContext } from '@playwright/test';
import ActionUtils from '@root/Utilities/ActionUtils';
import { LoginHelper } from '@root/Utilities/Helper/Login.helper';
import LoginActions from '@root/Utilities/Actions/Login.action';
import { LoginPage } from '@root/PageObjectModel/Login.page';

interface TestFixtures {
  browserContext: BrowserContext;
  runner: ActionUtils;
  loginPage: LoginPage;
  loginHelper: LoginHelper;
  loginActions: LoginActions;
}

const test = base.extend<TestFixtures>({
  browserContext: async ({ browser }, use) => {
    const context = await browser.newContext();
    try {
      await use(context);
    } finally {
      await context.close();
    }
  },
  runner: async ({ browserContext }, use) => {
    const page = await browserContext.newPage();
    const utilsInstance = new ActionUtils(page);
    try {
      await use(utilsInstance);
    } finally {
      await page.close();
    }
  },
  loginPage: async ({ runner }, use) => {
    await use(new LoginPage(runner.page));
  },
  loginHelper: async ({ runner }, use) => {
    await use(new LoginHelper(runner.page));
  },
  loginActions: async ({ runner }, use) => {
    await use(new LoginActions(runner.page));
  },
});

export { test };