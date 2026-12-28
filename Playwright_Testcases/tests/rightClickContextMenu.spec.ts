import { test, expect } from '../fixtures/baseTest';

// TC11: Right click - Context menu
test('TC11 - Right click - Context menu', async ({ page, contextMenuPage }) => {
  // Step 1: Open browser (opened by the Playwright page fixture)

  // Step 2: Navigate to https://the-internet.herokuapp.com/context_menu
  await page.goto(contextMenuPage.url);

  // Step 3: Right click on #hot-spot
  // (start waiting for the alert before clicking: the click only finishes once the alert is closed)
  const dialogPromise = page.waitForEvent('dialog');
  const rightClick = contextMenuPage.hotSpot.click({ button: 'right' });
  const dialog = await dialogPromise;

  // Step 4: Verify alert message "You selected a context menu"
  expect(dialog.type()).toBe('alert');
  expect(dialog.message()).toBe('You selected a context menu');

  // Step 5: Dismiss the alert
  await dialog.dismiss();
  await rightClick;
});
