import { expect, Locator } from '@playwright/test';
import { test } from '../../fixtures/app';

async function isValid(locator: Locator): Promise<boolean> {
  return locator.evaluate((el) => (el as HTMLInputElement).validity.valid);
}

test.describe('registration form validation', () => {
  test('empty required fields block submission', async ({ app }) => {
    const { registerPage } = app;
    await registerPage.open();

    await registerPage.registerButton.click();

    expect(await isValid(registerPage.nameInput)).toBe(false);
  });

  test('invalid email format blocks submission', async ({ app }) => {
    const { registerPage } = app;
    await registerPage.open();
    await registerPage.nameInput.fill('Test User');
    await registerPage.emailInput.fill('not-an-email');
    await registerPage.passwordInput.fill('TestPass123!');
    await registerPage.analyticsConsentCheckbox.check();

    await registerPage.registerButton.click();

    expect(await isValid(registerPage.emailInput)).toBe(false);
  });

  test('unchecked analytics consent blocks submission', async ({ app }) => {
    const { registerPage } = app;
    await registerPage.open();
    await registerPage.nameInput.fill('Test User');
    await registerPage.emailInput.fill('valid.user@example.com');
    await registerPage.passwordInput.fill('TestPass123!');

    await registerPage.registerButton.click();

    expect(await isValid(registerPage.analyticsConsentCheckbox)).toBe(false);
  });
});

test.describe('login form validation', () => {
  test('empty required fields block submission', async ({ app }) => {
    const { loginPage } = app;
    await loginPage.open();

    await loginPage.loginButton.click();

    expect(await isValid(loginPage.emailInput)).toBe(false);
  });

  test('invalid email format blocks submission', async ({ app }) => {
    const { loginPage } = app;
    await loginPage.open();
    await loginPage.emailInput.fill('not-an-email');
    await loginPage.passwordInput.fill('whatever');

    await loginPage.loginButton.click();

    expect(await isValid(loginPage.emailInput)).toBe(false);
  });
});
