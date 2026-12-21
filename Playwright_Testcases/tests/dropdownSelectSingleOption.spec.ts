import { test, expect } from '../fixtures/baseTest';

// TC04: Dropdown - Select single option
test('TC04 - Dropdown - Select single option', async ({ page, dropdownPage }) => {
  // Step 1: Open browser (opened by the Playwright page fixture)

  // Step 2: Navigate to https://the-internet.herokuapp.com/dropdown
  await page.goto(dropdownPage.url);

  // Step 3: Select "Option 1"
  await dropdownPage.dropdown.selectOption({ label: 'Option 1' });

  // Step 4: Verify "Option 1" is selected
  await expect(dropdownPage.dropdown).toHaveValue('1');
  await expect(dropdownPage.selectedOption).toHaveText('Option 1');
});
