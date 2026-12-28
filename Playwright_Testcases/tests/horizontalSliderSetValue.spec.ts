import { test, expect } from '../fixtures/baseTest';

// TC10: Horizontal Slider - Set value to 3.5
test('TC10 - Horizontal Slider - Set value to 3.5', async ({ page, horizontalSliderPage }) => {
  const targetValue = 3.5;
  const maxKeyPresses = 10; // slider goes 0 -> 5 in steps of 0.5

  // Step 1: Open browser (opened by the Playwright page fixture)

  // Step 2: Navigate to https://the-internet.herokuapp.com/horizontal_slider
  await page.goto(horizontalSliderPage.url);

  // Step 3: Read current slider value from #range
  let currentValue = await horizontalSliderPage.getValue();

  // Step 4: Press ArrowRight repeatedly until value reaches 3.5
  // (focus instead of click: a click would move the slider to the clicked point)
  await horizontalSliderPage.slider.focus();
  for (let i = 0; i < maxKeyPresses && currentValue < targetValue; i++) {
    await horizontalSliderPage.slider.press('ArrowRight');
    currentValue = await horizontalSliderPage.getValue();
  }

  // Step 5: Verify slider value equals 3.5
  await expect(horizontalSliderPage.rangeValue).toHaveText('3.5');
  await expect(horizontalSliderPage.slider).toHaveValue('3.5');
});
