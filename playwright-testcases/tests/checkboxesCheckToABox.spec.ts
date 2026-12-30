// TC03: Checkboxes - Check to a box

import { test, expect } from '@playwright/test';
import { CheckboxesPage } from '../pages/CheckboxesPage';

test('TC03 - Checkboxes - Check to a box', async ({ page }) => {
  // Step 1: Open browser (Playwright opens it automatically)
  const checkboxesPage = new CheckboxesPage(page);

  // Step 2: Navigate to https://the-internet.herokuapp.com/checkboxes
  await page.goto(checkboxesPage.url);

  // Step 3: Check on checkbox 1
  await checkboxesPage.checkbox1.check();

  // Step 4: Verify checkbox 1 is checked
  await expect(checkboxesPage.checkbox1).toBeChecked();

  // Step 5: Check on checkbox 2
  await checkboxesPage.checkbox2.check();

  // Step 6: Verify checkbox 2 is checked
  await expect(checkboxesPage.checkbox2).toBeChecked();

  // Step 7: Close browser if the test passed
  await page.close();
});
