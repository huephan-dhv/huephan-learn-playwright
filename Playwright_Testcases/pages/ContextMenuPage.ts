import { Locator, Page } from '@playwright/test';

export class ContextMenuPage {
  url = 'https://the-internet.herokuapp.com/context_menu';

  hotSpot: Locator;

  constructor(page: Page) {
    this.hotSpot = page.locator('#hot-spot');
  }
}
