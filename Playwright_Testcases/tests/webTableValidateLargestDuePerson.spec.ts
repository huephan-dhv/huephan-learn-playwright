import { test, expect } from '../fixtures/baseTest';

// TC08: Web Table - Validate largest due person from a table
test('TC08 - Web Table - Validate largest due person from a table', async ({ page, tablesPage }) => {
  // Step 1: Open browser (opened by the Playwright page fixture)

  // Step 2: Navigate to https://the-internet.herokuapp.com/tables
  await page.goto(tablesPage.url);

  // Step 3: Focus on #table1
  await expect(tablesPage.table1).toBeVisible();

  // Step 4: Extract all rows (firstName, lastName, due amount)
  const people = await tablesPage.getTable1People();
  expect(people.length).toBeGreaterThan(0);

  // Step 5: Find the person with the largest due amount
  const largestDuePerson = people.reduce((max, person) => (person.due > max.due ? person : max));
  const fullName = `${largestDuePerson.firstName} ${largestDuePerson.lastName}`;

  // Step 6: Verify the person's full name matches the value shown on the page
  const dueText = `$${largestDuePerson.due.toFixed(2)}`;
  const largestDueRow = tablesPage.table1RowByDue(dueText);
  await expect(largestDueRow).toHaveCount(1);
  await expect(largestDueRow.locator('td').nth(1)).toHaveText(largestDuePerson.firstName);
  await expect(largestDueRow.locator('td').nth(0)).toHaveText(largestDuePerson.lastName);
  expect(fullName).toBe('Jason Doe');
});
