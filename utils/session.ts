import { Page } from '@playwright/test';

export async function applyUserSession(page: Page, token: string): Promise<void> {
  await page.goto('/index.html');
  await page.evaluate((t) => localStorage.setItem('token', t), token);
}

export async function applyAdminSession(page: Page, token: string): Promise<void> {
  await page.goto('/admin.html');
  await page.evaluate((t) => localStorage.setItem('adminToken', t), token);
}
