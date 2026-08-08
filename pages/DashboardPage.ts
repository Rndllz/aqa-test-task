import { Page, expect } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class DashboardPage extends AbstractPage {
  constructor(page: Page) {
    super(page);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/dashboard\.html/);
  }
}
