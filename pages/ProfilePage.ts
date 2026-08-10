import { Locator, Page } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class ProfilePage extends AbstractPage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly genderMaleRadio: Locator;
  readonly genderFemaleRadio: Locator;
  readonly analyticsConsentCheckbox: Locator;
  readonly photoInput: Locator;
  readonly replacePhotoButton: Locator;
  readonly removePhotoButton: Locator;
  readonly submitButton: Locator;

  readonly openPasswordModalButton: Locator;
  readonly newPasswordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly passwordFormMessage: Locator;
  readonly savePasswordButton: Locator;
  readonly cancelPasswordButton: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.locator('[data-ui="profile-name"]');
    this.emailInput = page.locator('[data-ui="profile-email"]');
    this.genderMaleRadio = page.locator('[data-ui="profile-gender-male"]');
    this.genderFemaleRadio = page.locator('[data-ui="profile-gender-female"]');
    this.analyticsConsentCheckbox = page.locator('[data-ui="profile-analytics-consent"]');
    this.photoInput = page.locator('[data-ui="profile-photo-input"]');
    this.replacePhotoButton = page.locator('[data-ui="profile-replace-photo-button"]');
    this.removePhotoButton = page.locator('[data-ui="profile-remove-photo-button"]');
    this.submitButton = page.locator('[data-ui="profile-submit"]');

    this.openPasswordModalButton = page.locator('[data-ui="profile-open-password-modal"]');
    this.newPasswordInput = page.locator('[data-ui="profile-new-password"]');
    this.confirmPasswordInput = page.locator('[data-ui="profile-confirm-password"]');
    this.passwordFormMessage = page.locator('[data-ui="password-form-message"]');
    this.savePasswordButton = page.locator('[data-ui="password-form"] button[type="submit"]');
    this.cancelPasswordButton = page.locator('[data-ui="password-modal-cancel"]');
  }

  async open(): Promise<void> {
    await super.goto('/profile.html');
  }

  async updateName(name: string): Promise<void> {
    await this.nameInput.fill(name);
  }

  async setGender(gender: 'male' | 'female'): Promise<void> {
    await (gender === 'male' ? this.genderMaleRadio : this.genderFemaleRadio).check();
  }

  async setAnalyticsConsent(consent: boolean): Promise<void> {
    if (consent) {
      await this.analyticsConsentCheckbox.check();
    } else {
      await this.analyticsConsentCheckbox.uncheck();
    }
  }

  async save(): Promise<void> {
    await this.submitButton.click();
    await this.page.waitForURL(/dashboard\.html/);
  }

  async uploadPhoto(filePath: string): Promise<void> {
    await this.photoInput.setInputFiles(filePath);
  }

  async changePassword(newPassword: string, confirmPassword: string): Promise<void> {
    await this.openPasswordModalButton.click();
    await this.newPasswordInput.fill(newPassword);
    await this.confirmPasswordInput.fill(confirmPassword);
    await this.savePasswordButton.click();
  }
}
