import { Locator, Page, expect } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export type TodoFilter = 'all' | 'active' | 'completed';

export class DashboardPage extends AbstractPage {
  readonly todoInput: Locator;
  readonly addTodoButton: Locator;
  readonly todosList: Locator;
  readonly emptyState: Locator;
  readonly pagePrevButton: Locator;
  readonly pageNextButton: Locator;
  readonly pageInfo: Locator;
  readonly confirmDeleteTodoButton: Locator;
  readonly cancelDeleteTodoButton: Locator;

  readonly toggleTagsSidebarButton: Locator;
  readonly tagNameInput: Locator;
  readonly tagColorGrid: Locator;
  readonly tagCreateSubmitButton: Locator;
  readonly tagsList: Locator;

  constructor(page: Page) {
    super(page);
    this.todoInput = page.locator('[data-ui="todo-input"]');
    this.addTodoButton = page.locator('[data-ui="add-todo-button"]');
    this.todosList = page.locator('[data-ui="todos-list"]');
    this.emptyState = page.locator('[data-ui="empty-state"]');
    this.pagePrevButton = page.locator('[data-ui="page-prev"]');
    this.pageNextButton = page.locator('[data-ui="page-next"]');
    this.pageInfo = page.locator('[data-ui="page-info"]');
    this.confirmDeleteTodoButton = page.locator('[data-ui="confirm-delete-todo-button"]');
    this.cancelDeleteTodoButton = page.locator('[data-ui="cancel-delete-todo-button"]');

    this.toggleTagsSidebarButton = page.locator('[data-ui="toggle-tags-sidebar-button"]');
    this.tagNameInput = page.locator('[data-ui="tag-name-input"]');
    this.tagColorGrid = page.locator('[data-ui="tag-color-grid"]');
    this.tagCreateSubmitButton = page.locator('[data-ui="tag-form"] button[type="submit"]');
    this.tagsList = page.locator('[data-ui="tags-list"]');
  }

  async open(): Promise<void> {
    await super.goto('/dashboard.html');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/dashboard\.html/);
  }

  todoRow(title: string): Locator {
    return this.todosList.locator('li').filter({ hasText: title });
  }

  async addTodo(title: string): Promise<void> {
    await this.todoInput.fill(title);
    await this.addTodoButton.click();
    await expect(this.todoRow(title)).toBeVisible({ timeout: 10000 });
  }

  async toggleTodo(title: string): Promise<void> {
    await this.todoRow(title).getByRole('checkbox').click();
  }

  async deleteTodo(title: string): Promise<void> {
    await this.page.getByRole('button', { name: `Удалить заметку ${title}` }).click();
    await this.confirmDeleteTodoButton.click();
  }

  async editTodoInline(currentTitle: string, newTitle: string): Promise<void> {
    await this.todoRow(currentTitle).getByRole('button', { name: 'Редактировать заметку' }).dblclick();
    const input = this.page.getByLabel('Редактирование заметки и тегов');
    await input.fill(newTitle);
    await input.press('Enter');
    await expect(this.todoRow(newTitle)).toBeVisible({ timeout: 10000 });
  }

  async filterBy(filter: TodoFilter): Promise<void> {
    await this.page.locator(`[data-filter="${filter}"]`).click();
  }

  async openTagsSidebar(): Promise<void> {
    await this.toggleTagsSidebarButton.click();
  }

  async createTag(name: string, colorIndex = 0): Promise<void> {
    await this.tagNameInput.fill(name);
    await this.tagColorGrid.locator('button').nth(colorIndex).click();
    await this.tagCreateSubmitButton.click();
  }

  tagChip(name: string): Locator {
    return this.tagsList.locator('li').filter({ hasText: name });
  }

  async deleteTag(name: string): Promise<void> {
    await this.tagChip(name).getByRole('button', { name: `Удалить тег ${name}` }).click();
  }
}
