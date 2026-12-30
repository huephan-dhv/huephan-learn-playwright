// TC04: Dropdown - Select single option

import { test, expect } from '@playwright/test';
import { DropdownPage } from '../pages/DropdownPage';

test('TC04 - Dropdown - Select single option', async ({ page }) => {
  // Step 1: Open browser (Playwright opens it automatically)
  const dropdownPage = new DropdownPage(page);

  // Step 2: Navigate to https://the-internet.herokuapp.com/dropdown
  await page.goto(dropdownPage.url);

  // Step 3: Select "Option 1"
  await dropdownPage.dropdown.selectOption('Option 1');

  // Step 4: Verify "Option 1" is selected (the value of "Option 1" is 1)
  await expect(dropdownPage.dropdown).toHaveValue('1');

  // Step 5: Close browser if the test passed
  await page.close();
});
