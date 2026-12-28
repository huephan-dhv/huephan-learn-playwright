import { Locator, Page } from '@playwright/test';

export class HorizontalSliderPage {
  url = 'https://the-internet.herokuapp.com/horizontal_slider';

  slider: Locator;
  rangeValue: Locator;

  constructor(page: Page) {
    this.slider = page.locator('input[type="range"]');
    this.rangeValue = page.locator('#range');
  }
}
