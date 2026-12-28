import { Locator, Page } from '@playwright/test';

export class TablesPage {
  url = 'https://the-internet.herokuapp.com/tables';

  table1: Locator;
  table1Rows: Locator;

  constructor(page: Page) {
    this.table1 = page.locator('#table1');
    this.table1Rows = page.locator('#table1 tbody tr');
  }
}
