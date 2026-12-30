import { Locator, Page } from '@playwright/test';

export class DropdownPage {
  url = 'https://the-internet.herokuapp.com/dropdown';

  dropdown: Locator;

  constructor(page: Page) {
    this.dropdown = page.locator('#dropdown');
  }
}
