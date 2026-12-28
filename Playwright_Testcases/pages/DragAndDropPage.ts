import { Locator, Page } from '@playwright/test';

export class DragAndDropPage {
  readonly url = 'https://the-internet.herokuapp.com/drag_and_drop';

  readonly columnA: Locator;
  readonly columnB: Locator;

  constructor(page: Page) {
    this.columnA = page.locator('#column-a');
    this.columnB = page.locator('#column-b');
  }
}
