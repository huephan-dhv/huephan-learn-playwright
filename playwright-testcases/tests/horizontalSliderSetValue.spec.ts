// TC10: Horizontal Slider - Set value to 3.5

import { test, expect } from '@playwright/test';
import { HorizontalSliderPage } from '../pages/HorizontalSliderPage';

test('TC10 - Horizontal Slider - Set value to 3.5', async ({ page }) => {
  // Step 1: Open browser (Playwright opens it automatically)
  const sliderPage = new HorizontalSliderPage(page);

  // Step 2: Navigate to https://the-internet.herokuapp.com/horizontal_slider
  await page.goto(sliderPage.url);

  // Step 3: Read current slider value from #range
  let currentValue = await sliderPage.rangeValue.innerText();

  // Step 4: Press ArrowRight repeatedly until value reaches 3.5
  while (currentValue !== '3.5') {
    await sliderPage.slider.press('ArrowRight');
    currentValue = await sliderPage.rangeValue.innerText();
  }

  // Step 5: Verify slider value equals 3.5
  await expect(sliderPage.rangeValue).toHaveText('3.5');

  // Step 6: Close browser if the test passed
  await page.close();
});
