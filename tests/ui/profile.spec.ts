import { expect } from '@playwright/test';
import { test } from '../../fixtures/app';

test.describe('profile', () => {
  test.beforeEach(async ({ authenticatedApp }) => {
    const { profilePage } = authenticatedApp;
    await profilePage.open();
  });

  test('user can update name and gender', async ({ authenticatedApp }) => {
    const { profilePage } = authenticatedApp;
    const newName = `Updated Name ${Date.now()}`;

    await profilePage.updateName(newName);
    await profilePage.setGender('female');
    await profilePage.save();

    await profilePage.open();
    await expect(profilePage.nameInput).toHaveValue(newName);
    await expect(profilePage.genderFemaleRadio).toBeChecked();
  });

  test('email field is read-only', async ({ authenticatedApp }) => {
    const { profilePage } = authenticatedApp;
    await expect(profilePage.emailInput).toHaveAttribute('readonly', '');
  });

  test('password fields must match to save', async ({ authenticatedApp }) => {
    const { profilePage } = authenticatedApp;
    await profilePage.changePassword('NewPass123!', 'DoesNotMatch123!');

    await expect(profilePage.passwordFormMessage).toContainText('Пароли не совпадают');
  });

  test('password shorter than 6 characters blocks submission', async ({ authenticatedApp }) => {
    const { profilePage } = authenticatedApp;
    await profilePage.changePassword('abc', 'abc');

    const isValid = await profilePage.newPasswordInput.evaluate((el) => (el as HTMLInputElement).validity.valid);
    expect(isValid).toBe(false);
    await expect(profilePage.passwordFormMessage).toBeHidden();
  });
});
