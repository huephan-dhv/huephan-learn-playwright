import { test, expect } from '../fixtures/baseTest';

// TC02: Form Authentication - Login fail with invalid credentials
test('TC02 - Form Authentication - Login fail with invalid credentials', async ({ page, loginPage }) => {
  // Step 1: Open browser (opened by the Playwright page fixture)

  // Step 2: Navigate to https://the-internet.herokuapp.com/login
  await page.goto(loginPage.url);

  // Step 3: Fill in username with toms (invalid)
  await loginPage.usernameInput.fill('toms');

  // Step 4: Fill in password with SuperSecretPassword!
  await loginPage.passwordInput.fill('SuperSecretPassword!');

  // Step 5: Click on Login button
  await loginPage.loginButton.click();

  // Step 6: Verify error flash message appears: "Your username is invalid!"
  await expect(page).toHaveURL(loginPage.url);
  await expect(loginPage.flashMessage).toContainText('Your username is invalid!');
});
