import { Locator, Page } from '@playwright/test';

export class ContextMenuPage {
  readonly url = 'https://the-internet.herokuapp.com/context_menu';

  readonly hotSpot: Locator;

  constructor(page: Page) {
    this.hotSpot = page.locator('#hot-spot');
  }
}
