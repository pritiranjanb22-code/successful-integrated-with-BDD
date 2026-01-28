import { Login } from '../pageLaayer/login_pom.js';
import { createBdd } from 'playwright-bdd';
const { Given, When, Then } = createBdd();

// import { expect } from '@playwright/test';

let login;

Given('user is on login page', async ({ page }) => {
  login = new Login(page);
  await login.navigate();
});

When('user extracts credentials from page', async () => {
  await login.extractingCred();
});

When('user logs in with extracted credentials', async () => {
  await login.putAndLogin();
});

Then('user should be logged in successfully', async () => {
  await login.assertLogin();
});
