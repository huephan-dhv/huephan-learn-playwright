import { test, expect } from '../fixtures/baseTest';

// TC09: Drag & Drop columns
test('TC09 - Drag & Drop columns', async ({ page, dragAndDropPage }) => {
  // Step 1: Open browser (opened by the Playwright page fixture)

  // Step 2: Navigate to https://the-internet.herokuapp.com/drag_and_drop
  await page.goto(dragAndDropPage.url);
  await expect(dragAndDropPage.columnA).toHaveText('A');

  // Step 3: Drag #column-a onto #column-b
  await dragAndDropPage.columnA.dragTo(dragAndDropPage.columnB);

  // Step 4: Verify #column-a now shows text "B"
  await expect(dragAndDropPage.columnA).toHaveText('B');
});
