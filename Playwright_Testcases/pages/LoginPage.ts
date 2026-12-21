import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly url = 'https://the-internet.herokuapp.com/login';
  readonly secureUrl = 'https://the-internet.herokuapp.com/secure';

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly flashMessage: Locator;

  constructor(page: Page) {
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.flashMessage = page.locator('#flash');
  }
}
