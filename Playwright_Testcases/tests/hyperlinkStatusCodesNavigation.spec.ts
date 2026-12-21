import { test, expect } from '../fixtures/baseTest';

// TC06: Hyperlink - Status codes navigation
test('TC06 - Hyperlink - Status codes navigation', async ({ page, statusCodesPage }) => {
  // Step 1: Open browser (opened by the Playwright page fixture)

  // Step 2: Navigate to https://the-internet.herokuapp.com/status_codes
  await page.goto(statusCodesPage.url);

  // Step 3: Click on "200"
  await statusCodesPage.link200.click();

  // Step 4: Verify "200 status code" page appears
  await expect(page).toHaveURL(`${statusCodesPage.url}/200`);
  await expect(statusCodesPage.message200).toBeVisible();

  // Step 5: Click on "here"
  await statusCodesPage.hereLink.click();
  await expect(page).toHaveURL(statusCodesPage.url);

  // Step 6: Click on "301"
  await statusCodesPage.link301.click();

  // Step 7: Verify "301 status code" page appears
  await expect(page).toHaveURL(`${statusCodesPage.url}/301`);
  await expect(statusCodesPage.message301).toBeVisible();

  // Step 8: Click on "here"
  await statusCodesPage.hereLink.click();
  await expect(page).toHaveURL(statusCodesPage.url);

  // Step 9: Click on "404"
  await statusCodesPage.link404.click();

  // Step 10: Verify "404 status code" page appears
  await expect(page).toHaveURL(`${statusCodesPage.url}/404`);
  await expect(statusCodesPage.message404).toBeVisible();

  // Step 11: Click on "here"
  await statusCodesPage.hereLink.click();
  await expect(page).toHaveURL(statusCodesPage.url);

  // Step 12: Click on "500"
  await statusCodesPage.link500.click();

  // Step 13: Verify "500 status code" page appears
  await expect(page).toHaveURL(`${statusCodesPage.url}/500`);
  await expect(statusCodesPage.message500).toBeVisible();

  // Step 14: Click on "here"
  await statusCodesPage.hereLink.click();
  await expect(page).toHaveURL(statusCodesPage.url);
});
