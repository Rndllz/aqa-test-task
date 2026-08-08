import { Page } from '@playwright/test';
import { AbstractPage } from "./AbstractPage";

export class LoginPage extends AbstractPage {
  constructor(page: Page) {
    super(page);
  }

  readonly emailInput = this.page.getByLabel('Email');
  readonly passwordInput = this.page.getByLabel('Пароль');
  readonly loginButton = this.page.getByRole('button', { name: 'Войти' });

  async open(): Promise<void> {
    await super.goto('/index.html');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
