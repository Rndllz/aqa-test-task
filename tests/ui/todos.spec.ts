import { expect } from '@playwright/test';
import { test } from '../../fixtures/app';

test.describe('todos', () => {
  test.beforeEach(async ({ authenticatedApp }) => {
    const { dashboardPage } = authenticatedApp;
    await dashboardPage.open();
    await dashboardPage.expectLoaded();
  });

  test('user can create a todo', async ({ authenticatedApp }) => {
    const { dashboardPage } = authenticatedApp;
    const title = `Buy milk ${Date.now()}`;

    await dashboardPage.addTodo(title);

    await expect(dashboardPage.todoRow(title)).toBeVisible();
  });

  test('user can edit a todo inline', async ({ authenticatedApp }) => {
    const { dashboardPage } = authenticatedApp;
    const originalTitle = `Draft todo ${Date.now()}`;
    const updatedTitle = `Edited todo ${Date.now()}`;
    await dashboardPage.addTodo(originalTitle);

    await dashboardPage.editTodoInline(originalTitle, updatedTitle);

    await expect(dashboardPage.todoRow(updatedTitle)).toBeVisible();
    await expect(dashboardPage.todoRow(originalTitle)).toBeHidden();
  });

  test('user can filter by completed status', async ({ authenticatedApp }) => {
    const { dashboardPage } = authenticatedApp;
    const title = `Filter todo ${Date.now()}`;
    await dashboardPage.addTodo(title);
    await dashboardPage.toggleTodo(title);

    await dashboardPage.filterBy('active');
    await expect(dashboardPage.todoRow(title)).toBeHidden();

    await dashboardPage.filterBy('completed');
    await expect(dashboardPage.todoRow(title)).toBeVisible();
  });

  test('user can mark a todo as completed', async ({ authenticatedApp }) => {
    const { dashboardPage } = authenticatedApp;
    const title = `Finish report ${Date.now()}`;
    await dashboardPage.addTodo(title);

    await dashboardPage.toggleTodo(title);

    await expect(dashboardPage.todoRow(title).getByRole('checkbox')).toBeChecked();
  });

  test('user can delete a todo', async ({ authenticatedApp }) => {
    const { dashboardPage } = authenticatedApp;
    const title = `Temporary todo ${Date.now()}`;
    await dashboardPage.addTodo(title);
    await expect(dashboardPage.todoRow(title)).toBeVisible();

    await dashboardPage.deleteTodo(title);

    await expect(dashboardPage.todoRow(title)).toBeHidden();
  });
});

test.describe('tags', () => {
  test.beforeEach(async ({ authenticatedApp }) => {
    const { dashboardPage } = authenticatedApp;
    await dashboardPage.open();
    await dashboardPage.expectLoaded();
    await dashboardPage.openTagsSidebar();
  });

  test('user can create a tag', async ({ authenticatedApp }) => {
    const { dashboardPage } = authenticatedApp;
    const name = `work-${Date.now()}`;

    await dashboardPage.createTag(name);

    await expect(dashboardPage.tagChip(name)).toBeVisible();
  });

  test('user can delete a tag', async ({ authenticatedApp }) => {
    const { dashboardPage } = authenticatedApp;
    const name = `temp-${Date.now()}`;
    await dashboardPage.createTag(name);
    await expect(dashboardPage.tagChip(name)).toBeVisible();

    await dashboardPage.deleteTag(name);

    await expect(dashboardPage.tagChip(name)).toBeHidden();
  });
});
