import { test, expect } from '../fixtures/baseTest';

// TC03: Checkboxes - Check to a box
test('TC03 - Checkboxes - Check to a box', async ({ page, checkboxesPage }) => {
  // Step 1: Open browser (opened by the Playwright page fixture)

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
});
