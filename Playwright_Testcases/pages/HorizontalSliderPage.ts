import { Locator, Page } from '@playwright/test';

export class HorizontalSliderPage {
  readonly url = 'https://the-internet.herokuapp.com/horizontal_slider';

  readonly slider: Locator;
  readonly rangeValue: Locator;

  constructor(page: Page) {
    this.slider = page.locator('input[type="range"]');
    this.rangeValue = page.locator('#range');
  }

  async getValue(): Promise<number> {
    return parseFloat(await this.rangeValue.innerText());
  }
}
