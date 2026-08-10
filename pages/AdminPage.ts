import { Locator, Page } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class AdminPage extends AbstractPage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly loginError: Locator;
  readonly searchInput: Locator;
  readonly usersContainer: Locator;
  readonly pagination: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('[data-ui="admin-email"]');
    this.passwordInput = page.locator('[data-ui="admin-password"]');
    this.loginButton = page.locator('[data-ui="admin-login-form"] button[type="submit"]');
    this.loginError = page.locator('[data-ui="admin-login-error"]');
    this.searchInput = page.locator('[data-ui="admin-user-search"]');
    this.usersContainer = page.locator('[data-ui="admin-users"]');
    this.pagination = page.locator('[data-ui="admin-pagination"]');
    this.logoutButton = page.locator('[data-ui="admin-logout"]');
  }

  async open(): Promise<void> {
    await super.goto('/admin.html');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  userCard(email: string): Locator {
    return this.usersContainer.locator('article').filter({ hasText: email });
  }
}
