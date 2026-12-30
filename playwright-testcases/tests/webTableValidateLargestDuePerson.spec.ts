// TC08: Web Table - Validate largest due person from a table

import { test, expect } from '@playwright/test';
import { TablesPage } from '../pages/TablesPage';

test('TC08 - Web Table - Validate largest due person from a table', async ({ page }) => {
  // Step 1: Open browser (Playwright opens it automatically)
  const tablesPage = new TablesPage(page);

  // Step 2: Navigate to https://the-internet.herokuapp.com/tables
  await page.goto(tablesPage.url);

  // Step 3: Focus on #table1
  await expect(tablesPage.table1).toBeVisible();

  let largestDue = 0;
  let largestDuePerson = '';

  // Step 4: Extract all rows (firstName, lastName, due amount)
  const rowCount = await tablesPage.table1Rows.count();
  for (let i = 0; i < rowCount; i++) {
    const cells = tablesPage.table1Rows.nth(i).locator('td');
    const lastName = await cells.nth(0).innerText();
    const firstName = await cells.nth(1).innerText();
    const dueText = await cells.nth(3).innerText(); // Example: "$100.00"
    const due = Number(dueText.replace('$', ''));

    // Step 5: Find the person with the largest due amount
    if (due > largestDue) {
      largestDue = due;
      largestDuePerson = firstName + ' ' + lastName;
    }
  }

  // Step 6: Verify the person's full name is "Jason Doe"
  expect(largestDuePerson).toBe('Jason Doe');

  // Step 7: Close browser if the test passed
  await page.close();
});
