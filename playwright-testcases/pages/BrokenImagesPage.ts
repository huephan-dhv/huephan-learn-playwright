import { Locator, Page } from '@playwright/test';

export class BrokenImagesPage {
  url = 'https://the-internet.herokuapp.com/broken_images';

  images: Locator;

  constructor(page: Page) {
    this.images = page.locator('img');
  }
}
