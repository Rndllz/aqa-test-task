import { expect } from '@playwright/test';
import { test } from '../../fixtures/app';
import { createTodo } from '../../utils/apiClient';

test.describe('admin panel', () => {
  test('admin can find a specific user by email search', async ({ adminApp, sharedUser }) => {
    const { adminPage } = adminApp;

    await adminPage.search(sharedUser.user.email);

    await expect(adminPage.userCard(sharedUser.user.email)).toBeVisible();
  });

  test('admin overview lists a user with their todos', async ({ adminApp, sharedUser }) => {
    const { adminPage } = adminApp;
    const title = `Admin-visible todo ${Date.now()}`;
    await createTodo(sharedUser.token, title);

    await adminPage.search(sharedUser.user.email);

    await expect(adminPage.userCard(sharedUser.user.email)).toContainText(title);
  });

  test('wrong admin credentials show an error', async ({ app }) => {
    const { adminPage } = app;
    await adminPage.open();

    await adminPage.login('not-an-admin@vacancy.local', 'wrong-password');

    await expect(adminPage.loginError).toBeVisible();
  });
});
