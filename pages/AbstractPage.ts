import { Page } from '@playwright/test';

export class AbstractPage {
  constructor(protected page: Page) {}

  async goto(path = '/'): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async pause(): Promise<void> {
    await this.page.pause();
  }
}
