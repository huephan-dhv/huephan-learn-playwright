import { Locator, Page } from '@playwright/test';

export class LoginPage {
  url = 'https://the-internet.herokuapp.com/login';
  secureUrl = 'https://the-internet.herokuapp.com/secure';

  usernameInput: Locator;
  passwordInput: Locator;
  loginButton: Locator;
  flashMessage: Locator;

  constructor(page: Page) {
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.flashMessage = page.locator('#flash');
  }
}
