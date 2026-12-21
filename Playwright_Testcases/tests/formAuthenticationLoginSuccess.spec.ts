import { test, expect } from '../fixtures/baseTest';

// TC01: Form Authentication - Login successful with valid credentials
test('TC01 - Form Authentication - Login successful with valid credentials', async ({ page, loginPage }) => {
  // Step 1: Open browser (opened by the Playwright page fixture)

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
});
