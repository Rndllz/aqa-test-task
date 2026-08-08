import { Page } from '@playwright/test';
import { AbstractPage } from "./AbstractPage";

export class RegisterPage extends AbstractPage {
  constructor(page: Page) {
    super(page);
  }

  readonly nameInput = this.page.getByLabel('Имя');
  readonly emailInput = this.page.getByLabel('Email');
  readonly passwordInput = this.page.getByLabel('Пароль');
  readonly analyticsConsentCheckbox = this.page.getByLabel(
    'Согласие на отправку и обработку внутренней аналитики',
  );
  readonly registerButton = this.page.getByRole('button', { name: 'Зарегистрироваться' });

  async open(): Promise<void> {
    await super.goto('/register.html');
  }

  async register(user: { name: string; email: string; password: string }, { consent = true } = {}) {
    await this.nameInput.fill(user.name);
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    if (consent) {
      await this.analyticsConsentCheckbox.check();
    }
    await this.registerButton.click();
  }
}
