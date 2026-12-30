// TC14: Detect broken images

import { test, expect } from '@playwright/test';
import { BrokenImagesPage } from '../pages/BrokenImagesPage';

test('TC14 - Detect broken images', async ({ page }) => {
  // Step 1: Open browser (Playwright opens it automatically)
  const brokenImagesPage = new BrokenImagesPage(page);

  // Step 2: Navigate to https://the-internet.herokuapp.com/broken_images
  await page.goto(brokenImagesPage.url);

  // Step 3: Get all <img> elements on the page
  const imageCount = await brokenImagesPage.images.count();

  const brokenImages: string[] = [];

  for (let i = 0; i < imageCount; i++) {
    // Step 4: Read the src attribute of each image
    const src = await brokenImagesPage.images.nth(i).getAttribute('src');

    // Step 5: Send HTTP GET request to https://the-internet.herokuapp.com/<src>
    const response = await page.request.get('https://the-internet.herokuapp.com/' + src);

    // If the status code is not 200, the image is broken
    if (response.status() !== 200) {
      brokenImages.push(src + ' - status ' + response.status());
    }
  }

  // Step 6: Verify each response returns status code 200 (no broken images)
  expect(brokenImages).toEqual([]);

  // Step 7: Close browser if the test passed
  await page.close();
});
