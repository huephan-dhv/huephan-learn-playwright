// TC01: Form Authentication - Login successful with valid credentials
// TC02: Form Authentication - Login fail with invalid credentials

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Form Authentication', () => {
  test('TC01 - Form Authentication - Login successful with valid credentials', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const loginPage = new LoginPage(page);

    // Step 2: Navigate to https://the-internet.herokuapp.com/login
    await page.goto(loginPage.url);

    // Step 3: Fill in username with tomsmith
    await loginPage.usernameInput.fill('tomsmith');

    // Step 4: Fill in password with SuperSecretPassword!
    await loginPage.passwordInput.fill('SuperSecretPassword!');

    // Step 5: Click on Login button
    await loginPage.loginButton.click();

    // Step 6: Verify home page appears with message "You logged into a secure area!"
    await expect(page).toHaveURL(loginPage.secureUrl);
    await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');

    // Step 7: Close browser if the test passed
    await page.close();
  });

  test('TC02 - Form Authentication - Login fail with invalid credentials', async ({ page }) => {
    // Step 1: Open browser (Playwright opens it automatically)
    const loginPage = new LoginPage(page);

    // Step 2: Navigate to https://the-internet.herokuapp.com/login
    await page.goto(loginPage.url);

    // Step 3: Fill in username with toms (invalid)
    await loginPage.usernameInput.fill('toms');

    // Step 4: Fill in password with SuperSecretPassword!
    await loginPage.passwordInput.fill('SuperSecretPassword!');

    // Step 5: Click on Login button
    await loginPage.loginButton.click();

    // Step 6: Verify error flash message appears: "Your username is invalid!"
    await expect(loginPage.flashMessage).toContainText('Your username is invalid!');

    // Step 7: Close browser if the test passed
    await page.close();
  });
});
