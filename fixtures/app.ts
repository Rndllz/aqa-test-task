import { test as base } from '@playwright/test';
import { App } from '../pages/App';
import { registerAndLogin, loginAdmin } from '../utils/apiClient';
import { applyUserSession, applyAdminSession } from '../utils/session';
import { TestUser } from '../utils/testUser';

type AppFixtures = {
  app: App;
  authenticatedApp: App;
  adminApp: App;
};

type WorkerFixtures = {
  sharedUser: { user: TestUser; token: string };
  sharedAdminToken: string;
};

export const test = base.extend<AppFixtures, WorkerFixtures>({
  sharedUser: [
    async ({}, use) => {
      const result = await registerAndLogin();
      await use(result);
    },
    { scope: 'worker' },
  ],

  sharedAdminToken: [
    async ({}, use) => {
      const { token } = await loginAdmin();
      await use(token);
    },
    { scope: 'worker' },
  ],

  app: async ({ page }, use) => {
    await use(new App(page));
  },

  authenticatedApp: async ({ page, sharedUser }, use) => {
    await applyUserSession(page, sharedUser.token);
    const app = new App(page);
    await use(app);
  },

  adminApp: async ({ page, sharedAdminToken }, use) => {
    await applyAdminSession(page, sharedAdminToken);
    const app = new App(page);
    await app.adminPage.open();
    await use(app);
  },
});

export { expect } from '@playwright/test';
