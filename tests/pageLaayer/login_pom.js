import { expect } from '@playwright/test';

export class Login {
  constructor(page) {
    this.page = page;

    // Locators
    this.heading = page.getByRole('heading', { name: 'Login' });
    this.mixedUsername = page.getByText('Username : Admin');
    this.mixedPass = page.getByText('Password : admin123');
    this.usernameField = page.getByPlaceholder('Username');
    this.passwordField = page.getByPlaceholder('Password');
    this.submit = page.getByRole('button', { type: 'submit' });
    this.user = page.locator('.oxd-userdropdown-name');
  }

  async navigate() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(this.heading).toBeVisible();
  }

  async extractingCred() {
    const mixedUsername = await this.mixedUsername.textContent();
    const mixedPass = await this.mixedPass.textContent();

    this.finalUser = (mixedUsername ?? '').split(':')[1]?.trim() ?? '';
    this.finalPass = (mixedPass ?? '').split(':')[1]?.trim() ?? '';
  }

  async putAndLogin() {
    await this.usernameField.fill(this.finalUser);
    await this.passwordField.fill(this.finalPass);
    await this.submit.click();
    await this.page.waitForSelector('.oxd-userdropdown-name', { timeout: 10000 });
  }

  async assertLogin() {
    await expect(this.user).toBeVisible();
  }
}