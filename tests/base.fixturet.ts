nst test = base.extend<TestFixtures>({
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