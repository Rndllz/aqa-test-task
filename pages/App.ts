import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { RegisterPage } from './RegisterPage';
import { DashboardPage } from './DashboardPage';
import { ProfilePage } from './ProfilePage';
import { AdminPage } from './AdminPage';

export class App {
  readonly loginPage: LoginPage;
  readonly registerPage: RegisterPage;
  readonly dashboardPage: DashboardPage;
  readonly profilePage: ProfilePage;
  readonly adminPage: AdminPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
    this.registerPage = new RegisterPage(page);
    this.dashboardPage = new DashboardPage(page);
    this.profilePage = new ProfilePage(page);
    this.adminPage = new AdminPage(page);
  }
}
