import { Page } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { RegisterPage } from '@pages/RegisterPage';
import { DashboardPage } from '@pages/DashboardPage';

export class App {
  readonly loginPage: LoginPage;
  readonly registerPage: RegisterPage;
  readonly dashboardPage: DashboardPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
    this.registerPage = new RegisterPage(page);
    this.dashboardPage = new DashboardPage(page);
  }
}
