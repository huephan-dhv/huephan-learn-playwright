// TC09: Drag & Drop columns

import { test, expect } from '@playwright/test';
import { DragAndDropPage } from '../pages/DragAndDropPage';

test('TC09 - Drag & Drop columns', async ({ page }) => {
  // Step 1: Open browser (Playwright opens it automatically)
  const dragAndDropPage = new DragAndDropPage(page);

  // Step 2: Navigate to https://the-internet.herokuapp.com/drag_and_drop
  await page.goto(dragAndDropPage.url);

  // Step 3: Drag #column-a onto #column-b
  await dragAndDropPage.columnA.dragTo(dragAndDropPage.columnB);

  // Step 4: Verify #column-a now shows text "B"
  await expect(dragAndDropPage.columnA).toHaveText('B');

  // Step 5: Close browser if the test passed
  await page.close();
});
