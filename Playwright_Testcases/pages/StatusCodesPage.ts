import { Locator, Page } from '@playwright/test';

export class StatusCodesPage {
  readonly url = 'https://the-internet.herokuapp.com/status_codes';

  readonly link200: Locator;
  readonly link301: Locator;
  readonly link404: Locator;
  readonly link500: Locator;
  readonly hereLink: Locator;
  readonly message200: Locator;
  readonly message301: Locator;
  readonly message404: Locator;
  readonly message500: Locator;

  constructor(page: Page) {
    this.link200 = page.getByRole('link', { name: '200', exact: true });
    this.link301 = page.getByRole('link', { name: '301', exact: true });
    this.link404 = page.getByRole('link', { name: '404', exact: true });
    this.link500 = page.getByRole('link', { name: '500', exact: true });
    this.hereLink = page.getByRole('link', { name: 'here', exact: true });
    this.message200 = page.getByText('This page returned a 200 status code.');
    this.message301 = page.getByText('This page returned a 301 status code.');
    this.message404 = page.getByText('This page returned a 404 status code.');
    this.message500 = page.getByText('This page returned a 500 status code.');
  }
}
