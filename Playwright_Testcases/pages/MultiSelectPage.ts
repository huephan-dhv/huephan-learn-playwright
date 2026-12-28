import { Locator, Page } from '@playwright/test';

export class MultiSelectPage {
  // Local copy of https://output.jsbin.com/osebed/2 (jsbin blocks automated browsers)
  url = 'file:///' + process.cwd() + '/test-site/multiSelect.html';

  fruitsList: Locator;

  constructor(page: Page) {
    this.fruitsList = page.locator('#fruits');
  }
}
