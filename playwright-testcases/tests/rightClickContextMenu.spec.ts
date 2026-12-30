// TC11: Right click - Context menu

import { test, expect } from '@playwright/test';
import { ContextMenuPage } from '../pages/ContextMenuPage';

test('TC11 - Right click - Context menu', async ({ page }) => {
  // Step 1: Open browser (Playwright opens it automatically)
  const contextMenuPage = new ContextMenuPage(page);

  // Step 2: Navigate to https://the-internet.herokuapp.com/context_menu
  await page.goto(contextMenuPage.url);

  // When the alert appears: save its message, then dismiss it (Step 5)
  // This must be written before the right click
  let alertMessage = '';
  page.on('dialog', async (dialog) => {
    alertMessage = dialog.message();
    await dialog.dismiss();
  });

  // Step 3: Right click on #hot-spot
  await contextMenuPage.hotSpot.click({ button: 'right' });

  // Step 4: Verify alert message "You selected a context menu"
  expect(alertMessage).toBe('You selected a context menu');

  // Step 5: Dismiss the alert (already done in page.on above)

  // Step 6: Close browser if the test passed
  await page.close();
});
