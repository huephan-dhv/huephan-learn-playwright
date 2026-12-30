// TC05: Dropdown - Select multiple options

import { test, expect } from '@playwright/test';
import { MultiSelectPage } from '../pages/MultiSelectPage';

test('TC05 - Dropdown - Select multiple options', async ({ page }) => {
  // Step 1: Open browser (Playwright opens it automatically)
  const multiSelectPage = new MultiSelectPage(page);

  // Step 2: Navigate to the multiple select page (local copy of https://output.jsbin.com/osebed/2)
  await page.goto(multiSelectPage.url);

  // Step 3: Select "apple" and "banana" from #fruits
  await multiSelectPage.fruitsList.selectOption(['apple', 'banana']);

  // Step 4: Verify both "Apple" and "Banana" are selected (same order as on the page)
  await expect(multiSelectPage.fruitsList).toHaveValues(['banana', 'apple']);

  // Step 5: Close browser if the test passed
  await page.close();
});
