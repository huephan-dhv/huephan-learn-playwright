import { Locator, Page } from '@playwright/test';

export class CheckboxesPage {
  url = 'https://the-internet.herokuapp.com/checkboxes';

  checkbox1: Locator;
  checkbox2: Locator;

  constructor(page: Page) {
    this.checkbox1 = page.getByRole('checkbox').nth(0);
    this.checkbox2 = page.getByRole('checkbox').nth(1);
  }
}
